// Von der allgemeinen Frage zum gemeinten Rechtskontext: Das Sprachmodell nennt zuerst die Rechtsfragen, um die es
// geht, und wählt passende Begriffe aus dem Wissensgraphen. Gesucht wird dann mit der Frage UND dieser Deutung.
// Die Deutung ist nie Beleg – sie lenkt nur die Suche.

import { search, zitateIn } from "./retrieve.js";
import { cleanAnswer } from "./prompt.js";

/** Heutige Wörter → Begriffe des Graphen (nur für die Suche; als Wortanfang geprüft). */
const HEUTE = [
  [/leibeigen|sklav|hörig/, "Unfreiheit (Eigenschaft)"],
  [/psychisch|geisteskrank|verrückt|schuldunfähig|demen/, "Unzurechnungsfähiger"],
  [/behinder|gehandicap/, "Menschen mit angeborenen Gebrechen"],
  [/duell/, "Gerichtlicher Zweikampf"],
  [/feiertag|sonntag|waffenruhe|waffenstillstand/, "Gebundene Tage"],
  [/feiertag|sonntag|waffenruhe|kampfverbot/, "Alter Friede"],
  [/menschenleben|schmerzensgeld|entschädig/, "Buße und Wergeld"],
  [/arbeitnehm|arbeiter|angestellt|personal|kündig|dienstbot/, "Gesinde"],
  [/gehalt|arbeitnehm|kündig/, "Dienst und Lohn"],
  [/insolven|bankrott|zahlungsunfähig|überschuld|pleite/, "Schuldknechtschaft"],
  [/sorgerecht|waise/, "Vormundschaft"],
  [/volljährig|erwachsen|minderjährig|jugendlich/, "Mündigkeit (zu seinen Tagen kommen)"],
  [/vergewaltig|sexuell/, "Notzucht"],
  [/berufung|revision|anfecht|einspruch/, "Urteilsschelte"],
  [/anwalt|anwält|verteidiger/, "Vorsprecher"],
  [/polizei|gerichtsvollzieher/, "Fronbote"],
  [/bürgermeister/, "Bauermeister"],
  [/steuer|abgabe/, "Zins"],
  [/miete|mieter|pacht|pächter/, "Zinsmann"],
  [/naturschutz|umwelt/, "Wald-, Wasser- und Weidenutzung"],
  [/wilder|jäger/, "Jagd und Bannforst"],
  [/verkehr|straßenverkehr/, "Straße und Vorfahrt"],
  [/hochwasser|überschwemm/, "Deich- und Wasserrecht"],
  [/gefunden|fundbüro|verloren/, "Fund"],
  [/rente|altersversorg|witwenrente/, "Leibzucht"],
  [/adoptiv|unehelich/, "Eheliche Geburt"],
  [/rechtsstreit|prozess/, "Klage"],
  [/mord|töten|getötet/, "Totschlag"],
  [/selbstverteidig|angreifer/, "Notwehr"],
  [/todesstrafe|hinricht|gefängnis/, "Leibes- und Lebensstrafe"],
];

/** Prompt der Deutung. Die Begriffsliste hält das Modell beim Vokabular des Graphen. */
export function deuteMessages(question, concepts) {
  const labels = concepts.filter((c) => c.id !== "rolle:person").map((c) => c.label.replace(/\s*\(.*?\)\s*/g, " ").trim());
  return [
    {
      role: "system",
      content: `Du bist Rechtshistoriker und hilfst bei der Suche im Sachsenspiegel (Rechtsbuch um 1230, Land- und Lehnrecht). Nutzer fragen oft allgemein oder in heutigen Worten. Du beantwortest die Frage nicht, sondern nennst, welche Regeln des Sachsenspiegels gemeint sein können. Übersetze heutige Wörter in die Sache von damals.

Begriffe des Wissensgraphen: ${[...new Set(labels)].join("; ")}`,
    },
    {
      role: "user",
      content: `Frage: ${question}

Antworte genau in drei Zeilen:
Rechtsfragen: zwei oder drei konkrete, verschiedene Rechtsfragen, die der Frage zugrunde liegen, getrennt durch |
Begriffe: zwei bis fünf passende Begriffe wörtlich aus der Liste, getrennt durch ;
Stichwörter: vier bis acht einfache Wörter, die im Gesetzestext dazu stehen könnten (Personen, Sachen, Handlungen), getrennt durch ;`,
    },
  ];
}

/** Antwort der Deutung lesen; Begriffe zählen nur, wenn es sie im Graphen gibt. */
export function parseDeutung(text, concepts) {
  const t = cleanAnswer(String(text || "").replace(/<think>[\s\S]*?(<\/think>|$)/g, "")).replace(/\*\*/g, "");
  const feld = (name, sep) => {
    const m = t.match(new RegExp(`${name}\\s*:\\s*([\\s\\S]*?)(?=\\n\\s*(?:Rechtsfragen|Begriffe|Stichw[öo]rter)\\s*:|$)`, "i"));
    return (m?.[1] || "").split(sep).map((x) => x.replace(/^[\s\-–•\d.)]+/, "").trim()).filter((x) => x.length > 1 && x.length < 400);
  };
  const key = (s) => s.toLowerCase().replace(/\s*\(.*?\)\s*/g, " ").trim();
  const nach = new Map(concepts.map((c) => [key(c.label), c]));
  return {
    rechtsfragen: feld("Rechtsfragen", /\s*[|\n]\s*/).slice(0, 3),
    begriffe: [...new Set(feld("Begriffe", /\s*[;,|\n]\s*/).map((x) => nach.get(key(x))).filter(Boolean))].slice(0, 5),
    stichwoerter: feld("Stichw[öo]rter", /\s*[;,|\n]\s*/).slice(0, 8),
  };
}

/**
 * Suche mit Deutung. Die zwei besten Treffer der eigentlichen Frage bleiben immer; der Rest wird aus allen Teilsuchen
 * zusammengeführt (Reciprocal Rank Fusion). embed(text) → Vektor oder null, chat(messages, maxTokens) → Text.
 */
export async function sucheMitDeutung(R, question, { embed, chat, kontext = "" }) {
  const haupt = search(R, question, await embed(question));
  if (!chat || zitateIn(question).length) return { ...haupt, deutung: null };
  const d = parseDeutung(await chat(deuteMessages(kontext ? `${kontext} ${question}` : question, R.concepts), 220).catch(() => ""), R.concepts);
  const klein = question.toLowerCase();
  for (const [re, label] of HEUTE) {
    const c = re.test(klein) && R.concepts.find((x) => x.label === label);
    if (c) d.begriffe = [c, ...d.begriffe.filter((x) => x.id !== c.id)].slice(0, 6);
  }
  if (!d.rechtsfragen.length && !d.begriffe.length) return { ...haupt, deutung: null };

  const suchen = [[haupt, 1.2]];
  for (const f of d.rechtsfragen) suchen.push([search(R, f, await embed(f)), 0.8]);
  const worte = [...d.begriffe.map((c) => c.label), ...d.stichwoerter].join(" ");
  if (worte) suchen.push([search(R, worte, await embed(worte)), 0.8]);

  // jeder Begriff auch einzeln, damit ein treffender nicht neben vier allgemeinen untergeht
  for (const c of d.begriffe) suchen.push([search(R, c.label.replace(/\s*\(.*?\)/g, ""), await embed(c.label)), 0.35]);

  const score = new Map();
  for (const [res, w] of suchen) {
    res.ranking.filter((e) => e.via !== "wissen").slice(0, 25).forEach((e, k) => {
      const x = score.get(e.sectionId) || { e, s: 0 };
      x.s += w / (8 + k);
      score.set(e.sectionId, x);
    });
  }
  const gefunden = [...score.values()].sort((a, b) => b.s - a.s).map((x) => x.e);
  const eigene = haupt.sections.filter((e) => !R.wissenIndex.has(e.sectionId));
  const wissen = haupt.sections.filter((e) => R.wissenIndex.has(e.sectionId));
  // Hintergrundwissen der Teilfragen nur, wenn die Frage selbst keines gefunden hat
  if (!wissen.length) {
    const w = suchen.slice(1).flatMap(([res]) => res.sections.slice(0, 4)).find((e) => R.wissenIndex.has(e.sectionId));
    if (w) wissen.push(w);
  }
  const sections = [];
  const dazu = (e, via) => e && !sections.some((x) => x.sectionId === e.sectionId) && sections.push({ ...e, via: via || e.via });
  const ersteIstWissen = R.wissenIndex.has(haupt.sections[0]?.sectionId);
  if (ersteIstWissen) dazu(haupt.sections[0]);
  for (const e of gefunden.slice(0, 2)) dazu(e, "suche");
  for (const e of eigene.slice(0, 2)) dazu(e);
  for (const e of wissen) dazu(e);
  for (const e of gefunden) if (sections.length < 9) dazu(e, "suche");
  for (const e of eigene) if (sections.length < 10) dazu(e);
  return { ...haupt, sections, concepts: [...new Set([...haupt.concepts, ...d.begriffe.map((c) => c.id)])], deutung: { rechtsfragen: d.rechtsfragen, begriffe: d.begriffe.map((c) => c.label), stichwoerter: d.stichwoerter } };
}
