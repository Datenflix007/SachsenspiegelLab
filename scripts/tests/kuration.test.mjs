// Tests für den Kurationsmodus: Datenmodell, Diff, Validierung, Commit-Ablauf.
import test from "node:test";
import assert from "node:assert/strict";
import { readFile, mkdtemp, mkdir, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildData } from "../../js/data.js";
import { toHtml } from "../../js/util.js";
import { linesForPage } from "../../js/components/lines.js";
import { renderPage } from "../../js/views/manuscript.js";
import { renderArticle } from "../../js/views/article.js";
import { autoMarks, toAnnotation, fromAnnotation, parseFragment, fragment, diffMarks, validateFile, emptyFile, effectiveMarks, sentencesOf } from "../../js/curate/marks.js";
import { curationPageHash } from "../../js/curate/gate.js";
import { commitKuration, git } from "../dev-server.mjs";

const ROOT = resolve(fileURLToPath(import.meta.url), "../../..");
const F = { articles: "data/articles.json", transcriptions: "data/transcriptions.json", pages: "data/manuscript-pages.json", themes: "data/themes.json", synonyms: "data/synonyms.json", projectAnnotations: "data/project-annotations.json", lineRegions: "data/line-regions.json", lineRegionOverrides: "data/line-region-overrides.json" };
const raw = {};
for (const [k, f] of Object.entries(F)) raw[k] = JSON.parse(await readFile(join(ROOT, f), "utf8"));
const data = buildData(raw);
const t = data.sectionById.get("lr-i-1-s1");

test("Kurationsroute verbindet Viewer-Seite und ausgewählten Paragraphen", () => {
  assert.equal(curationPageHash(27, "lr-i-21-s1"), "#page/27?s=lr-i-21-s1&kuration=1");
});

test("Seiten-Viewer enthält den gemeinsamen Kurationsplatz und trennt eigene Annotationen", () => {
  const markup = toHtml(renderPage({ data, params: new URLSearchParams("s=lr-i-21-s1&kuration=1") }, 27).html);
  assert.match(markup, /data-kuration-slot/);
  assert.match(markup, /Eigene Annotationen/);
});

test("Projekt-Anmerkungen erscheinen neben den lokalen Abschnittsnotizen", () => {
  const markup = toHtml(renderArticle({ data }, "lr-i-1", new URLSearchParams()).html);
  assert.match(markup, /Edition und Handschrift getrennt lesen/);
  assert.match(markup, /Projekt-Anmerkung/);
});

test("automatische Markierungen für Ldr. I 1 (Bl. 4r): Bildpixel, je Satz, im Bild", () => {
  const ms = autoMarks(data, t);
  assert.ok(ms.length > 5);
  assert.ok(ms.every((m) => m.page === 15 && m.provenienz === "automatisch"));
  const page = data.pageByNumber.get(15);
  assert.ok(ms.every((m) => Number.isInteger(m.x) && m.x >= 0 && m.x + m.w <= page.width && m.y + m.h <= page.height));
  const n = sentencesOf(t).length;
  assert.deepEqual([...new Set(ms.map((m) => m.satz))].sort(), [...Array(n).keys()]);
});

test("Web Annotation hin und zurück, FragmentSelector xywh", () => {
  const m = autoMarks(data, t)[0];
  const a = toAnnotation({ ...m, provenienz: "kuratiert", creator: "Test" }, data, { sentence: "Zwei Schwerter" });
  assert.equal(a.type, "Annotation");
  assert.equal(a.target.selector.type, "FragmentSelector");
  assert.equal(a.target.selector.value, fragment(m));
  assert.equal(a.target.source.id, data.pageByNumber.get(15).canvasId);
  assert.deepEqual(a.bild, {
    id: data.pageByNumber.get(15).imageServiceUrl,
    width: data.pageByNumber.get(15).width,
    height: data.pageByNumber.get(15).height,
  });
  const back = fromAnnotation(a);
  assert.deepEqual([back.x, back.y, back.w, back.h, back.satz, back.page], [m.x, m.y, m.w, m.h, m.satz, m.page]);
  assert.deepEqual(parseFragment("xywh=pixel:1,2,3,4"), { x: 1, y: 2, w: 3, h: 4 });
  assert.equal(parseFragment("xywh=percent:1,2,3,4"), null);
});

test("LR I 1 uses manually aligned physical manuscript rows", () => {
  const line = data.lineRegions["15"].lines[0];
  assert.deepEqual(line, [0.64632, 0.088333, 0.221424, 0.022201]);
  const page = data.pageByNumber.get(15);
  const marks = autoMarks(data, t).filter((m) => m.page === 15 && m.y === Math.round(line[1] * page.height));
  assert.ok(marks.length > 0);
  assert.ok(marks.every((m) => m.x === Math.round(line[0] * page.width) && m.w === Math.round(line[2] * page.width) && m.h === Math.round(line[3] * page.height)));
});

test("LR I 20 uses the complete checked row sequence on Bl. 9v", () => {
  const rows = data.lineRegions["26"].lines;
  assert.equal(rows.length, 31);
  assert.deepEqual(rows[16], [0.511, 0.462025, 0.381, 0.019778]);
  assert.deepEqual(rows.at(-1), [0.515, 0.807753, 0.363, 0.024525]);
  assert.ok(rows.every(([x, y, w, h]) => x >= 0 && y >= 0 && w > 0 && h > 0 && x + w <= 1 && y + h <= 1));
  assert.ok(rows.every((row, index) => index === 0 || row[1] > rows[index - 1][1]));
});

test("shared manuscript rows are never split into image boxes", () => {
  const line = data.lineRegions["15"].lines[21];
  const shared = linesForPage(data, 15).filter((l) => l.sectionId.startsWith("lr-i-2-") && l.physicalRect[1] === line[1]);
  assert.equal(shared.length, 2);
  assert.ok(shared.every((l) => l.partial));
  assert.ok(shared.every((l) => l.physicalRect[0] === line[0] && l.physicalRect[2] === line[2]));

  const page = data.pageByNumber.get(15);
  const marks = ["lr-i-2-s1", "lr-i-2-s2"].flatMap((sid) =>
    autoMarks(data, data.sectionById.get(sid)).filter((m) => m.page === 15 && m.y === Math.round(line[1] * page.height))
  );
  assert.ok(marks.length >= 2);
  assert.ok(marks.every((m) => m.x === Math.round(line[0] * page.width) && m.w === Math.round(line[2] * page.width)));
});

test("Diff: geändert, neu, gelöscht", () => {
  const a = autoMarks(data, t);
  const b = structuredClone(a);
  b[0].x += 12;
  b.splice(1, 1);
  b.push({ ...a[2], id: "urn:ssl:mark:neu" });
  const d = diffMarks(a, b);
  assert.equal(d.geaendert.length, 1);
  assert.deepEqual(d.geaendert[0].felder, ["x"]);
  assert.equal(d.neu.length, 1);
  assert.equal(d.geloescht.length, 1);
  assert.equal(d.anzahl, 3);
});

function curatedFile(mutate = (ms) => ms) {
  const file = emptyFile("lr-i-1");
  file.paragraphen["lr-i-1-s1"] = { kuratiert: true };
  const ms = mutate(autoMarks(data, t).map((m) => ({ ...m })));
  file.items = ms.map((m) => toAnnotation(m, data));
  return file;
}

test("Validierung: gültige Datei, Vorrang kuratierter Markierungen", () => {
  const file = curatedFile((ms) => ((ms[0].x += 5), (ms[0].provenienz = "kuratiert"), ms));
  assert.deepEqual(validateFile(file, data).fehler, []);
  const eff = effectiveMarks(data, t, file);
  assert.equal(eff.quelle, "kuratiert");
  assert.equal(eff.marks[0].x, autoMarks(data, t)[0].x + 5);
});

test("Validierung: zeichenweise kuratierte Zeilenbereiche", () => {
  const file = emptyFile("lr-i-1");
  const regions = structuredClone(t.textRegions);
  file.paragraphen["lr-i-1-s1"] = { kuratiert: false, textRegions: regions };
  assert.deepEqual(validateFile(file, data).fehler, []);

  const badBounds = structuredClone(file);
  badBounds.paragraphen["lr-i-1-s1"].textRegions[0].to = t.plainText.length + 1;
  assert.ok(validateFile(badBounds, data).fehler.some((e) => /Zeichenbereich/.test(e)));

  const duplicateLine = structuredClone(file);
  duplicateLine.paragraphen["lr-i-1-s1"].textRegions.push({ ...regions[0], from: regions.at(-1).to, to: Math.min(t.plainText.length, regions.at(-1).to + 1) });
  assert.ok(validateFile(duplicateLine, data).fehler.some((e) => /doppelt belegt/.test(e)));
});

test("Validierung: außerhalb des Bildes, unbekannter Satz, fremder Paragraph", () => {
  const out = curatedFile((ms) => {
    const page = data.pageByNumber.get(ms[0].page);
    ms[0].x = page.width - 10;
    ms[0].w = 40;
    return ms;
  });
  assert.ok(validateFile(out, data).fehler.some((e) => /außerhalb des Bildes/.test(e)));
  const satz = curatedFile((ms) => ((ms[0].satz = 99), ms));
  assert.ok(validateFile(satz, data).fehler.some((e) => /Satz 99 existiert nicht/.test(e)));
  const fremd = curatedFile((ms) => ((ms[0].sectionId = "lr-i-2-s1"), ms));
  assert.ok(validateFile(fremd, data).fehler.some((e) => /existiert nicht in lr-i-1/.test(e)));
  const prov = curatedFile((ms) => ((ms[0].provenienz = "irgendwas"), ms));
  assert.ok(validateFile(prov, data).fehler.some((e) => /Provenienz/.test(e)));
});

test("Commit: auf main → Branch kuration/<datum>, Nachricht mit Anzahl, kein Push", async () => {
  const dir = await mkdtemp(join(tmpdir(), "ssl-kur-"));
  await git(["init", "-q", "-b", "main"], dir);
  await git(["config", "user.name", "Test"], dir);
  await git(["config", "user.email", "test@example.invalid"], dir);
  await mkdir(join(dir, "data/kuration"), { recursive: true });
  await writeFile(join(dir, "README"), "x");
  await git(["add", "."], dir);
  await git(["commit", "-q", "-m", "init"], dir);
  const file = curatedFile((ms) => ((ms[0].x += 7), (ms[0].provenienz = "kuratiert"), ms));
  await writeFile(join(dir, "data/kuration/lr-i-1.json"), JSON.stringify(file));
  const r = await commitKuration("lr-i-1", { cwd: dir, date: new Date("2026-11-28T12:00:00Z") });
  assert.equal(r.branch, "kuration/2026-11-28");
  assert.deepEqual(r.switched, { von: "main", nach: "kuration/2026-11-28" });
  assert.match(r.message, /^Kuration: lr-i-1 – \d+ Markierungen? angepasst/);
  assert.equal(await git(["rev-parse", "--abbrev-ref", "HEAD"], dir), "kuration/2026-11-28");
  assert.equal(await git(["log", "-1", "--format=%s", "main"], dir), "init", "main bleibt unverändert");
  assert.equal(await git(["remote"], dir), "", "kein Remote, nichts gepusht");
  // mit App-Daten wird gegenüber den automatischen Markierungen gezählt: genau 1 geändert
  file.items[0].target.selector.value = file.items[0].target.selector.value.replace(/^xywh=(\d+)/, (m, x) => `xywh=${+x + 1}`);
  await writeFile(join(dir, "data/kuration/lr-i-1.json"), JSON.stringify(file));
  const r1 = await commitKuration("lr-i-1", { cwd: dir, data });
  assert.equal(r1.message, "Kuration: lr-i-1 – 1 Markierung angepasst");
  // zweiter Commit ohne Änderung: kein leerer Commit
  const r2 = await commitKuration("lr-i-1", { cwd: dir });
  assert.equal(r2.commit, null);
});
