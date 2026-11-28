// Zitierformen und Zitatprüfung – gemeinsam für Browser (Fragen-Seite) und Node (Build, Tests).
//
//   lr-i-45      ↔ „Ldr. I 45“        lr-i-45-s1  ↔ „Ldr. I 45 § 1“
//   lr-prolog    ↔ „Ldr. Vorr.“       lehnrecht-26-s2 ↔ „Lnr. 26 § 2“

const BOOK_ROMAN = { "lr-i": "I", "lr-ii": "II", "lr-iii": "III" };
const ROMAN_BOOK = { I: "lr-i", II: "lr-ii", III: "lr-iii" };

/** Zitierform aus Artikel-ID (und optional §). */
export function zitierform(articleId, section) {
  let base;
  if (articleId === "lr-prolog") base = "Ldr. Vorr.";
  else {
    const m = articleId.match(/^(lr-(?:i|ii|iii)|lehnrecht)-(\d+)$/);
    if (!m) throw new Error(`Unbekannte Artikel-ID: ${articleId}`);
    base = m[1] === "lehnrecht" ? `Lnr. ${m[2]}` : `Ldr. ${BOOK_ROMAN[m[1]]} ${m[2]}`;
  }
  return section ? `${base} § ${section}` : base;
}

/** Paragraph-ID → {articleId, section} */
export function splitSectionId(sid) {
  const m = sid.match(/^(.*)-s(\d+)$/);
  return m ? { articleId: m[1], section: Number(m[2]) } : { articleId: sid, section: null };
}

/**
 * Zitat-Text („Ldr. I 45 § 1“, „Ldr I 45 §1“, „Ldr. I 45, § 1“, „Lnr. 26 § 2“, „Ldr. I 45“) → IDs.
 * Gibt null zurück, wenn das Format nicht erkannt wird.
 */
export function parseZitat(s) {
  const t = s.replace(/\s+/g, " ").trim();
  const w = t.match(/^Wissen:\s*(.+)$/i);
  if (w) return { wissen: w[1].trim() };
  const b = t.match(/^Begriff:\s*(.+)$/i);
  if (b) return { begriff: b[1].trim() };
  let m = t.match(/^Ldr\.? ?Vorr\.?(?:,? ?§ ?(\d+))?$/i);
  if (m) return { articleId: "lr-prolog", section: m[1] ? Number(m[1]) : null };
  m = t.match(/^Ldr\.? ?(III|II|I) ?(\d{1,2})(?:,? ?§ ?(\d{1,2}))?$/i);
  if (m) return { articleId: `${ROMAN_BOOK[m[1].toUpperCase()]}-${m[2]}`, section: m[3] ? Number(m[3]) : null };
  m = t.match(/^Lnr\.? ?(\d{1,2})(?:,? ?§ ?(\d{1,2}))?$/i);
  if (m) return { articleId: `lehnrecht-${m[1]}`, section: m[2] ? Number(m[2]) : null };
  return null;
}

/** Alle Zitate in eckigen Klammern; mehrere in einer Klammer mit „;“ getrennt. */
export function extractZitate(answer) {
  const out = [];
  for (const m of answer.matchAll(/\[([^\]\n]{3,80})\]/g)) {
    for (const part of m[1].split(/\s*;\s*/)) {
      out.push({ raw: part, index: m.index, parsed: parseZitat(part) });
    }
  }
  return out;
}

/**
 * Nachkontrolle: Jedes Zitat muss auf einen gelieferten Beleg-Paragraphen zeigen.
 * belegIds: Set der Paragraph-IDs (z. B. "lr-i-45-s1") im Belegpaket.
 * Ein Zitat ohne § gilt, wenn mindestens ein § dieses Artikels im Belegpaket liegt.
 */
export function pruefeZitate(answer, belegIds, { wissenTitel = [], begriffTitel = [] } = {}) {
  const ids = new Set(belegIds);
  const articles = new Set([...ids].map((x) => splitSectionId(x).articleId));
  const wt = new Set(wissenTitel.map((x) => x.toLowerCase()));
  const bt = new Set(begriffTitel.map((x) => x.toLowerCase()));
  const zitate = extractZitate(answer);
  const gueltig = [];
  const ungueltig = [];
  for (const z of zitate) {
    if (!z.parsed) {
      ungueltig.push({ ...z, grund: "Format nicht erkannt" });
      continue;
    }
    if (z.parsed.begriff) {
      if (bt.has(z.parsed.begriff.toLowerCase())) gueltig.push({ ...z, sectionId: null });
      else ungueltig.push({ ...z, grund: "nicht im Belegpaket" });
      continue;
    }
    if (z.parsed.wissen) {
      if (wt.has(z.parsed.wissen.toLowerCase())) gueltig.push({ ...z, sectionId: null });
      else ungueltig.push({ ...z, grund: "nicht im Belegpaket" });
      continue;
    }
    const sid = z.parsed.section ? `${z.parsed.articleId}-s${z.parsed.section}` : null;
    if (sid ? ids.has(sid) : articles.has(z.parsed.articleId)) gueltig.push({ ...z, sectionId: sid });
    else ungueltig.push({ ...z, grund: "nicht im Belegpaket" });
  }
  const ablehnung = /Dazu enthält der Sachsenspiegel-Text hier keine Aussage/i.test(answer);
  // Absätze mit Inhalt, aber ohne Zitat
  const unbelegt = answer
    .split(/\n\s*\n/)
    .map((x) => x.trim())
    .filter((x) => x.length > 40 && !/\[[^\]]+\]/.test(x) && !/keine Aussage/i.test(x));
  let urteil;
  if (ungueltig.length) urteil = "verworfen";
  else if (!gueltig.length && !ablehnung) urteil = "verworfen";
  else if (ablehnung && !gueltig.length) urteil = "ablehnung";
  else if (unbelegt.length) urteil = "teilweise-unbelegt";
  else urteil = "ok";
  return { urteil, gueltig, ungueltig, unbelegt, ablehnung };
}
