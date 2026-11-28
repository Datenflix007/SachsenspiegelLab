// Prompt für die Fragen-Seite – gemeinsam für Browser (WebLLM/Ollama) und Node (Evaluation).

export const ABLEHNUNG = "Dazu enthält der Sachsenspiegel-Text hier keine Aussage.";

export const SYSTEM_PROMPT = `Du beantwortest Fragen zum Sachsenspiegel (Edition Lübben 1879) ausschließlich anhand der Belege, die dir im Nutzertext gegeben werden.

Regeln:
1. Verwende nur Aussagen, die in den Belegen stehen. Kein Vorwissen, keine Vermutungen, keine Aussagen über heutiges Recht.
2. Belege jede Aussage mit einem Zitat in eckigen Klammern, genau in der Form, in der es über dem Beleg steht, z. B. [Ldr. I 45 § 1]. Erfinde keine Zitate.
3. Wenn die Belege die Frage nicht beantworten, antworte genau mit diesem Satz und sonst nichts: „${ABLEHNUNG}“
4. Antworte auf Deutsch, knapp und sachlich, in höchstens fünf Sätzen. Nenne Bedingungen und Ausnahmen, wenn die Belege sie enthalten – genau so, wie sie dort stehen. Füge keine eigenen Ausnahmen oder Einschränkungen hinzu und verkehre keine Verneinung („nicht der Schwertmage des Mannes“ bleibt verneint).
5. Wenn mehrere Belege zur Frage passen, berücksichtige alle und zitiere jeden.
6. Belege mit [Wissen: …] sind Hintergrundwissen (z. B. zu Eike von Repgow oder zur Überlieferung), kein Sachsenspiegel-Text. Nutze sie nur für Fragen zum Hintergrund, kennzeichne solche Aussagen mit „Zum Hintergrund:“ und zitiere sie als [Wissen: Titel].
7. Bei einer Rückfrage beziehst du dich auf den bisherigen Verlauf, belegst aber jede Aussage wieder mit den aktuell gelieferten Belegen.`;

/**
 * Nachrichten für eine Chat-Completion.
 * evidence: Blöcke aus buildEvidence(); verlauf: [{frage, antwort}] der bisherigen Runden (optional).
 */
export function buildMessages(question, evidence, { noThink = false, verlauf = [] } = {}) {
  const belege = evidence.map((b, i) => `Beleg ${i + 1}:\n${b.text}`).join("\n\n");
  const bisher = verlauf.length
    ? `Bisheriger Verlauf (nur zum Verständnis der Rückfrage, keine Belege):\n${verlauf
        .slice(-2)
        .map((t) => `Frage: ${t.frage}\nAntwort: ${String(t.antwort || "").replace(/\s+/g, " ").slice(0, 600)}`)
        .join("\n\n")}\n\n`
    : "";
  const user = `${bisher}Belege:\n\n${belege}\n\n${verlauf.length ? "Rückfrage" : "Frage"}: ${question}\n\nAntworte nur aus den Belegen und zitiere im Format [Ldr. I 45 § 1].${noThink ? " /no_think" : ""}`;
  return [
    { role: "system", content: SYSTEM_PROMPT },
    { role: "user", content: user },
  ];
}

/** Entfernt Denk-Abschnitte (<think>…</think>), die manche Modelle ausgeben. */
export function cleanAnswer(text) {
  return text.replace(/<think>[\s\S]*?<\/think>/g, "").replace(/^\s+|\s+$/g, "");
}
