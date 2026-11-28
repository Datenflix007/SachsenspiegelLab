#!/usr/bin/env node
/**
 * dev-server.mjs – lokaler Entwicklungsserver mit Kurations-Schnittstelle.
 *
 *   node scripts/dev-server.mjs [port]      (Standard 8000; npm run dev)
 *
 * Liefert die Seite statisch aus und stellt unter /__kuration/ Endpunkte bereit, über die der
 * Kurationseditor Markierungen in data/kuration/<artikel-id>.json schreibt und lokal committet.
 *
 * Sicherheit:
 *   - lauscht nur auf 127.0.0.1; Anfragen mit fremdem Host-Header (DNS-Rebinding) werden abgewiesen,
 *   - schreibende Anfragen brauchen den Header „X-Kuration: 1“ und eine Origin dieses Servers (CSRF),
 *   - Artikel-IDs werden streng geprüft, Pfade nur innerhalb von data/kuration/,
 *   - git wird ohne Shell aufgerufen; es wird NIE gepusht.
 * Auf GitHub Pages gibt es diese Endpunkte nicht – dort bleibt der Editor ausgeschaltet.
 */
import { createServer } from "node:http";
import { readFile, writeFile, mkdir, stat } from "node:fs/promises";
import { execFile } from "node:child_process";
import { extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { buildData } from "../js/data.js";
import { validateFile, fromAnnotation, autoMarks, diffMarks, emptyFile } from "../js/curate/marks.js";

const ROOT = resolve(fileURLToPath(import.meta.url), "../..");
const PORT = Number(process.argv[2]) || 8000;
const PROTECTED = ["main", "master"];
const GENERATED = ["data/transcriptions.json", "data/articles.json"];
const ID_RE = /^(lr-prolog|lr-(i|ii|iii)-\d{1,2}|lehnrecht-\d{1,2})$/;
const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8", ".jsonld": "application/ld+json; charset=utf-8",
  ".ttl": "text/turtle; charset=utf-8", ".md": "text/markdown; charset=utf-8", ".yaml": "text/yaml; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".bin": "application/octet-stream", ".wasm": "application/wasm",
};

export function git(args, cwd = ROOT) {
  return new Promise((res, rej) =>
    execFile("git", args, { cwd, encoding: "utf8", windowsHide: true }, (err, stdout, stderr) => (err ? rej(new Error((stderr || err.message).trim())) : res(stdout.trim())))
  );
}

async function appData() {
  const F = { articles: "data/articles.json", transcriptions: "data/transcriptions.json", pages: "data/manuscript-pages.json", themes: "data/themes.json", synonyms: "data/synonyms.json", projectAnnotations: "data/project-annotations.json", lineRegions: "data/line-regions.json", lineRegionOverrides: "data/line-region-overrides.json" };
  const raw = {};
  for (const [k, f] of Object.entries(F)) raw[k] = JSON.parse(await readFile(join(ROOT, f), "utf8"));
  return buildData(raw);
}

const kurPath = (id) => join(ROOT, "data", "kuration", `${id}.json`);
const rel = (id) => `data/kuration/${id}.json`;

async function readKur(id, cwd = ROOT) {
  try {
    return JSON.parse(await readFile(join(cwd, rel(id)), "utf8"));
  } catch {
    return null;
  }
}

/** Markierungen eines Artikels laut Datei, ergänzt um automatische für nicht kuratierte §§. */
function marksOf(file, data, id) {
  const out = [];
  for (const t of data.sectionsByArticle.get(id) || []) {
    if (file?.paragraphen?.[t.sectionId]?.kuratiert) out.push(...file.items.filter((a) => a.paragraph === t.sectionId).map(fromAnnotation));
    else out.push(...autoMarks(data, t));
  }
  return out;
}

const seitenDiff = (a, b) => {
  const out = [];
  const keys = new Set([...Object.keys(a?.paragraphen || {}), ...Object.keys(b?.paragraphen || {})]);
  for (const k of keys) {
    const x = JSON.stringify(a?.paragraphen?.[k]?.seiten || null);
    const y = JSON.stringify(b?.paragraphen?.[k]?.seiten || null);
    if (x !== y) out.push({ paragraph: k, vorher: a?.paragraphen?.[k]?.seiten || null, nachher: b?.paragraphen?.[k]?.seiten || null });
  }
  return out;
};
const textRegionsDiff = (a, b) => {
  const out = [];
  const keys = new Set([...Object.keys(a?.paragraphen || {}), ...Object.keys(b?.paragraphen || {})]);
  for (const paragraph of keys) {
    const vorher = a?.paragraphen?.[paragraph]?.textRegions || null;
    const nachher = b?.paragraphen?.[paragraph]?.textRegions || null;
    if (JSON.stringify(vorher) !== JSON.stringify(nachher)) out.push({ paragraph, vorher, nachher });
  }
  return out;
};
const slim = (m) => ({ id: m.id, paragraph: m.sectionId, seite: m.page, satz: m.satz, xywh: `${m.x},${m.y},${m.w},${m.h}`, provenienz: m.provenienz });

/** Commit einer Kurationsdatei; auf main/master zuerst Branch kuration/<datum>. Nie pushen. */
export async function commitKuration(id, { cwd = ROOT, date = new Date(), data = null } = {}) {
  let branch = await git(["rev-parse", "--abbrev-ref", "HEAD"], cwd);
  let switched = null;
  if (PROTECTED.includes(branch)) {
    const target = `kuration/${date.toISOString().slice(0, 10)}`;
    const exists = await git(["rev-parse", "--verify", "--quiet", `refs/heads/${target}`], cwd).then(() => true, () => false);
    await git(exists ? ["switch", target] : ["switch", "-c", target], cwd);
    switched = { von: branch, nach: target };
    branch = target;
  }
  const before = await git(["show", `HEAD:${rel(id)}`], cwd).then(JSON.parse, () => null);
  const now = JSON.parse(await readFile(join(cwd, rel(id)), "utf8"));
  // gezählt gegenüber dem letzten Commit; ohne frühere Datei gegenüber den automatischen Markierungen
  const n = data
    ? diffMarks(marksOf(before, data, id), marksOf(now, data, id)).anzahl
    : diffMarks((before?.items || []).map(fromAnnotation), now.items.map(fromAnnotation)).anzahl;
  const nSeiten = seitenDiff(before, now).length;
  const nTextRegions = textRegionsDiff(before, now).reduce((sum, x) => sum + Math.max(x.vorher?.length || 0, x.nachher?.length || 0), 0);
  // Kurationsdatei + die daraus erzeugten Daten der Artikelansicht (nur wenn geändert)
  const exists = (f) => stat(join(cwd, f)).then(() => true, () => false);
  const paths = [rel(id), ...(await Promise.all(GENERATED.map(async (f) => ((await exists(f)) ? f : null)))).filter(Boolean)];
  await git(["add", "--", ...paths], cwd);
  const staged = (await git(["diff", "--cached", "--name-only", "--", ...paths], cwd)).split("\n").filter(Boolean);
  if (!staged.includes(rel(id))) return { branch, switched, commit: null, hinweis: "Keine Änderungen gegenüber dem letzten Commit." };
  const message = `Kuration: ${id} – ${n} Markierung${n === 1 ? "" : "en"} angepasst${nTextRegions ? `, ${nTextRegions} Zeichenbereich${nTextRegions === 1 ? "" : "e"}` : ""}${nSeiten ? `, ${nSeiten} Seitenzuordnung${nSeiten === 1 ? "" : "en"}` : ""}`;
  await git(["commit", "-m", message, "--", ...staged], cwd);
  const hash = await git(["rev-parse", "--short", "HEAD"], cwd);
  return { branch, switched, commit: hash, message, dateien: staged };
}

async function api(req, res, url) {
  const send = (code, obj) => {
    res.writeHead(code, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
    res.end(JSON.stringify(obj));
  };
  const parts = url.pathname.split("/").filter(Boolean); // ["__kuration", action, id?]
  const [, action, id] = parts;
  if (req.method !== "GET") {
    const origin = req.headers.origin;
    if (req.headers["x-kuration"] !== "1" || (origin && !/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin))) return send(403, { fehler: "Nicht erlaubt" });
  }
  if (action === "status") {
    const [user, branch] = await Promise.all([git(["config", "user.name"]).catch(() => ""), git(["rev-parse", "--abbrev-ref", "HEAD"]).catch(() => "")]);
    return send(200, { ok: true, user, branch, geschuetzt: PROTECTED.includes(branch) });
  }
  if (!id || !ID_RE.test(id)) return send(400, { fehler: "ungültige Artikel-ID" });
  if (action === "datei" && req.method === "GET") return send(200, { datei: (await readKur(id)) || emptyFile(id), vorhanden: !!(await readKur(id)) });
  if (action === "datei" && req.method === "POST") {
    let body = "";
    for await (const c of req) {
      body += c;
      if (body.length > 5e6) return send(413, { fehler: "zu groß" });
    }
    const file = JSON.parse(body).datei;
    const data = await appData();
    const { fehler, warnungen } = validateFile(file, data);
    if (fehler.length) return send(422, { fehler, warnungen });
    const prev = await readKur(id);
    const base = marksOf(prev, data, id);
    const next = marksOf(file, data, id);
    const d = diffMarks(base, next);
    const textRegions = textRegionsDiff(prev, file);
    await mkdir(join(ROOT, "data", "kuration"), { recursive: true });
    await writeFile(kurPath(id), JSON.stringify(file, null, 1) + "\n", "utf8");
    // Artikelansicht aktualisieren (Kuration → transcriptions.json); die automatischen Daten bleiben erhalten
    await new Promise((res, rej) => execFile(process.execPath, ["scripts/build-data.mjs"], { cwd: ROOT, windowsHide: true }, (e, so, se) => (e ? rej(new Error(se || e.message)) : res(so))));
    const gitDiff = await git(["diff", "--stat", "--", rel(id)]).catch(() => "");
    return send(200, {
      ok: true,
      pfad: rel(id),
      warnungen,
      diff: {
        geaendert: d.geaendert.map((x) => ({ vorher: slim(x.vorher), nachher: slim(x.nachher), felder: x.felder })),
        neu: d.neu.map(slim),
        geloescht: d.geloescht.map(slim),
        seiten: seitenDiff(prev, file),
        textRegions,
        anzahl: d.anzahl,
      },
      gitDiff: gitDiff || "(neue, noch nicht versionierte Datei)",
    });
  }
  if (action === "commit" && req.method === "POST") {
    try {
      return send(200, { ok: true, ...(await commitKuration(id, { data: await appData() })) });
    } catch (e) {
      return send(500, { fehler: e.message });
    }
  }
  return send(404, { fehler: "unbekannter Endpunkt" });
}

const server = createServer(async (req, res) => {
  try {
    // DNS-Rebinding: nur localhost/127.0.0.1 als Host
    if (!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(req.headers.host || "")) {
      res.writeHead(403).end("Host nicht erlaubt");
      return;
    }
    const url = new URL(req.url, `http://${req.headers.host}`);
    if (url.pathname.startsWith("/__kuration/")) return await api(req, res, url);
    let p = decodeURIComponent(url.pathname);
    if (p.endsWith("/")) p += "index.html";
    const file = resolve(join(ROOT, p));
    if (!file.startsWith(ROOT + sep) || !(await stat(file)).isFile()) throw 0;
    res.writeHead(200, { "content-type": TYPES[extname(file).toLowerCase()] || "application/octet-stream", "cache-control": "no-cache" });
    res.end(await readFile(file));
  } catch (e) {
    if (!res.headersSent) res.writeHead(e === 0 || e?.code === "ENOENT" ? 404 : 500, { "content-type": "text/plain; charset=utf-8" }).end(e === 0 || e?.code === "ENOENT" ? "nicht gefunden" : String(e?.message || e));
  }
});

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  server.listen(PORT, "127.0.0.1", () => {
    console.log(`SachsenspiegelLab (Dev, Kuration aktiv): http://localhost:${PORT}/`);
    console.log(`Kurationsmodus: Artikel öffnen und „✎ Kurieren“ einschalten, z. B. http://localhost:${PORT}/#article/lr-i-1?kuration=1`);
  });
}

