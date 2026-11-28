#!/usr/bin/env node
/**
 * validate-kuration.mjs – prüft data/kuration/*.json (W3C Web Annotations der Handschriften-Markierungen):
 *   - Format (AnnotationPage, Annotation, FragmentSelector xywh), Provenienz, Canvas, Bildgröße
 *   - Markierungen liegen innerhalb des Bildes, verweisen auf existierende Paragraphen und Sätze
 *   - build-data ist gelaufen: kuratierte Paragraphen tragen ihre Markierungen in data/transcriptions.json
 * Exit 1 bei Fehlern.
 */
import { readFile, readdir } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildData } from "../js/data.js";
import { validateFile } from "../js/curate/marks.js";

const ROOT = resolve(fileURLToPath(import.meta.url), "../..");
const read = async (f) => JSON.parse(await readFile(join(ROOT, f), "utf8"));
const F = { articles: "data/articles.json", transcriptions: "data/transcriptions.json", pages: "data/manuscript-pages.json", themes: "data/themes.json", synonyms: "data/synonyms.json", projectAnnotations: "data/project-annotations.json", lineRegions: "data/line-regions.json", lineRegionOverrides: "data/line-region-overrides.json" };
const raw = {};
for (const [k, f] of Object.entries(F)) raw[k] = await read(f);
const data = buildData(raw);

const files = (await readdir(join(ROOT, "data/kuration")).catch(() => [])).filter((f) => f.endsWith(".json"));
let fehler = 0;
let marks = 0;
for (const f of files) {
  const file = await read(`data/kuration/${f}`);
  const where = `data/kuration/${f}`;
  if (f !== `${file.artikel}.json`) {
    console.error(`✗ ${where}: Dateiname passt nicht zu artikel „${file.artikel}“`);
    fehler++;
  }
  const r = validateFile(file, data);
  for (const w of r.warnungen) console.warn(`! ${where}: ${w}`);
  for (const e of r.fehler) console.error(`✗ ${where}: ${e}`);
  fehler += r.fehler.length;
  // build-data aktuell?
  for (const [sid, p] of Object.entries(file.paragraphen || {})) {
    const t = data.sectionById.get(sid);
    const n = file.items.filter((a) => a.paragraph === sid).length;
    if (p.kuratiert && t?.curation?.marks?.length !== n) {
      console.error(`✗ ${where}: ${sid} ist kuratiert (${n} Markierungen), data/transcriptions.json hat ${t?.curation?.marks?.length ?? 0} – bitte \`npm run build:data\` ausführen`);
      fehler++;
    }
    if (p.seiten && JSON.stringify(t?.pages) !== JSON.stringify(p.seiten.werte)) {
      console.error(`✗ ${where}: Seitenzuordnung von ${sid} nicht übernommen – bitte \`npm run build:data\` ausführen`);
      fehler++;
    }
    if (Array.isArray(p.textRegions) && JSON.stringify(t?.textRegions) !== JSON.stringify(p.textRegions)) {
      console.error(`✗ ${where}: Zeichenbereiche von ${sid} nicht übernommen – bitte \`npm run build:data\` ausführen`);
      fehler++;
    }
  }
  marks += file.items.length;
}
console.log(`Kuration: ${files.length} Datei(en), ${marks} Markierungen${fehler ? `, ${fehler} Fehler` : " – OK"}`);
if (fehler) process.exit(1);
