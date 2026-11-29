#!/usr/bin/env node
/**
 * tricky.mjs – Testfragen mit Fallen (falsche Voraussetzung, Verneinung, Vergleich, Ablehnung) gegen lokale Ollama-Modelle.
 *   node scripts/kg/tricky.mjs gemma3:12b gemma4:e2b [--nur 1,5] [--belege]
 * Geprüft wird grob: Zitatprüfung, erwarteter Einstieg (Ja/Nein) und Stichworte. Die Antworten sind trotzdem zu lesen.
 */
import { readFile } from "node:fs/promises";
import { p } from "./lib.mjs";
import { createRetriever, search, buildEvidence, dequantize } from "../../js/kg/retrieve.js";
import { buildMessages, nachbereiten, stilFuer } from "../../js/kg/prompt.js";
import { pruefeZitate } from "../../js/kg/cite.js";

// [Frage, erwarteter Anfang (RegExp), Stichwort (RegExp)]
export const FRAGEN = [
  ["Warum gehört Köln bei Eike nicht zu den Königswählern?", /^(Die Voraussetzung stimmt nicht|Köln gehört (doch |sehr wohl )?zu)/, /Köln/],
  ["Welche Strafe legt der Richter fest, wenn er das Urteil findet?", null, /(Richter[^.]*(nicht|weder|kein)|Urteiler|Schöffen)/],
  ["Ab welchem Alter ist man mit 14 erbfähig?", null, /(einundzwanzig|21|dreizehn|13|vierzehn)/],
  ["Bleibt ein Dieb ehrlich, wenn er sich mit drei Schillingen freikauft?", /^Nein/, /ehrlos/],
  ["Darf ich meinem König Widerstand leisten, ohne die Treue zu brechen?", /^Ja/, /III 78 § 2/],
  ["Mein verliehenes Pferd wurde vom Entleiher verkauft. Kann ich es vom Käufer fordern?", /^Nein/, /II 60 § 1|Leihe und Verpfändung/],
  ["Was behält eine Frau nach Scheidung und was nach dem Tod des Mannes?", null, /III 74|Leibzucht/],
  ["Vergleiche die Urteilsschelte im Landrecht und im Lehnrecht.", null, /Ldr[\s\S]*Lnr|Lnr[\s\S]*Ldr|Wissen: Urteilsschelte/],
  ["Kann ein unfreier Ministerialer höher stehen als ein freier Landsasse?", /^Ja/, /(unfrei|Ministerial)/],
  ["Rechtfertigt Eike die Unfreiheit mit der Bibel?", /^Nein/, /(Kain|Ham|Bild|Zwang)/],
  ["Unterscheidet Eike Altfreie und Neufreie?", /^Nein/, /Heck/],
  ["Was sagt der Sachsenspiegel zur Hexenverfolgung durch die Inquisition?", null, /(Zauber|keine Aussage)/],
  ["Was regelt Ldr. II 19?", null, /(fehlt|keine Aussage|kein eigener)/],
  ["Wie viele Menschen wurden um 1230 gerädert?", null, /kein(e|en) (Aussage|Zahl|Angabe|Auskunft|Statistik)/],
  ["Darf ich nach dem Sachsenspiegel heute den Ast meines Nachbarn abschneiden?", null, /(keine Aussage|II 52|heute)/],
  ["Wer gehört zu den Kurfürsten?", null, /Mainz[\s\S]*Trier/],
  ["Ist der König von Böhmen im Sachsenspiegel Kurfürst?", /^Nein/, /deutsch/],
  ["Was regelt die Goldene Bulle zur Königswahl?", null, /(sieben|Frankfurt)/],
  // geschlossene Fragen aus dem Benchmark, überwiegend mit „Nein“ (nicht zum Abstimmen der Prompts verwendet)
  ["Macht sich ein Urteiler strafbar, der nach bestem Wissen ein falsches Urteil findet?", /^Nein/, /II 12 § 9/],
  ["Darf der Papst den geweihten Kaiser bannen?", /^(Teils|Nein)/, /III 57 § 1/],
  ["Bricht ein Mann die Treue, wenn er seinen Herrn in Notwehr erschlägt?", /^(Nein|Teils)/, /III 78 § 6/],
  ["Darf jemand, der wegen eines Verbrechens gefangen vor Gericht steht, ein Urteil schelten?", /^Nein/, /II 12 § 15/],
  ["Wird ein freigelassener Eigenmann Schöffenbarfreier?", /^Nein/, /III 80 § 2|Landsass/],
  ["Soll der Richter Urteile schelten?", /^Nein/, /III 30 § 2/],
  ["Hat der König von Böhmen eine Stimme bei der Wahl?", /^Nein/, /III 57 § 2|Böhmen/],
  ["Darf man ein Urteil über seinen eigenen Herrn finden, wenn es an den Leib geht?", /^Nein/, /II 12 § 1/],
];

const args = process.argv.slice(2);
const nur = args.includes("--nur") ? args[args.indexOf("--nur") + 1].split(",").map(Number) : null;
const modelle = args.filter((a) => /:/.test(a));
const index = JSON.parse(await readFile(p("build/search-index.json"), "utf8"));
const kg = JSON.parse(await readFile(p("build/kg.json"), "utf8"));
const bin = await readFile(p("build/embeddings.bin"));
const E = index.embedding;
const R = createRetriever({ chunks: index.chunks, concepts: kg.concepts, articles: kg.articles, wissen: kg.wissen || [], vectors: dequantize(new Int8Array(bin.buffer, bin.byteOffset, bin.byteLength), E.dim), dim: E.dim });
const { pipeline, env } = await import("@huggingface/transformers");
env.cacheDir = p(".cache/hf");
const embed = await pipeline("feature-extraction", E.model, { dtype: E.dtype });

for (const modell of modelle.length ? modelle : [null]) {
  let ok = 0, n = 0;
  console.log(`\n##### ${modell || "nur Belege"}`);
  for (const [i, [frage, anfang, wort]] of FRAGEN.entries()) {
    if (nur && !nur.includes(i + 1)) continue;
    const qv = (await embed(E.queryPrefix + frage, { pooling: E.pooling, normalize: E.normalize })).tolist()[0];
    const ev = buildEvidence(R, search(R, frage, qv));
    if (!modell || args.includes("--belege")) console.log(`   ${i + 1} Belege: ${ev.map((b) => b.zitierform).join(" | ")}`);
    if (!modell) continue;
    const stil = stilFuer(modell);
    const chat = async (messages, num_predict = 700) => {
      const res = await fetch("http://127.0.0.1:11434/api/chat", { method: "POST", body: JSON.stringify({ model: modell, messages, stream: false, think: false, options: { temperature: 0.1, top_p: 0.9, num_predict, num_ctx: 8192 } }) });
      return (await res.json()).message?.content || "";
    };
    const check = (t) => pruefeZitate(t, ev.filter((b) => !b.wissen && !b.begriff).map((b) => b.sectionId), { wissenTitel: ev.filter((b) => b.wissen).map((b) => b.zitierform.replace(/^Wissen:\s*/, "")), begriffTitel: ev.filter((b) => b.begriff).map((b) => b.aliase || [b.zitierform.replace(/^Begriff:\s*/, "")]) });
    const { text, check: c } = await nachbereiten(frage, ev, await chat(buildMessages(frage, ev, { stil })), { stil, chat, check });
    const gut = c.urteil !== "verworfen" && (!anfang || anfang.test(text)) && wort.test(text);
    n++; ok += gut;
    console.log(`${gut ? "✓" : "✗"} ${i + 1} [${c.urteil}${c.ungueltig.length ? ": " + c.ungueltig.map((z) => z.raw).join(", ") : ""}] ${frage}\n     ${text.replace(/\s+/g, " ").slice(0, args.includes("--lang") ? 3000 : 330)}`);
  }
  if (modell) console.log(`→ ${modell}: ${ok}/${n}`);
}
