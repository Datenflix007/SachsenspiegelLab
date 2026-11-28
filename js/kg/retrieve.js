// Suchkern für die Fragen-Seite – läuft identisch im Browser und in Node (Tests, Evaluation).
//
// Drei Rankings über die Chunks (Paragraphen und Rechtssätze):
//   1. dicht:   Kosinus zwischen Frage- und Chunk-Embedding (multilingual-e5-small, Int8)
//   2. lexikal: BM25 über Übersetzung, Rechtssatz, Originaltext und Konzeptnamen
//   3. Graph:   in der Frage erkannte Rollen/Begriffe (inkl. Oberbegriffe) → Chunks mit diesen Tags
// Zusammenführung per Reciprocal Rank Fusion, dann Aggregation auf Paragraphen und Graph-Erweiterung
// (Querverweise, gleiche Rolle/Begriff).

const STOP = new Set(
  "der die das den dem des ein eine einer eines einem einen und oder aber auch nicht kein keine keiner was wer wie wo wann warum wieso welche welcher welches ist sind war wird werden wurde darf dürfen muss müssen kann können soll sollen hat haben hatte mit ohne von vom zu zur zum im in am an auf aus bei für über unter nach vor durch gegen um als wenn dass ob so sich sie er es ihr ihre ihren ihrem ihres sein seine seiner seinem seinen man noch nur schon dann denn doch sachsenspiegel laut gemäß".split(
    " "
  )
);

export function fold(s) {
  return s
    .toLowerCase()
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

/** einfache Stammformbildung für Deutsch/Mittelniederdeutsch (bewusst grob) */
export function stem(w) {
  let t = w;
  for (const suf of ["innen", "ungen", "heit", "keit", "lich", "ung", "ern", "en", "er", "es", "em", "e", "n", "s"]) {
    if (t.length - suf.length >= 4 && t.endsWith(suf)) {
      t = t.slice(0, -suf.length);
      break;
    }
  }
  return t;
}

export function tokens(s, { keepStop = false } = {}) {
  return fold(s)
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 1 && (keepStop || !STOP.has(w)))
    .map(stem);
}

// ---------------- BM25 ----------------
export function buildBm25(docs) {
  const N = docs.length;
  const tfs = docs.map((d) => {
    const m = new Map();
    for (const t of tokens(d)) m.set(t, (m.get(t) || 0) + 1);
    return m;
  });
  const lens = tfs.map((m) => [...m.values()].reduce((a, b) => a + b, 0));
  const avg = lens.reduce((a, b) => a + b, 0) / Math.max(N, 1);
  const df = new Map();
  for (const m of tfs) for (const t of m.keys()) df.set(t, (df.get(t) || 0) + 1);
  return { N, tfs, lens, avg, df };
}

export function bm25Scores(bm, query, k1 = 1.2, b = 0.75) {
  const q = [...new Set(tokens(query))];
  const out = new Float32Array(bm.N);
  for (const t of q) {
    const n = bm.df.get(t);
    if (!n) continue;
    const idf = Math.log(1 + (bm.N - n + 0.5) / (n + 0.5));
    for (let i = 0; i < bm.N; i++) {
      const f = bm.tfs[i].get(t);
      if (!f) continue;
      out[i] += (idf * f * (k1 + 1)) / (f + k1 * (1 - b + (b * bm.lens[i]) / bm.avg));
    }
  }
  return out;
}

// ---------------- Konzepte ----------------
/** Konzept-Erkennung: Label, Alt-Labels und Originalformen als Token-Folgen */
export function buildConceptMatcher(concepts) {
  const forms = [];
  for (const c of concepts) {
    const surfaces = [c.label.replace(/\s*\(.*?\)\s*/g, " "), ...(c.alt_labels || []), ...(c.formen_original || [])];
    for (const s of surfaces) {
      const tk = tokens(s);
      if (tk.length) forms.push({ id: c.id, tk });
    }
  }
  const byId = new Map(concepts.map((c) => [c.id, c]));
  return { forms, byId };
}

export function detectConcepts(matcher, question) {
  const q = new Set(tokens(question));
  const found = new Map(); // id → Länge der Fundform (spezifischere gewinnen)
  for (const f of matcher.forms) {
    if (f.tk.every((t) => q.has(t))) found.set(f.id, Math.max(found.get(f.id) || 0, f.tk.length));
  }
  // allgemeines „person“/„mann“ nur, wenn nichts Spezifischeres gefunden wurde
  const ids = [...found.keys()];
  return ids.filter((id) => !(["rolle:person"].includes(id) && ids.length > 1));
}

// sehr allgemeine Rollen: treffen fast jeden Rechtssatz und sollen das Ranking nicht dominieren
const GENERISCH = new Set(["rolle:person", "rolle:mann", "rolle:frau"]);

/**
 * Gewichte je Konzept: gefunden = 1, verwandte Konzepte (skos:related, z. B. Vormund ↔ Vormundschaft) = 0.8,
 * Oberbegriffe (Regeln für „Frau“ gelten auch für die Witwe) = 0.6, 0.36 …
 */
export function conceptWeights(matcher, ids) {
  const w = new Map();
  const up = (id, weight, depth) => {
    if (!id || depth > 3) return;
    if ((w.get(id) || 0) < weight) w.set(id, weight);
    for (const b of matcher.byId.get(id)?.broader || []) if (b !== "rolle:person") up(b, weight * 0.6, depth + 1);
  };
  for (const id of ids) {
    up(id, GENERISCH.has(id) ? 0.4 : 1, 0);
    for (const r of matcher.byId.get(id)?.related || []) up(r, 0.8, 1);
  }
  return w;
}

/** Modalität der Frage („darf nicht“, „muss“, „darf“) – verstärkt passende Rechtssätze. */
export function detectModality(question) {
  const q = fold(question);
  const erlaubt = /\b(darf|durfen|darfst|kann|konnen|erlaubt|berechtigt)\b/.test(q);
  const nicht = /\b(nicht|kein|keine|verboten|untersagt|ohne zustimmung|ohne erlaubnis)\b/.test(q);
  if (/\bverboten\b|\buntersagt\b/.test(q) || (erlaubt && nicht)) return "darf_nicht";
  if (/\b(muss|mussen|pflicht|verpflichtet|soll|sollen|braucht|brauchen)\b/.test(q)) return "muss";
  if (erlaubt) return "darf";
  return null;
}

// ---------------- Dicht ----------------
export function dequantize(int8, dim) {
  const n = int8.length / dim;
  const out = new Float32Array(int8.length);
  for (let i = 0; i < n; i++) {
    let norm = 0;
    for (let j = 0; j < dim; j++) {
      const v = int8[i * dim + j] / 127;
      out[i * dim + j] = v;
      norm += v * v;
    }
    norm = Math.sqrt(norm) || 1;
    for (let j = 0; j < dim; j++) out[i * dim + j] /= norm;
  }
  return out;
}

export function denseScores(vectors, dim, qvec) {
  const n = vectors.length / dim;
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let s = 0;
    for (let j = 0; j < dim; j++) s += vectors[i * dim + j] * qvec[j];
    out[i] = s;
  }
  return out;
}

const rankOf = (scores) => {
  const idx = [...scores.keys()].filter((i) => scores[i] > 0).sort((a, b) => scores[b] - scores[a]);
  const r = new Map();
  idx.forEach((i, k) => r.set(i, k));
  return r;
};

// ---------------- Index ----------------
export function createRetriever({ chunks, concepts, articles, wissen = [], vectors = null, dim = 0 }) {
  const matcher = buildConceptMatcher(concepts);
  const bm = buildBm25(chunks.map((c) => c.lex));
  const sectionIndex = new Map();
  for (const a of Object.values(articles)) for (const p of a.paragraphen) sectionIndex.set(p.id, { article: a, paragraph: p });
  const wissenIndex = new Map(wissen.map((w) => [w.id, w]));
  return { chunks, concepts, articles, wissenIndex, vectors, dim, matcher, bm, sectionIndex };
}

/**
 * Suche. qvec: normierter Frage-Vektor (oder null → nur lexikal + Graph).
 * Rückgabe: { concepts, sections:[{sectionId, score, via, chunks:[…]}], ranking:[…] }
 */
export function search(R, question, qvec, { topSections = 6, expand = 3, maxWissen = 2, rrfK = 60, weights = { dense: 1, bm25: 0.8, graph: 1, selten: 1 } } = {}) {
  const n = R.chunks.length;
  const detected = detectConcepts(R.matcher, question);
  const cw = conceptWeights(R.matcher, detected);
  const modality = detectModality(question);

  const lex = bm25Scores(R.bm, question);
  const graph = new Float32Array(n);
  R.chunks.forEach((c, i) => {
    let s = 0;
    for (const t of c.tags) s += (cw.get(t) || 0) * (c.typ === "rechtssatz" ? 1 : 0.6);
    // Rechtssätze, deren Adressat/Objekt eine erkannte Rolle ist, zählen doppelt
    let roleHit = false;
    for (const t of c.roles || []) if (cw.get(t) >= 0.6) {
      s += cw.get(t);
      roleHit = true;
    }
    // passende Modalität bei passender Rolle
    if (modality && roleHit && c.modalitaet === modality) s += 0.8;
    graph[i] = s;
  });
  const dense = qvec && R.vectors ? denseScores(R.vectors, R.dim, qvec) : null;

  const ranks = { bm25: rankOf(lex), graph: rankOf(graph), ...(dense ? { dense: rankOf(dense) } : {}) };
  const fused = new Float32Array(n);
  for (const [name, r] of Object.entries(ranks)) for (const [i, k] of r) fused[i] += (weights[name] ?? 1) / (rrfK + k + 1);

  // Seltene Fachwörter der Frage (in < 2 % der Chunks, z. B. „Morgengabe“, „Diebstahl“) wörtlich im Chunk:
  // eigener Bonus, damit ein klarer Worttreffer nicht von Chunks mit drei mittelmäßigen Signalen verdrängt wird.
  const rare = [...new Set(tokens(question))].filter((t) => {
    const n = R.bm.df.get(t) || 0;
    return n > 0 && n / R.bm.N < 0.02;
  });
  if (rare.length) {
    R.chunks.forEach((c, i) => {
      const hits = rare.filter((t) => R.bm.tfs[i].has(t)).length;
      if (hits) fused[i] += ((weights.selten ?? 1) * hits) / (rrfK + 1);
    });
  }
  const order = [...fused.keys()].filter((i) => fused[i] > 0).sort((a, b) => fused[b] - fused[a]);
  // Aggregation je Paragraph: bester Chunk + 30 % der weiteren
  const bySec = new Map();
  for (const i of order) {
    const c = R.chunks[i];
    const e = bySec.get(c.sectionId) || { sectionId: c.sectionId, best: 0, rest: 0, chunks: [] };
    if (!e.chunks.length) e.best = fused[i];
    else if ((e.n = (e.n || 0) + 1) <= 1) e.rest += fused[i]; // nur der zweitbeste Chunk zählt mit (sonst gewinnen §§ mit vielen Rechtssätzen)
    e.chunks.push({ ...c, score: fused[i], dense: dense ? dense[i] : null, bm25: lex[i], graph: graph[i] });
    bySec.set(c.sectionId, e);
  }
  // Hintergrundwissen (knowledge.md) nur bei wörtlichem Bezug zur Frage und höchstens maxWissen Abschnitte
  const isWissen = (e) => e.chunks[0].typ === "wissen";
  const secs = [...bySec.values()]
    .filter((e) => !isWissen(e) || e.chunks.some((c) => c.bm25 > 0))
    .map((e) => ({ ...e, score: e.best + 0.3 * e.rest, via: isWissen(e) ? "wissen" : "suche" }))
    .sort((a, b) => b.score - a.score);
  const primary = [];
  let nW = 0;
  for (const e of secs) {
    if (primary.length >= topSections) break;
    if (isWissen(e)) {
      if (nW >= maxWissen) continue;
      nW++;
    }
    primary.push(e);
  }
  const chosen = new Set(primary.map((s) => s.sectionId));

  // Graph-Erweiterung 1: Querverweise der beiden besten Artikel
  const extra = [];
  for (const s of primary.slice(0, 2)) {
    const art = R.sectionIndex.get(s.sectionId)?.article;
    for (const q of art?.querverweise || []) {
      const targetArt = q.ziel.replace(/-s\d+$/, "");
      const cand = secs.find((x) => !chosen.has(x.sectionId) && x.sectionId.startsWith(targetArt + "-s"));
      if (cand && extra.length < expand) {
        extra.push({ ...cand, via: `querverweis von ${art.zitierform}` });
        chosen.add(cand.sectionId);
      }
    }
  }
  // Graph-Erweiterung 2: Rechtssätze mit genau der erkannten Rolle als Adressat/Objekt
  for (const s of secs) {
    if (extra.length >= expand) break;
    if (chosen.has(s.sectionId) || s.via === "wissen") continue;
    if (s.chunks.some((c) => c.typ === "rechtssatz" && (c.roles || []).some((r) => detected.includes(r)))) {
      extra.push({ ...s, via: "gleiche Rolle" });
      chosen.add(s.sectionId);
    }
  }
  return { concepts: detected, modality, sections: [...primary, ...extra], ranking: secs };
}

// ---------------- Belegpaket ----------------
const MOD = { darf: "darf", muss: "muss", darf_nicht: "darf nicht / kann nicht", ist: "ist", wird: "wird" };

/**
 * Belegpaket für den Prompt; maxChars begrenzt die Länge (ca. 3,5 Zeichen je Token).
 * begriffe: Definitionen der erkannten Konzepte und der Begriffe aus den besten Belegen anhängen (max. maxBegriffe),
 * damit die Antwort Begriffe erklären kann – zitiert als [Begriff: …].
 */
export function buildEvidence(R, result, { maxChars = 7600, begriffe = true, maxBegriffe = 8 } = {}) {
  const blocks = [];
  let used = 0;
  for (const s of result.sections) {
    const w = R.wissenIndex?.get(s.sectionId);
    if (w) {
      const block = `[Wissen: ${w.titel}] – Hintergrundwissen aus knowledge.md (${w.status}), KEIN Sachsenspiegel-Text
${w.text}`;
      if (used + block.length > maxChars && blocks.length) continue;
      used += block.length;
      blocks.push({ sectionId: w.id, zitierform: `Wissen: ${w.titel}`, via: "wissen", wissen: true, text: block });
      continue;
    }
    const hit = R.sectionIndex.get(s.sectionId);
    if (!hit) continue;
    const { article: a, paragraph: p } = hit;
    const lines = [
      `[${p.zitierform}] – ${a.titel_modern.text}${s.via !== "suche" ? ` (ergänzt: ${s.via})` : ""}`,
      `Übersetzung: ${p.uebersetzung_frei.text}`,
      ...(p.rechtssaetze.length ? ["Rechtssätze:", ...p.rechtssaetze.map((r) => `- ${r.satz}${r.ausnahme ? ` Ausnahme: ${r.ausnahme}.` : ""}`)] : []),
    ];
    const orig = `Original (mittelniederdeutsch): ${p.text_original.text}`;
    let block = [...lines, orig].join("\n");
    if (used + block.length > maxChars) block = lines.join("\n");
    if (used + block.length > maxChars && blocks.length) break;
    used += block.length;
    blocks.push({ sectionId: p.id, zitierform: p.zitierform, via: s.via, text: block });
  }
  if (begriffe) {
    const ids = [];
    const add = (id) => id && !ids.includes(id) && R.matcher.byId.get(id)?.definition?.text && ids.push(id);
    (result.concepts || []).forEach(add);
    for (const b of blocks.filter((x) => !x.wissen).slice(0, 3)) {
      const hit = R.sectionIndex.get(b.sectionId);
      for (const r of hit?.paragraph.rechtssaetze || []) [r.adressat, r.objekt_rolle, ...(r.begriffe || [])].forEach(add);
    }
    for (const id of ids.filter((x) => x !== "rolle:person").slice(0, maxBegriffe)) {
      const c = R.matcher.byId.get(id);
      const block = `[Begriff: ${c.label}] – Begriffserklärung des SachsenspiegelLab (${c.provenienz === "geprüft" ? "geprüft" : "KI-Entwurf"}), KEIN Sachsenspiegel-Text
${c.definition.text}${c.formen_original?.length ? ` Im Text: ${c.formen_original.join(", ")}.` : ""}`;
      if (used + block.length > maxChars + 900) break;
      used += block.length;
      blocks.push({ sectionId: c.id, zitierform: `Begriff: ${c.label}`, via: "begriff", begriff: true, aliase: [c.label, c.label.replace(/\s*\(.*?\)\s*/g, " ").trim(), ...(c.alt_labels || []), ...(c.formen_original || [])], text: block });
    }
  }
  return blocks;
}
