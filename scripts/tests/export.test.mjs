import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildData } from "../../js/data.js";
import { exportSection, exportArticle, exportAll } from "../../js/export.js";

const ROOT = resolve(fileURLToPath(import.meta.url), "../../..");
const FILES = {
  articles: "data/articles.json",
  transcriptions: "data/transcriptions.json",
  pages: "data/manuscript-pages.json",
  themes: "data/themes.json",
  synonyms: "data/synonyms.json",
  projectAnnotations: "data/project-annotations.json",
  lineRegions: "data/line-regions.json",
  lineRegionOverrides: "data/line-region-overrides.json",
};
const raw = {};
for (const [key, file] of Object.entries(FILES)) raw[key] = JSON.parse(await readFile(join(ROOT, file), "utf8"));
const data = buildData(raw);

test("Paragraph-Export übernimmt den Editionstext wörtlich", () => {
  const t = data.sectionsByArticle.get("lr-i-2")[1];
  const f = exportSection(data, t.sectionId, "original");
  assert.equal(f.filename, `sachsenspiegel_lr-i-2_${t.section}.txt`);
  assert.ok(f.text.includes(t.plainText));
  assert.ok(!f.text.includes(t.translation));
  assert.match(f.text, /Lübben 1879/);
});

test("Artikel-Export enthält alle Paragraphen; Modus steuert Inhalt und Dateiname", () => {
  const secs = data.sectionsByArticle.get("lr-i-2");
  const both = exportArticle(data, "lr-i-2", "both");
  assert.equal(both.filename, "sachsenspiegel_lr-i-2_original-und-uebertragung.txt");
  for (const t of secs) {
    assert.ok(both.text.includes(t.plainText));
    assert.ok(both.text.includes(t.translation));
  }
  const tr = exportArticle(data, "lr-i-2", "translation");
  assert.ok(secs.every((t) => !tr.text.includes(t.plainText)));
});

test("Gesamtexport enthält jeden Paragraphen in Lesereihenfolge", () => {
  const f = exportAll(data, "original");
  assert.equal(f.filename, "sachsenspiegel_gesamt.txt");
  let pos = -1;
  for (const a of data.articles) {
    for (const t of data.sectionsByArticle.get(a.id) || []) {
      const at = f.text.indexOf(t.plainText, pos + 1);
      assert.ok(at > pos, `${t.sectionId} fehlt oder steht außer der Reihe`);
      pos = at;
    }
  }
  assert.match(f.text, /Landrecht I 26/); // fehlender Artikel bleibt als Hinweis erhalten
});

test("Unbekannte IDs liefern null statt einer leeren Datei", () => {
  assert.equal(exportSection(data, "gibt-es-nicht", "original"), null);
  assert.equal(exportArticle(data, "gibt-es-nicht", "original"), null);
});
