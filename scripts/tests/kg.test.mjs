// Unit-Tests für die gemeinsamen Bausteine (node --test scripts/tests/)
import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import N3 from "n3";
import SHACLValidator from "rdf-validate-shacl";
import { zitierform, parseZitat, pruefeZitate, extractZitate } from "../../js/kg/cite.js";
import { applyHints, p } from "../kg/lib.mjs";
import { tokens, detectConcepts, detectModality, buildConceptMatcher, conceptWeights, createRetriever, search, buildEvidence } from "../../js/kg/retrieve.js";
import { buildStore } from "../kg/graph.mjs";

test("Zitierform ↔ Zitat", () => {
  assert.equal(zitierform("lr-i-45", 1), "Ldr. I 45 § 1");
  assert.equal(zitierform("lr-iii-91"), "Ldr. III 91");
  assert.equal(zitierform("lehnrecht-26", 2), "Lnr. 26 § 2");
  assert.equal(zitierform("lr-prolog"), "Ldr. Vorr.");
  assert.deepEqual(parseZitat("Ldr. I 45 § 1"), { articleId: "lr-i-45", section: 1 });
  assert.deepEqual(parseZitat("Ldr I 45, §1"), { articleId: "lr-i-45", section: 1 });
  assert.deepEqual(parseZitat("Ldr. II 63"), { articleId: "lr-ii-63", section: null });
  assert.deepEqual(parseZitat("Lnr. 26 § 3"), { articleId: "lehnrecht-26", section: 3 });
  assert.equal(parseZitat("Art. 45"), null);
});

test("Zitatprüfung: gültig, erfunden, Ablehnung, unbelegt", () => {
  const belege = ["lr-i-45-s1", "lr-i-45-s2", "lr-i-41-s1"];
  assert.equal(pruefeZitate("Der nächste Schwertmage ist Vormund [Ldr. I 45 § 1].", belege).urteil, "ok");
  assert.equal(pruefeZitate("Siehe [Ldr. I 45 § 1; Ldr. I 41 § 1].", belege).urteil, "ok");
  const erfunden = pruefeZitate("Die Witwe darf heiraten [Ldr. II 20 § 1].", belege);
  assert.equal(erfunden.urteil, "verworfen");
  assert.equal(erfunden.ungueltig[0].grund, "nicht im Belegpaket");
  assert.equal(pruefeZitate("Ohne jedes Zitat behauptet.", belege).urteil, "verworfen");
  assert.equal(pruefeZitate("Dazu enthält der Sachsenspiegel-Text hier keine Aussage.", belege).urteil, "ablehnung");
  const teil = pruefeZitate("Belegt [Ldr. I 45 § 2].\n\nDieser zweite Absatz enthält eine längere Behauptung ohne jeden Beleg.", belege);
  assert.equal(teil.urteil, "teilweise-unbelegt");
  // Artikelzitat ohne § ist gültig, wenn ein § des Artikels im Belegpaket liegt
  assert.equal(pruefeZitate("Vgl. [Ldr. I 45].", belege).urteil, "ok");
  // Klammern ohne Zitierform („[Unsinn]“, „[sic]“) sind keine Zitate; kaputte Zitierformen schon
  assert.equal(extractZitate("[Ldr. I 45 § 1] und [Unsinn]").length, 1);
  assert.equal(pruefeZitate("Siehe [Ldr. XYZ].", belege).urteil, "verworfen");
});

test("OCR-Hinweise: nur korrigiert/apparat ändern den Text", () => {
  const hints = [
    { art: "korrigiert", ocr: "steift", lesung: "sterft" },
    { art: "apparat", ocr: "(L 25 b) ", lesung: "" },
    { art: "fussnote", ocr: "Sint si", lesung: null },
    { art: "zeichen", ocr: "ü", lesung: null },
  ];
  assert.equal(applyHints("Swen he steift, (L 25 b) Sint si uoremünde", hints), "Swen he sterft, Sint si uoremünde");
});

test("Konzepte und Modalität erkennen", async () => {
  const kg = JSON.parse(await readFile(p("build/kg.json"), "utf8"));
  const m = buildConceptMatcher(kg.concepts);
  assert.deepEqual(detectConcepts(m, "Wer ist Vormund einer Witwe?").sort(), ["rolle:vormund", "rolle:witwe"]);
  assert.ok(detectConcepts(m, "Was darf eine Ehefrau ohne Zustimmung ihres Mannes nicht tun?").includes("rolle:ehefrau"));
  assert.ok(!detectConcepts(m, "Müssen Frauen vor Gericht einen Vormund haben?").includes("rolle:richter"), "„Gericht“ darf nicht den Richter auslösen");
  // Oberbegriffe erben Gewicht: Regeln für Frauen gelten auch für Witwen
  const w = conceptWeights(m, ["rolle:witwe"]);
  assert.ok(w.get("rolle:unverheiratete-frau") > 0 && w.get("rolle:frau") > 0);
  assert.equal(detectModality("Was darf eine Ehefrau ohne Zustimmung ihres Mannes nicht tun?"), "darf_nicht");
  assert.equal(detectModality("Müssen Frauen einen Vormund haben?"), "muss");
  assert.equal(detectModality("Darf eine Jungfrau ihr Eigen verkaufen?"), "darf");
  assert.deepEqual(tokens("Vormundes Witwen"), ["vormund", "witw"]);
});

test("Suche ohne Embedding findet die Kernstelle (lexikal + Graph)", async () => {
  const kg = JSON.parse(await readFile(p("build/kg.json"), "utf8"));
  const idx = JSON.parse(await readFile(p("build/search-index.json"), "utf8"));
  const R = createRetriever({ chunks: idx.chunks, concepts: kg.concepts, articles: kg.articles });
  const res = search(R, "Wer ist Vormund einer Witwe?", null);
  const ev = buildEvidence(R, res);
  assert.ok(ev.some((b) => b.sectionId === "lr-i-45-s1"), "Ldr. I 45 § 1 muss unter den Belegen sein");
  assert.ok(ev.every((b) => b.text.startsWith(`[${b.zitierform}]`)), "jeder Beleg beginnt mit seiner Zitierform");
  assert.ok(ev.reduce((s, b) => s + b.text.length, 0) <= 7600 + 900, "Belegpaket inkl. Begriffserklärungen im Budget");
  assert.ok(ev.some((b) => b.begriff && b.zitierform.startsWith("Begriff: ")), "Begriffserklärungen werden mitgeliefert");
});

test("SHACL erkennt einen Rechtssatz ohne Adressat", async () => {
  const { store } = await buildStore({ withOntology: false });
  const SSP = "https://datenflix007.github.io/SachsenspiegelLab/ontology#";
  const rs = store.getSubjects(N3.DataFactory.namedNode("http://www.w3.org/1999/02/22-rdf-syntax-ns#type"), N3.DataFactory.namedNode(SSP + "Rechtssatz"), null)[0];
  for (const q of store.getQuads(rs, N3.DataFactory.namedNode(SSP + "adressat"), null, null)) store.removeQuad(q);
  const shapes = new N3.Store(new N3.Parser().parse(await readFile(p("data/shapes.ttl"), "utf8")));
  const report = await new SHACLValidator(shapes).validate(store);
  assert.equal(report.conforms, false);
  assert.ok(report.results.some((r) => r.path?.value === SSP + "adressat"));
});

test("Jeder Rechtssatz ist am Originaltext verankert", async () => {
  const kg = JSON.parse(await readFile(p("build/kg.json"), "utf8"));
  for (const a of Object.values(kg.articles))
    for (const par of a.paragraphen) for (const r of par.rechtssaetze) assert.ok(par.text_original.text.includes(r.wortlaut), `${r.id}: Wortlaut fehlt im Text`);
});

test("knowledge.md: Abschnitte, Zitat [Wissen: …] und Auswahl nur bei Wortbezug", async () => {
  const { parseKnowledge } = await import("../kg/lib.mjs");
  const w = parseKnowledge(await readFile(p("knowledge.md"), "utf8"));
  assert.ok(w.length >= 5);
  assert.ok(w.every((x) => x.id.startsWith("wissen-") && x.titel && x.text.length > 50 && x.status));
  assert.ok(w.some((x) => x.titel === "Eike von Repgow"));
  // Zitatprüfung
  assert.equal(pruefeZitate("Er war Schöffe [Wissen: Eike von Repgow].", [], { wissenTitel: ["Eike von Repgow"] }).urteil, "ok");
  assert.equal(pruefeZitate("Erfunden [Wissen: Erfundenes Kapitel].", [], { wissenTitel: ["Eike von Repgow"] }).urteil, "verworfen");
  // Begriffszitate: tolerant, Klammern ohne Zitierform sind keine Zitate, fehlende Begriffe nur Hinweis
  const bt = { begriffTitel: [["Vormund", "vormunt"]] };
  assert.equal(pruefeZitate("Der Vormund handelt [Ldr. I 1 § 1] [Begriff: Vormunds].", ["lr-i-1-s1"], bt).urteil, "ok");
  assert.equal(pruefeZitate("Der Vormund handelt [Ldr. I 1 § 1] [Wissen: Begriff: Vormund].", ["lr-i-1-s1"], bt).urteil, "ok");
  assert.equal(pruefeZitate("Die [Pfleghaften] zahlen [Ldr. I 1 § 1].", ["lr-i-1-s1"], bt).urteil, "ok");
  const ohne = pruefeZitate("Die Gerade fällt an sie [Ldr. I 1 § 1; Begriff: Gerade].", ["lr-i-1-s1"], bt);
  assert.equal(ohne.urteil, "teilweise-unbelegt");
  assert.equal(ohne.ohneErklaerung.length, 1);
  assert.equal(pruefeZitate("Nur ein Begriff [Begriff: Gerade].", [], bt).urteil, "verworfen");
  // Suche: Hintergrundfrage → Wissen; Rechtsfrage → zuerst der Text
  const kg = JSON.parse(await readFile(p("build/kg.json"), "utf8"));
  const idx = JSON.parse(await readFile(p("build/search-index.json"), "utf8"));
  const R = createRetriever({ chunks: idx.chunks, concepts: kg.concepts, articles: kg.articles, wissen: kg.wissen });
  const eike = buildEvidence(R, search(R, "Wer war Eike von Repgow?", null));
  assert.equal(eike[0].zitierform, "Wissen: Eike von Repgow");
  assert.ok(eike.filter((b) => b.wissen).length <= 2);
  const witwe = buildEvidence(R, search(R, "Wer ist Vormund einer Witwe?", null));
  assert.ok(!witwe.slice(0, 2).some((b) => b.wissen), "Bei Rechtsfragen steht der Sachsenspiegel-Text vor dem Hintergrundwissen");
  assert.ok(witwe[0].text.startsWith("[Ldr."));
});

test("Prompt: Rückfrage enthält den Verlauf, Wissen-Regel", async () => {
  const { buildMessages, SYSTEM_PROMPT } = await import("../../js/kg/prompt.js");
  assert.match(SYSTEM_PROMPT, /\[Wissen: …\]/);
  const m = buildMessages("Und bei Kampf?", [{ text: "[Ldr. I 43 § 1] – …" }], { verlauf: [{ frage: "Wer ist Vormund einer Witwe?", antwort: "Der Schwertmage [Ldr. I 45 § 1]." }] });
  assert.match(m[1].content, /Bisheriger Verlauf/);
  assert.match(m[1].content, /Rückfrage: Und bei Kampf\?/);
  assert.match(m[1].content, /Wer ist Vormund einer Witwe\?/);
});

test("Fragen-Seite: geschlossene Fragen, Rückfragen, Fundstellen, Wiederholungen", async () => {
  const { istGeschlossen, istRueckfrage, ohneWiederholung, buildMessages, ABLEHNUNG } = await import("../../js/kg/prompt.js");
  const { zitateIn } = await import("../../js/kg/retrieve.js");
  assert.ok(istGeschlossen("Darf ich meinem König Widerstand leisten?"));
  assert.ok(istGeschlossen("Mein Pferd wurde verkauft. Kann ich es vom Käufer fordern?"));
  assert.ok(!istGeschlossen("Wer gehört zu den Kurfürsten?"));
  assert.ok(istRueckfrage("Und bei Kampf?"));
  assert.ok(istRueckfrage("Gilt das auch für Witwen?"));
  assert.ok(!istRueckfrage("Darf ich meinem König Widerstand leisten, ohne die Treue zu brechen?"));
  assert.ok(!istRueckfrage("Was regelt Ldr. II 19?"));
  assert.deepEqual(zitateIn("Ssp. Ldr. I 18, II 12 § 4, Lnr. 69; Seminar 17.11.2026").map((z) => `${z.articleId}/${z.section}`), ["lr-i-18/null", "lr-ii-12/4", "lehnrecht-69/null"]);
  assert.equal(ohneWiederholung("Der Nachbar darf die Äste nicht abschneiden. Der Nachbar darf die Äste nicht abschneiden."), "Der Nachbar darf die Äste nicht abschneiden.");
  const m = buildMessages("Und bei Kampf?", [], { verlauf: [{ frage: "Was gilt?", antwort: ABLEHNUNG }] });
  assert.ok(!m[1].content.includes(ABLEHNUNG), "frühere Ablehnungen gehören nicht in den Prompt");
});

test("Nachbereitung: falsches Zitat wird berichtigt, geschlossene Frage bekommt immer ihr Nein", async () => {
  const { nachbereiten, istGeschlossen } = await import("../../js/kg/prompt.js");
  const { pruefeZitate } = await import("../../js/kg/cite.js");
  const ev = [{ sectionId: "lr-ii-12-s15", zitierform: "Ldr. II 12 § 15", text: "[Ldr. II 12 § 15] – Urteilsschelte\nÜbersetzung: Wird ein Mann wegen eines Verbrechens gefangen und vor Gericht gebracht, so darf er kein Urteil schelten." }];
  const check = (t) => pruefeZitate(t, ["lr-ii-12-s15"]);
  const q = "Darf jemand, der wegen eines Verbrechens gefangen vor Gericht steht, ein Urteil schelten?";
  for (const f of ["Macht sich ein Urteiler strafbar?", "Bricht ein Mann die Treue?", "Wird er frei?"]) assert.ok(istGeschlossen(f), f);
  const a = await nachbereiten(q, ev, "Ein Mann, der wegen eines Verbrechens gefangen und vor Gericht gebracht wird, darf kein Urteil schelten [Ldr. II 12 § 1].", { stil: "erklaerend", check, chat: async () => "Nein" });
  assert.match(a.text, /^Nein\. .*\[Ldr\. II 12 § 15\]/);
  assert.equal(a.check.urteil, "ok");
  const b = await nachbereiten(q, ev, "Das regelt die Gerichtsordnung der Grafen von Anhalt [Ldr. I 99 § 1].", { stil: "kurz", check, chat: async () => "Beleg 1: Nein" });
  assert.match(b.text, /^Nein\. Entscheidend ist: „Wird ein Mann/);
  assert.equal(b.check.urteil, "ok");
  const u = await nachbereiten(q, ev, "Erfunden [Ldr. I 99 § 1].", { stil: "kurz", check, chat: async () => "Beleg 1: Unklar" });
  assert.equal(u.check.urteil, "verworfen");
});

test("Deutung: allgemeine Frage findet den Rechtskontext, nur Graph-Begriffe zählen", async () => {
  const { parseDeutung, sucheMitDeutung } = await import("../../js/kg/deuten.js");
  const { richteZitate } = await import("../../js/kg/prompt.js");
  const kg = JSON.parse(await readFile(p("build/kg.json"), "utf8"));
  const idx = JSON.parse(await readFile(p("build/search-index.json"), "utf8"));
  const R = createRetriever({ chunks: idx.chunks, concepts: kg.concepts, articles: kg.articles, wissen: kg.wissen });
  const text = "Rechtsfragen: Was gilt für die Unfreiheit? | Woher kommt die Unfreiheit?\nBegriffe: Unfreiheit; Erfundenes\nStichwörter: frei; Gewalt";
  assert.deepEqual(parseDeutung(text, kg.concepts).begriffe.map((c) => c.label), ["Unfreiheit (Eigenschaft)"]);
  const opt = { embed: async () => null, chat: async () => text };
  const r = await sucheMitDeutung(R, "Fand Eike Leibeigenschaft gerecht?", opt);
  assert.ok(r.sections.some((s) => s.sectionId.startsWith("lr-iii-42-s")));
  assert.equal((await sucheMitDeutung(R, "Was regelt Ldr. II 52?", opt)).deutung, null);
  const ohne = await sucheMitDeutung(R, "Was gilt für Hopfen?", { ...opt, chat: async () => { throw new Error("weg"); } });
  assert.ok(ohne.sections.length, "ohne Deutung wird normal gesucht");
  const ev = [{ zitierform: "Begriff: Nachbarrecht", begriff: true, text: "" }];
  assert.equal(richteZitate("Es geht um Nachbarn [Wissen: Nachbarrecht].", ev), "Es geht um Nachbarn [Begriff: Nachbarrecht].");
  assert.equal(richteZitate("[Ldr. II 52 § 1] besagt, dass der Hopfen geteilt wird.", []), "Es gilt, dass der Hopfen geteilt wird [Ldr. II 52 § 1].");
});
