#!/usr/bin/env node
/**
 * add-concepts.mjs – ergänzt data/concepts.jsonld um neue Rollen/Begriffe aus einer JSON-Liste
 * (vorhandene IDs werden nicht überschrieben). Ein Konzept je Zeile bleibt erhalten.
 *
 *   node scripts/kg/add-concepts.mjs <neue-konzepte.json>
 *   Format: [{ "id": "rolle:sohn", "label": "Sohn", "alt": ["…"], "orig": ["sone"], "def": "…", "broader": ["rolle:kind"], "related": [], "drw": null }]
 */
import { readFile, writeFile } from "node:fs/promises";
import { p } from "./lib.mjs";

const neu = JSON.parse(await readFile(p(process.argv[2]), "utf8"));
const file = JSON.parse(await readFile(p("data/concepts.jsonld"), "utf8"));
const have = new Set(file.konzepte.map((c) => c.id));
let n = 0;
for (const c of neu) {
  if (have.has(c.id)) continue;
  const rolle = c.id.startsWith("rolle:");
  file.konzepte.push({
    id: c.id,
    typ: rolle ? "Rolle" : "Rechtsbegriff",
    schema: rolle ? "ssp:Rollen" : "ssp:Rechtsbegriffe",
    label: c.label,
    ...(c.alt?.length ? { alt_labels: c.alt } : {}),
    ...(c.orig?.length ? { formen_original: c.orig } : {}),
    definition: { text: c.def, provenienz: "ki-entwurf" },
    ...(c.broader?.length ? { broader: c.broader } : {}),
    ...(c.related?.length ? { related: c.related } : {}),
    ...(c.drw ? { drw: c.drw } : {}),
    provenienz: "ki-entwurf",
  });
  have.add(c.id);
  n++;
}
const lines = file.konzepte.map((c) => "    " + JSON.stringify(c));
const out = `{\n  "@context": "context.jsonld",\n  "_info": ${JSON.stringify(file._info)},\n  "konzepte": [\n${lines.join(",\n")}\n  ]\n}\n`;
await writeFile(p("data/concepts.jsonld"), out, "utf8");
console.log(`${n} neue Konzepte (gesamt ${file.konzepte.length})`);
