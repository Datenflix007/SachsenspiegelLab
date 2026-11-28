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
  const wb = t.match(/^Wissen:\s*Begriff:\s*(.+)$/i);
  if (wb) return { begriff: wb[1].trim() };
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

/** Teilt den Inhalt einer Klammer in einzelne Zitate („;“ oder „,“ vor einer neuen Zitierform). */
export function splitZitatGruppe(inner) {
  return inner.split(/\s*;\s*|\s*,\s*(?=(?:Ldr|Lnr|Wissen|Begriff)[.:\s])/);
}

/** Sieht der Klammerinhalt überhaupt wie ein Zitat aus? („[Pfleghaften]“, „[sic]“ sind keine Zitate.) */
export function istZitatForm(part) {
  return /^\s*(?:Ldr|Lnr|Wissen|Begriff)\b/i.test(part);
}

/** Alle Zitate in eckigen Klammern; mehrere in einer Klammer mit „;“ getrennt. */
export function extractZitate(answer) {
  const out = [];
  for (const m of answer.matchAll(/\[([^\]\n]{3,80})\]/g)) {
    for (const part of splitZitatGruppe(m[1])) {
      if (!istZitatForm(part)) continue;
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
/** Vergleichsform für Begriffe: klein, ohne Akzente und Klammerzusätze („Jungfrau (Maget)“ → „jungfrau“). */
export function begriffKey(s) {
  return String(s)
    .toLowerCase()
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\(.*?\)/g, " ")
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .join(" ");
}

/** Gleicher Begriff bis auf eine Beugungsendung („Mannes“ ~ „Mann“, „Frauen“ ~ „Frau“, „Vormunds“ ~ „Vormund“)? */
export function gleicherBegriff(a, b) {
  if (a === b) return true;
  const [k, l] = a.length <= b.length ? [a, b] : [b, a];
  return k.length >= 4 && l.startsWith(k) && l.length - k.length <= 3;
}

export function pruefeZitate(answer, belegIds, { wissenTitel = [], begriffTitel = [] } = {}) {
  const ids = new Set(belegIds);
  const articles = new Set([...ids].map((x) => splitSectionId(x).articleId));
  const wt = new Set(wissenTitel.map((x) => x.toLowerCase()));
  // begriffTitel: Titel oder Listen von Aliasformen je geliefertem Begriff
  const bt = new Set(begriffTitel.flat().map(begriffKey));
  const zitate = extractZitate(answer);
  const gueltig = [];
  const ungueltig = [];
  // Begriffszitate ohne gelieferte Erklärung: kein erfundener Beleg im engeren Sinn, aber nicht gedeckt
  const ohneErklaerung = [];
  for (const z of zitate) {
    if (!z.parsed) {
      ungueltig.push({ ...z, grund: "Format nicht erkannt" });
      continue;
    }
    if (z.parsed.begriff) {
      const key = begriffKey(z.parsed.begriff);
      if ([...bt].some((b) => gleicherBegriff(b, key))) gueltig.push({ ...z, sectionId: null });
      else ohneErklaerung.push({ ...z, grund: "Begriff nicht im Belegpaket" });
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
  // Ablehnung nur, wenn die Antwort damit beginnt (große Modelle verwenden den Satz sonst auch in der „Einordnung“)
  const ersterAbsatz = answer.trim().split(/\n\s*\n/)[0] || "";
  const ablehnung = /Dazu enthält der Sachsenspiegel-Text hier keine Aussage/i.test(ersterAbsatz);
  // Textbelege (Ldr./Lnr.) – Begriffs-/Wissenszitate allein sind keine Antwort aus dem Sachsenspiegel
  const textBelege = gueltig.filter((z) => z.parsed.articleId);
  // Absätze mit Inhalt, aber ohne Zitat
  const unbelegt = answer
    .split(/\n\s*\n/)
    .map((x) => x.trim())
    .filter((x) => x.length > 40 && !/\[[^\]]+\]/.test(x) && !/keine Aussage/i.test(x));
  let urteil;
  if (ungueltig.length) urteil = "verworfen";
  else if (!gueltig.length && !ablehnung) urteil = "verworfen";
  else if (ablehnung && !textBelege.length) urteil = "ablehnung";
  else if (unbelegt.length || ohneErklaerung.length) urteil = "teilweise-unbelegt";
  else urteil = "ok";
  return { urteil, gueltig, ungueltig, unbelegt, ohneErklaerung, ablehnung };
}
