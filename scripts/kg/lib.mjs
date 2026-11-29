// Gemeinsame Hilfen der Build-Skripte (nur Node).
import { readFile, readdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
export { zitierform, parseZitat, pruefeZitate, splitSectionId } from "../../js/kg/cite.js";

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
export const p = (...x) => resolve(ROOT, ...x);
export const readJson = async (f) => JSON.parse(await readFile(p(f), "utf8"));
export const BASE = "https://datenflix007.github.io/SachsenspiegelLab/id/";
export const SSP = "https://datenflix007.github.io/SachsenspiegelLab/ontology#";

/**
 * OCR-Grundtext eines § (wie in luebben-sections.json, mit den generischen Bereinigungen
 * aus build-data.mjs, die keine Lesung verändern): Umstellungsmarke ¶, eingeklammerte
 * Kapitelzahlen „(XXV.)“, Mehrfach-Leerzeichen.
 */
export function ocrBaseText(t) {
  return t
    .replace(/\s*¶\s*/g, " ")
    .replace(/\s*\((?:[IVXL]{1,7})\.?\)\s*/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

/** text_original = text_ocr mit allen Hinweisen der Art „korrigiert“/„apparat“ (in Reihenfolge) angewandt. */
export function applyHints(textOcr, hints) {
  let t = textOcr;
  for (const h of hints) {
    if (h.art !== "korrigiert" && h.art !== "apparat") continue;
    t = t.split(h.ocr).join(h.lesung ?? "");
  }
  return t.replace(/\s{2,}/g, " ").replace(/\s+([,.;:])/g, "$1").trim();
}

export async function loadArticles() {
  const dir = p("data/articles");
  let files = [];
  try {
    files = (await readdir(dir)).filter((f) => f.endsWith(".jsonld")).sort();
  } catch {}
  const out = [];
  for (const f of files) out.push({ file: `data/articles/${f}`, doc: JSON.parse(await readFile(resolve(dir, f), "utf8")) });
  return out;
}

export async function loadConcepts() {
  return readJson("data/concepts.jsonld");
}

/** knowledge.md → [{ id, titel, status, quellen, text }]; je „## Titel“ ein zitierfähiger Abschnitt. */
export function parseKnowledge(md) {
  const out = [];
  for (const part of md.replace(/\r/g, "").replace(/<!--[\s\S]*?-->/g, "").split(/^## /m).slice(1)) {
    const [head, ...rest] = part.split("\n");
    const titel = head.trim();
    const body = rest.join("\n").trim();
    const st = body.match(/^Status:\s*([^·\n]+?)\s*(?:·\s*Quellen:\s*(.+))?$/m);
    const text = body.replace(/^Status:.*$/m, "").replace(/\s+/g, " ").trim();
    const slug = titel
      .toLowerCase()
      .replace(/ß/g, "ss")
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    out.push({ id: `wissen-${slug}`, titel, status: st?.[1]?.trim() || "KI-Entwurf", quellen: st?.[2]?.trim() || "", text });
  }
  return out;
}

/** Normalisierung für Wortlaut-Vergleiche (Leerraum). */
export const normWs = (s) => s.replace(/\s+/g, " ").trim();
