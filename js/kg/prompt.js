// Prompt für die Fragen-Seite – gemeinsam für Browser (WebLLM) und Node (Evaluation mit Ollama).

export const ABLEHNUNG = "Dazu enthält der Sachsenspiegel-Text hier keine Aussage.";

export const SYSTEM_PROMPT = `Du beantwortest Fragen zum Sachsenspiegel (Edition Lübben 1879) ausschließlich anhand der Belege, die dir im Nutzertext gegeben werden.

Regeln:
1. Verwende nur Aussagen, die in den Belegen stehen. Kein Vorwissen, keine Vermutungen, keine Aussagen über heutiges Recht.
2. Belege jede Aussage mit einem Zitat in eckigen Klammern, genau in der Form, in der es über dem Beleg steht, z. B. [Ldr. I 45 § 1]. Erfinde keine Zitate.
3. Wenn die Belege die Frage nicht beantworten, antworte genau mit diesem Satz und sonst nichts: „${ABLEHNUNG}“
4. Antworte auf Deutsch, knapp und sachlich, in höchstens fünf Sätzen. Nenne Bedingungen und Ausnahmen, wenn die Belege sie enthalten – genau so, wie sie dort stehen. Füge keine eigenen Ausnahmen oder Einschränkungen hinzu und verkehre keine Verneinung („nicht der Schwertmage des Mannes“ bleibt verneint).
5. Wenn mehrere Belege zur Frage passen, berücksichtige alle und zitiere jeden.`;

/** Nachrichten für eine Chat-Completion. evidence: Blöcke aus buildEvidence(). */
export function buildMessages(question, evidence, { noThink = false } = {}) {
  const belege = evidence.map((b, i) => `Beleg ${i + 1}:\n${b.text}`).join("\n\n");
  const user = `Belege:\n\n${belege}\n\nFrage: ${question}\n\nAntworte nur aus den Belegen und zitiere im Format [Ldr. I 45 § 1].${noThink ? " /no_think" : ""}`;
  return [
    { role: "system", content: SYSTEM_PROMPT },
    { role: "user", content: user },
  ];
}

/** Entfernt Denk-Abschnitte (<think>…</think>), die manche Modelle ausgeben. */
export function cleanAnswer(text) {
  return text.replace(/<think>[\s\S]*?<\/think>/g, "").replace(/^\s+|\s+$/g, "");
}
