#!/usr/bin/env node
/**
 * build.mjs – erzeugt den vorgebauten Wissensgraphen und den Suchindex für die Seite.
 *
 *   build/graph.ttl         Gesamtgraph (Ontologie + Artikel + Konzepte + abgeleitete Tripel)
 *   build/graph.jsonld      Artikel und Konzepte als JSON-LD (@graph, mit eingebettetem Kontext)
 *   build/kg.json           kompakte Daten für die App (Artikel, Konzepte)
 *   build/search-index.json Chunks (Paragraphen, Rechtssätze) mit Text, Tags und Lexik
 *   build/embeddings.bin    Int8-Vektoren je Chunk (Reihenfolge = search-index.json)
 *   build/manifest.json     Version, Prüfsummen, Embedding-Modell
 *
 * Embeddings: Xenova/multilingual-e5-small (q8) über transformers.js – dasselbe Modell und dieselbe
 * Quantisierung lädt die Fragen-Seite im Browser. Ein Cache (.cache/emb-cache.json) vermeidet Neuberechnung.
 *
 * Aufruf: node scripts/kg/build.mjs [--check]
 *   --check: baut in ein temporäres Verzeichnis und vergleicht mit build/ (Embeddings mit Toleranz);
 *            Exit 1, wenn build/ nicht zum Datenstand passt.
 */
import { readFile, writeFile, mkdir, mkdtemp } from "node:fs/promises";
import { createHash } from "node:crypto";
import { tmpdir } from "node:os";
import { join } from "node:path";
import * as yaml from "js-yaml";
import { p, readJson, parseKnowledge } from "./lib.mjs";
import { buildStore, toTurtle, loadContext } from "./graph.mjs";

export const EMBEDDING = {
  model: "Xenova/multilingual-e5-small",
  dtype: "q8",
  pooling: "mean",
  normalize: true,
  dim: 384,
  queryPrefix: "query: ",
  passagePrefix: "passage: ",
  transformersJs: "4.3.2",
  storage: "int8 (round(v*127)), zeilenweise, je Vektor neu normieren",
};
const INDEX_VERSION = 1;
const CHECK = process.argv.includes("--check");
const sha = (buf) => createHash("sha256").update(buf).digest("hex");

const MOD = { darf: "darf", muss: "muss", darf_nicht: "darf nicht", ist: "ist", wird: "wird" };

async function main() {
  const { store, articles, concepts } = await buildStore();
  const ctx = await loadContext();
  const label = new Map(concepts.konzepte.map((c) => [c.id, c.label]));
  const outDir = CHECK ? await mkdtemp(join(tmpdir(), "ssl-build-")) : p("build");
  await mkdir(outDir, { recursive: true });
  const files = {};
  const put = async (name, data) => {
    const buf = typeof data === "string" ? Buffer.from(data, "utf8") : data;
    await writeFile(join(outDir, name), buf);
    files[name] = { sha256: sha(buf), bytes: buf.length };
  };

  // --- Graph ---
  await put("graph.ttl", await toTurtle(store));
  const docs = articles.map(({ doc }) => {
    const { "@context": _c, ...rest } = doc;
    return rest;
  });
  const { "@context": _cc, _info, ...conceptsDoc } = concepts;
  await put("graph.jsonld", JSON.stringify({ "@context": ctx, "@graph": [...docs, ...conceptsDoc.konzepte] }, null, 1) + "\n");

  // --- App-Daten ---
  // Hintergrundwissen aus knowledge.md (je „## Titel“ ein zitierfähiger Abschnitt)
  const wissen = parseKnowledge(await readFile(p("knowledge.md"), "utf8"));
  const kg = {
    version: INDEX_VERSION,
    articles: Object.fromEntries(docs.map((d) => [d.id, d])),
    concepts: concepts.konzepte,
    wissen,
  };
  await put("kg.json", JSON.stringify(kg) + "\n");

  // --- Beispielfragen / Evaluationsset für die Fragen-Seite ---
  const cqs = yaml.load(await readFile(p("data/cq.yaml"), "utf8"));
  await put(
    "cq-questions.json",
    JSON.stringify(cqs.map(({ id, frage, kategorie, erwartet, erwartet_suche, kern, negativ, im_pilot }) => ({ id, frage, kategorie, erwartet: erwartet_suche || erwartet, kern, negativ: !!negativ, im_pilot: im_pilot !== false }))) + "\n"
  );

  // --- Chunks ---
  const chunks = [];
  for (const w of wissen) {
    chunks.push({ id: w.id, typ: "wissen", sectionId: w.id, articleId: null, zitierform: `Wissen: ${w.titel}`, text: `${w.titel}. ${w.text}`, tags: [], roles: [], lex: `${w.titel} ${w.text}` });
  }
  for (const d of docs) {
    for (const par of d.paragraphen) {
      const artTags = [...d.rollen.ids, ...d.begriffe.ids];
      chunks.push({
        id: par.id,
        typ: "paragraph",
        sectionId: par.id,
        articleId: d.id,
        zitierform: par.zitierform,
        text: `${d.titel_modern.text}. ${par.zitierform}: ${par.uebersetzung_frei.text}`,
        tags: [...new Set([...artTags, ...par.rechtssaetze.flatMap((r) => [r.adressat, r.objekt_rolle, ...(r.begriffe || [])].filter(Boolean))])],
        roles: [],
        lex: [d.titel_modern.text, par.uebersetzung_frei.text, par.text_original.text, ...artTags.map((t) => label.get(t))].join(" "),
      });
      for (const r of par.rechtssaetze) {
        const extra = [r.bedingung && `Bedingung: ${r.bedingung}.`, r.ausnahme && `Ausnahme: ${r.ausnahme}.`].filter(Boolean).join(" ");
        const roles = [r.adressat, r.objekt_rolle].filter(Boolean);
        chunks.push({
          id: r.id,
          typ: "rechtssatz",
          sectionId: par.id,
          articleId: d.id,
          zitierform: par.zitierform,
          text: `${r.satz}${extra ? " " + extra : ""} (${par.zitierform}, ${d.titel_modern.text})`,
          tags: [...new Set([...roles, ...(r.begriffe || [])])],
          roles,
          modalitaet: r.modalitaet,
          lex: [r.satz, r.handlung, r.objekt, r.bedingung, r.ausnahme, r.wortlaut, label.get(r.adressat), MOD[r.modalitaet], r.objekt_rolle && label.get(r.objekt_rolle), ...(r.begriffe || []).map((b) => label.get(b))]
            .filter(Boolean)
            .join(" "),
        });
      }
    }
  }
  await put("search-index.json", JSON.stringify({ version: INDEX_VERSION, embedding: EMBEDDING, chunks }) + "\n");

  // --- Embeddings ---
  const cacheFile = p(".cache/emb-cache.json");
  let cache = {};
  try {
    cache = JSON.parse(await readFile(cacheFile, "utf8"));
  } catch {}
  const keyOf = (t) => sha(`${EMBEDDING.model}|${EMBEDDING.dtype}|${EMBEDDING.passagePrefix}${t}`).slice(0, 24);
  const todo = chunks.filter((c) => !cache[keyOf(c.text)]);
  if (todo.length) {
    const { pipeline, env } = await import("@huggingface/transformers");
    env.cacheDir = p(".cache/hf");
    const ex = await pipeline("feature-extraction", EMBEDDING.model, { dtype: EMBEDDING.dtype });
    for (let i = 0; i < todo.length; i += 16) {
      const batch = todo.slice(i, i + 16);
      const out = (await ex(batch.map((c) => EMBEDDING.passagePrefix + c.text), { pooling: EMBEDDING.pooling, normalize: EMBEDDING.normalize })).tolist();
      batch.forEach((c, k) => (cache[keyOf(c.text)] = out[k].map((v) => Math.max(-127, Math.min(127, Math.round(v * 127))))));
    }
    await mkdir(p(".cache"), { recursive: true });
    await writeFile(cacheFile, JSON.stringify(cache));
  }
  const bin = new Int8Array(chunks.length * EMBEDDING.dim);
  chunks.forEach((c, i) => bin.set(cache[keyOf(c.text)], i * EMBEDDING.dim));
  await put("embeddings.bin", Buffer.from(bin.buffer));

  // --- Manifest (ohne Zeitstempel, damit der Build reproduzierbar bleibt) ---
  const nRs = docs.reduce((n, d) => n + d.paragraphen.reduce((m, x) => m + x.rechtssaetze.length, 0), 0);
  const inputs = sha(JSON.stringify(docs) + JSON.stringify(concepts) + JSON.stringify(wissen) + (await readFile(p("data/ontology.ttl"), "utf8")));
  const manifest = {
    name: "SachsenspiegelLab – Wissensgraph",
    version: `${INDEX_VERSION}.${inputs.slice(0, 12)}`,
    quelle: "A. Lübben (Hg.), Der Sachsenspiegel, Landrecht und Lehnrecht, nach dem Oldenburger Codex picturatus von 1336, Oldenburg 1879 (OCR, gemeinfrei)",
    lizenzHinweis: "Editionstext gemeinfrei; Übersetzungen, Rechtssätze und Beschreibungen: KI-Entwürfe des SachsenspiegelLab, sofern nicht als geprüft markiert.",
    counts: { articles: docs.length, paragraphs: docs.reduce((n, d) => n + d.paragraphen.length, 0), rechtssaetze: nRs, concepts: concepts.konzepte.length, chunks: chunks.length, triples: store.size },
    embedding: { ...EMBEDDING, count: chunks.length, file: "embeddings.bin" },
    files,
  };
  await put("manifest.json", JSON.stringify(manifest, null, 2) + "\n");

  if (!CHECK) {
    console.log(`build/: ${manifest.counts.articles} Artikel, ${manifest.counts.paragraphs} §§, ${nRs} Rechtssätze, ${chunks.length} Chunks, ${store.size} Tripel (neu eingebettet: ${todo.length})`);
    return;
  }
  // --- Vergleich ---
  const problems = [];
  const committed = await readJson("build/manifest.json").catch(() => null);
  if (!committed) problems.push("build/manifest.json fehlt");
  else {
    for (const [name, f] of Object.entries(files)) {
      if (name === "manifest.json" || name === "embeddings.bin") continue;
      if (committed.files[name]?.sha256 !== f.sha256) problems.push(`${name} ist nicht aktuell`);
    }
    const a = new Int8Array(await readFile(p("build/embeddings.bin")).then((b) => b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)));
    if (a.length !== bin.length) problems.push("embeddings.bin: falsche Länge");
    else {
      let worst = 1;
      for (let i = 0; i < chunks.length; i++) {
        let d = 0, na = 0, nb = 0;
        for (let j = 0; j < EMBEDDING.dim; j++) {
          const x = a[i * EMBEDDING.dim + j], y = bin[i * EMBEDDING.dim + j];
          d += x * y; na += x * x; nb += y * y;
        }
        worst = Math.min(worst, d / Math.sqrt(na * nb));
      }
      if (worst < 0.995) problems.push(`embeddings.bin weicht ab (min. Kosinus ${worst.toFixed(4)})`);
    }
  }
  if (problems.length) {
    console.error("build/ passt nicht zu den Daten – bitte `npm run build:kg` ausführen und committen:\n  " + problems.join("\n  "));
    process.exit(1);
  }
  console.log("build/ ist aktuell.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
