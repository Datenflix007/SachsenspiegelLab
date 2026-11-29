import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildData } from "../../js/data.js";
import { toHtml } from "../../js/util.js";
import { renderContext } from "../../js/views/context.js";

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

test("Kontextansicht erklärt die Modelle und staffelt die Heerschildstufen", () => {
  const markup = toHtml(renderContext({ data: buildData(raw) }).html);
  const levels = [...markup.matchAll(/class="ladder__row" style="--level:(\d+);--tier-hue:\d+"/g)].map((match) => Number(match[1]));
  const heerschild = markup.slice(markup.indexOf('<section class="diagram" id="heerschild"'), markup.indexOf('<section class="diagram" id="grenzen"'));

  assert.match(markup, /verschiedene rechtliche Blickwinkel/);
  assert.match(markup, /Hecks Deutungsmodell ist eine spätere Forschungsperspektive/);
  assert.match(markup, /Spielraum zum Weiterverleihen/);
  assert.deepEqual(levels, [0, 1, 2, 3, 4, 5, 6]);
  assert.equal((markup.match(/data-shield-choice="/g) || []).length, 7);
  assert.equal((heerschild.match(/data-ladder-field="grant"/g) || []).length, 7);
  assert.equal((heerschild.match(/data-ladder-field="return"/g) || []).length, 7);
  assert.equal((heerschild.match(/data-ladder-field="benefit"/g) || []).length, 7);
  assert.match(heerschild, /Lehnsherr erhält/);
  assert.match(heerschild, /Belehnter erhält/);
  assert.match(heerschild, /Keine allgemeine Lehensrente/);
  assert.match(heerschild, /<table class="ladder-table">/);
  assert.equal((heerschild.match(/<table/g) || []).length, 1);
  assert.doesNotMatch(heerschild, /ladder-table__icon|ladder__note/);
  assert.match(markup, /Bürgerrecht, Rat und Zunft/);
  assert.match(markup, /model-flow__arrow/);
  assert.match(markup, /<details class="radar-details">/);
  assert.match(markup, /ordinale, redaktionelle Einschätzung/);
});
