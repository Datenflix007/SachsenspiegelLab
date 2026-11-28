#!/usr/bin/env node
/**
 * run-cq.mjs – führt alle Competency Questions (data/cq.yaml) per SPARQL gegen build/graph.ttl aus
 * (Oxigraph), vergleicht mit den erwarteten Artikeln und schreibt build/cq-report.json und build/cq-report.md.
 * Exit 1, wenn eine Pilot-CQ abweicht.
 */
import { readFile, writeFile } from "node:fs/promises";
import oxigraph from "oxigraph";
import * as yaml from "js-yaml";
import { p, BASE, SSP, zitierform } from "./lib.mjs";

const PREFIX = `PREFIX ssp: <${SSP}>
PREFIX id: <${BASE}>
PREFIX rolle: <${BASE}rolle/>
PREFIX begriff: <${BASE}begriff/>
PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
`;

const cqs = yaml.load(await readFile(p("data/cq.yaml"), "utf8"));
const store = new oxigraph.Store();
store.load(await readFile(p("build/graph.ttl"), "utf8"), { format: "text/turtle" });

const results = [];
let failed = 0;
for (const cq of cqs) {
  if (cq.im_pilot === false || cq.nur_suche) {
    results.push({ id: cq.id, frage: cq.frage, status: cq.nur_suche ? "nur Suche" : "übersprungen" });
    continue;
  }
  let got = [];
  let error = null;
  try {
    const rows = store.query(PREFIX + cq.sparql);
    got = [...new Set(rows.map((r) => r.get("artikel")?.value?.replace(BASE, "")).filter(Boolean))].sort();
  } catch (e) {
    error = e.message;
  }
  const want = [...(cq.erwartet || [])].sort();
  const ok = !error && JSON.stringify(got) === JSON.stringify(want);
  if (!ok) failed++;
  results.push({ id: cq.id, frage: cq.frage, kategorie: cq.kategorie, erwartet: want, ergebnis: got, status: ok ? "ok" : "abweichung", ...(error ? { fehler: error } : {}) });
}

const zit = (id) => {
  try {
    return zitierform(id);
  } catch {
    return id;
  }
};
const report = { anzahl: results.filter((r) => r.status === "ok" || r.status === "abweichung").length, ok: results.filter((r) => r.status === "ok").length, abweichungen: failed, ergebnisse: results };
await writeFile(p("build/cq-report.json"), JSON.stringify(report, null, 2) + "\n");
const md = [
  "# Competency Questions – Ergebnis",
  "",
  `${report.ok} von ${report.anzahl} CQs liefern genau die erwarteten Artikel (SPARQL auf build/graph.ttl, Oxigraph).`,
  "",
  "| ID | Frage | erwartet | Ergebnis | Status |",
  "|---|---|---|---|---|",
  ...results.map((r) => `| ${r.id} | ${r.frage} | ${(r.erwartet || []).map(zit).join(", ") || "–"} | ${(r.ergebnis || []).map(zit).join(", ") || "–"} | ${r.status} |`),
  "",
].join("\n");
await writeFile(p("build/cq-report.md"), md);

for (const r of results) console.log(`${r.status === "ok" ? "✓" : r.status === "abweichung" ? "✗" : "·"} ${r.id} ${r.frage}${r.status === "abweichung" ? `  erwartet ${JSON.stringify(r.erwartet)}, erhalten ${JSON.stringify(r.ergebnis)}${r.fehler ? " – " + r.fehler : ""}` : ""}`);
console.log(`\n${report.ok}/${report.anzahl} ok`);
if (failed) process.exit(1);
