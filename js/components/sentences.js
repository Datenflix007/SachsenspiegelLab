// Satzgrenzen und Satzzuordnung Übertragung ↔ Original – ohne DOM, auch in Node nutzbar.

/** Satzgrenzen als Zeichenbereiche [{start, end}] (end exklusiv, ohne folgendes Leerzeichen). */
export function splitSentences(text, { strict = true } = {}) {
  const out = [];
  // Übertragung: Grenze nur vor Großbuchstaben/Anführung; Original: nach jedem Punkt.
  const re = strict ? /[.!?]["“”»«]?(?=\s+[„"«»(A-ZÄÖÜ])/g : /[.!?]["“”»«*]?(?=\s+\S)/g;
  let start = 0;
  let m;
  while ((m = re.exec(text))) {
    const end = m.index + m[0].length;
    // Abkürzungen wie „N.“ oder „z. B.“ nicht als Satzende werten
    const word = text.slice(start, end).match(/(\S+)$/)?.[1] || "";
    if (/^(?:[A-ZÄÖÜ]|z\.\s?B|bzw|vgl|Art|S|Bl|Nr|ca)\.$/.test(word)) continue;
    if (end - start > 1) out.push({ start, end });
    start = end;
    while (start < text.length && /\s/.test(text[start])) start++;
  }
  if (start < text.length) out.push({ start, end: text.length });
  return out;
}

/**
 * Ordnet jedem Satz der Übertragung einen Zeichenbereich im Original zu.
 * Gleiche Satzzahl → 1:1. Sonst anteilig nach Textmenge, an Satz- bzw. Wortgrenzen ausgerichtet.
 */
export function alignSentences(trans, orig) {
  const T = splitSentences(trans, { strict: true });
  if (!T.length || !orig) return { exact: false, items: [] };
  const O = splitSentences(orig, { strict: false });
  if (O.length === T.length) return { exact: true, items: T.map((t, i) => ({ t, o: O[i] })) };
  const tl = trans.length;
  const ol = orig.length;
  const bounds = O.map((s) => s.end);
  const items = [];
  let prev = 0;
  T.forEach((t, i) => {
    let end = ol;
    if (i < T.length - 1) {
      const target = (t.end / tl) * ol;
      const near = bounds.filter((b) => b > prev + 3 && b < ol).sort((a, b) => Math.abs(a - target) - Math.abs(b - target))[0];
      if (near != null && Math.abs(near - target) < ol * 0.12) end = near;
      else {
        // nächste Wortgrenze
        let k = Math.max(prev + 1, Math.round(target));
        while (k < ol && !/\s/.test(orig[k])) k++;
        end = Math.min(k, ol);
      }
    }
    if (end <= prev) end = Math.min(ol, prev + 1);
    let start = prev;
    while (start < end && /\s/.test(orig[start])) start++;
    items.push({ t, o: { start, end } });
    prev = end;
  });
  return { exact: false, items };
}
