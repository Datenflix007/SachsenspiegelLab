// Markierungen in der Dresdner Bilderhandschrift (Zeilen-/Satzmarkierungen je Paragraph) und ihre Kuration.
// Ohne DOM – genutzt von Editor (Browser), Dev-Server, build-data.mjs und Validierung (Node).
//
// Koordinaten: immer in Pixeln der IIIF-Bildressource in voller Auflösung (info.json width/height),
// nie in Bildschirmpixeln. Gespeichert als W3C Web Annotation mit FragmentSelector „xywh=x,y,w,h“.
//
// Datei data/kuration/<artikel-id>.json: Für jeden Paragraphen mit "kuratiert": true enthält "items" die
// VOLLSTÄNDIGE Markierungsmenge dieses Paragraphen (unveränderte tragen weiter "automatisch").
// Nicht kuratierte Paragraphen nutzen weiter die automatisch erzeugten Markierungen.

import { sectionLines, rangeRects } from "../components/crop.js";
import { alignSentences } from "../components/sentences.js";

export const PROVENIENZ = {
  automatisch: "automatisch (Claude)",
  kuratiert: "kuratiert (manuell)",
  "bestätigt": "bestätigt",
};
export const SEITEN_STATUS = ["kuratiert", "bestätigt"];
export const CONTEXT = [
  "http://www.w3.org/ns/anno.jsonld",
  {
    ssl: "https://datenflix007.github.io/SachsenspiegelLab/ontology#",
    artikel: "ssl:artikel",
    paragraph: "ssl:paragraph",
    paragraphen: "ssl:paragraphen",
    seite: "ssl:handschriftSeite",
    satz: "ssl:satz",
    satzText: "ssl:satzText",
    bild: "ssl:bildressource",
    provenienz: "ssl:provenienz",
    basiertAuf: "ssl:basiertAuf",
  },
];
const BASE = "https://datenflix007.github.io/SachsenspiegelLab/";

const round = (v) => Math.round(v);

/** Bildgröße (volle Auflösung) einer Seite. */
export function imageSize(data, n) {
  const reg = data.lineRegions?.[String(n)];
  const pg = data.pageByNumber.get(n);
  // line-regions speichert normierte Rechtecke. Seine Altmaße dürfen die
  // aktuellen Maße der IIIF-Originalressource nicht übersteuern.
  return { width: pg?.width || reg?.width || 1000, height: pg?.height || reg?.height || 1400 };
}

/** Sätze eines Paragraphen (Index = Satznummer der Markierungen). */
export function sentencesOf(t) {
  if (!t?.translation) return [];
  return alignSentences(t.translation, t.plainText).items.map((it, i) => ({
    index: i,
    uebersetzung: t.translation.slice(it.t.start, it.t.end),
    original: t.plainText.slice(it.o.start, it.o.end),
    o: it.o,
  }));
}

/** Automatisch erzeugte Markierungen eines Paragraphen: je Satz und Zeile ein Rechteck (Bildpixel). */
export function autoMarks(data, t) {
  const out = [];
  const lines = sectionLines(data, t, { auto: true });
  const sents = sentencesOf(t);
  for (const [n, ls] of lines) {
    const { width: W, height: H } = imageSize(data, n);
    const canvasId = data.pageByNumber.get(n)?.canvasId || null;
    const push = (rect, satz, k) => {
      const [x, y, w, h] = rect;
      out.push({
        id: `auto:${t.sectionId}:p${n}:s${satz ?? "x"}:${k}`,
        articleId: t.articleId,
        sectionId: t.sectionId,
        page: n,
        canvasId,
        satz,
        x: round(x * W),
        y: round(y * H),
        w: Math.max(1, round(w * W)),
        h: Math.max(1, round(h * H)),
        provenienz: "automatisch",
      });
    };
    if (sents.length) sents.forEach((s) => rangeRects(ls, s.o.start, s.o.end).forEach((r, k) => push(r, s.index, k)));
    else ls.forEach((l, k) => push(l.physicalRect || l.rect, null, k));
  }
  return out;
}

// ---------- Web Annotation <-> internes Format ----------

export const fragment = (m) => `xywh=${round(m.x)},${round(m.y)},${round(m.w)},${round(m.h)}`;
export function parseFragment(v) {
  const m = /^xywh=(?:pixel:)?(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?),(\d+(?:\.\d+)?),(\d+(?:\.\d+)?)$/.exec(v || "");
  return m ? { x: +m[1], y: +m[2], w: +m[3], h: +m[4] } : null;
}

export function toAnnotation(m, data, { sentence } = {}) {
  const { width, height } = imageSize(data, m.page);
  const pg = data.pageByNumber.get(m.page);
  return {
    id: m.id.startsWith("auto:") || m.id.startsWith("urn:") ? m.id : `urn:ssl:mark:${m.id}`,
    type: "Annotation",
    motivation: "identifying",
    body: { type: "TextualBody", purpose: "identifying", format: "text/plain", value: `${m.sectionId}${m.satz != null ? ` · Satz ${m.satz + 1}` : ""}` },
    target: {
      type: "SpecificResource",
      source: { id: m.canvasId || pg?.canvasId, type: "Canvas" },
      selector: { type: "FragmentSelector", conformsTo: "http://www.w3.org/TR/media-frags/", value: fragment(m) },
    },
    bild: { id: pg?.imageServiceUrl || null, width, height },
    artikel: m.articleId,
    paragraph: m.sectionId,
    seite: m.page,
    satz: m.satz,
    ...(sentence ? { satzText: sentence.slice(0, 80) } : {}),
    provenienz: m.provenienz,
    ...(m.basiertAuf ? { basiertAuf: m.basiertAuf } : {}),
    ...(m.creator ? { creator: { type: "Person", name: m.creator } } : {}),
    ...(m.modified ? { modified: m.modified } : {}),
  };
}

export function fromAnnotation(a) {
  const f = parseFragment(a.target?.selector?.value);
  return {
    id: a.id,
    articleId: a.artikel,
    sectionId: a.paragraph,
    page: a.seite,
    canvasId: a.target?.source?.id || null,
    satz: a.satz ?? null,
    ...(f || { x: NaN, y: NaN, w: NaN, h: NaN }),
    provenienz: a.provenienz,
    basiertAuf: a.basiertAuf || null,
    creator: a.creator?.name || null,
    modified: a.modified || null,
  };
}

/** Leere Kurationsdatei eines Artikels. */
export function emptyFile(articleId) {
  return { "@context": CONTEXT, id: `${BASE}data/kuration/${articleId}.json`, type: "AnnotationPage", artikel: articleId, paragraphen: {}, items: [] };
}

/** Wirksame Markierungen eines Paragraphen: kuratiert (Vorrang) oder automatisch. */
export function effectiveMarks(data, t, file) {
  const p = file?.paragraphen?.[t.sectionId];
  if (p?.kuratiert) return { quelle: "kuratiert", marks: file.items.filter((a) => a.paragraph === t.sectionId).map(fromAnnotation) };
  return { quelle: "automatisch", marks: autoMarks(data, t) };
}

// ---------- Diff ----------

const same = (a, b) => a.x === b.x && a.y === b.y && a.w === b.w && a.h === b.h && a.page === b.page && a.satz === b.satz && a.sectionId === b.sectionId && a.provenienz === b.provenienz;

/** Unterschiede zweier Markierungsmengen (gleiche IDs = dieselbe Markierung). */
export function diffMarks(before, after) {
  const B = new Map(before.map((m) => [m.id, m]));
  const A = new Map(after.map((m) => [m.id, m]));
  const geaendert = [];
  const neu = [];
  const geloescht = [];
  for (const [id, m] of A) {
    const o = B.get(id);
    if (!o) neu.push(m);
    else if (!same(o, m)) geaendert.push({ vorher: o, nachher: m, felder: ["x", "y", "w", "h", "page", "satz", "sectionId", "provenienz"].filter((k) => o[k] !== m[k]) });
  }
  for (const [id, m] of B) if (!A.has(id)) geloescht.push(m);
  return { geaendert, neu, geloescht, anzahl: geaendert.length + neu.length + geloescht.length };
}

// ---------- Validierung ----------

/** Prüft eine Kurationsdatei gegen die App-Daten. Rückgabe {fehler:[], warnungen:[]} */
export function validateFile(file, data) {
  const fehler = [];
  const warnungen = [];
  const aid = file?.artikel;
  if (!aid || !data.articleById.has(aid)) fehler.push(`unbekannter Artikel ${aid}`);
  if (file?.type !== "AnnotationPage") fehler.push("type muss AnnotationPage sein");
  if (!Array.isArray(file?.items)) fehler.push("items fehlt");
  const secs = new Set((data.sectionsByArticle.get(aid) || []).map((t) => t.sectionId));
  for (const [sid, p] of Object.entries(file?.paragraphen || {})) {
    const par = p && typeof p === "object" ? p : {};
    if (!secs.has(sid)) fehler.push(`Paragraph ${sid} gehört nicht zu ${aid}`);
    if (par.seiten) {
      if (!Array.isArray(par.seiten.werte) || !par.seiten.werte.length) fehler.push(`${sid}: seiten.werte leer`);
      for (const n of par.seiten.werte || []) if (!data.pageByNumber.has(n)) fehler.push(`${sid}: Seite ${n} existiert nicht`);
      if (!SEITEN_STATUS.includes(par.seiten.status)) fehler.push(`${sid}: seiten.status „${par.seiten.status}“ ungültig`);
    }
    // Zeichenbereiche referenzieren die Anzeige-Edition, nicht einen behaupteten
    // diplomatischen Handschriftenwortlaut. Sie müssen geordnet und innerhalb des
    // aktuellen Editionstextes bleiben; Randlücken sind zulässig (z. B. Zeilenwechsel).
    if (par.textRegions != null) {
      if (!Array.isArray(par.textRegions) || !par.textRegions.length) {
        fehler.push(`${sid}: textRegions muss eine nichtleere Liste sein`);
      } else {
        const t = data.sectionById.get(sid);
        let previous = null;
        const occupiedLines = new Set();
        for (const [i, r] of par.textRegions.entries()) {
          const where = `${sid}: textRegions[${i}]`;
          if (!r || !Number.isInteger(r.pageNumber) || !Number.isInteger(r.line) || !Number.isInteger(r.from) || !Number.isInteger(r.to)) {
            fehler.push(`${where}: pageNumber, line, from und to müssen ganze Zahlen sein`);
            continue;
          }
          const page = data.lineRegions?.[String(r.pageNumber)];
          if (!data.pageByNumber.has(r.pageNumber) || !page?.lines?.[r.line]) {
            fehler.push(`${where}: Handschriftenzeile S. ${r.pageNumber}, Z. ${r.line + 1} existiert nicht`);
          }
          if (!t || r.from < 0 || r.to <= r.from || r.to > t.plainText.length) {
            fehler.push(`${where}: Zeichenbereich ${r.from}–${r.to} liegt nicht im Editionstext`);
          }
          const lineKey = `${r.pageNumber}:${r.line}`;
          if (occupiedLines.has(lineKey)) fehler.push(`${where}: dieselbe Handschriftenzeile ist doppelt belegt`);
          occupiedLines.add(lineKey);
          if (previous && (r.pageNumber < previous.pageNumber || (r.pageNumber === previous.pageNumber && r.line < previous.line))) {
            fehler.push(`${where}: Handschriftenzeilen müssen in Lesereihenfolge stehen`);
          }
          if (previous && r.from < previous.to) fehler.push(`${where}: Zeichenbereiche überlappen sich`);
          previous = r;
        }
      }
    }
  }
  const ids = new Set();
  for (const a of file?.items || []) {
    const m = fromAnnotation(a);
    const w = m.id || "(Annotation ohne id)";
    if (!m.id) fehler.push(`${w}: id fehlt`);
    if (ids.has(m.id)) fehler.push(`${w}: doppelte ID`);
    ids.add(m.id);
    if (a.type !== "Annotation") fehler.push(`${w}: type muss Annotation sein`);
    if (a.target?.selector?.type !== "FragmentSelector") fehler.push(`${w}: FragmentSelector fehlt`);
    if (!Number.isFinite(m.x)) {
      fehler.push(`${w}: Selektor „${a.target?.selector?.value}“ ungültig`);
      continue;
    }
    if (m.articleId !== aid) fehler.push(`${w}: gehört zu ${m.articleId}, Datei zu ${aid}`);
    const t = data.sectionById.get(m.sectionId);
    if (!t || t.articleId !== aid) {
      fehler.push(`${w}: Paragraph ${m.sectionId} existiert nicht in ${aid}`);
      continue;
    }
    if (!file.paragraphen?.[m.sectionId]?.kuratiert) fehler.push(`${w}: Paragraph ${m.sectionId} ist nicht als kuratiert markiert`);
    const pg = data.pageByNumber.get(m.page);
    if (!pg) {
      fehler.push(`${w}: Seite ${m.page} existiert nicht`);
      continue;
    }
    if (m.canvasId && m.canvasId !== pg.canvasId) fehler.push(`${w}: Canvas passt nicht zu Seite ${m.page}`);
    const { width, height } = imageSize(data, m.page);
    if (a.bild && (a.bild.width !== width || a.bild.height !== height)) fehler.push(`${w}: Bildgröße ${a.bild.width}×${a.bild.height} ≠ ${width}×${height}`);
    if (m.w <= 0 || m.h <= 0) fehler.push(`${w}: Breite/Höhe muss > 0 sein`);
    if (m.x < 0 || m.y < 0 || m.x + m.w > width || m.y + m.h > height) fehler.push(`${w}: liegt außerhalb des Bildes (${fragment(m)} bei ${width}×${height})`);
    if (!PROVENIENZ[m.provenienz]) fehler.push(`${w}: Provenienz „${m.provenienz}“ ungültig`);
    const sents = sentencesOf(t);
    if (m.satz != null) {
      if (!Number.isInteger(m.satz) || m.satz < 0 || m.satz >= sents.length) fehler.push(`${w}: Satz ${m.satz} existiert nicht (${m.sectionId} hat ${sents.length} Sätze)`);
      else if (a.satzText && !sents[m.satz].uebersetzung.startsWith(a.satzText.slice(0, 30))) warnungen.push(`${w}: Satztext passt nicht mehr zu Satz ${m.satz + 1} (Übersetzung geändert?)`);
    }
  }
  return { fehler, warnungen };
}
