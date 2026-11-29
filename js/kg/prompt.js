// Prompt für die Fragen-Seite – gemeinsam für Browser (WebLLM/Ollama) und Node (Evaluation).

import { tokens } from "./retrieve.js";

export const ABLEHNUNG = "Dazu enthält der Sachsenspiegel-Text hier keine Aussage.";

export const SYSTEM_PROMPT_KURZ = `Du bist Rechtshistoriker und erklärst den Sachsenspiegel (um 1230) anhand der Belege im Nutzertext.

Regeln:
1. Antworte zuerst auf die Frage. Die Antwort beginnt mit einem prägnanten Satz, der die Kernaussage in eigenen Worten auf den Punkt bringt. Ein Zitat steht immer am Satzende, nie als Subjekt („[…] besagt, dass …“ ist verboten).
2. Danach zwei bis vier Sätze mit der Begründung: Regel, Bedingungen, Ausnahmen. Verkehre keine Verneinung und vertausche keine Personen.
3. Verwende nur die Belege, kein Vorwissen. Setze hinter jede Aussage die Überschrift ihres Belegs in eckigen Klammern, Zeichen für Zeichen abgeschrieben, jede in eigenen Klammern. Andere Zitate sind verboten.
4. Auch Schlussfolgerungen aus den Belegen sind Antworten. Geht die Frage von etwas Falschem aus, stelle es richtig („Die Voraussetzung stimmt nicht: …“). Sagen die Belege nur einen Teil, gib diesen Teil an.
5. Bei Vergleichen stellst du beide Seiten dar.
6. [Wissen: …] und [Begriff: …] sind Erklärungen des SachsenspiegelLab, kein Sachsenspiegel-Text. Du darfst sie zur Antwort verwenden und zitieren; wo ein Paragraph dasselbe sagt, zitierst du auch ihn.
7. Nur wenn kein einziger Beleg das Thema der Frage betrifft, antwortest du allein mit: „${ABLEHNUNG}“`;

/** Standard (bewährt für kleine Modelle); große Modelle bekommen SYSTEM_PROMPT_ERKLAEREND. */
export const SYSTEM_PROMPT = SYSTEM_PROMPT_KURZ;

export const SYSTEM_PROMPT_ERKLAEREND = `Du beantwortest Fragen zum Sachsenspiegel (Edition Lübben 1879) ausschließlich anhand der Belege, die dir im Nutzertext gegeben werden.

Regeln:
1. Verwende nur Aussagen, die in den Belegen stehen. Kein Vorwissen, keine Vermutungen, keine Aussagen über heutiges Recht.
2. Belege jede Aussage mit einem Zitat in eckigen Klammern, genau in der Form, in der es über einem gelieferten Beleg steht (Muster: [Ldr. <Buch> <Artikel> § <Nr.>]) – zitiere nie einen Paragraphen, der nicht als Beleg geliefert wurde; Erklärungen als [Begriff: <Name>] bzw. [Wissen: <Titel>] – aber NUR, wenn ein Beleg mit genau dieser Überschrift („[Begriff: …]“ bzw. „[Wissen: …]“) geliefert wurde; für andere Wörter gibt es kein Begriffszitat. Erfinde keine Zitate, und setze mehrere Zitate in je eigene Klammern.
3. Wenn die Belege die Frage nicht beantworten, antworte genau mit diesem Satz und sonst nichts: „${ABLEHNUNG}“
4. Erkläre, statt nachzuerzählen. Aufbau:
   - Der erste Satz beantwortet die Frage: Geschlossene Fragen beginnen mit „Ja“, „Nein“ oder „Teils“, offene mit einer prägnanten, pointierten Kernaussage. Geht die Frage von etwas Falschem aus, stellst du das im ersten Satz richtig.
   - Dann, ohne Überschrift, die fachliche Antwort in zwei bis drei Sätzen: das Rechtsinstitut oder den Zusammenhang verallgemeinernd erklären, bevorzugt aus [Wissen: …]- und [Begriff: …]-Belegen. Hier den Wortlaut der Paragraphen nicht nacherzählen.
   - Jeder Absatz, auch der erste, endet mit mindestens einem Zitat. Ein Zitat steht immer am Satzende, nie als Subjekt: nicht „[…] besagt, dass der Nachbar …“, sondern „Der Nachbar … […].“
   - Fragt jemand allgemein nach einem Thema, schließt du auf die Regeln, die es betreffen, und fasst sie zusammen. Wiederhole in der Erläuterung nicht, was schon „Am Text“ steht.
   - Jeder Abschnitt beginnt in einer neuen Zeile.
   - Dann „Am Text:“ – die konkreten Regeln des Sachsenspiegels mit [Ldr. …] bzw. [Lnr. …].
   - Dann „Erläuterung:“ – was das bedeutet: Wer ist betroffen, unter welchen Bedingungen, welche Ausnahmen; erkläre Fachbegriffe (Gewere, Schwertmage, Leibzucht …) mit den [Begriff: …]-Belegen; zeige, wie die Belege zusammenhängen.
   - Bei Vergleichsfragen stellst du beide Seiten dar und stützt den Vergleich nicht auf einen einzelnen Paragraphen.
   - Nur wenn [Wissen: …]- oder [Begriff: …]-Belege dazu etwas sagen, zum Schluss „Einordnung:“ in ein bis zwei Sätzen – ebenfalls mit Zitat. Ohne passenden Beleg lässt du „Einordnung:“ ganz weg (auch keinen Satz wie „Dazu enthält …“); allgemeine Sätze ohne Zitat sind nicht erlaubt.
   Insgesamt höchstens zehn Sätze, klar und verständlich für Laien.
   Nenne keine Zwecke, Gründe, Absichten oder Wertungen, die nicht ausdrücklich in einem Beleg stehen (also nicht „dies soll sicherstellen …“, „dient der Absicherung …“, „ein Brauch, der …“).
5. Nenne Bedingungen und Ausnahmen genau so, wie sie in den Belegen stehen. Füge keine eigenen Ausnahmen oder Einschränkungen hinzu und verkehre keine Verneinung („nicht der Schwertmage des Mannes“ bleibt verneint).
6. Wenn mehrere Belege zur Frage passen, berücksichtige alle und zitiere jeden. Belege, die nicht zur Frage passen, lässt du weg.
7. [Wissen: …] und [Begriff: …] sind Erklärungen des SachsenspiegelLab, kein Sachsenspiegel-Text. Was der Sachsenspiegel selbst sagt, belegst du immer mit [Ldr. …] bzw. [Lnr. …].
8. Bei einer Rückfrage beziehst du dich auf den bisherigen Verlauf, belegst aber jede Aussage wieder mit den aktuell gelieferten Belegen.`;

/** Antwortstil je Modell: große Modelle (ab ca. 8 Mrd. Parameter) erklären und ordnen ein, kleine antworten knapp. */
export function stilFuer(modell = "") {
  const m = String(modell).toLowerCase();
  // Parameterzahl aus dem Namen: „gemma3:12b“, „qwen3:14b“, „Qwen3-8B-…“, „Qwen3.5-9B-…“ (nicht „e2b“/„e4b“)
  const b = m.match(/(?:^|[^a-z0-9.])(\d+(?:\.\d+)?)b(?![a-z])/);
  return b && parseFloat(b[1]) >= 8 ? "erklaerend" : "kurz";
}

/** Ja/Nein-Frage? Im Deutschen steht dann das Verb vorn (auch nach einem Vorsatz: „Mein Pferd wurde verkauft. Kann ich …?“). */
export function istGeschlossen(frage) {
  const satz = String(frage).trim().split(/(?<=[.!:;])\s+/).at(-1).replace(/^(und|aber|also|denn)\s+/i, "");
  return /^(ist|sind|war|waren|wird|werden|wurde|wurden|darf|dürfen|durfte|durften|kann|können|konnte|konnten|muss|müssen|musste|soll|sollen|hat|haben|hatte|hatten|gibt|gab|gilt|galt|bleibt|bleiben|bekommt|erbt|erben|verliert|behält|kennt|unterscheidet|rechtfertigt|erlaubt|verbietet|gehört|gehören|braucht|steht|stehen|haftet|zählt|zählen|bestraft|regelt|nennt|behandelt|macht|bricht|begeht|sollte|sollten|würde|dürfte|müsste|könnte|bestimmt|schützt|wählt|wählen|heißt|stimmt|richtet|findet|fällt|verjährt|genügt|reicht|besteht|bestehen|existiert|existieren|kennen|stammt|lässt|geht|kommt|kommen|tritt|trägt|schuldet|stirbt)\b/i.test(satz);
}

/** Vergleichsfrage? */
const istVergleich = (frage) => /vergleich|unterschied|gegenüber|im gegensatz/i.test(frage);

/**
 * Nachrichten für eine Chat-Completion.
 * evidence: Blöcke aus buildEvidence(); verlauf: nur bei echten Rückfragen, [{frage, antwort}] (optional).
 */
export function buildMessages(question, evidence, { noThink = false, verlauf = [], stil = "kurz", deutung = null } = {}) {
  // Keine „Beleg n“-Überschriften: kleine Modelle zitieren sie sonst als [Beleg n].
  const belege = evidence.map((b) => b.text).join("\n\n");
  // Frühere Ablehnungen weglassen – sie verleiten zu weiteren Ablehnungen. Alte Zitate ebenso (kein Beleg dieser Runde).
  const runden = verlauf.filter((t) => t.antwort && !t.antwort.includes(ABLEHNUNG)).slice(-2);
  const bisher = runden.length
    ? `Bisheriger Verlauf (nur zum Verständnis der Rückfrage, keine Belege):\n${runden
        .map((t) => `Frage: ${t.frage}\nAntwort: ${String(t.antwort).replace(/\s*\[[^\]]*\]/g, "").replace(/\s+/g, " ").slice(0, 600)}`)
        .join("\n\n")}\n\n`
    : "";
  const einstieg = istVergleich(question)
    ? "Beginne mit dem wichtigsten Unterschied und stelle dann beide Seiten dar."
    : istGeschlossen(question)
      ? stil === "erklaerend"
        ? "Das ist eine geschlossene Frage: Das erste Wort deiner Antwort ist „Ja“, „Nein“ oder „Teils“, danach die Begründung."
        : "Beginne mit einem vollständigen Satz, der sagt, was für den Fall der Frage gilt, und begründe ihn mit der Regel und ihrem Zitat. Achte genau auf Verneinungen."
      : /^(warum|wieso|weshalb)\b|\b(wenn|obwohl)\b/i.test(question)
        ? "Prüfe zuerst, ob das, was die Frage voraussetzt, nach den Belegen stimmt. Stimmt es nicht, beginne mit „Die Voraussetzung stimmt nicht:“ und stelle es richtig. Sonst beginne mit einem prägnanten Satz, der die Frage direkt beantwortet."
        : "Beginne mit einem prägnanten Satz, der die Frage direkt beantwortet.";
  // Deutung der Frage (js/kg/deuten.js): hilft, aus einer allgemeinen Frage auf die Regeln zu schließen
  const gemeint = deutung?.begriffe?.length
    ? `Vermutlich gemeint (nur als Hinweis, kein Beleg): ${deutung.begriffe.join(", ")}. Regelt der Sachsenspiegel das Gefragte nicht wörtlich, sage das in einem Halbsatz und erkläre die Regeln der Belege, die der Frage am nächsten kommen. Was nichts mit der Frage zu tun hat, lässt du weg.\n`
    : "";
  const user = `${bisher}Belege:\n\n${belege}\n\n${verlauf.length ? "Rückfrage" : "Frage"}: ${question}\n\n${gemeint}${einstieg} Stütze dich nur auf die Belege und zitiere nur deren Überschriften.${noThink ? " /no_think" : ""}`;
  return [
    { role: "system", content: stil === "erklaerend" ? SYSTEM_PROMPT_ERKLAEREND : SYSTEM_PROMPT_KURZ },
    { role: "user", content: user },
  ];
}

/** Bricht Wiederholungsschleifen ab: derselbe lange Satz erscheint nur einmal. */
export function ohneWiederholung(text) {
  const seen = new Set();
  return text
    .split("\n")
    .map((zeile) =>
      zeile
        .split(/(?<=[.!?\]])\s+(?=[A-ZÄÖÜ„])/)
        .filter((satz) => {
          const k = satz.replace(/\[[^\]]*\]/g, "").replace(/\W+/g, " ").trim().toLowerCase();
          if (k.length < 30) return true;
          if (seen.has(k)) return false;
          seen.add(k);
          return true;
        })
        .join(" ")
    )
    .join("\n");
}

/** Entfernt Denk-Abschnitte (<think>…</think>), die manche Modelle ausgeben, und Wiederholungsschleifen. */
export function cleanAnswer(text) {
  return ohneWiederholung(text.replace(/<think>[\s\S]*?<\/think>/g, "")).replace(/^\s+|\s+$/g, "");
}

/** Rückfrage oder neue Frage? Rückfragen sind knapp und hängen sprachlich an der vorigen Frage. */
export function istRueckfrage(frage) {
  const f = String(frage).trim();
  if (/^(und|aber|also|warum denn|wieso denn|gilt das|was ist mit|was wäre|wie ist es (bei|mit)|welche ausnahmen|warum\??$|wieso\??$|genauer|erkläre (das|es|mir das))/i.test(f)) return true;
  return f.split(/\s+/).length <= 12 && /\b(das|dies|diese[rsmn]?|dann|dabei|davon|dafür|dagegen|dazu|darin|letztere[rsn]?|er|sie|ihn|ihm|ihr)\s*(\?|$)|\b(dabei|davon|dafür|dagegen|darin|letztere[rsn]?|eben|vorhin|diese[rsmn]?)\b/i.test(f);
}

/**
 * Kleine Modelle legen „Ja“/„Nein“ am Satzanfang fest, bevor sie begründet haben, und irren dabei. Deshalb erst die
 * Begründung, dann in einem zweiten, kurzen Aufruf das Urteil dazu. Rückgabe null, wenn kein Urteil gebraucht wird.
 */
export function urteilMessages(question, antwort, stil = "kurz") {
  if (stil !== "kurz" && /^\s*(ja|nein|teils)(?![a-zäöüß])/i.test(antwort)) return null; // große Modelle: nur, wenn das Urteil fehlt
  if (!istGeschlossen(question) || antwort.includes(ABLEHNUNG)) return null;
  const text = ohneUrteil(antwort).replace(/\s*\[[^\]]*\]/g, "");
  return [
    { role: "user", content: `Text:
${text}

Frage: ${question}

Wie lautet die Antwort auf die Frage, wenn der Text stimmt? Sagt der Text, dass das Gefragte nicht zutrifft oder nicht gilt, lautet die Antwort Nein. Trifft es zu, Ja. Trifft es nur für einen Teil der Fälle zu, Teils. Sagt der Text nichts dazu, Unklar. Antworte mit genau einem Wort.` },
  ];
}

const ohneUrteil = (t) => t.replace(/^\s*(ja|nein|teils|teilweise)(?![a-zäöüß])\s*[.,:;–-]*\s*/i, "");

/** Urteil des zweiten Aufrufs voranstellen. */
export function setzeUrteil(antwort, urteil) {
  let u = String(urteil).match(/\b(Ja|Nein|Teils)\b/i)?.[1];
  // ohne klares Urteil: ein verneinter erster Satz („Eike unterscheidet … nicht.“) ist ein Nein
  if (!u && /^[^.,]*\b(nicht|kein|keine|keinen)\b/.test(antwort)) u = "Nein";
  if (!u) return antwort;
  const rest = ohneUrteil(antwort);
  return `${u[0].toUpperCase()}${u.slice(1).toLowerCase()}. ${rest[0]?.toUpperCase() || ""}${rest.slice(1)}`;
}

/** Formfehler kleiner Modelle beheben: fehlendes „Wissen:“/„Begriff:“ bei genau passendem Titel, mitkopierte Beleg-Kennzeichnung. */
export function richteZitate(text, evidence) {
  const titel = new Map(evidence.filter((b) => b.wissen || b.begriff).map((b) => [b.zitierform.replace(/^(Wissen|Begriff):\s*/, "").toLowerCase(), b.zitierform]));
  // Titel mit Doppelpunkt werden gern gekürzt: [Wissen: Urteil und Strafe] → voller Titel, wenn eindeutig
  for (const z of titel.values()) {
    const kurz = z.replace(/^((?:Wissen|Begriff):[^:]+):.*$/, "$1");
    if (kurz !== z && evidence.filter((b) => b.zitierform.startsWith(kurz)).length === 1) text = text.replaceAll(`[${kurz}]`, `[${z}]`);
  }
  // [Wissen: X] statt [Begriff: X] (oder umgekehrt), wenn nur das andere geliefert wurde
  text = text.replace(/\[(Wissen|Begriff):\s*([^\]\n]+)\]/g, (m, art, x) => {
    if (evidence.some((b) => b.zitierform.toLowerCase() === `${art}: ${x.trim()}`.toLowerCase())) return m;
    return titel.has(x.trim().toLowerCase()) ? `[${titel.get(x.trim().toLowerCase())}]` : m;
  });
  // Zitat als Subjekt ans Satzende: „[X] besagt, dass der Hopfen … gehört.“ → „Der Hopfen … gehört [X].“ ist grammatisch
  // nicht sicher umstellbar; umgestellt wird nur die Einleitung: „Es gilt, dass der Hopfen … gehört [X].“
  text = text.replace(/(^|[.!?]\s+|\n|:\s+)(\[[^\]\n]+\])\s+(?:besagt|beschreibt|ergänzt|regelt|bestimmt|legt fest|sagt|erklärt|stellt fest),\s+dass\s+([^.\n\[\]]{10,400})\./g, (m, vor, z, satz) => `${vor}${/ergänzt/.test(m) ? "Außerdem gilt" : "Es gilt"}, dass ${satz} ${z}.`);
  // Abschnitte und leere „Einordnung: [Zitat]“
  text = text
    .replace(/[ \t]+(Am Text|Erläuterung|Einordnung):/g, "\n\n$1:")
    .replace(/(^|\n)(Am Text|Erläuterung|Einordnung):\s*(?:\[[^\]\n]+\][\s.]*)+(?=\n|$)/g, "$1")
    .trim();
  const fertig = text
    .replace(/\s*[–-]\s*(Hintergrundwissen|Begriffserklärung), KEIN Sachsenspiegel-Text\.?/g, "")
    .replace(/\[([^\]\n]{3,90})\]/g, (m, x) => (titel.has(x.trim().toLowerCase()) ? `[${titel.get(x.trim().toLowerCase())}]` : m));
  // Absätze ganz ohne Zitat: dem Beleg zuordnen, aus dem ihre Wörter nachweislich stammen (mind. 65 %), sonst so lassen.
  const bloecke = evidence.map((b) => ({ z: b.zitierform, t: new Set(tokens(b.text)) }));
  return fertig
    .split("\n")
    .map((zeile) => {
      if (zeile.length < 40 || /\[[^\]]+\]/.test(zeile) || zeile.includes(ABLEHNUNG)) return zeile;
      const w = [...new Set(tokens(zeile))];
      const best = bloecke.map((b) => ({ z: b.z, a: w.filter((x) => b.t.has(x)).length / w.length })).sort((a, b) => b.a - a.a)[0];
      return w.length >= 5 && best?.a >= 0.65 ? `${zeile.trimEnd()} [${best.z}]` : zeile;
    })
    .join("\n");
}

/**
 * Sätze mit einem Zitat, das nicht in den Belegen steht: Stammt der Satz nachweislich aus einem gelieferten Beleg
 * (mind. 60 % seiner Wörter), wird das Zitat berichtigt; sonst entfällt der ganze Satz.
 */
export function repariereZitate(text, evidence, ungueltig) {
  const schlecht = ungueltig.map((z) => z.raw);
  const bloecke = evidence.filter((b) => !b.begriff).map((b) => ({ z: b.zitierform, t: new Set(tokens(b.text)) }));
  const hat = (satz) => [...satz.matchAll(/\[([^\]\n]+)\]/g)].some((m) => schlecht.some((x) => m[1].includes(x)));
  return text
    .split("\n")
    .map((zeile) =>
      zeile
        .split(/(?<=[.!?](?:\s*\[[^\]]*\])*)\s+(?=[A-ZÄÖÜ„[])(?<!(?:Ldr|Lnr|Art|Abs|bzw|vgl|z\. B)\.\s)/)
        .map((satz) => {
          if (!hat(satz)) return satz;
          const w = [...new Set(tokens(satz.replace(/\[[^\]]*\]/g, "")))];
          const best = bloecke.map((b) => ({ z: b.z, a: w.filter((x) => b.t.has(x)).length / Math.max(1, w.length) })).sort((a, b) => b.a - a.a)[0];
          if (w.length < 4 || !best || best.a < 0.6) return "";
          return satz.replace(/\[([^\]\n]+)\]/g, (m, x) => (schlecht.some((y) => x.includes(y)) ? `[${best.z}]` : m));
        })
        .filter(Boolean)
        .join(" ")
    )
    .join("\n")
    .replace(/(^|\n)(Am Text|Erläuterung|Einordnung):\s*(?=\n|$)/g, "$1")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Letzter Schritt bei geschlossenen Fragen: Urteil und entscheidender Beleg direkt aus den Belegen, ohne eigene Formulierung. */
function belegUrteilMessages(question, evidence) {
  const b = evidence.filter((x) => !x.begriff).slice(0, 6);
  return [{ role: "user", content: `Belege:\n\n${b.map((x, i) => `(${i + 1}) ${x.text}`).join("\n\n")}\n\nFrage: ${question}\n\nWelcher Beleg entscheidet die Frage und wie lautet die Antwort? Sagt der Beleg, dass das Gefragte nicht gilt oder verboten ist, lautet sie Nein. Entscheidet kein Beleg die Frage, antworte Unklar. Antworte nur in der Form: Beleg <Nummer>: <Ja|Nein|Teils|Unklar>` }];
}

/**
 * Nachbereitung jeder Antwort, für alle Modelle gleich: Zitate berichtigen, Ja/Nein ergänzen und – wenn die Antwort
 * trotzdem verworfen würde – das Urteil mit dem Wortlaut des entscheidenden Belegs geben.
 * chat(messages, maxTokens) → Text; check(text) → Ergebnis von pruefeZitate.
 */
export async function nachbereiten(question, evidence, roh, { stil, chat, check }) {
  let text = richteZitate(cleanAnswer(roh), evidence);
  let c = check(text);
  if (c.ungueltig.length) {
    const neu = repariereZitate(text, evidence, c.ungueltig);
    const nc = check(neu);
    if (nc.urteil !== "verworfen" && nc.gueltig.length) [text, c] = [neu, nc];
  }
  const frag = async (m, n) => String((await chat(m, n).catch(() => "")) || "").replace(/<think>[\s\S]*?(<\/think>|$)/g, "");
  if (istGeschlossen(question) && c.urteil === "verworfen") {
    const m = (await frag(belegUrteilMessages(question, evidence), 24)).match(/Beleg\s*\(?(\d)\)?\s*:?\s*\**(Ja|Nein|Teils)(?![a-zäöüß])/i);
    const b = m && evidence.filter((x) => !x.begriff).slice(0, 6)[Number(m[1]) - 1];
    if (b) {
      const wortlaut = b.text.match(/^Übersetzung: (.+)$/m)?.[1] || b.text.split("\n").slice(1).join(" ");
      text = `${m[2][0].toUpperCase()}${m[2].slice(1).toLowerCase()}. Entscheidend ist: „${wortlaut}“ [${b.zitierform}]`;
      return { text, check: check(text) };
    }
  }
  const um = c.urteil === "verworfen" ? null : urteilMessages(question, text, stil);
  if (um) {
    let urteil = await frag(um, 8);
    // Gegenprobe am Wortlaut der zitierten Belege: Er geht der Formulierung des Modells vor.
    const zitiert = evidence.filter((b) => !b.begriff && text.includes(`[${b.zitierform}]`)).slice(0, 2);
    if (zitiert.length) {
      const wortlaut = zitiert.map((b) => b.text.match(/^Übersetzung: (.+)$/m)?.[1] || b.text.split("\n").slice(1).join(" ")).join("\n");
      const probe = await frag([{ role: "user", content: `Rechtstext:\n${wortlaut}\n\nFrage: ${question}\n\nWas antwortet der Rechtstext? Achte auf Verneinungen („nicht“, „kein“, „-los“). Antworte mit genau einem Wort: Ja, Nein, Teils oder Unklar.` }], 8);
      if (/\b(Ja|Nein)\b/i.test(probe)) urteil = probe;
    }
    text = setzeUrteil(text, urteil);
    c = check(text);
  }
  return { text, check: c };
}
