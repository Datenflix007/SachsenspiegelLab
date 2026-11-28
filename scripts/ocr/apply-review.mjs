#!/usr/bin/env node
/**
 * apply-review.mjs – überträgt ein Protokoll der OCR-Prüfung am Druckbild (Lübben 1879) auf die Artikel.
 *
 *   node scripts/ocr/apply-review.mjs data/source/ocr-review/<datei>.json
 *
 * Protokollformat (je Paragraph-ID):
 *   {
 *     "lr-i-4-s1": {
 *       "seite": "13–14",                       // Druckseite(n) als Beleg
 *       "kapitel": "XVII" | null,               // Kapitelzahl der Oldenburger Hs. vor dem §
 *       "kapitel_weitere": "XVIII",             // optional
 *       "h": [
 *         ["k", "altflle", "altfile"],          // korrigiert: OCR → Druck (eindeutig)
 *         ["k", "ruebt", "rucht", "Hinweis"],
 *         ["u", "Avedcwe", "wedewe?", "Grund"], // unsicher: NICHT korrigiert, nur markiert
 *         ["a", "VIII. ", "Kapitelzahl im Text"], // apparat: Fremdtext im OCR, wird entfernt
 *         ["f", "suluen don", "„suluen“ kursiv; Fn. 4: fehlt Hs."], // Fußnote/Lesart, Text bleibt
 *         ["zu"], ["zo"]                        // Zeichenhinweise ü = ů, ö = ő
 *       ]
 *     }
 *   }
 * Ersetzt alle bisherigen ocr_hinweise des Paragraphen (auch die ungeprüften Vorschläge aus corrections.json)
 * und berechnet text_original neu. Bricht ab, wenn ein OCR-Ausschnitt nicht im OCR-Text vorkommt.
 */
import { readFile, writeFile } from "node:fs/promises";
import { p, applyHints } from "../kg/lib.mjs";

const Z = {
  zu: { art: "zeichen", ocr: "ü", lesung: null, hinweis: "Im Druck steht u mit übergesetztem o (ů); das OCR gibt es als ü wieder." },
  zo: { art: "zeichen", ocr: "ö", lesung: null, hinweis: "Im Druck steht o mit übergesetztem Zeichen (ő); das OCR gibt es als ö wieder." },
};

const file = process.argv[2];
if (!file) {
  console.error("Aufruf: node scripts/ocr/apply-review.mjs <protokoll.json>");
  process.exit(2);
}
const review = JSON.parse(await readFile(p(file), "utf8"));
const byArticle = new Map();
for (const sid of Object.keys(review)) {
  if (sid.startsWith("_")) continue;
  const aid = sid.replace(/-s\d+$/, "");
  if (!byArticle.has(aid)) byArticle.set(aid, []);
  byArticle.get(aid).push(sid);
}
const fehler = [];
const docs = new Map();
let n = 0;
for (const [aid, sids] of byArticle) {
  const path = `data/articles/${aid}.jsonld`;
  const doc = JSON.parse(await readFile(p(path), "utf8"));
  for (const sid of sids) {
    const par = doc.paragraphen.find((x) => x.id === sid);
    if (!par) {
      fehler.push(`${sid}: Paragraph fehlt`);
      continue;
    }
    const r = review[sid];
    const beleg = `Druckbild Lübben S. ${r.seite}`;
    const hints = (r.h || []).map(([art, a, b, c]) => {
      if (art === "zu" || art === "zo") return { typ: "OcrHinweis", ...Z[art], provenienz: "ki-entwurf" };
      const base = { typ: "OcrHinweis", ocr: a, provenienz: "ki-entwurf" };
      if (art === "k") return { ...base, art: "korrigiert", lesung: b, beleg_druck: beleg, ...(c ? { hinweis: c } : {}) };
      if (art === "u") return { ...base, art: "unsicher", lesung: b || null, beleg_druck: beleg, ...(c ? { hinweis: c } : {}) };
      if (art === "a") return { ...base, art: "apparat", lesung: "", beleg_druck: beleg, hinweis: b };
      if (art === "f") return { ...base, art: "fussnote", lesung: null, beleg_druck: beleg, hinweis: b };
      throw new Error(`${sid}: unbekannte Art ${art}`);
    });
    for (const h of hints) if (!par.text_ocr.includes(h.ocr)) fehler.push(`${sid}: „${h.ocr}“ steht nicht im OCR-Text`);
    par.ocr_hinweise = hints;
    const changes = hints.some((h) => h.art === "korrigiert" || h.art === "apparat");
    par.text_original = {
      text: applyHints(par.text_ocr, hints),
      provenienz: changes ? "ki-entwurf" : "quelle",
      hinweis: "Am Druckbild Lübben 1879 gegengelesen (KI); korrigiert nur, wo der Druck eindeutig ist",
    };
    par.kapitel_oldenburg = r.kapitel
      ? { text: r.kapitel, provenienz: "ki-entwurf", hinweis: "Kapitelzahl der Oldenburger Hs. vor dem Abschnitt, am Druckbild gelesen" + (r.kapitel_weitere ? `; weitere Kapitelzahlen im Abschnitt: ${r.kapitel_weitere}` : "") }
      : null;
    n++;
  }
  docs.set(path, doc);
}
if (fehler.length) {
  console.error("FEHLER (nichts geschrieben):\n  " + fehler.join("\n  "));
  process.exit(1);
}
for (const [path, doc] of docs) await writeFile(p(path), JSON.stringify(doc, null, 2) + "\n", "utf8");
console.log(`OCR-Prüfung übernommen: ${n} Paragraphen in ${byArticle.size} Artikeln`);
