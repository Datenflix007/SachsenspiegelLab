#!/usr/bin/env node
/**
 * eval.mjs – Evaluation der Fragen-Kette außerhalb des Browsers.
 *
 *  Retrieval: Für jede CQ wird die Frage mit demselben Embedding-Modell wie im Browser eingebettet und mit
 *             js/kg/retrieve.js gesucht. Gemessen: Treffer der erwarteten Artikel in den Belegen (Recall),
 *             Rang des ersten Treffers.
 *  Antworten (optional, --llm <ollama-modell>): derselbe Prompt (js/kg/prompt.js) über eine lokale
 *             Ollama-Instanz, danach dieselbe Zitatprüfung (js/kg/cite.js) wie im Browser.
 *             Ollama dient hier als Stellvertreter für das WebLLM-Modell derselben Familie.
 *
 * Aufruf:
 *   node scripts/kg/eval.mjs                       # nur Retrieval
 *   node scripts/kg/eval.mjs --llm qwen3:4b         # mit Antworten
 *   node scripts/kg/eval.mjs --llm gemma4:e2b --ids cq-01,cq-03
 * Ausgabe: docs/pilot/eval-<modell|retrieval>.json und .md
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import * as yaml from "js-yaml";
import { p } from "./lib.mjs";
import { createRetriever, search, buildEvidence, dequantize } from "../../js/kg/retrieve.js";
import { buildMessages, cleanAnswer, ABLEHNUNG, richteZitate, stilFuer } from "../../js/kg/prompt.js";
import { pruefeZitate, splitSectionId } from "../../js/kg/cite.js";

const arg = (name) => {
  const i = process.argv.indexOf(name);
  return i > 0 ? process.argv[i + 1] : null;
};
const LLM = arg("--llm");
const IDS = arg("--ids")?.split(",");
const OLLAMA = ((h) => (/^https?:\/\//.test(h) ? h : `http://${h}`))(process.env.OLLAMA_HOST || "127.0.0.1:11434");

const index = JSON.parse(await readFile(p("build/search-index.json"), "utf8"));
const kg = JSON.parse(await readFile(p("build/kg.json"), "utf8"));
const binBuf = await readFile(p("build/embeddings.bin"));
const int8 = new Int8Array(binBuf.buffer, binBuf.byteOffset, binBuf.byteLength);
const E = index.embedding;
const R = createRetriever({ chunks: index.chunks, concepts: kg.concepts, articles: kg.articles, wissen: kg.wissen || [], vectors: dequantize(int8, E.dim), dim: E.dim });

const { pipeline, env } = await import("@huggingface/transformers");
env.cacheDir = p(".cache/hf");
const embed = await pipeline("feature-extraction", E.model, { dtype: E.dtype });
const qvec = async (q) => (await embed(E.queryPrefix + q, { pooling: E.pooling, normalize: E.normalize })).tolist()[0];

let cqs = yaml.load(await readFile(p("data/cq.yaml"), "utf8")).filter((c) => c.im_pilot !== false);
if (IDS) cqs = cqs.filter((c) => IDS.includes(c.id));

async function ask(messages) {
  const t0 = Date.now();
  const res = await fetch(`${OLLAMA}/api/chat`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ model: LLM, messages, stream: false, think: false, options: { temperature: 0.1, top_p: 0.9, num_predict: 700, num_ctx: 8192 } }),
  });
  if (!res.ok) throw new Error(`Ollama: HTTP ${res.status} ${await res.text()}`);
  const j = await res.json();
  return { text: cleanAnswer(j.message.content), ms: Date.now() - t0 };
}

const rows = [];
for (const cq of cqs) {
  const res = search(R, cq.frage, await qvec(cq.frage));
  const evidence = buildEvidence(R, res);
  const articles = evidence.filter((b) => !b.wissen && !b.begriff).map((b) => splitSectionId(b.sectionId).articleId);
  const want = cq.erwartet_suche || cq.erwartet || [];
  const firstRank = want.length ? Math.min(...(cq.akzeptiert_suche || want).map((a) => articles.indexOf(a)).filter((x) => x >= 0)) : null;
  const row = {
    id: cq.id,
    frage: cq.frage,
    negativ: !!cq.negativ,
    erwartet: want,
    konzepte: res.concepts,
    belege: evidence.map((b) => ({ zitierform: b.zitierform, via: b.via })),
    // akzeptiert_suche: eine der genannten Stellen genügt
    treffer: cq.akzeptiert_suche ? (cq.akzeptiert_suche.some((a) => articles.includes(a)) ? 1 : 0) : want.length ? want.filter((a) => articles.includes(a)).length / want.length : null,
    ersterTrefferRang: Number.isFinite(firstRank) ? firstRank + 1 : null,
  };
  if (LLM) {
    let { text, ms } = await ask(buildMessages(cq.frage, evidence, { stil: arg("--stil") || stilFuer(LLM) }));
    text = richteZitate(text, evidence); // wie im Browser
    const check = pruefeZitate(text, evidence.filter((b) => !b.wissen && !b.begriff).map((b) => b.sectionId), { wissenTitel: evidence.filter((b) => b.wissen).map((b) => b.zitierform.replace(/^Wissen:\s*/, "")), begriffTitel: evidence.filter((b) => b.begriff).map((b) => b.aliase || [b.zitierform.replace(/^Begriff:\s*/, "")]) });
    const zitierteArtikel = [...new Set(check.gueltig.map((z) => z.parsed.articleId))];
    row.antwort = text;
    row.ms = ms;
    row.zitatpruefung = { urteil: check.urteil, gueltig: check.gueltig.map((z) => z.raw), ungueltig: check.ungueltig.map((z) => `${z.raw} (${z.grund})`), ohneErklaerung: check.ohneErklaerung.map((z) => z.raw) };
    row.kernTreffer = (cq.kern || []).filter((k) => text.toLowerCase().includes(k.toLowerCase()));
    row.zitiertErwartet = want.length ? (cq.akzeptiert_suche || want).some((a) => zitierteArtikel.includes(a)) : null;
    row.ablehnungKorrekt = cq.negativ ? check.urteil === "ablehnung" : !check.ablehnung;
  }
  rows.push(row);
  console.log(`${row.id} Treffer=${row.treffer ?? "–"} Rang=${row.ersterTrefferRang ?? "–"}${LLM ? ` · ${row.zitatpruefung.urteil} · Kern ${row.kernTreffer.length}/${(cq.kern || []).length} · ${row.ms} ms` : ""}`);
}

// Graph-Fragen (cq-26/27) beantwortet SPARQL bzw. #graph, nicht die Textsuche
const pos = rows.filter((r) => !r.negativ && !["graph"].includes(cqs.find((c) => c.id === r.id)?.kategorie));
const summary = {
  modell: LLM || null,
  embedding: E.model,
  fragen: rows.length,
  retrieval: {
    recallMittel: +(pos.reduce((s, r) => s + r.treffer, 0) / pos.length).toFixed(3),
    ersterTrefferAufRang1: pos.filter((r) => r.ersterTrefferRang === 1).length,
    ohneTreffer: pos.filter((r) => !r.treffer).map((r) => r.id),
  },
  ...(LLM
    ? {
        antworten: {
          zitateOk: rows.filter((r) => r.zitatpruefung.urteil === "ok" || r.zitatpruefung.urteil === "ablehnung").length,
          verworfen: rows.filter((r) => r.zitatpruefung.urteil === "verworfen").map((r) => r.id),
          teilweiseUnbelegt: rows.filter((r) => r.zitatpruefung.urteil === "teilweise-unbelegt").map((r) => r.id),
          erwarteterArtikelZitiert: pos.filter((r) => r.zitiertErwartet).length + "/" + pos.length,
          ablehnungKorrekt: rows.filter((r) => r.ablehnungKorrekt).length + "/" + rows.length,
          kernStichworte: rows.reduce((s, r) => s + r.kernTreffer.length, 0) + "/" + cqs.reduce((s, c) => s + (c.kern || []).length, 0),
          mittlereDauerMs: Math.round(rows.reduce((s, r) => s + r.ms, 0) / rows.length),
        },
      }
    : {}),
};
await mkdir(p("docs/pilot"), { recursive: true });
const name = LLM ? LLM.replace(/[^a-z0-9.]+/gi, "-") : "retrieval";
await writeFile(p(`docs/pilot/eval-${name}.json`), JSON.stringify({ summary, rows }, null, 2) + "\n");
const md = [
  `# Evaluation: ${LLM ? `Antworten mit ${LLM} (Ollama, Stellvertreter)` : "Retrieval"}`,
  "",
  "```json",
  JSON.stringify(summary, null, 2),
  "```",
  "",
  ...rows.flatMap((r) => [
    `## ${r.id}: ${r.frage}`,
    "",
    `Erkannte Konzepte: ${r.konzepte.join(", ") || "–"}  `,
    `Belege: ${r.belege.map((b) => b.zitierform + (b.via !== "suche" ? ` (${b.via})` : "")).join(" · ")}  `,
    `Erwartet: ${r.erwartet.join(", ") || "(keine Aussage)"} · Treffer: ${r.treffer ?? "–"}`,
    ...(r.antwort !== undefined
      ? ["", "> " + r.antwort.replace(/\n/g, "\n> "), "", `Zitatprüfung: **${r.zitatpruefung.urteil}**${r.zitatpruefung.ungueltig.length ? " – ungültig: " + r.zitatpruefung.ungueltig.join(", ") : ""} · Kernbegriffe: ${r.kernTreffer.join(", ") || "–"} · ${r.ms} ms`]
      : []),
    "",
  ]),
].join("\n");
await writeFile(p(`docs/pilot/eval-${name}.md`), md);
console.log("\n" + JSON.stringify(summary, null, 2));
void ABLEHNUNG;
