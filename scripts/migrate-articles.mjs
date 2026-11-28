#!/usr/bin/env node
/**
 * migrate-articles.mjs
 *
 * Erzeugt Erstfassungen von data/articles/<id>.jsonld aus den bisherigen Quellen:
 *   data/source/luebben-sections.json   → text_ocr (Lübben-OCR)
 *   data/source/corrections.json        → ocr_hinweise (Kandidaten, am Druckbild zu prüfen)
 *   data/source/luebben-hocr-index.json → Fundstelle bei Lübben (Seite/Zeile/Blatt)
 *   data/transcriptions.json            → Seiten der Dresdner Hs. (geschätzt)
 *   data/content/*.json                 → Übersetzung, Titel/Bedeutung als Ausgangspunkt (ki-entwurf)
 *
 * Ergebnis ist die Stufe „basis“ (Text, Übersetzung, Titel/Beschreibung; noch ohne Rollen, Begriffe, Rechtssätze und
 * ohne OCR-Prüfung am Druck). Die Vertiefung setzt "stufe": "vertieft".
 *
 * Sicherheitsregeln:
 *   - Vorhandene Dateien werden NIE überschrieben (Abbruch mit Hinweis).
 *   - Nur ausdrücklich genannte IDs werden migriert. Ein Massenlauf braucht --alle.
 *
 * Aufruf: node scripts/migrate-articles.mjs lr-i-45 lr-i-46 …
 */
import { readFile, writeFile, readdir, mkdir, access } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { zitierform, ocrBaseText, applyHints } from "./kg/lib.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const p = (...x) => resolve(ROOT, ...x);
const readJson = async (f) => JSON.parse(await readFile(p(f), "utf8"));

async function main() {
  const args = process.argv.slice(2);
  if (!args.length) {
    console.error("Bitte Artikel-IDs angeben, z. B. lr-i-45 lr-i-46. (Massenlauf nur mit --alle und Freigabe.)");
    process.exit(2);
  }
  const luebben = await readJson("data/source/luebben-sections.json");
  const corrections = (await readJson("data/source/corrections.json")).sections;
  const loc = (await readJson("data/source/luebben-hocr-index.json")).abschnitte;
  const trans = (await readJson("data/transcriptions.json")).transcriptions;
  const content = {};
  for (const f of (await readdir(p("data/content"))).filter((f) => f.endsWith(".json")).sort()) {
    Object.assign(content, (await readJson(`data/content/${f}`)).articles);
  }
  const ids = args.includes("--alle") ? [...new Set(luebben.sections.map((s) => s.articleId))] : args;
  await mkdir(p("data/articles"), { recursive: true });

  for (const id of ids) {
    const file = p(`data/articles/${id}.jsonld`);
    try {
      await access(file);
      console.log(`übersprungen (existiert): ${id}`);
      continue;
    } catch {}
    const secs = luebben.sections.filter((s) => s.articleId === id && s.segmentation === "anchor").sort((a, b) => a.section - b.section);
    if (!secs.length) {
      console.log(`keine Abschnitte: ${id}`);
      continue;
    }
    const c = content[id] || {};
    const book = secs[0].book;
    const art = secs[0].article;
    const paragraphen = secs.map((s) => {
      const key = `${id}#${s.section}`;
      const text_ocr = ocrBaseText(s.text);
      const corr = corrections[key];
      // Ältere Korrekturen aus corrections.json sind nicht am Druck geprüft (teils nachweislich falsch):
      // nur als „unsicher“ vermerken, den Text NICHT ändern. Korrigiert wird erst bei der OCR-Prüfung am Druckbild.
      const ocr_hinweise = (corr?.replace || [])
        .filter(([a]) => text_ocr.includes(a))
        .map(([a, b]) => ({
          typ: "OcrHinweis",
          art: "unsicher",
          ocr: a,
          lesung: b,
          hinweis: "Korrekturvorschlag aus corrections.json, nicht am Druckbild geprüft",
          provenienz: "ki-entwurf",
        }));
      const text = applyHints(text_ocr, ocr_hinweise);
      const l = loc[key];
      const t = trans.find((x) => x.sectionId === `${id}-s${s.section}`);
      return {
        id: `${id}-s${s.section}`,
        typ: "Paragraph",
        nr: s.section,
        zitierform: zitierform(id, s.section),
        kapitel_oldenburg: null,
        luebben: l
          ? { seite: String(l.seite), zeile: l.zeile, ...(l.bis_seite && l.bis_zeile ? { bis_seite: String(l.bis_seite), bis_zeile: l.bis_zeile } : {}), blatt: l.blatt, bild: l.bild, methode: "hocr-abgleich" }
          : null,
        handschrift: { seiten: t?.pages || [], zuordnung: t?.pageMapping || "unbekannt" },
        text_ocr,
        text_original: { text, provenienz: ocr_hinweise.some((h) => h.art === "korrigiert" || h.art === "apparat") ? "ki-entwurf" : "quelle" },
        ocr_hinweise,
        uebersetzung_frei: { text: c.sections?.[String(s.section)] || "(fehlt)", provenienz: "ki-entwurf" },
        rechtssaetze: [],
      };
    });
    const doc = {
      "@context": "../context.jsonld",
      id,
      typ: "Artikel",
      stufe: "basis",
      buch: book,
      artikel: art,
      zitierform: zitierform(id),
      status: "ki-entwurf",
      ueberschrift_original: null,
      titel_modern: { text: c.title || "(fehlt)", provenienz: "ki-entwurf" },
      beschreibung_modern: { text: c.significance || (c.keyPoints || []).join("; ") || "(fehlt)", provenienz: "ki-entwurf" },
      begriffe: { ids: [], provenienz: "ki-entwurf" },
      rollen: { ids: [], provenienz: "ki-entwurf" },
      querverweise: [],
      paragraphen,
    };
    await writeFile(file, JSON.stringify(doc, null, 2) + "\n", "utf8");
    console.log(`angelegt: data/articles/${id}.jsonld (${paragraphen.length} §§)`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
