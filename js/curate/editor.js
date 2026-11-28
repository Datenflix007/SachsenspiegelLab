// Kurationseditor für die Markierungen der Dresdner Bilderhandschrift (nur lokal, über scripts/dev-server.mjs).
//
// Bedienung: Markierung anklicken (Shift = mehrere) · ziehen = verschieben · Anfasser = Größe ·
// Pfeiltasten = 1 px (Shift 10 px), Alt+Pfeile = Größe · N = neu zeichnen, V = auswählen · Entf = löschen ·
// Strg+Z / Strg+Y = rückgängig / wiederholen · Mausrad = Zoom · Ziehen auf freier Fläche = Bild verschieben.
// Alle Koordinaten in Bildpixeln der IIIF-Ressource (volle Auflösung).

import { esc } from "../util.js";
import { autoMarks, fromAnnotation, toAnnotation, emptyFile, sentencesOf, imageSize, diffMarks, PROVENIENZ } from "./marks.js";

const COLORS = ["#38bdf8", "#f472b6", "#a3e635", "#fb923c", "#c084fc", "#facc15", "#2dd4bf"];
const SVGNS = "http://www.w3.org/2000/svg";
const api = (path, opts = {}) =>
  fetch(`/__kuration/${path}`, { ...opts, headers: { "content-type": "application/json", "x-kuration": "1", ...(opts.headers || {}) } }).then(async (r) => {
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(j.fehler ? [].concat(j.fehler).join("; ") : `HTTP ${r.status}`), { details: j });
    return j;
  });
const uid = () => (crypto.randomUUID ? crypto.randomUUID().slice(0, 8) : Math.random().toString(36).slice(2, 10));
const today = () => new Date().toISOString().slice(0, 10);

export async function openEditor({ data, articleId, page, sectionId = null, status }) {
  const article = data.articleById.get(articleId);
  const sections = data.sectionsByArticle.get(articleId) || [];
  const secById = new Map(sections.map((t) => [t.sectionId, t]));
  const color = new Map(sections.map((t, i) => [t.sectionId, COLORS[i % COLORS.length]]));
  const sentences = new Map(sections.map((t) => [t.sectionId, sentencesOf(t)]));
  const user = status?.user || "unbekannt";
  const draftKey = `ssl.kuration.draft.${articleId}`;

  // ---------- Zustand ----------
  const loaded = await api(`datei/${articleId}`);
  let savedFile = loaded.datei || emptyFile(articleId);
  const draftBasis = () => JSON.stringify(savedFile);
  const fromFile = (file) => {
    const marks = [];
    const paras = {};
    for (const t of sections) {
      const p = file.paragraphen?.[t.sectionId];
      paras[t.sectionId] = {
        kuratiert: !!p?.kuratiert,
        seiten: p?.seiten || null,
        textRegions: Array.isArray(p?.textRegions) ? structuredClone(p.textRegions) : null,
      };
      if (p?.kuratiert) marks.push(...file.items.filter((a) => a.paragraph === t.sectionId).map(fromAnnotation));
      else marks.push(...autoMarks(data, t));
    }
    return { marks, paras };
  };
  let baseline = fromFile(savedFile); // Stand der Datei (bzw. automatisch) – für Vorher/Nachher und Diff
  let state = structuredClone(baseline);
  let restored = false;
  try {
    const d = JSON.parse(localStorage.getItem(draftKey) || "null");
    if (d?.state && d.basis === draftBasis()) {
      state = d.state;
      restored = true;
    }
  } catch {}
  const undo = [];
  const redo = [];
  let sel = new Set();
  let tool = "select";
  let showBefore = false;
  let hoverSatz = null; // {sid, satz}
  let textSel = null; // { sid, index }: ausgewählte Zeilenbindung des Editionstextes
  let textEdge = "start"; // Start oder Ende für Alt+←/→
  let textKeyboard = false;
  let lastPointer = null;
  const pages = [...new Set([...sections.flatMap((t) => t.pages || []), ...state.marks.map((m) => m.page)])].sort((a, b) => a - b);
  let curPage = pages.includes(page) ? page : pages[0];
  // Der Seiten-Viewer übergibt seinen per ?s= ausgewählten Paragraphen. Dadurch
  // öffnen Artikel- und Seitenansicht denselben Editor auch wirklich im selben Kontext.
  let activeSid = sectionId && secById.has(sectionId) ? sectionId : sections[0]?.sectionId;

  const snapshot = () => JSON.stringify(state);
  const commitHistory = (before) => {
    if (before !== snapshot()) {
      undo.push(before);
      redo.length = 0;
      persist();
    }
  };
  const persist = () => {
    try {
      localStorage.setItem(draftKey, JSON.stringify({ state, basis: draftBasis(), zeit: new Date().toISOString() }));
    } catch {}
    renderAll();
  };
  const dirty = () => JSON.stringify(state) !== JSON.stringify(baseline);
  const touch = (m) => {
    // Änderung an einer Markierung: Provenienz und Paragraph als kuratiert kennzeichnen
    if (m.provenienz === "automatisch") {
      m.provenienz = "kuratiert";
      m.basiertAuf = m.basiertAuf || m.id;
    }
    if (m.provenienz === "bestätigt") m.provenienz = "kuratiert";
    m.creator = user;
    m.modified = new Date().toISOString();
    state.paras[m.sectionId].kuratiert = true;
  };
  const marksOnPage = () => state.marks.filter((m) => m.page === curPage);
  const byId = (id) => state.marks.find((m) => m.id === id);
  const { width: W, height: H } = imageSize(data, curPage);
  const dims = () => imageSize(data, curPage);
  const textRegionsOf = (sid) => state.paras[sid]?.textRegions || secById.get(sid)?.textRegions || [];
  const ownTextRegions = (sid) => {
    const p = state.paras[sid];
    if (!p.textRegions) p.textRegions = structuredClone(secById.get(sid)?.textRegions || []);
    return p.textRegions;
  };
  const sortedTextRegions = (sid) =>
    textRegionsOf(sid)
      .map((r, index) => ({ r, index }))
      .sort((a, b) => a.r.pageNumber - b.r.pageNumber || a.r.line - b.r.line || a.r.from - b.r.from);

  // JavaScript speichert die Offsets des Editionstextes als UTF-16-Indizes. Für die
  // Bedienung springen wir trotzdem an Graphemgrenzen, damit nie ein sichtbares Zeichen
  // halbiert wird. Der gespeicherte Index bleibt mit String.slice() kompatibel.
  const graphemeOffsets = (text) => {
    if (Intl.Segmenter) return [...new Intl.Segmenter("de", { granularity: "grapheme" }).segment(text)].map((part) => part.index).concat(text.length);
    const out = [];
    for (let i = 0; i < text.length; ) {
      out.push(i);
      i += String.fromCodePoint(text.codePointAt(i)).length;
    }
    return out.concat(text.length);
  };
  const nextBoundary = (text, at, direction) => {
    const offsets = graphemeOffsets(text);
    const exact = offsets.indexOf(at);
    if (exact >= 0) return offsets[Math.max(0, Math.min(offsets.length - 1, exact + direction))];
    if (direction < 0) return [...offsets].reverse().find((x) => x < at) ?? 0;
    return offsets.find((x) => x > at) ?? text.length;
  };
  const sourceRegionsFor = (t) => state.paras[t.sectionId]?.textRegions || t.textRegions || [];
  function textRegionRect(sid, index) {
    const target = textRegionsOf(sid)[index];
    if (!target) return null;
    const page = data.lineRegions?.[String(target.pageNumber)];
    const line = page?.lines?.[target.line];
    if (!line) return null;
    const fragments = [];
    for (const t of data.transcriptionsByPage.get(target.pageNumber) || []) {
      sourceRegionsFor(t).forEach((r, regionIndex) => {
        if (r.pageNumber !== target.pageNumber || r.line !== target.line) return;
        const text = t.plainText.slice(r.from, r.to).trim();
        fragments.push({ sectionId: t.sectionId, regionIndex, length: Math.max(1, text.length), order: (data.articleIndex.get(t.articleId) ?? 0) * 100 + t.section });
      });
    }
    if (!fragments.some((f) => f.sectionId === sid && f.regionIndex === index)) {
      const t = secById.get(sid);
      fragments.push({ sectionId: sid, regionIndex: index, length: Math.max(1, t?.plainText.slice(target.from, target.to).trim().length || 0), order: (data.articleIndex.get(t?.articleId) ?? 0) * 100 + (t?.section || 0) });
    }
    fragments.sort((a, b) => a.order - b.order || a.regionIndex - b.regionIndex);
    const total = fragments.reduce((sum, fragment) => sum + fragment.length, 0);
    let x = line[0];
    for (const fragment of fragments) {
      const w = (line[2] * fragment.length) / total;
      if (fragment.sectionId === sid && fragment.regionIndex === index) return [x, line[1], w, line[3]];
      x += w;
    }
    return null;
  }
  function nudgeTextBoundary(sid, index, edge, delta) {
    const t = secById.get(sid);
    const text = t?.plainText || "";
    const target = textRegionsOf(sid)[index];
    if (!target || !text) return;
    const hadOwnRegions = !!state.paras[sid]?.textRegions;
    const regions = ownTextRegions(sid);
    const region = regions[index];
    if (!region) return;
    const direction = Math.sign(delta);
    let changed = false;
    for (let step = 0; step < Math.abs(delta); step++) {
      const before = edge === "start" ? region.from : region.to;
      const next = nextBoundary(text, before, direction);
      if (next === before) break;
      if (edge === "start") {
        const min = index ? regions[index - 1].from + 1 : 0;
        if (next < min || next >= region.to) break;
        region.from = next;
        if (index) regions[index - 1].to = next;
        changed = true;
      } else {
        const max = index < regions.length - 1 ? regions[index + 1].to - 1 : text.length;
        if (next <= region.from || next > max) break;
        region.to = next;
        if (index < regions.length - 1) regions[index + 1].from = next;
        changed = true;
      }
    }
    if (!changed && !hadOwnRegions) state.paras[sid].textRegions = null;
  }

  // ---------- DOM ----------
  const dlg = document.createElement("dialog");
  dlg.className = "kur-dialog";
  dlg.innerHTML = `
    <div class="kur">
      <div class="kur-stagewrap">
        <svg class="kur-stage" xmlns="${SVGNS}" tabindex="0" aria-label="Seite der Handschrift mit Markierungen">
          <image class="kur-img" x="0" y="0" preserveAspectRatio="none"/>
           <g class="kur-text-regions"></g><g class="kur-marks"></g><g class="kur-before"></g><g class="kur-handles"></g>
          <rect class="kur-draft" visible="false"/>
        </svg>
        <div class="kur-zoom">
          <button type="button" data-z="in" title="Vergrößern (Mausrad)">+</button>
          <button type="button" data-z="out" title="Verkleinern">−</button>
          <button type="button" data-z="fit" title="Auf Markierungen einpassen">⤢</button>
        </div>
        <p class="kur-help">Klick wählt · Shift+Klick mehrere · Ziehen verschiebt · Anfasser ändern die Größe · Pfeile 1 px (Shift 10 px), Alt+Pfeile Größe · Mausrad zoomt · Ziehen auf freier Fläche verschiebt das Bild</p>
      </div>
      <aside class="kur-panel">
        <header class="kur-head">
          <div><span class="eyebrow">Kuration · lokal</span><h2>${esc(article.label)}${article.title ? ` – ${esc(article.title)}` : ""}</h2></div>
          <button type="button" class="btn btn--ghost btn--small" data-close title="Schließen (Entwurf bleibt erhalten)">✕</button>
        </header>
        <p class="kur-status" data-status></p>
        <div class="kur-row">
          <label>Seite <select data-page>${pages.map((n) => `<option value="${n}">${esc(data.pageByNumber.get(n)?.displayLabel || n)} (S. ${n})</option>`).join("")}</select></label>
          <label>Paragraph <select data-active>${sections.map((t) => `<option value="${t.sectionId}">§ ${t.section}</option>`).join("")}</select></label>
        </div>
        <div class="kur-tools" role="toolbar" aria-label="Werkzeuge">
          <button type="button" data-tool="select" title="Auswählen (V)">↖ Auswählen</button>
          <button type="button" data-tool="draw" title="Neue Markierung zeichnen (N)">▭ Neu</button>
          <button type="button" data-act="split" title="Ausgewählte Markierung an der zuletzt geklickten Stelle teilen">✂ Teilen</button>
          <button type="button" data-act="join" title="Ausgewählte Markierungen verbinden (gleicher Satz; in einer Zeile zusammenfassen)">⧉ Verbinden</button>
          <button type="button" data-act="delete" title="Löschen (Entf)">🗑 Löschen</button>
          <button type="button" data-act="confirm" title="Ausgewählte (oder alle des Paragraphen) als bestätigt markieren">✓ Bestätigen</button>
          <button type="button" data-act="undo" title="Rückgängig (Strg+Z)">↶</button>
          <button type="button" data-act="redo" title="Wiederholen (Strg+Y)">↷</button>
          <label class="kur-toggle"><input type="checkbox" data-before /> Vorher/Nachher</label>
        </div>
        <section class="kur-sel" data-sel></section>
        <section class="kur-sents"><h3 class="eyebrow">Sätze <span data-sents-for></span></h3><ol data-sents></ol></section>
        <section class="kur-boundaries" data-boundaries></section>
        <section class="kur-pages"><h3 class="eyebrow">Seitenzuordnung</h3><div data-pages></div></section>
        <footer class="kur-foot">
          <button type="button" class="btn btn--ghost btn--small" data-act="discard">Änderungen verwerfen</button>
          <button type="button" class="btn btn--primary" data-act="save">Kurationsvorschlag speichern</button>
          <button type="button" class="btn" data-act="commit" title="git add + commit (nie push)">Committen</button>
        </footer>
        <section class="kur-diff" data-diff aria-live="polite"></section>
      </aside>
    </div>`;
  document.body.append(dlg);
  const $ = (s) => dlg.querySelector(s);
  const svg = $(".kur-stage");
  const img = $(".kur-img");
  const gBefore = $(".kur-before");
  const gMarks = $(".kur-marks");
  const gTextRegions = $(".kur-text-regions");
  const gHandles = $(".kur-handles");
  const draft = $(".kur-draft");

  let vb = { x: 0, y: 0, w: W, h: H };
  const setVB = () => svg.setAttribute("viewBox", `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
  function loadPage() {
    const p = data.pageByNumber.get(curPage);
    const { width, height } = dims();
    img.setAttribute("href", `${p.imageServiceUrl}/full/${width},/0/default.jpg`);
    img.setAttribute("width", width);
    img.setAttribute("height", height);
    $("[data-page]").value = String(curPage);
    fit();
  }
  function fit() {
    const ms = marksOnPage();
    const { width, height } = dims();
    if (!ms.length) vb = { x: 0, y: 0, w: width, h: height };
    else {
      const x0 = Math.min(...ms.map((m) => m.x)) - 40, y0 = Math.min(...ms.map((m) => m.y)) - 60;
      const x1 = Math.max(...ms.map((m) => m.x + m.w)) + 40, y1 = Math.max(...ms.map((m) => m.y + m.h)) + 60;
      vb = { x: Math.max(0, x0), y: Math.max(0, y0), w: Math.min(width, x1) - Math.max(0, x0), h: Math.min(height, y1) - Math.max(0, y0) };
    }
    setVB();
  }
  const toSvg = (e) => {
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    return pt.matrixTransform(svg.getScreenCTM().inverse());
  };
  const scale = () => vb.w / svg.clientWidth; // Bildpixel je Bildschirmpixel

  // ---------- Darstellung ----------
  function renderMarks() {
    const hs = hoverSatz;
    gMarks.innerHTML = marksOnPage()
      .map((m) => {
        const c = color.get(m.sectionId) || "#38bdf8";
        const cls = ["kur-mark", sel.has(m.id) ? "is-sel" : "", hs && hs.sid === m.sectionId && hs.satz === m.satz ? "is-hl" : "", `prov-${m.provenienz}`].join(" ");
        return `<rect class="${cls}" data-id="${esc(m.id)}" x="${m.x}" y="${m.y}" width="${m.w}" height="${m.h}" style="--c:${c}"><title>${esc(secById.get(m.sectionId)?.sectionId || "")} · Satz ${m.satz == null ? "–" : m.satz + 1} · ${esc(PROVENIENZ[m.provenienz] || m.provenienz)}</title></rect>`;
      })
      .join("");
    // Vorher: nur geänderte und gelöschte Markierungen gestrichelt (unveränderte lägen deckungsgleich darunter)
    gBefore.innerHTML = showBefore
      ? baseline.marks
          .filter((m) => m.page === curPage)
          .filter((o) => {
            const n = byId(o.id);
            return !n || n.page !== o.page || n.x !== o.x || n.y !== o.y || n.w !== o.w || n.h !== o.h;
          })
          .map((m) => `<rect class="kur-old" x="${m.x}" y="${m.y}" width="${m.w}" height="${m.h}"><title>vorher: ${m.x},${m.y},${m.w},${m.h}${byId(m.id) ? "" : " (gelöscht)"}</title></rect>`)
          .join("")
      : "";
    // Anfasser für genau eine Auswahl
    gHandles.innerHTML = "";
    if (sel.size === 1) {
      const m = byId([...sel][0]);
      if (m && m.page === curPage) {
        const s = 7 * scale();
        const pts = { nw: [m.x, m.y], n: [m.x + m.w / 2, m.y], ne: [m.x + m.w, m.y], e: [m.x + m.w, m.y + m.h / 2], se: [m.x + m.w, m.y + m.h], s: [m.x + m.w / 2, m.y + m.h], sw: [m.x, m.y + m.h], w: [m.x, m.y + m.h / 2] };
        gHandles.innerHTML = Object.entries(pts)
          .map(([k, [x, y]]) => `<rect class="kur-handle h-${k}" data-h="${k}" x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}"/>`)
          .join("");
      }
    }
  }
  function renderTextRegions() {
    const t = secById.get(activeSid);
    if (!t) return (gTextRegions.innerHTML = "");
    const selected = textSel?.sid === activeSid ? textSel.index : null;
    gTextRegions.innerHTML = sortedTextRegions(activeSid)
      .filter(({ r }) => r.pageNumber === curPage)
      .map(({ r, index }) => {
        const rect = textRegionRect(activeSid, index);
        if (!rect) return "";
        const [x, y, w, h] = rect;
        const isSelected = index === selected;
        const excerpt = t.plainText.slice(r.from, r.to).trim();
        const label = `Editionstext: Zeichen ${r.from}–${r.to}, S. ${r.pageNumber}, Zeile ${r.line + 1}`;
        return `<g class="kur-text-region${isSelected ? " is-sel" : ""}" data-text-sid="${esc(activeSid)}" data-text-index="${index}">
          <title>${esc(label)}</title><rect x="${x * dims().width}" y="${y * dims().height}" width="${w * dims().width}" height="${h * dims().height}" rx="3"/>
          ${isSelected && excerpt ? `<text x="${x * dims().width + 2}" y="${y * dims().height + h * dims().height * 0.72}" font-size="${Math.max(9, h * dims().height * 0.58)}" textLength="${Math.max(8, w * dims().width - 4)}" lengthAdjust="spacingAndGlyphs">${esc(excerpt)}</text>` : ""}
        </g>`;
      })
      .join("");
  }
  function renderTextBoundaries() {
    const host = $("[data-boundaries]");
    const sid = textSel?.sid && secById.has(textSel.sid) ? textSel.sid : activeSid;
    const t = secById.get(sid);
    const regions = sortedTextRegions(sid);
    if (!t || !regions.length) {
      host.innerHTML = `<h3 class="eyebrow">Zeichengrenzen</h3><p class="meta-source">Für diesen Paragraphen gibt es keine erkannte Handschriftenzeile.</p>`;
      return;
    }
    if (!textSel || textSel.sid !== sid || !regions.some((entry) => entry.index === textSel.index)) textSel = { sid, index: regions[0].index };
    const selected = regions.find((entry) => entry.index === textSel.index) || regions[0];
    const r = selected.r;
    const excerpt = t.plainText.slice(r.from, r.to).trim();
    const around = (at) => `${at > 18 ? "…" : ""}${esc(t.plainText.slice(Math.max(0, at - 18), at))}<b>|</b>${esc(t.plainText.slice(at, Math.min(t.plainText.length, at + 26)))}${at + 26 < t.plainText.length ? "…" : ""}`;
    host.innerHTML = `<h3 class="eyebrow">Zeichengrenzen <span>– § ${esc(t.section)}</span></h3>
      <p class="meta-source">Cyan markiert den zugrunde gelegten <b>Editionstext</b> auf dem Bild. Start und Ende lassen sich zeichenweise verschieben; der Wortlaut der Dresdner Handschrift wird dadurch nicht behauptet.</p>
      <ol class="kur-regions">${regions
        .map(({ r: region, index }) => `<li class="${index === selected.index ? "is-sel" : ""}"><button type="button" data-text-select="${index}" title="Diese Handschriftenzeile wählen">S. ${region.pageNumber} · Z. ${region.line + 1}<code>${region.from}–${region.to}</code><span>${esc(t.plainText.slice(region.from, region.to).trim().slice(0, 54))}</span></button></li>`)
        .join("")}</ol>
      <div class="kur-boundary-preview"><span>${around(r.from)}</span><span>${around(r.to)}</span></div>
      <div class="kur-boundary-actions">
        <div><b>Beginn</b><button type="button" data-text-shift="-1" data-text-edge="start" title="ein Zeichen zurück">−</button><code>${r.from}</code><button type="button" data-text-shift="1" data-text-edge="start" title="ein Zeichen vor">+</button></div>
        <div><b>Ende</b><button type="button" data-text-shift="-1" data-text-edge="end" title="ein Zeichen zurück">−</button><code>${r.to}</code><button type="button" data-text-shift="1" data-text-edge="end" title="ein Zeichen vor">+</button></div>
      </div>
      <p class="meta-source">Tipp: Nach Wahl einer Grenze verschiebt Alt+←/→ ein Zeichen, Umschalt+Alt+←/→ zehn Zeichen. Angrenzende Zeilen bleiben ohne Überlappung verbunden.</p>
      ${state.paras[sid]?.kuratiert ? `<p class="notice">Für diesen Paragraphen bleiben zusätzlich manuell gesetzte Bildrechtecke maßgeblich. Sie lassen sich weiterhin getrennt auswählen und verschieben.</p>` : ""}
      <p class="kur-boundary-excerpt" lang="nds">${esc(excerpt || "(kein sichtbarer Zeichenbereich)")}</p>`;
  }
  function renderPanel() {
    const n = sel.size;
    const first = n ? byId([...sel][0]) : null;
    const sid = first?.sectionId || activeSid;
    $("[data-active]").value = sid;
    // Auswahl
    $("[data-sel]").innerHTML = !first
      ? `<p class="meta-source">Keine Markierung ausgewählt. Mit „▭ Neu“ zeichnen Sie eine Markierung für <b>${esc(secById.get(activeSid)?.sectionId || "")}</b>.</p>`
      : `<h3 class="eyebrow">Auswahl (${n})</h3>
        <div class="kur-row">
          <label>Paragraph <select data-f="sectionId">${sections.map((t) => `<option value="${t.sectionId}" ${t.sectionId === first.sectionId ? "selected" : ""}>§ ${t.section}</option>`).join("")}</select></label>
          <label>Satz <select data-f="satz"><option value="">– ohne –</option>${(sentences.get(first.sectionId) || []).map((s) => `<option value="${s.index}" ${s.index === first.satz ? "selected" : ""}>${s.index + 1}: ${esc(s.uebersetzung.slice(0, 40))}…</option>`).join("")}</select></label>
        </div>
        ${n === 1 ? `<div class="kur-xywh">${["x", "y", "w", "h"].map((k) => `<label>${k} <input type="number" data-f="${k}" value="${first[k]}" step="1"/></label>`).join("")}</div>` : ""}
        <p class="meta-source">Provenienz: ${esc(PROVENIENZ[first.provenienz] || first.provenienz)}${first.basiertAuf ? ` · basiert auf ${esc(first.basiertAuf)}` : ""}${first.creator ? ` · ${esc(first.creator)}` : ""}</p>`;
    // Sätze
    const ss = sentences.get(sid) || [];
    $("[data-sents-for]").textContent = `– § ${secById.get(sid)?.section ?? ""}`;
    $("[data-sents]").innerHTML = ss.length
      ? ss
          .map((s) => {
            const cnt = state.marks.filter((m) => m.sectionId === sid && m.satz === s.index).length;
            const hl = hoverSatz && hoverSatz.sid === sid && hoverSatz.satz === s.index;
            return `<li class="kur-sent ${hl ? "is-hl" : ""}" data-sid="${sid}" data-satz="${s.index}" title="Klick: ausgewählte Markierungen diesem Satz zuordnen">
              <span class="kur-sent__o" lang="nds">${esc(s.original)}</span><span class="kur-sent__t">${esc(s.uebersetzung)}</span><span class="kur-sent__n">${cnt} Markierung${cnt === 1 ? "" : "en"}</span></li>`;
          })
          .join("")
      : `<li class="meta-source">Keine Übertragung – Markierungen ohne Satzbezug.</li>`;
    // Seiten
    $("[data-pages]").innerHTML = sections
      .map((t) => {
        const s = state.paras[t.sectionId].seiten;
        const werte = s?.werte || t.pages || [];
        const st = s?.status || t.pageMapping;
        return `<div class="kur-pg" data-sid="${t.sectionId}"><b>§ ${t.section}</b> S. <input data-pg-input value="${werte.join(", ")}" size="7" aria-label="Seiten von § ${t.section}"/>
          <span class="chip">${esc(st)}</span>
          <button type="button" class="btn btn--small" data-pg="confirm">✓ bestätigen</button>
          <button type="button" class="btn btn--small btn--ghost" data-pg="set">übernehmen</button></div>`;
      })
      .join("");
    // Status
    const changed = dirty();
    $("[data-status]").innerHTML = `${restored ? "Entwurf aus dem Browser wiederhergestellt. " : ""}${changed ? "<b>Ungespeicherte Änderungen</b>" : "Gespeichert"} · Bearbeiter: ${esc(user)} · Branch: ${esc(status?.branch || "?")}${status?.geschuetzt ? " (Commit legt kuration/&lt;datum&gt; an)" : ""}`;
    dlg.querySelectorAll("[data-tool]").forEach((b) => b.classList.toggle("is-on", b.dataset.tool === tool));
    $('[data-act="undo"]').disabled = !undo.length;
    $('[data-act="redo"]').disabled = !redo.length;
    svg.classList.toggle("is-draw", tool === "draw");
    renderTextBoundaries();
  }
  function renderAll() {
    renderMarks();
    renderPanel();
    renderTextRegions();
    syncArticle();
  }
  // Satz-Hervorhebung auch in der Artikelansicht hinter dem Dialog
  function syncArticle() {
    document.querySelectorAll(".sec-row .sent.is-kur, .sec-row .osent.is-kur").forEach((e) => e.classList.remove("is-kur"));
    if (!hoverSatz) return;
    const row = document.querySelector(`.sec-row[data-sid="${CSS.escape(hoverSatz.sid)}"]`);
    row?.querySelectorAll(`[data-sent="${hoverSatz.satz}"], [data-osent="${hoverSatz.satz}"]`).forEach((e) => e.classList.add("is-kur"));
  }

  // ---------- Bearbeiten ----------
  function apply(fn) {
    const before = snapshot();
    fn();
    commitHistory(before);
    renderAll();
  }
  function setSelected(ids) {
    sel = new Set(ids);
    if (sel.size) textKeyboard = false;
    const first = byId([...sel][0]);
    if (first) activeSid = first.sectionId;
    renderAll();
  }
  const clamp = (m) => {
    const { width, height } = dims();
    m.w = Math.max(2, Math.min(Math.round(m.w), width));
    m.h = Math.max(2, Math.min(Math.round(m.h), height));
    m.x = Math.max(0, Math.min(Math.round(m.x), width - m.w));
    m.y = Math.max(0, Math.min(Math.round(m.y), height - m.h));
  };

  let drag = null;
  svg.addEventListener("pointerdown", (e) => {
    if (e.button === 1 || e.button === 0) svg.setPointerCapture(e.pointerId);
    const p = toSvg(e);
    lastPointer = p;
    const handle = e.target.closest?.("[data-h]");
    const markEl = e.target.closest?.(".kur-mark");
    const textRegionEl = e.target.closest?.(".kur-text-region");
    if (tool === "draw" && e.button === 0) {
      drag = { kind: "draw", x0: p.x, y0: p.y };
      return;
    }
    if (textRegionEl && e.button === 0) {
      textSel = { sid: textRegionEl.dataset.textSid, index: Number(textRegionEl.dataset.textIndex) };
      textEdge = "start";
      textKeyboard = true;
      sel = new Set();
      renderAll();
      return;
    }
    if (handle && e.button === 0) {
      const m = byId([...sel][0]);
      drag = { kind: "resize", h: handle.dataset.h, start: { ...m }, p0: p, before: snapshot() };
      return;
    }
    if (markEl && e.button === 0) {
      const id = markEl.dataset.id;
      if (e.shiftKey) {
        const s = new Set(sel);
        s.has(id) ? s.delete(id) : s.add(id);
        setSelected([...s]);
      } else if (!sel.has(id)) setSelected([id]);
      drag = { kind: "move", p0: p, starts: [...sel].map((i) => ({ ...byId(i) })), before: snapshot(), moved: false };
      return;
    }
    drag = { kind: "pan", c0: { x: e.clientX, y: e.clientY }, vb0: { ...vb }, moved: false };
  });
  svg.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const p = toSvg(e);
    if (drag.kind === "pan") {
      const s = scale();
      const dx = (e.clientX - drag.c0.x) * s, dy = (e.clientY - drag.c0.y) * s;
      if (Math.abs(dx) + Math.abs(dy) > 2) drag.moved = true;
      vb.x = drag.vb0.x - dx;
      vb.y = drag.vb0.y - dy;
      setVB();
    } else if (drag.kind === "move") {
      const dx = p.x - drag.p0.x, dy = p.y - drag.p0.y;
      if (Math.abs(dx) + Math.abs(dy) > 0.5) drag.moved = true;
      for (const s of drag.starts) {
        const m = byId(s.id);
        m.x = s.x + dx;
        m.y = s.y + dy;
        clamp(m);
      }
      renderMarks();
    } else if (drag.kind === "resize") {
      const m = byId(drag.start.id);
      const s = drag.start, dx = p.x - drag.p0.x, dy = p.y - drag.p0.y;
      let { x, y, w, h } = s;
      if (drag.h.includes("w")) (x = s.x + dx), (w = s.w - dx);
      if (drag.h.includes("e")) w = s.w + dx;
      if (drag.h.includes("n")) (y = s.y + dy), (h = s.h - dy);
      if (drag.h.includes("s")) h = s.h + dy;
      if (w < 2) (x = x + w - 2), (w = 2);
      if (h < 2) (y = y + h - 2), (h = 2);
      Object.assign(m, { x, y, w, h });
      clamp(m);
      renderMarks();
    } else if (drag.kind === "draw") {
      const x = Math.min(drag.x0, p.x), y = Math.min(drag.y0, p.y);
      Object.entries({ x, y, width: Math.abs(p.x - drag.x0), height: Math.abs(p.y - drag.y0) }).forEach(([k, v]) => draft.setAttribute(k, v));
      draft.setAttribute("visible", "true");
    }
  });
  svg.addEventListener("pointerup", (e) => {
    const d = drag;
    drag = null;
    if (!d) return;
    if (d.kind === "pan" && !d.moved && !e.shiftKey) setSelected([]);
    if ((d.kind === "move" && d.moved) || d.kind === "resize") {
      for (const id of d.kind === "move" ? d.starts.map((s) => s.id) : [d.start.id]) touch(byId(id));
      commitHistory(d.before);
      renderAll();
    }
    if (d.kind === "draw") {
      draft.setAttribute("visible", "false");
      const x = Math.min(d.x0, lastPointerUp(e).x), y = Math.min(d.y0, lastPointerUp(e).y);
      const w = Math.abs(lastPointerUp(e).x - d.x0), h = Math.abs(lastPointerUp(e).y - d.y0);
      if (w > 3 && h > 3) {
        const t = secById.get(activeSid);
        const satz = hoverSatz?.sid === activeSid ? hoverSatz.satz : null;
        apply(() => {
          const m = { id: `urn:ssl:mark:${activeSid}-${uid()}`, articleId, sectionId: activeSid, page: curPage, canvasId: data.pageByNumber.get(curPage)?.canvasId, satz, x, y, w, h, provenienz: "kuratiert", basiertAuf: null };
          clamp(m);
          touch(m);
          state.marks.push(m);
          sel = new Set([m.id]);
          void t;
        });
      }
    }
  });
  const lastPointerUp = (e) => toSvg(e);
  svg.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const p = toSvg(e);
      const f = e.deltaY > 0 ? 1.15 : 1 / 1.15;
      vb = { x: p.x - (p.x - vb.x) * f, y: p.y - (p.y - vb.y) * f, w: vb.w * f, h: vb.h * f };
      setVB();
      renderMarks();
    },
    { passive: false }
  );
  // Hover-Kopplung Markierung ↔ Satz
  svg.addEventListener("pointerover", (e) => {
    const el = e.target.closest?.(".kur-mark");
    const m = el && byId(el.dataset.id);
    const next = m && m.satz != null ? { sid: m.sectionId, satz: m.satz } : null;
    if (JSON.stringify(next) !== JSON.stringify(hoverSatz)) {
      hoverSatz = next;
      renderAll();
    }
  });
  dlg.addEventListener("pointerover", (e) => {
    const li = e.target.closest?.(".kur-sent");
    if (!li) return;
    const next = { sid: li.dataset.sid, satz: Number(li.dataset.satz) };
    if (JSON.stringify(next) !== JSON.stringify(hoverSatz)) {
      hoverSatz = next;
      renderMarks();
      syncArticle();
      dlg.querySelectorAll(".kur-sent").forEach((x) => x.classList.toggle("is-hl", x === li));
    }
  });

  // Zoom-Knöpfe
  dlg.querySelectorAll("[data-z]").forEach((b) =>
    b.addEventListener("click", () => {
      if (b.dataset.z === "fit") return fit(), renderMarks();
      const f = b.dataset.z === "in" ? 1 / 1.3 : 1.3;
      const cx = vb.x + vb.w / 2, cy = vb.y + vb.h / 2;
      vb = { x: cx - (vb.w * f) / 2, y: cy - (vb.h * f) / 2, w: vb.w * f, h: vb.h * f };
      setVB();
      renderMarks();
    })
  );

  // Werkzeuge und Aktionen
  dlg.querySelectorAll("[data-tool]").forEach((b) => b.addEventListener("click", () => ((tool = b.dataset.tool), renderPanel())));
  const actions = {
    delete: () => sel.size && apply(() => {
      for (const id of sel) state.paras[byId(id).sectionId].kuratiert = true;
      state.marks = state.marks.filter((m) => !sel.has(m.id));
      sel = new Set();
    }),
    split: () => {
      if (sel.size !== 1) return alert("Bitte genau eine Markierung auswählen.");
      const m = byId([...sel][0]);
      const cut = lastPointer && lastPointer.x > m.x + 4 && lastPointer.x < m.x + m.w - 4 ? Math.round(lastPointer.x) : Math.round(m.x + m.w / 2);
      apply(() => {
        const b = { ...m, id: `urn:ssl:mark:${m.sectionId}-${uid()}`, x: cut, w: m.x + m.w - cut, basiertAuf: m.basiertAuf || m.id };
        m.w = cut - m.x;
        touch(m);
        touch(b);
        state.marks.push(b);
        sel = new Set([m.id, b.id]);
      });
    },
    join: () => {
      if (sel.size < 2) return alert("Bitte mindestens zwei Markierungen auswählen (Shift+Klick).");
      const ms = [...sel].map(byId);
      const [f] = ms;
      apply(() => {
        for (const m of ms) {
          if (m.sectionId !== f.sectionId) state.paras[m.sectionId].kuratiert = true;
          m.sectionId = f.sectionId;
          m.satz = f.satz;
          touch(m);
        }
        // in derselben Zeile (vertikale Überlappung) und Seite: zu einem Rechteck zusammenfassen
        const sameLine = ms.every((m) => m.page === f.page && Math.min(m.y + m.h, f.y + f.h) - Math.max(m.y, f.y) > Math.min(m.h, f.h) * 0.5);
        if (sameLine) {
          const x0 = Math.min(...ms.map((m) => m.x)), y0 = Math.min(...ms.map((m) => m.y));
          const x1 = Math.max(...ms.map((m) => m.x + m.w)), y1 = Math.max(...ms.map((m) => m.y + m.h));
          Object.assign(f, { x: x0, y: y0, w: x1 - x0, h: y1 - y0 });
          state.marks = state.marks.filter((m) => m === f || !sel.has(m.id));
          sel = new Set([f.id]);
        }
      });
    },
    confirm: () =>
      apply(() => {
        const ms = sel.size ? [...sel].map(byId) : state.marks.filter((m) => m.sectionId === activeSid);
        for (const m of ms) {
          if (m.provenienz === "automatisch") m.basiertAuf = m.basiertAuf || m.id;
          m.provenienz = "bestätigt";
          m.creator = user;
          m.modified = new Date().toISOString();
          state.paras[m.sectionId].kuratiert = true;
        }
      }),
    undo: () => {
      if (!undo.length) return;
      redo.push(snapshot());
      state = JSON.parse(undo.pop());
      sel = new Set([...sel].filter(byId));
      persist();
    },
    redo: () => {
      if (!redo.length) return;
      undo.push(snapshot());
      state = JSON.parse(redo.pop());
      sel = new Set([...sel].filter(byId));
      persist();
    },
    discard: () => {
      if (dirty() && !confirm("Alle ungespeicherten Änderungen verwerfen?")) return;
      undo.length = redo.length = 0;
      state = structuredClone(baseline);
      sel = new Set();
      restored = false;
      localStorage.removeItem(draftKey);
      renderAll();
      $("[data-diff]").innerHTML = "";
    },
    save,
    commit,
  };
  dlg.querySelectorAll("[data-act]").forEach((b) => b.addEventListener("click", () => actions[b.dataset.act]()));
  $("[data-before]").addEventListener("change", (e) => ((showBefore = e.target.checked), renderMarks()));
  $("[data-page]").addEventListener("change", (e) => {
    curPage = Number(e.target.value);
    sel = new Set();
    textKeyboard = false;
    loadPage();
    renderAll();
  });
  $("[data-active]").addEventListener("change", (e) => {
    activeSid = e.target.value;
    sel = new Set();
    textSel = null;
    textKeyboard = false;
    renderAll();
  });

  // Felder der Auswahl
  dlg.addEventListener("change", (e) => {
    const f = e.target.dataset?.f;
    if (!f || !sel.size) return;
    apply(() => {
      for (const id of sel) {
        const m = byId(id);
        if (f === "satz") m.satz = e.target.value === "" ? null : Number(e.target.value);
        else if (f === "sectionId") {
          state.paras[m.sectionId].kuratiert = true;
          m.sectionId = e.target.value;
          m.satz = null;
        } else m[f] = Number(e.target.value);
        clamp(m);
        touch(m);
      }
    });
  });
  // Auswahl und zeichenweises Verschieben der Textgrenzen.
  dlg.addEventListener("click", (e) => {
    const select = e.target.closest?.("[data-text-select]");
    if (select) {
      textSel = { sid: activeSid, index: Number(select.dataset.textSelect) };
      textEdge = "start";
      textKeyboard = true;
      sel = new Set();
      renderAll();
      return;
    }
    const shift = e.target.closest?.("[data-text-shift]");
    if (!shift || !textSel) return;
    const edge = shift.dataset.textEdge;
    const amount = Number(shift.dataset.textShift) * (e.shiftKey ? 10 : 1);
    textEdge = edge;
    textKeyboard = true;
    apply(() => nudgeTextBoundary(textSel.sid, textSel.index, edge, amount));
  });
  // Klick auf Satz: Auswahl diesem Satz zuordnen
  dlg.addEventListener("click", (e) => {
    const li = e.target.closest?.(".kur-sent");
    if (!li || !sel.size) return;
    apply(() => {
      for (const id of sel) {
        const m = byId(id);
        if (m.sectionId !== li.dataset.sid) state.paras[m.sectionId].kuratiert = true;
        m.sectionId = li.dataset.sid;
        m.satz = Number(li.dataset.satz);
        touch(m);
      }
    });
  });
  // Seitenzuordnung
  dlg.addEventListener("click", (e) => {
    const b = e.target.closest?.("[data-pg]");
    if (!b) return;
    const box = b.closest(".kur-pg");
    const sid = box.dataset.sid;
    const werte = box.querySelector("[data-pg-input]").value.split(/[,;\s]+/).map(Number).filter((n) => data.pageByNumber.has(n));
    if (!werte.length) return alert("Bitte gültige Seitennummern (1–196) angeben.");
    apply(() => {
      state.paras[sid].seiten = { werte, status: b.dataset.pg === "confirm" ? "bestätigt" : "kuratiert", bearbeiter: user, datum: today() };
    });
  });

  // Tastatur
  dlg.addEventListener("keydown", (e) => {
    if (e.target.closest("input, select, textarea")) return;
    const k = e.key;
    if ((e.ctrlKey || e.metaKey) && k.toLowerCase() === "z") return e.preventDefault(), e.shiftKey ? actions.redo() : actions.undo();
    if ((e.ctrlKey || e.metaKey) && k.toLowerCase() === "y") return e.preventDefault(), actions.redo();
    if (k === "Delete" || k === "Backspace") return e.preventDefault(), actions.delete();
    if (k === "n" || k === "N") return (tool = "draw"), renderPanel();
    if (k === "v" || k === "V") return (tool = "select"), renderPanel();
    if (k === "Escape" && sel.size) return e.preventDefault(), setSelected([]);
    if (textKeyboard && textSel && e.altKey && (k === "ArrowLeft" || k === "ArrowRight")) {
      e.preventDefault();
      const amount = (k === "ArrowLeft" ? -1 : 1) * (e.shiftKey ? 10 : 1);
      return apply(() => nudgeTextBoundary(textSel.sid, textSel.index, textEdge, amount));
    }
    const dir = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k];
    if (dir && sel.size) {
      e.preventDefault();
      const step = e.shiftKey ? 10 : 1;
      apply(() => {
        for (const id of sel) {
          const m = byId(id);
          if (e.altKey) (m.w += dir[0] * step), (m.h += dir[1] * step);
          else (m.x += dir[0] * step), (m.y += dir[1] * step);
          clamp(m);
          touch(m);
        }
      });
    }
  });

  // ---------- Speichern / Commit ----------
  function toFile() {
    const file = emptyFile(articleId);
    for (const t of sections) {
      const p = state.paras[t.sectionId];
      if (!p.kuratiert && !p.seiten && !p.textRegions) continue;
      file.paragraphen[t.sectionId] = { kuratiert: !!p.kuratiert, ...(p.seiten ? { seiten: p.seiten } : {}), ...(p.textRegions ? { textRegions: p.textRegions } : {}) };
      if (p.kuratiert) {
        const ss = sentences.get(t.sectionId) || [];
        for (const m of state.marks.filter((x) => x.sectionId === t.sectionId)) file.items.push(toAnnotation(m, data, { sentence: m.satz != null ? ss[m.satz]?.uebersetzung : null }));
      }
    }
    return file;
  }
  const row = (m) => `<code>${esc(m.id.replace(/^urn:ssl:mark:/, ""))}</code> S. ${m.seite} · Satz ${m.satz == null ? "–" : m.satz + 1} · <code>${m.xywh}</code>`;
  async function save() {
    const out = $("[data-diff]");
    out.innerHTML = `<p class="meta-source">Speichere …</p>`;
    try {
      const r = await api(`datei/${articleId}`, { method: "POST", body: JSON.stringify({ datei: toFile() }) });
      savedFile = toFile();
      dlg.dataset.saved = "1";
      baseline = structuredClone(state);
      restored = false;
      localStorage.removeItem(draftKey);
      const d = r.diff;
      const textChanges = d.textRegions || [];
      out.innerHTML = `<h3 class="eyebrow">Gespeichert: ${esc(r.pfad)}</h3>
        <p><b>${d.anzahl}</b> Markierung${d.anzahl === 1 ? "" : "en"} gegenüber dem vorherigen Stand: ${d.geaendert.length} geändert, ${d.neu.length} neu, ${d.geloescht.length} gelöscht${textChanges.length ? `, ${textChanges.length} Zeichenbereichs-Kuration(en)` : ""}${d.seiten.length ? `, ${d.seiten.length} Seitenzuordnung(en)` : ""}.</p>
        <ul class="kur-difflist">
          ${d.geaendert.map((x) => `<li class="d-chg">geändert ${row(x.nachher)} <span class="meta-source">vorher <code>${x.vorher.xywh}</code>, Satz ${x.vorher.satz == null ? "–" : x.vorher.satz + 1} · Felder: ${x.felder.join(", ")}</span></li>`).join("")}
          ${d.neu.map((x) => `<li class="d-new">neu ${row(x)}</li>`).join("")}
          ${d.geloescht.map((x) => `<li class="d-del">gelöscht ${row(x)}</li>`).join("")}
          ${textChanges.map((x) => `<li class="d-chg">Zeichengrenzen ${esc(x.paragraph)}: ${x.vorher ? `${x.vorher.length} Zeile(n)` : "automatisch"} → ${x.nachher ? `${x.nachher.length} Zeile(n)` : "automatisch"}</li>`).join("")}
          ${d.seiten.map((x) => `<li class="d-chg">Seiten ${esc(x.paragraph)}: ${esc(JSON.stringify(x.vorher?.werte || "auto"))} → ${esc(JSON.stringify(x.nachher?.werte))} (${esc(x.nachher?.status || "")})</li>`).join("")}
        </ul>
        ${r.warnungen?.length ? `<p class="notice">${r.warnungen.map(esc).join("<br>")}</p>` : ""}
        <pre class="kur-gitdiff">${esc(r.gitDiff)}</pre>
        <p class="meta-source">Die Artikelansicht zeigt die Kuration nach Neuladen (der Dev-Server hat <code>build-data</code> ausgeführt).</p>`;
      renderPanel();
    } catch (e) {
      out.innerHTML = `<p class="notice notice--warn">Nicht gespeichert: ${esc(e.message)}</p>`;
    }
  }
  async function commit() {
    if (dirty()) await save();
    if (dirty()) return;
    const out = $("[data-diff]");
    try {
      const r = await api(`commit/${articleId}`, { method: "POST", body: "{}" });
      out.insertAdjacentHTML(
        "beforeend",
        r.commit
          ? `<p class="kur-commit">✓ Commit <code>${esc(r.commit)}</code> auf Branch <code>${esc(r.branch)}</code>${r.switched ? ` (neu angelegt, da auf ${esc(r.switched.von)})` : ""}: „${esc(r.message)}“. Nicht gepusht.</p>`
          : `<p class="meta-source">${esc(r.hinweis)}</p>`
      );
      status = { ...status, branch: r.branch, geschuetzt: false };
      renderPanel();
      out.lastElementChild?.scrollIntoView({ block: "nearest" });
    } catch (e) {
      out.insertAdjacentHTML("beforeend", `<p class="notice notice--warn">Commit fehlgeschlagen: ${esc(e.message)}</p>`);
    }
  }

  // ---------- Schließen ----------
  const close = () => {
    hoverSatz = null;
    syncArticle();
    dlg.close();
    dlg.remove();
  };
  $("[data-close]").addEventListener("click", close);
  dlg.addEventListener("cancel", (e) => {
    if (sel.size) {
      e.preventDefault();
      setSelected([]);
    }
  });

  dlg.showModal();
  loadPage();
  renderAll();
  svg.focus();
  return { dialog: dlg, diff: () => diffMarks(baseline.marks, state.marks) };
}
