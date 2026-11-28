// Zeilen der Dresdner Hs. je Seite mit Zuordnung zum Editionstext – ohne DOM, auch in Node nutzbar.

/** Textzeilen einer Seite aus den Transkriptionen bauen. */
export function linesForPage(data, pageNumber) {
  const regions = data.lineRegions?.[String(pageNumber)]?.lines || [];
  const byLine = new Map();
  for (const t of data.transcriptionsByPage.get(pageNumber) || []) {
    const a = data.articleById.get(t.articleId);
    for (const r of t.textRegions) {
      if (r.pageNumber !== pageNumber || !regions[r.line]) continue;
      if (!byLine.has(r.line)) byLine.set(r.line, []);
      byLine.get(r.line).push({
        sectionId: t.sectionId,
        articleId: t.articleId,
        text: t.plainText.slice(r.from, r.to).trim(),
        from: r.from,
        to: r.to,
        label: `${a?.label || t.articleId} § ${t.section} (Zuordnung geschätzt)`,
        order: (data.articleIndex.get(t.articleId) ?? 0) * 100 + t.section,
      });
    }
  }
  // Teilen sich mehrere §§ eine Zeile, bleibt physicalRect immer die gemessene
  // Handschriftenzeile. rect teilt nur den sichtbaren Editionstext nach Textlänge.
  const out = [];
  for (const [line, items] of byLine) {
    items.sort((a, b) => a.order - b.order);
    const [x, y, w, h] = regions[line];
    const total = items.reduce((n, it) => n + Math.max(1, it.text.length), 0);
    let cx = x;
    for (const it of items) {
      const iw = (w * Math.max(1, it.text.length)) / total;
      out.push({ ...it, rect: [cx, y, iw, h], physicalRect: [x, y, w, h], partial: items.length > 1 });
      cx += iw;
    }
  }
  return out;
}
