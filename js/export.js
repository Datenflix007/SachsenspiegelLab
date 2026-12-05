// Export als Klartext (.txt): einzelner Paragraph, einzelner Artikel oder der gesamte Text.
// Reine Funktionen (ohne DOM) – auch in Node testbar. Der Text wird unverändert aus
// data/transcriptions.json übernommen; der Export ergänzt nur Überschriften und Quellenangaben.

import { pageLabel } from "./data.js";

const PROLOG_LABEL = { 1: "Prologus", 2: "Prologus (Forts.)", 3: "Textus prologi" };
/** Abschnittsbezeichnung wie in der Artikelansicht: „§ 2“ bzw. „Prologus“. */
export const secLabel = (a, n) => (a.id === "lr-prolog" ? PROLOG_LABEL[n] || `Teil ${n}` : `§ ${n}`);

/** Inhalt des Exports: nur Editionstext, nur Übertragung oder beides. */
export const EXPORT_MODES = {
  original: { label: "Originaltext", suffix: "" },
  translation: { label: "Übertragung", suffix: "_uebertragung" },
  both: { label: "Original + Übertragung", suffix: "_original-und-uebertragung" },
};
export const DEFAULT_EXPORT_MODE = "original";
export const normMode = (m) => (EXPORT_MODES[m] ? m : DEFAULT_EXPORT_MODE);

const RULE = "=".repeat(72);
const RULE_THIN = "-".repeat(72);

const articleHeading = (a) =>
  a.article === 0 ? `${a.bookLabel} – ${a.title}` : `${a.bookLabel} ${a.article}${a.title && a.status !== "missing" ? ` – ${a.title}` : ""}`;

function modeNote(mode) {
  if (mode === "original") return "Inhalt: Originaltext (Editionstext Lübben 1879, nach der Oldenburger Handschrift von 1336)";
  if (mode === "translation") return "Inhalt: freie Übertragung ins heutige Deutsch (SachsenspiegelLab, Entwurf)";
  return "Inhalt: Originaltext (Edition Lübben 1879) und freie Übertragung ins heutige Deutsch (SachsenspiegelLab, Entwurf)";
}

function header(title, mode, { sourceNote, date, url } = {}) {
  const lines = [title, RULE, modeNote(mode)];
  if (sourceNote) lines.push(`Quelle: ${sourceNote}`);
  lines.push(`Exportiert aus SachsenspiegelLab${url ? ` (${url})` : ""}${date ? ` am ${date}` : ""}`);
  lines.push(RULE, "");
  return lines.join("\n");
}

/** Ein Paragraph als Textblock (ohne Kopf). */
export function sectionBlock(data, a, t, mode = DEFAULT_EXPORT_MODE) {
  mode = normMode(mode);
  const pg = t.pageNumber ? data.pageByNumber?.get(t.pageNumber) : null;
  const head = `${secLabel(a, t.section)}${pg ? `   [Dresdner Hs. ${pageLabel(pg)}${t.pageMapping === "estimate-text-length" ? ", geschätzt" : ""}]` : ""}`;
  const out = [head];
  if (mode !== "translation") out.push(t.plainText || "[kein Text]");
  if (mode === "both") out.push("", "Übertragung:");
  if (mode !== "original") out.push(t.translation || "[noch keine Übertragung]");
  return out.join("\n");
}

/** Ein Artikel als Textblock (ohne Kopf). */
export function articleBlock(data, a, mode = DEFAULT_EXPORT_MODE) {
  const sections = data.sectionsByArticle.get(a.id) || [];
  const out = [articleHeading(a), RULE_THIN];
  if (!sections.length) out.push(a.note ? `[${a.note}]` : "[Für diesen Artikel liegt kein Text vor.]");
  else out.push(sections.map((t) => sectionBlock(data, a, t, mode)).join("\n\n"));
  return out.join("\n");
}

const firstSourceNote = (data, sections) => (sections || data.transcriptions || []).find((t) => t.sourceNote)?.sourceNote;
const finish = (s) => s.replace(/\n{3,}/g, "\n\n").trimEnd() + "\n";

/** Ganzer Paragraph als Datei: { filename, text } oder null. */
export function exportSection(data, sectionId, mode, opts = {}) {
  mode = normMode(mode);
  const t = data.sectionById.get(sectionId);
  const a = t && data.articleById.get(t.articleId);
  if (!t || !a) return null;
  const title = `Sachsenspiegel · ${articleHeading(a)} · ${secLabel(a, t.section)}`;
  const text = header(title, mode, { ...opts, sourceNote: mode === "translation" ? null : t.sourceNote }) + "\n" + sectionBlock(data, a, t, mode);
  return { filename: `sachsenspiegel_${a.id}_${t.section}${EXPORT_MODES[mode].suffix}.txt`, text: finish(text) };
}

/** Ganzer Artikel als Datei. */
export function exportArticle(data, articleId, mode, opts = {}) {
  mode = normMode(mode);
  const a = data.articleById.get(articleId);
  if (!a) return null;
  const sections = data.sectionsByArticle.get(a.id) || [];
  const text =
    header(`Sachsenspiegel · ${articleHeading(a)}`, mode, { ...opts, sourceNote: mode === "translation" ? null : firstSourceNote(data, sections) }) +
    "\n" +
    articleBlock(data, a, mode);
  return { filename: `sachsenspiegel_${a.id}${EXPORT_MODES[mode].suffix}.txt`, text: finish(text) };
}

/** Gesamter Text (alle Bücher und Artikel in Lesereihenfolge) als Datei. */
export function exportAll(data, mode, opts = {}) {
  mode = normMode(mode);
  const parts = [header("Sachsenspiegel des Eike von Repgow – Gesamttext (Landrecht und Lehnrecht)", mode, { ...opts, sourceNote: mode === "translation" ? null : firstSourceNote(data) })];
  for (const b of data.books) {
    const list = data.articles.filter((a) => a.book === b.id);
    if (!list.length) continue;
    parts.push("", "", RULE, b.label.toUpperCase(), RULE, "");
    parts.push(list.map((a) => articleBlock(data, a, mode)).join("\n\n\n"));
  }
  return { filename: `sachsenspiegel_gesamt${EXPORT_MODES[mode].suffix}.txt`, text: finish(parts.join("\n")) };
}

/** Auswahl des Inhalts für die Export-Menüs (HTML-String, Werte sind fest). */
export function exportModeOptions(current, name) {
  current = normMode(current);
  return Object.entries(EXPORT_MODES)
    .map(
      ([k, m]) =>
        `<label class="export-menu__opt"><input type="radio" name="${name}" value="${k}" data-export-mode${k === current ? " checked" : ""} /> ${m.label}</label>`
    )
    .join("");
}
