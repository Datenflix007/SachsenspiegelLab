#!/usr/bin/env node
/**
 * validate.mjs – prüft alle data/articles/*.jsonld und data/concepts.jsonld.
 *
 *  1. JSON-Schema (data/schema/*.schema.json)
 *  2. Zusatzprüfungen (Wortlaut-Anker, OCR-Hinweise, Zitierform, Status, Konzeptbezüge, geprüfte Felder)
 *  3. SHACL (data/shapes.ttl) auf dem Gesamtgraphen inkl. abgeleiteter Tripel
 *
 * Exit-Code 1 bei Fehlern (Warnungen brechen nicht ab).
 * Aufruf: node scripts/kg/validate.mjs   (Umgebungsvariable BASE_REF=origin/main für den Vergleich geprüfter Felder)
 */
import { readFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import N3 from "n3";
import SHACLValidator from "rdf-validate-shacl";
import { p, readJson, loadArticles, loadConcepts, applyHints, zitierform, ROOT } from "./lib.mjs";
import { buildStore } from "./graph.mjs";

const errors = [];
const warnings = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

// ---------- 1. JSON-Schema ----------
const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
const artSchema = await readJson("data/schema/article.schema.json");
const conSchema = await readJson("data/schema/concepts.schema.json");
ajv.addSchema(artSchema, "article.schema.json");
const validateArticle = ajv.getSchema("article.schema.json");
const validateConcepts = ajv.compile(conSchema);

const articles = await loadArticles();
const concepts = await loadConcepts();
if (!validateConcepts(concepts)) for (const e of validateConcepts.errors) err("data/concepts.jsonld", `${e.instancePath} ${e.message}`);
for (const { file, doc } of articles) {
  if (!validateArticle(doc)) for (const e of validateArticle.errors) err(file, `${e.instancePath} ${e.message}${e.params?.allowedValues ? " " + JSON.stringify(e.params.allowedValues) : ""}`);
}

// ---------- 2. Zusatzprüfungen ----------
const conceptIds = new Set(concepts.konzepte.map((c) => c.id));
const seen = new Set();
for (const c of concepts.konzepte) {
  if (seen.has(c.id)) err("concepts", `doppelte ID ${c.id}`);
  seen.add(c.id);
  for (const b of c.broader || []) if (!conceptIds.has(b)) err("concepts", `${c.id}: broader ${b} unbekannt`);
  if ((c.id.startsWith("rolle:") ? "Rolle" : "Rechtsbegriff") !== c.typ) err("concepts", `${c.id}: typ passt nicht zum Präfix`);
}
const allArticleIds = new Set((await readJson("data/articles.json")).articles.map((a) => a.id));
const migrated = new Set(articles.map((a) => a.doc.id));
const provs = (doc) => {
  const out = [doc.titel_modern.provenienz, doc.beschreibung_modern.provenienz, doc.begriffe.provenienz, doc.rollen.provenienz];
  if (doc.ueberschrift_original) out.push(doc.ueberschrift_original.provenienz);
  for (const q of doc.querverweise) out.push(q.provenienz);
  for (const par of doc.paragraphen) {
    out.push(par.text_original.provenienz, par.uebersetzung_frei.provenienz);
    if (par.kapitel_oldenburg) out.push(par.kapitel_oldenburg.provenienz);
    for (const h of par.ocr_hinweise) out.push(h.provenienz);
    for (const r of par.rechtssaetze) out.push(r.provenienz);
  }
  return out;
};

for (const { file, doc } of articles) {
  if (!doc.id || !doc.paragraphen) continue;
  if (!file.endsWith(`/${doc.id}.jsonld`)) err(file, `Dateiname passt nicht zur ID ${doc.id}`);
  try {
    if (doc.zitierform !== zitierform(doc.id)) err(file, `zitierform „${doc.zitierform}“ ≠ „${zitierform(doc.id)}“`);
  } catch (e) {
    err(file, e.message);
  }
  const expected = provs(doc).every((x) => x === "quelle" || x === "geprüft") ? "geprüft" : "ki-entwurf";
  if (doc.status !== expected) err(file, `status „${doc.status}“, erwartet „${expected}“ (aggregiert aus den Feldern)`);
  for (const r of [...doc.rollen.ids, ...doc.begriffe.ids]) if (!conceptIds.has(r)) err(file, `Konzept ${r} fehlt in concepts.jsonld`);
  for (const q of doc.querverweise) {
    const target = q.ziel.replace(/-s\d+$/, "");
    if (!allArticleIds.has(target)) err(file, `Querverweis auf unbekannten Artikel ${q.ziel}`);
    else if (!migrated.has(target)) warn(file, `Querverweis auf noch nicht migrierten Artikel ${q.ziel}`);
    if (target === doc.id) err(file, "Querverweis auf sich selbst");
  }
  const nrs = new Set();
  for (const par of doc.paragraphen) {
    const where = `${file} ${par.zitierform}`;
    if (par.id !== `${doc.id}-s${par.nr}`) err(where, `ID ${par.id} ≠ ${doc.id}-s${par.nr}`);
    if (par.zitierform !== zitierform(doc.id, par.nr)) err(where, `zitierform ≠ ${zitierform(doc.id, par.nr)}`);
    if (nrs.has(par.nr)) err(where, "doppelte §-Nummer");
    nrs.add(par.nr);
    for (const h of par.ocr_hinweise) if (!par.text_ocr.includes(h.ocr)) err(where, `OCR-Hinweis „${h.ocr}“ kommt in text_ocr nicht vor`);
    const rebuilt = applyHints(par.text_ocr, par.ocr_hinweise);
    if (rebuilt !== par.text_original.text) err(where, "text_original ergibt sich nicht aus text_ocr + Korrekturen (Hinweise art=korrigiert/apparat)");
    const changes = par.ocr_hinweise.some((h) => h.art === "korrigiert" || h.art === "apparat");
    if (!changes && par.text_original.provenienz === "ki-entwurf") warn(where, "text_original ohne Korrekturen sollte Provenienz „quelle“ haben");
    if (changes && par.text_original.provenienz === "quelle") err(where, "text_original enthält Korrekturen, Provenienz darf nicht „quelle“ sein");
    if (/zu prüfen/i.test(JSON.stringify(par.ocr_hinweise))) warn(where, "OCR-Hinweise mit Vermerk „zu prüfen“");
    if (!par.luebben) warn(where, "keine Fundstelle bei Lübben");
    const rids = new Set();
    for (const r of par.rechtssaetze) {
      const rw = `${where} ${r.id}`;
      if (!r.id.startsWith(par.id + "-r")) err(rw, "ID passt nicht zum Paragraphen");
      if (rids.has(r.id)) err(rw, "doppelte ID");
      rids.add(r.id);
      if (r.beleg !== `${doc.id} § ${par.nr}`) err(rw, `beleg „${r.beleg}“ ≠ „${doc.id} § ${par.nr}“`);
      if (!par.text_original.text.includes(r.wortlaut)) err(rw, `wortlaut „${r.wortlaut}“ steht nicht im Originaltext`);
      for (const x of [r.adressat, r.objekt_rolle, ...(r.begriffe || [])].filter(Boolean)) if (!conceptIds.has(x)) err(rw, `Konzept ${x} fehlt in concepts.jsonld`);
    }
  }
}

// geprüfte Felder: Änderung nur mit neuem Prüfdatum
const baseRef = process.env.BASE_REF || "HEAD";
const geprueft = (doc) => {
  const m = new Map();
  const visit = (o, path) => {
    if (Array.isArray(o)) return o.forEach((x, i) => visit(x, `${path}[${x?.id ?? i}]`));
    if (o && typeof o === "object") {
      if (o.provenienz === "geprüft") m.set(path, { val: JSON.stringify({ ...o, geprueft_am: undefined }), am: o.geprueft_am });
      for (const [k, v] of Object.entries(o)) visit(v, `${path}.${k}`);
    }
  };
  visit(doc, "");
  return m;
};
for (const { file, doc } of articles) {
  let old;
  try {
    old = JSON.parse(execFileSync("git", ["show", `${baseRef}:${file}`], { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }));
  } catch {
    continue; // neue Datei
  }
  const now = geprueft(doc);
  for (const [path, o] of geprueft(old)) {
    const n = now.get(path);
    if (n && n.val !== o.val && n.am === o.am) err(file, `geprüftes Feld ${path} wurde geändert, ohne geprueft_am zu aktualisieren`);
  }
}

// ---------- 3. SHACL ----------
let shaclInfo = "";
if (!errors.length) {
  const { store } = await buildStore({ withOntology: false });
  const shapesTtl = await readFile(p("data/shapes.ttl"), "utf8");
  const shapes = new N3.Store(new N3.Parser({ format: "Turtle" }).parse(shapesTtl));
  const validator = new SHACLValidator(shapes);
  const report = await validator.validate(store);
  for (const r of report.results) {
    const sev = r.severity?.value?.split("#")[1];
    const msg = `${r.focusNode?.value} ${r.path?.value?.split("#")[1] || ""}: ${r.message.map((m) => m.value).join("; ") || r.sourceConstraintComponent?.value?.split("#")[1]}`;
    if (sev === "Violation") err("SHACL", msg);
    else warn("SHACL", msg);
  }
  shaclInfo = ` · SHACL: ${store.size} Tripel geprüft`;
}

console.log(`Geprüft: ${articles.length} Artikel, ${concepts.konzepte.length} Konzepte${shaclInfo}`);
if (warnings.length) {
  // gleichartige Warnungen zusammenfassen (z. B. viele Basisartikel ohne Fundstelle)
  const groups = new Map();
  for (const w of new Set(warnings)) {
    const k = w.replace(/^.*?(?:§ \d+|jsonld): /, "").replace(/„[^“]*“/g, "„…“").replace(/\d+/g, "#");
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(w);
  }
  const lines = [...groups.values()].map((ws) => (ws.length > 3 ? `${ws[0]}  (+ ${ws.length - 1} gleichartige)` : ws.join("\n  ")));
  console.log(`\nWarnungen (${warnings.length}):\n  ` + lines.join("\n  "));
}
if (errors.length) {
  console.error(`\nFEHLER (${errors.length}):\n  ` + errors.join("\n  "));
  process.exit(1);
}
console.log("OK");
