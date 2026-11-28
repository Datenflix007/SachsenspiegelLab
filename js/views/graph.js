// Ansicht „Graph erkunden“: Rolle oder Rechtsbegriff wählen → alle Rechtssätze dazu, nach Modalität gruppiert.
//   #graph                       Übersicht (Rollen, Begriffe)
//   #graph/rolle:witwe           Konzept
//   #graph/rolle:frau?unter=1    inkl. Unterrollen (Witwe, Ehefrau, Jungfrau …)

import { html, esc, $ } from "../util.js";
import { engine } from "../kg/engine.js";
import { rsItem } from "./ask.js";

const MOD_ORDER = [
  ["muss", "Pflichten (muss)"],
  ["darf", "Rechte (darf)"],
  ["darf_nicht", "Verbote / Nicht-Können (darf nicht)"],
  ["ist", "Stellung (ist)"],
  ["wird", "Rechtsfolgen (wird)"],
];

export function renderGraph(ctx, conceptId) {
  const view = html`<div class="page page--narrow graph-view"><div data-graph><p class="meta-source">Lade Wissensgraph …</p></div></div>`;

  function mount(root) {
    const box = $("[data-graph]", root);
    engine
      .loadIndex()
      .then(() => (box.innerHTML = conceptId ? conceptHtml(conceptId, ctx.params.get("unter") !== "0") : overviewHtml()))
      .catch((e) => (box.innerHTML = `<p class="notice notice--warn">Der Wissensgraph konnte nicht geladen werden (${esc(e.message)}).</p>`));
  }
  return { html: view, mount, title: "Graph erkunden" };
}

function index() {
  const concepts = engine.R.concepts;
  const byId = new Map(concepts.map((c) => [c.id, c]));
  const narrower = new Map();
  for (const c of concepts) for (const b of c.broader || []) (narrower.get(b) || narrower.set(b, []).get(b)).push(c.id);
  const rs = [];
  for (const a of Object.values(engine.R.articles)) for (const p of a.paragraphen) for (const r of p.rechtssaetze) rs.push({ r, p, a });
  return { concepts, byId, narrower, rs };
}

function overviewHtml() {
  const { concepts, rs } = index();
  const count = (id) => rs.filter(({ r }) => r.adressat === id || r.objekt_rolle === id || (r.begriffe || []).includes(id)).length;
  const list = (typ) =>
    concepts
      .filter((c) => c.typ === typ)
      .map((c) => ({ c, n: count(c.id) }))
      .sort((x, y) => y.n - x.n || x.c.label.localeCompare(y.c.label, "de"))
      .map(({ c, n }) => `<li><a href="#graph/${encodeURIComponent(c.id)}">${esc(c.label)}</a> <span class="meta-source">${n}</span></li>`)
      .join("");
  return `<div class="section-head" style="margin-top:0"><h2>Graph erkunden</h2>
    <p>Wählen Sie eine Rolle oder einen Rechtsbegriff. Gezeigt werden alle Rechtssätze, in denen sie vorkommen – als Adressat, als Betroffene oder als Begriff. Die Zahl nennt die Rechtssätze (Pilot: ${rs.length}).</p></div>
    <div class="graph-cols">
      <section class="card"><h3 class="eyebrow">Rollen</h3><ul class="graph-list">${list("Rolle")}</ul></section>
      <section class="card"><h3 class="eyebrow">Rechtsbegriffe</h3><ul class="graph-list">${list("Rechtsbegriff")}</ul></section>
    </div>
    <p class="meta-source">Alle Rollen, Begriffe und Rechtssätze sind KI-Entwürfe, bis sie geprüft sind. Der vollständige Graph liegt als <a href="build/graph.ttl">Turtle</a> und <a href="build/graph.jsonld">JSON-LD</a> vor.</p>`;
}

function conceptHtml(id, withNarrower) {
  const { byId, narrower, rs } = index();
  const c = byId.get(id);
  if (!c) return `<p class="notice">Unbekanntes Konzept „${esc(id)}“. <a href="#graph">Zur Übersicht</a></p>`;
  const sub = [];
  const walk = (x) => (narrower.get(x) || []).forEach((n) => (sub.push(n), walk(n)));
  walk(id);
  const ids = new Set([id, ...(withNarrower ? sub : [])]);
  const label = (x) => byId.get(x)?.label || x;
  const link = (x) => `<a class="chip chip--link" href="#graph/${encodeURIComponent(x)}">${esc(label(x))}</a>`;

  const hits = rs.filter(({ r }) => ids.has(r.adressat) || ids.has(r.objekt_rolle) || (r.begriffe || []).some((b) => ids.has(b)));
  const groups = MOD_ORDER.map(([m, title]) => {
    const g = hits.filter(({ r }) => r.modalitaet === m);
    if (!g.length) return "";
    return `<section class="graph-group"><h3 class="eyebrow">${title} <span class="meta-source">${g.length}</span></h3><ul class="rs-list">${g
      .map(({ r, p }) => {
        const role = ids.has(r.adressat) ? "Adressat" : ids.has(r.objekt_rolle) ? "betroffen" : "Begriff";
        return rsItem(r).replace("</li>", ` <a class="rs__cite" href="#article/${p.id.replace(/-s(\d+)$/, "?s=$1")}">[${esc(p.zitierform)}]</a> <span class="rs__role">${role}${r.adressat !== id && ids.has(r.adressat) ? ": " + esc(label(r.adressat)) : ""}</span></li>`);
      })
      .join("")}</ul></section>`;
  }).join("");

  const articles = [...new Set(hits.map(({ a }) => a.id))].map((aid) => engine.R.articles[aid]);
  return `<p class="meta-source"><a href="#graph">← Graph</a> · ${c.typ}</p>
    <h2 style="margin-top:4px">${esc(c.label)}</h2>
    <p>${esc(c.definition.text)} <span class="badge badge--draft">KI-Entwurf</span></p>
    <dl class="graph-meta">
      ${c.alt_labels?.length ? `<dt>auch</dt><dd>${c.alt_labels.map(esc).join(", ")}</dd>` : ""}
      ${c.formen_original?.length ? `<dt>im Text (Lübben)</dt><dd lang="nds"><i>${c.formen_original.map(esc).join(", ")}</i></dd>` : ""}
      ${c.broader?.length ? `<dt>Oberbegriff</dt><dd>${c.broader.map(link).join(" ")}</dd>` : ""}
      ${sub.length ? `<dt>Unterbegriffe</dt><dd>${sub.map(link).join(" ")}</dd>` : ""}
      ${c.related?.length ? `<dt>verwandt</dt><dd>${c.related.map(link).join(" ")}</dd>` : ""}
      ${c.drw ? `<dt>DRW</dt><dd><a href="${esc(c.drw)}" target="_blank" rel="noopener">Deutsches Rechtswörterbuch ↗</a></dd>` : ""}
      ${c.hinweis ? `<dt>Hinweis</dt><dd>${esc(c.hinweis)}</dd>` : ""}
    </dl>
    ${sub.length ? `<p><label><input type="checkbox" ${withNarrower ? "checked" : ""} onchange="location.hash='#graph/${encodeURIComponent(id)}?unter='+(this.checked?1:0)"> Unterbegriffe einbeziehen (${sub.map((x) => esc(label(x))).join(", ")})</label></p>` : ""}
    ${hits.length ? groups : `<p class="notice">Im Pilotbestand gibt es dazu noch keine Rechtssätze.</p>`}
    ${articles.length ? `<p class="meta-source">Artikel: ${articles.map((a) => `<a href="#article/${a.id}">${esc(a.zitierform)}</a>`).join(", ")}</p>` : ""}`;
}
