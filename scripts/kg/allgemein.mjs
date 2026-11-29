#!/usr/bin/env node
/**
 * allgemein.mjs – allgemeine, alltagssprachliche Fragen: Findet die Suche den gemeinten Rechtskontext?
 *   node scripts/kg/allgemein.mjs gemma4:e2b [--cq] [--antworten] [--zeigen]
 * Vergleicht die Suche ohne und mit Deutung (js/kg/deuten.js); Treffer = ein erwarteter Artikel im Belegpaket.
 * --cq: zusätzlich alle Kompetenzfragen aus data/cq.yaml (dürfen durch die Deutung nicht schlechter werden).
 */
import { readFile } from "node:fs/promises";
import * as yaml from "js-yaml";
import { p } from "./lib.mjs";
import { createRetriever, search, buildEvidence, dequantize } from "../../js/kg/retrieve.js";
import { sucheMitDeutung } from "../../js/kg/deuten.js";
import { buildMessages, nachbereiten, stilFuer } from "../../js/kg/prompt.js";
import { pruefeZitate } from "../../js/kg/cite.js";

const FRAGEN = [
  ["Was sagt der Sachsenspiegel über den Anbau von Hopfen aus?", "lr-ii-52"],
  ["Was passierte mit Kindern, die etwas Schlimmes angestellt haben?", "lr-ii-65"],
  ["Wie ging man mit Menschen mit Behinderung um?", "lr-i-4"],
  ["Gab es damals so etwas wie Naturschutz?", "lr-ii-61 lr-ii-28"],
  ["Was war, wenn jemand seine Schulden nicht bezahlen konnte?", "lr-iii-39"],
  ["Gab es Verkehrsregeln im Mittelalter?", "lr-ii-59"],
  ["Durfte man sich gegen einen Angreifer wehren?", "lr-ii-14 lr-iii-78"],
  ["Wer haftet, wenn mein Hund jemanden beißt?", "lr-ii-40 lr-ii-62"],
  ["Darf ich behalten, was ich auf der Straße finde?", "lr-ii-37"],
  ["Wie wurde in Dörfern gemeinsam entschieden?", "lr-ii-55"],
  ["Gab es schon Arbeitnehmerrechte?", "lr-i-22 lr-ii-32"],
  ["Was geschah mit psychisch Kranken, die eine Straftat begingen?", "lr-iii-3"],
  ["War der Kaiser mächtiger als der Papst?", "lr-i-1 lr-iii-57 lr-iii-63"],
  ["Wie schützte man sich vor Hochwasser?", "lr-ii-56"],
  ["Wie viel war ein Menschenleben wert?", "lr-iii-45"],
  ["Was bekam man, wenn einem ein Huhn getötet wurde?", "lr-iii-51"],
  ["Fand Eike Leibeigenschaft gerecht?", "lr-iii-42"],
  ["Gab es Tage, an denen niemand kämpfen durfte?", "lr-ii-66"],
  ["Was war bei unfreiwillig angerichtetem Schaden?", "lr-ii-38"],
  ["Was passierte mit Falschgeld?", "lr-ii-26"],
  ["Konnte ein Streit durch ein Duell entschieden werden?", "lr-i-63"],
  ["Wurden Schwangere milder bestraft?", "lr-iii-3"],
  ["Wie behandelte man Minderheiten wie die Juden?", "lr-iii-7 lr-ii-66"],
  ["Was durften Pächter auf fremdem Land?", "lr-i-54 lr-iii-77 lr-ii-59"],
];

// nicht zum Abstimmen verwendet – vor der Wortbrücke HEUTE festgelegt
const NEU = [
  ["Konnte man gegen ein Gerichtsurteil Berufung einlegen?", "lr-ii-12 lr-i-18 lehnrecht-69"],
  ["Gab es damals schon Anwälte?", "lr-i-60 lr-i-61 lr-iii-30 lehnrecht-67"],
  ["Durften Dorfbewohner frei jagen gehen?", "lr-ii-61"],
  ["Wer musste für Schäden durch Kühe und Schweine zahlen?", "lr-ii-40 lr-ii-47 lr-ii-48 lr-ii-54"],
  ["Was geschah mit Dieben?", "lr-ii-13"],
  ["Wie wurde Vergewaltigung bestraft?", "lr-ii-13 lr-iii-1 lr-ii-64"],
  ["Wie kam ein neuer König ins Amt?", "lr-iii-52 lr-iii-54 lr-iii-57 lehnrecht-4"],
  ["Waren alle Menschen vor Gericht gleich?", "lr-iii-45 lr-i-2 lr-ii-12 lr-iii-30"],
  ["Wie war das Verhältnis von Kirche und Staat?", "lr-i-1 lr-iii-57 lr-iii-63"],
  ["Durfte ein Bauer fremdes Holz schlagen?", "lr-ii-28"],
  ["Was bekam der Grundherr von seinen Bauern?", "lr-i-54 lr-ii-58 lr-ii-48"],
  ["Was geschah mit dem Besitz eines Verstorbenen ohne Kinder?", "lr-i-3 lr-i-17 lr-i-28"],
];

const args = process.argv.slice(2);
const modell = args.find((a) => /:/.test(a)) || "gemma4:e2b";
const index = JSON.parse(await readFile(p("build/search-index.json"), "utf8"));
const kg = JSON.parse(await readFile(p("build/kg.json"), "utf8"));
const bin = await readFile(p("build/embeddings.bin"));
const E = index.embedding;
const R = createRetriever({ chunks: index.chunks, concepts: kg.concepts, articles: kg.articles, wissen: kg.wissen || [], vectors: dequantize(new Int8Array(bin.buffer, bin.byteOffset, bin.byteLength), E.dim), dim: E.dim });
const { pipeline, env } = await import("@huggingface/transformers");
env.cacheDir = p(".cache/hf");
const pipe = await pipeline("feature-extraction", E.model, { dtype: E.dtype });
const embed = async (q) => Float32Array.from((await pipe(E.queryPrefix + q, { pooling: E.pooling, normalize: E.normalize })).data);
const chat = async (messages, num_predict = 700) => {
  const res = await fetch("http://127.0.0.1:11434/api/chat", { method: "POST", body: JSON.stringify({ model: modell, messages, stream: false, think: false, options: { temperature: 0.1, top_p: 0.9, num_predict, num_ctx: 8192 } }) });
  return (await res.json()).message?.content || "";
};

async function lauf(name, fragen) {
  let ohne = 0, mit = 0;
  for (const [q, soll] of fragen) {
    const hat = (ev) => soll.split(" ").some((a) => ev.some((b) => b.sectionId.startsWith(`${a}-s`)));
    const a = hat(buildEvidence(R, search(R, q, await embed(q))));
    const res = await sucheMitDeutung(R, q, { embed, chat });
    const ev = buildEvidence(R, res);
    const b = hat(ev);
    ohne += a; mit += b;
    if (a !== b || !b || args.includes("--zeigen")) console.log(`${a ? "✓" : "✗"}→${b ? "✓" : "✗"} ${q}${b ? "" : `  (soll ${soll})`}\n      ${res.deutung ? `${res.deutung.rechtsfragen.join(" | ")} / ${res.deutung.begriffe.join(", ")} / ${res.deutung.stichwoerter.join(", ")}` : "ohne Deutung"}`);
    if (args.includes("--antworten")) {
      const check = (t) => pruefeZitate(t, ev.filter((x) => !x.wissen && !x.begriff).map((x) => x.sectionId), { wissenTitel: ev.filter((x) => x.wissen).map((x) => x.zitierform.replace(/^Wissen:\s*/, "")), begriffTitel: ev.filter((x) => x.begriff).map((x) => x.aliase || []) });
      const stil = stilFuer(modell);
      const r = await nachbereiten(q, ev, await chat(buildMessages(q, ev, { stil, deutung: res.deutung })), { stil, chat, check });
      console.log(`      → [${r.check.urteil}] ${r.text.replace(/\s+/g, " ").slice(0, 600)}`);
    }
  }
  console.log(`${name} (${modell}): ohne Deutung ${ohne}/${fragen.length}, mit Deutung ${mit}/${fragen.length}`);
}

await lauf("Allgemeine Fragen", FRAGEN);
await lauf("Neue Fragen", NEU);
if (args.includes("--cq")) {
  const roh = yaml.load(await readFile(p("data/cq.yaml"), "utf8"));
  const cqs = (Array.isArray(roh) ? roh : roh.fragen || roh.cqs).filter((c) => !c.negativ && c.kategorie !== "graph" && (c.artikel || c.erwartet)?.length);
  await lauf("Kompetenzfragen", cqs.map((c) => [c.frage, (c.artikel || c.erwartet).join(" ")]));
}
