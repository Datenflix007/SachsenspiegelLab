import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildData } from "../../js/data.js";
import { toHtml } from "../../js/util.js";
import { renderHome } from "../../js/views/home.js";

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
const manifest = JSON.parse(await readFile(join(ROOT, "build/manifest.json"), "utf8"));

test("Startseiten-Kennzahlen stammen aus Artikeln, Handschrift und Graph-Manifest", () => {
  const data = buildData(raw, null, manifest);
  const markup = toHtml(renderHome({ data }));

  assert.match(markup, new RegExp(`<b>${data.articles.length}</b><span>Artikel im Sachsenspiegel`));
  assert.match(markup, new RegExp(`<b>${Math.ceil(data.pages.length / 2)}</b><span>Blätter der Handschrift`));
  assert.match(markup, new RegExp(`<b>${manifest.counts.triples.toLocaleString("de-DE")}</b><span>Datenpunkte im Wissensgraphen`));
  assert.doesNotMatch(markup, /Ein Klick zeigt die zugehörigen Artikel/);
  assert.doesNotMatch(markup, /noch ohne Transkription<\/span>/);
});

test("Graph-Kennzahl bleibt aus, wenn kein Wissensgraph-Manifest verfügbar ist", () => {
  const markup = toHtml(renderHome({ data: buildData(raw) }));
  assert.doesNotMatch(markup, /Datenpunkte im Wissensgraphen/);
});

test("Startseite bietet Export für Gesamttext, jeden Artikel mit Text und jeden Paragraphen", () => {
  const data = buildData(raw);
  const markup = toHtml(renderHome({ data }));
  assert.match(markup, /data-export="all"/);
  const withText = data.articles.filter((a) => (data.sectionsByArticle.get(a.id) || []).length);
  for (const a of withText) assert.ok(markup.includes(`data-export="article" data-id="${a.id}"`), a.id);
  const multi = withText.flatMap((a) => (data.sectionsByArticle.get(a.id).length > 1 ? data.sectionsByArticle.get(a.id) : []));
  for (const t of multi) assert.ok(markup.includes(`data-export="section" data-id="${t.sectionId}"`), t.sectionId);
});
