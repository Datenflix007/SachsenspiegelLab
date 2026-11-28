#!/usr/bin/env node
/**
 * locate-luebben.mjs
 *
 * Ermittelt für jeden § der Edition Lübben (1879) die Fundstelle im Druck:
 * gedruckte Seite, Zeile, Blatt des Digitalisats, Bounding-Box der ersten Zeile und
 * die vorangehende Kapitelzahl der Oldenburger Hs. (so wie das OCR sie liest).
 *
 * Quelle: hOCR und page_numbers.json des Digitalisats auf archive.org
 *   https://archive.org/details/dersachsenspiege00lbbe
 * (werden beim ersten Lauf nach .cache/luebben/ geladen).
 *
 * Abgleich: Die Anfangsworte jedes § aus data/source/luebben-sections.json werden als
 * reine Buchstabenfolge im fortlaufenden hOCR-Text gesucht, in Lesereihenfolge (monoton).
 *
 * Zeilenzählung: Zeilen des Textblocks einer Seite ab 1, ohne Kolumnentitel/Seitenzahl.
 * Fußnotenzeilen folgen erst nach dem Text und beeinflussen die Zählung nicht.
 *
 * Ausgabe: data/source/luebben-hocr-index.json
 * Aufruf:  node scripts/locate-luebben.mjs
 */
import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const CACHE = resolve(ROOT, ".cache/luebben");
const ITEM = "dersachsenspiege00lbbe";
const FILES = {
  hocr: `https://archive.org/download/${ITEM}/${ITEM}_hocr.html`,
  pn: `https://archive.org/download/${ITEM}/${ITEM}_page_numbers.json`,
};
const OUT = resolve(ROOT, "data/source/luebben-hocr-index.json");

async function cached(name, url) {
  const f = resolve(CACHE, name);
  try {
    await access(f);
  } catch {
    console.log("Lade", url);
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
    await mkdir(CACHE, { recursive: true });
    await writeFile(f, Buffer.from(await res.arrayBuffer()));
  }
  return readFile(f, "utf8");
}

const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");

/** hOCR → [{ index, lines: [{ text, bbox, words:[{t,conf}] }] }] */
function parseHocr(h) {
  return h
    .split(/<div class=.ocr_page/)
    .slice(1)
    .map((p, index) => {
      const lines = p
        .split(/class=.ocr_line/)
        .slice(1)
        .map((l) => {
          const bbox = l.match(/bbox (\d+) (\d+) (\d+) (\d+)/).slice(1).map(Number);
          const words = [...l.matchAll(/title="bbox [^"]*?x_wconf (\d+)[^"]*">([^<]*)<\/span>/g)].map((m) => ({
            t: decode(m[2]).trim(),
            conf: Number(m[1]),
          }));
          return { bbox, words, text: words.map((w) => w.t).join(" ").replace(/\s+/g, " ").trim() };
        });
      return { index, lines };
    });
}

// Kolumnentitel/Seitenzahl: kurze Zeilen am Seitenanfang
const isHeader = (l) => l.text.replace(/[^A-Za-zÄÖÜäöü0-9]/g, "").length <= 6;
// Fußnoten: beginnen mit „1)“, „l)“ o. ä.
const isFootnote = (l) => /^\s*(?:[0-9]{1,2}|[liIx*])\s?\)/.test(l.text);

const norm = (s) =>
  s
    .toLowerCase()
    .replace(/[äöüů]/g, (c) => ({ ä: "a", ö: "o", ü: "u", ů: "u" })[c])
    .replace(/[^a-z]/g, "");

async function main() {
  const pages = parseHocr(await cached("hocr.html", FILES.hocr));
  const pn = JSON.parse(await cached("pn.json", FILES.pn)).pages;
  const printedByLeaf = new Map(pn.map((p) => [p.leafNum, p.pageNumber]));
  const { sections } = JSON.parse(await readFile(resolve(ROOT, "data/source/luebben-sections.json"), "utf8"));

  // Fortlaufender Buchstabenstrom mit Rückverweis auf (Seite, Zeile)
  let stream = "";
  const at = []; // je Zeichen: Index in lineRefs
  const lineRefs = [];
  const log = [];
  for (const pg of pages) {
    // hOCR-Seite k = Blatt k des Digitalisats; Bild: /page/n(k-1)
    const leaf = pg.index;
    let printed = printedByLeaf.get(leaf) || "";
    let textNo = 0;
    let inHeader = true;
    const headerNum = pg.lines.slice(0, 3).map((l) => l.text).join(" ").match(/\b(\d{1,3})\b/)?.[1];
    if (headerNum && printed && headerNum !== printed) log.push(`Blatt ${leaf}: Kolumnenzahl OCR „${headerNum}“ ≠ page_numbers „${printed}“`);
    if (!printed && headerNum) printed = headerNum;
    for (const l of pg.lines) {
      if (inHeader && isHeader(l)) continue;
      inHeader = false;
      const foot = isFootnote(l);
      if (!foot) textNo++;
      const ref = lineRefs.push({ leaf, printed, zeile: foot ? null : textNo, bbox: l.bbox, text: l.text, footnote: foot }) - 1;
      const n = norm(l.text);
      stream += n;
      for (let i = 0; i < n.length; i++) at.push(ref);
    }
  }

  const out = {};
  let from = 0;
  let found = 0;
  for (const s of sections) {
    const key = `${s.articleId}#${s.section}`;
    const full = norm(s.text);
    let hit = -1;
    // Proben an mehreren Stellen der ersten ca. 90 Buchstaben (OCR-Fehler am Anfang abfangen)
    const limit = found ? 15000 : Infinity;
    search: for (const len of [40, 24, 16]) {
      for (const off of [0, 10, 25, 45, 70]) {
        const probe = full.slice(off, off + len);
        if (probe.length < len) continue;
        const i = stream.indexOf(probe, from);
        if (i >= 0 && i - from < limit) {
          hit = Math.max(i - off, from);
          break search;
        }
      }
    }
    if (hit < 0) {
      log.push(`nicht gefunden: ${key} „${s.text.slice(0, 40)}“`);
      continue;
    }
    found++;
    from = hit + 1;
    const ref = lineRefs[at[hit]];
    // Kapitelzahl der Oldenburger Hs. direkt vor dem Textanfang (so wie OCR sie liest)
    const startLetters = s.text.replace(/[^A-Za-zÄÖÜäöüů]/g, "").slice(0, 4);
    const idx = ref.text.search(new RegExp(startLetters.split("").join("[^A-Za-zÄÖÜäöüů]*")));
    const before = (idx > 0 ? ref.text.slice(0, idx) : "").trim().split(/\s+/).pop() || "";
    const kapitel = /^[IVXLTUFl1]{1,8}[.,»]?$/.test(before) && /[IVX]/.test(before) ? before : null;
    const endHit = hit + Math.max(full.length - 1, 0);
    const endRef = lineRefs[at[Math.min(endHit, at.length - 1)]];
    out[key] = {
      seite: ref.printed || null,
      zeile: ref.zeile,
      blatt: ref.leaf,
      bild: `https://archive.org/details/${ITEM}/page/n${ref.leaf - 1}/mode/1up`,
      bbox: ref.bbox,
      bis_seite: endRef.printed || null,
      bis_zeile: endRef.zeile,
      kapitel_ocr: kapitel,
      zeile_ocr: ref.text,
    };
  }

  await writeFile(
    OUT,
    JSON.stringify(
      {
        _info:
          "Fundstellen je § in Lübben 1879 (gedruckte Seite, Zeile ohne Kolumnentitel, Blatt des Digitalisats). Erzeugt von scripts/locate-luebben.mjs aus dem hOCR von archive.org; 'bis_*' ist eine Schätzung über die Textlänge. 'kapitel_ocr' = Kapitelzahl der Oldenburger Hs. vor dem § in OCR-Form, ungeprüft.",
        quelle: `https://archive.org/details/${ITEM}`,
        abschnitte: out,
      },
      null,
      1
    ),
    "utf8"
  );
  console.log(`Gefunden: ${found} von ${sections.length}`);
  if (log.length) console.log(log.slice(0, 60).join("\n") + (log.length > 60 ? `\n… (${log.length})` : ""));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
