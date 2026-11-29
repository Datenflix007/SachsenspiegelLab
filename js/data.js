// Lädt alle Projektdaten und baut Indizes für schnelle Zugriffe.

const FILES = {
  articles: "data/articles.json",
  transcriptions: "data/transcriptions.json",
  pages: "data/manuscript-pages.json",
  themes: "data/themes.json",
  synonyms: "data/synonyms.json",
  projectAnnotations: "data/project-annotations.json",
  lineRegions: "data/line-regions.json",
  lineRegionOverrides: "data/line-region-overrides.json",
};

async function getJson(url) {
  const res = await fetch(url, { cache: "no-cache" });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res.json();
}

/** Apply source-controlled manual corrections without rewriting the detector output. */
export function withLineRegionOverrides(base, overrides) {
  const pages = Object.fromEntries(
    Object.entries(base || {}).map(([pageNumber, page]) => [pageNumber, { ...page, lines: [...(page.lines || [])] }])
  );
  for (const [pageNumber, patch] of Object.entries(overrides?.pages || {})) {
    const page = pages[pageNumber];
    if (!page || !patch?.lines) continue;
    for (const [lineNumber, rect] of Object.entries(patch.lines)) {
      const index = Number(lineNumber);
      if (Number.isInteger(index) && index >= 0 && Array.isArray(rect) && rect.length === 4 && rect.every(Number.isFinite)) page.lines[index] = rect;
    }
  }
  return pages;
}

export async function loadData() {
  const entries = await Promise.all(Object.entries(FILES).map(async ([k, url]) => [k, await getJson(url)]));
  // Wissensgraph (optional): neue Felder für die Artikelansicht; fehlt er, bleibt alles wie bisher
  const [kg, kgManifest] = await Promise.all([
    getJson("build/kg.json").catch(() => null),
    getJson("build/manifest.json").catch(() => null),
  ]);
  return buildData(Object.fromEntries(entries), kg, kgManifest);
}

/** Indizes aus den Rohdaten (ohne fetch/DOM – auch im Build nutzbar). raw: Inhalt der FILES. */
export function buildData(raw, kg = null, kgManifest = null) {
  const articles = raw.articles.articles;
  const books = raw.articles.books;
  const articleById = new Map(articles.map((a) => [a.id, a]));
  const articleIndex = new Map(articles.map((a, i) => [a.id, i]));

  const transcriptions = raw.transcriptions.transcriptions;
  const sectionsByArticle = new Map();
  for (const t of transcriptions) {
    if (!sectionsByArticle.has(t.articleId)) sectionsByArticle.set(t.articleId, []);
    sectionsByArticle.get(t.articleId).push(t);
  }
  for (const list of sectionsByArticle.values()) list.sort((a, b) => a.section - b.section);

  // Seite → Transkriptionen, deren Text (geschätzt) auf dieser Seite steht
  const transcriptionsByPage = new Map();
  for (const t of transcriptions) {
    for (const n of new Set((t.textRegions || []).map((r) => r.pageNumber))) {
      if (!transcriptionsByPage.has(n)) transcriptionsByPage.set(n, []);
      transcriptionsByPage.get(n).push(t);
    }
  }
  const sectionById = new Map(transcriptions.map((t) => [t.sectionId, t]));

  const pages = raw.pages.pages;
  const pageByNumber = new Map(pages.map((p) => [p.pageNumber, p]));
  // Seite → Artikel (aus den Artikel-Seitenzuordnungen)
  const articlesByPage = new Map();
  for (const a of articles) {
    for (const p of a.pages) {
      if (!articlesByPage.has(p.pageNumber)) articlesByPage.set(p.pageNumber, []);
      articlesByPage.get(p.pageNumber).push({ article: a, mapping: p });
    }
  }

  const synonymGroups = raw.synonyms.groups.map((g) => g.map((w) => w.toLowerCase()));
  const lineRegions = withLineRegionOverrides(raw.lineRegions.pages || {}, raw.lineRegionOverrides);

  return {
    meta: { pagesTitle: raw.pages.title, attribution: raw.pages.attribution, license: raw.pages.license, structures: raw.pages.structures, counts: raw.articles.counts },
    books,
    articles,
    articleById,
    articleIndex,
    transcriptions,
    transcriptionsByPage,
    sectionById,
    lineRegions,
    sectionsByArticle,
    pages,
    pageByNumber,
    articlesByPage,
    themes: raw.themes.themes,
    synonymGroups,
    projectAnnotations: raw.projectAnnotations.annotations || [],
    kg: kg ? { articles: kg.articles, conceptById: new Map(kg.concepts.map((c) => [c.id, c])) } : null,
    graphDataPoints: Number.isFinite(kgManifest?.counts?.triples) ? kgManifest.counts.triples : null,
  };
}

/** Artikel, die zu einem Themen-Intervall gehören. */
export function articlesForTheme(data, theme) {
  const out = [];
  for (const ref of theme.refs) {
    for (let n = ref.from; n <= ref.to; n++) {
      const a = data.articleById.get(`${ref.book}-${n}`);
      if (a && !out.some((x) => x.article.id === a.id)) out.push({ article: a, sections: ref.sections || null });
    }
  }
  return out;
}

/** Kurzlabel für Seiten: "S. 15 · Bl. 4r" */
export const pageLabel = (p) => (p ? `S. ${p.pageNumber}${p.label ? ` · Bl. ${p.label}` : ""}` : "");
