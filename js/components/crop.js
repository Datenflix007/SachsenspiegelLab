// Handschriften-Ausschnitt je Paragraph + Satzzuordnung Übertragung ↔ Original.
//
// Grundlage: textRegions (Zeichenbereich des Editionstextes je Zeile der Hs.) und
// data/line-regions.json (erkannte Zeilen). Beides ist geschätzt – die Satzmarkierung
// ist daher eine Näherung und wird in der Oberfläche so ausgewiesen.

import { esc } from "../util.js";
import { linesForPage } from "./lines.js";

export { splitSentences, alignSentences } from "./sentences.js";

/** Zeilen eines Paragraphen mit Rechteck (Seitenanteile) und Zeichenbereich, nach Seiten gruppiert. */
export function sectionLines(data, t, { auto = false } = {}) {
  const byPage = new Map();
  // Kuratierte Markierungen (data/kuration → build-data → t.curation) haben Vorrang
  if (!auto && t.curation?.marks?.length) {
    for (const m of t.curation.marks) {
      if (!byPage.has(m.page)) byPage.set(m.page, []);
      byPage.get(m.page).push({ sectionId: t.sectionId, rect: m.rect, satz: m.satz, curated: true });
    }
    byPage.curated = t.curation.status;
    return byPage;
  }
  for (const n of new Set((t.textRegions || []).map((r) => r.pageNumber))) {
    const lines = linesForPage(data, n).filter((l) => l.sectionId === t.sectionId);
    if (lines.length) byPage.set(n, lines);
  }
  return byPage;
}

/** Rechtecke (Seitenanteile) für einen Zeichenbereich [a, b) des Editionstextes. */
export function rangeRects(lines, a, b) {
  const out = [];
  for (const l of lines) {
    if (l.to <= a || l.from >= b) continue;
    const span = Math.max(1, l.to - l.from);
    const f0 = (Math.max(a, l.from) - l.from) / span;
    const f1 = (Math.min(b, l.to) - l.from) / span;
    const [x, y, w, h] = l.rect;
    out.push([x + w * f0, y, Math.max(w * (f1 - f0), w * 0.04), h]);
  }
  return out;
}

/** HTML der Ausschnitte (eine Abbildung je Seite) für einen Paragraphen. */
export function cropHtml(data, t, byPage) {
  let out = "";
  for (const [n, lines] of byPage) {
    const p = data.pageByNumber.get(n);
    const reg = data.lineRegions?.[String(n)];
    if (!p || !reg) continue;
    // Die Zeilen liegen normiert vor; daher dürfen wir für schärfere IIIF-Originale
    // die aktuellen Seitenmaße verwenden, ohne die Zuordnung zu verschieben.
    const W = p.width || reg.width || 1000;
    const H = p.height || reg.height || 1400;
    const lh = lines.reduce((s, l) => s + l.rect[3], 0) / lines.length;
    const col = reg.column || [Math.min(...lines.map((l) => l.rect[0])), Math.max(...lines.map((l) => l.rect[0] + l.rect[2]))];
    const x0 = Math.max(0, col[0] - 0.015);
    const x1 = Math.min(1, col[1] + 0.015);
    const y0 = Math.max(0, Math.min(...lines.map((l) => l.rect[1])) - lh * 2.2);
    const y1 = Math.min(1, Math.max(...lines.map((l) => l.rect[1] + l.rect[3])) + lh * 2.2);
    const cx = x0 * W, cy = y0 * H, cw = (x1 - x0) * W, ch = (y1 - y0) * H;
    const mid = `cm-${t.sectionId}-${n}`.replace(/[^\w-]/g, "_");
    const pad = lh * H * 0.18;
    const holes = lines
      .map((l) => `<rect x="${l.rect[0] * W - pad}" y="${l.rect[1] * H - pad}" width="${l.rect[2] * W + 2 * pad}" height="${l.rect[3] * H + 2 * pad}" rx="4"/>`)
      .join("");
    out += `<figure class="ms-crop" data-page="${n}" style="aspect-ratio:${cw.toFixed(1)} / ${ch.toFixed(1)}">
      <img src="${esc(`${p.imageServiceUrl}/full/${Math.min(1400, W)},/0/default.jpg`)}" alt="Ausschnitt ${esc(p.displayLabel || "S. " + n)}: Stelle des Paragraphen in der Handschrift" loading="lazy" decoding="async"
        style="width:${((W / cw) * 100).toFixed(3)}%;left:${((-cx / cw) * 100).toFixed(3)}%;top:${((-cy / ch) * 100).toFixed(3)}%" />
      <svg class="crop-svg" viewBox="${cx.toFixed(1)} ${cy.toFixed(1)} ${cw.toFixed(1)} ${ch.toFixed(1)}" aria-hidden="true">
        <defs><mask id="${mid}"><rect x="0" y="0" width="${W}" height="${H}" fill="#fff"/><g fill="#000">${holes}</g></mask></defs>
        <rect class="crop-dim" x="0" y="0" width="${W}" height="${H}" mask="url(#${mid})"/>
        <g class="crop-sec">${holes}</g>
        <g class="crop-marks"></g>
      </svg>
      <a class="ms-crop__open" href="#page/${n}?s=${encodeURIComponent(t.sectionId)}" title="Seite im großen Handschriften-Viewer öffnen">${esc(p.displayLabel || "S. " + n)} ↗</a>
    </figure>`;
  }
  return out;
}

/** Gelbe Markierungen in die Ausschnitte eines Paragraphen zeichnen. */
export function paintCropMarks(row, byPage, range, satz = null) {
  for (const fig of row.querySelectorAll(".ms-crop")) {
    const g = fig.querySelector(".crop-marks");
    const n = Number(fig.dataset.page);
    const reg = byPage.get(n);
    if (!g || !reg) continue;
    // Seitenmaße in Pixeln trägt das Abdunkelungs-Rechteck.
    const full = fig.querySelector(".crop-dim");
    const W = Number(full.getAttribute("width"));
    const H = Number(full.getAttribute("height"));
    const rects = byPage.curated
      ? satz == null ? [] : reg.filter((l) => l.satz === satz).map((l) => l.rect)
      : range ? rangeRects(reg, range.start, range.end) : [];
    g.innerHTML = rects.map(([x, y, w, h]) => `<rect class="mk" x="${x * W}" y="${y * H - h * H * 0.15}" width="${w * W}" height="${h * H * 1.3}" rx="3"/>`).join("");
  }
}
