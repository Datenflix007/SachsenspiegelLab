// Ansicht „Kontext“: Schaubilder der Tafelbilder als HTML/SVG nachgebaut.

import { html, raw, $, $$ } from "../util.js";

const art = (data, id, label) => {
  const a = data.articleById.get(id);
  return html`<a class="chip chip--link" href="#article/${id}">${label || a?.label || id}</a>`;
};
const links = (data, items) => html`<div class="diagram__links"><span>Zum Text:</span>${items.map(([id, l]) => art(data, id, l))}</div>`;

const SHIELD_INFO = [
  {
    motif: "Schwarzer Adler auf Gold",
    rank: "König als oberster Lehnsherr",
    attribution: "Rangzuordnung der Darstellung",
    explanation: "Der erste Schild wird dem König als oberstem Lehnsherrn zugeordnet. Das Bildmotiv beschreibt den Schild; es ist keine eigenständige Aussage über ein historisches Wappen.",
  },
  {
    motif: "Figur in Bischofsgewand mit Mitra und Krummstab",
    rank: "Geistliche Fürsten: Bischöfe, Äbte und Äbtissinnen",
    attribution: "Geistlicher Fürstenstand",
    explanation: "Mitra und Krummstab kennzeichnen die geistliche Figur. Im Schema steht sie für geistliche Fürsten, nicht nur für einen einzelnen Bischof.",
  },
  {
    motif: "Schwarzer Löwe auf Gold",
    rank: "Weltliche Fürsten",
    attribution: "Vermutetes Wappen der Markgrafen von Meißen",
    explanation: "Die Präsentation identifiziert den Löwen als Wappen der Markgrafen von Meißen und ordnet ihn den weltlichen Fürsten zu. Die konkrete Wappenidentifikation ist eine Deutung.",
  },
  {
    motif: "Schwarzes Andreaskreuz auf Gold",
    rank: "Freie Herren",
    attribution: "Vermutetes Wappen der Burggrafen von Meißen",
    explanation: "Das Andreaskreuz wird in der Präsentation den Burggrafen von Meißen zugeordnet und als Zeichen der freien Herren gelesen. Die Familienzuordnung ist nicht zweifelsfrei.",
  },
  {
    motif: "Löwe und Schrägbalken",
    rank: "Schöffenbarfreie und Lehnsleute freier Herren",
    attribution: "Vermutetes Wappen der Herren von Colditz",
    explanation: "Die Präsentation verbindet das Motiv mit den Herren von Colditz und mit Schöffenbarfreien beziehungsweise Lehnsleuten freier Herren. Beides ist als Deutung, nicht als gesicherte Identifikation zu verstehen.",
  },
  {
    motif: "Rot-silbern geteilter Schild",
    rank: "Lehnsleute",
    attribution: "Möglicherweise Herren von Knaut oder Maltitz",
    explanation: "Die Präsentation erwägt die Herren von Knaut oder Maltitz als Wappeninhaber. Diese Zuordnung bleibt ausdrücklich unsicher; das Bild ordnet den Schild Lehnsleuten zu.",
  },
  {
    motif: "Leerer Schild",
    rank: "Nicht näher bestimmter Lehnsträger",
    attribution: "Umfang der Lehnsrechte ungewiss",
    explanation: "Der leere Schild ist keiner bestimmten Gruppe sicher zugewiesen. Auch Umfang und Reichweite der damit verbundenen Lehnsrechte bleiben offen.",
  },
];
const RANK_HUES = [210, 245, 280, 315, 350, 25, 60];
// ---------- A · Lehnrecht / Heerschilde ----------
function heerschild(data) {
  const steps = [
    {
      title: "König",
      grants: "Reichsgut und Fahnenlehen an Fürsten; über diese konnten weitere Lehen und Ämter vergeben werden.",
      receives: "Von den Mannen: Huldigung, Treue und die jeweils geschuldeten Reichs- und Heerfahrtsdienste. Das waren Pflichten, keine pauschale Geldrente.",
      holder: "Der Belehnte erhielt die Nutzung und die Rechte des konkreten Lehens. Erträge aus Gut oder Amt kamen ihm nach den jeweiligen Bedingungen zugute.",
    },
    {
      title: "Geistliche Fürsten",
      grants: "Nach Empfang des Fürstenlehens konnten sie Herrschaftsgüter weiterverleihen. Lehnrecht 1 nennt für Priester Burglehen, Kirchen und dienstfreie Lehen.",
      receives: "Von ihren Mannen: Treue und die vereinbarten Dienste. Einkünfte oder Abgaben hingen vom jeweiligen Gut oder Recht ab.",
      holder: "Der Mann erhielt die bedungene Nutzung und gegebenenfalls Einkünfte aus dem Gut oder Recht; Umfang und Dauer waren nicht für alle Lehen gleich.",
    },
    {
      title: "Weltliche Fürsten",
      grants: "Güter, Herrschaftsrechte und nachgeordnete Lehen innerhalb ihrer eigenen Verfügungsgewalt; die Belehnung von Grafen mit Grafschaften ist in Ldr. III 52–53 beschrieben.",
      receives: "Von ihren Mannen: Huldigung, Treue sowie vereinbarte Heer-, Hof- oder Gerichtsdienste. Die konkreten Pflichten richteten sich nach dem Lehen.",
      holder: "Der Empfänger erhielt die Nutzung des übertragenen Guts oder Rechts. Daraus folgende Einnahmen waren kein einheitlicher Zins an den Fürsten.",
    },
    {
      title: "Freie Herren",
      grants: "Eigene Güter und Rechte, soweit sie darüber verfügen konnten; eine Weitergabe blieb an das empfangene Lehen und die Rechte des Oberherrn gebunden.",
      receives: "Von ihren Mannen: Treue, Huldigung und die vereinbarten Dienste. Welche Leistungen anfielen, hing vom einzelnen Lehnsverhältnis ab.",
      holder: "Der Mann bekam die vereinbarte Nutzung des Lehens. Erträge aus Land oder Rechten standen ihm nur nach den jeweiligen Bedingungen zu.",
    },
    {
      title: "Schöffenbarfreie",
      grants: "Eine Weiterbelehnung war nur im Umfang der eigenen Lehnsgewere und der Zustimmung beziehungsweise Regeln des Oberherrn möglich.",
      receives: "Als Mann schuldeten sie ihrem Herrn Treue und die für ihr Lehen festgelegten Dienste; daraus folgt keine pauschale Abgabe.",
      holder: "Sie erhielten die Nutzung des ihnen verliehenen Guts oder Rechts. Ein möglicher Ertrag war vom konkreten Lehen abhängig.",
    },
    {
      title: "Deren Mannen",
      grants: "Keine freie Weitergabe kraft Rang allein: maßgeblich waren die eigene Lehnsgewere und die Zustimmung des Lehnsherrn.",
      receives: "Der jeweilige Herr erhielt Treue und nur die konkret geschuldeten Dienste oder Abgaben.",
      holder: "Der Belehnte erhielt die festgelegte Nutzung. Ob daraus Zins, Naturalabgabe oder eine andere Einnahme entstand, bestimmte nicht der Heerschild allein.",
    },
    {
      title: "Siebter Schild",
      grants: "Aus der offenen Zuordnung lässt sich keine bestimmte Art oder Menge von Lehen ableiten.",
      receives: "Auch Pflichten oder Abgaben einer konkreten Gruppe sind für diese Stufe nicht sicher zu bestimmen.",
      holder: "Eine verlässliche Aussage über Nutzung oder Ertrag ist aus der Schilddarstellung allein nicht möglich.",
    },
  ];
  const shields = data.pageByNumber.get(16);
  return html`<section class="diagram" id="heerschild" aria-labelledby="dA">
    <div class="diagram__head"><h2 id="dA">A · Lehnrecht / Heerschilde: Rang, Verleihung und Gegenleistung</h2><span class="flag flag--heuristic">schematisch</span></div>
    <p class="diagram__sub">Die Heerschildordnung beschreibt Rangbeziehungen im Lehensverband – keine Bevölkerungspyramide.</p>
    <p class="diagram__prose">Der Sachsenspiegel ordnet, wer im Lehnsrecht wem ebenbürtig ist und vor wessen Mannen Zeugnis ablegen oder Urteil finden kann. Die eingerückten Stufen machen den engeren Spielraum zum Weiterverleihen anschaulich; sie geben keine feste Menge an Land oder Lehen an. Entscheidend blieb, was der jeweilige Herr selbst als Lehen innehatte und weitergeben durfte.</p>
    <div class="table-wrap ladder-table-wrap">
      <table class="ladder-table">
        <caption class="visually-hidden">Heerschildstufen, mögliche Verleihung und die gegenseitigen Leistungen im Lehensverband</caption>
        <colgroup><col class="ladder-table__rank-col" /><col /><col /><col /></colgroup>
        <thead><tr>
          <th scope="col">Heerschild / Rang</th>
          <th scope="col">Kann verleihen</th>
          <th scope="col">Lehnsherr erhält</th>
          <th scope="col">Belehnter erhält</th>
        </tr></thead>
        <tbody>
          ${steps.map(
            (step, i) => html`<tr class="ladder__row" style="--level:${i};--tier-hue:${RANK_HUES[i]}">
              <th scope="row">
                <div class="ladder__rank">
                  <div class="ladder__step${i === steps.length - 1 ? " is-last is-open" : ""}"><span class="ladder__number">${i + 1}</span><span>${step.title}</span></div>
                </div>
              </th>
              <td data-ladder-field="grant">${step.grants}</td>
              <td data-ladder-field="return">${step.receives}</td>
              <td data-ladder-field="benefit">${step.holder}</td>
            </tr>`
          )}
        </tbody>
      </table>
    </div>
    <p class="ladder__foot">Keine allgemeine Lehensrente: Die Nutzungserträge hängen vom konkreten Lehen ab; der Herr erhält Treue und die vereinbarten Dienste oder Abgaben.</p>
    <div class="shield-explorer">
      <h3>Sieben Schilde: Motiv und vermutete Zuordnung</h3>
      <p class="meta-source">Die sieben Schilde sind wie in der Präsentationsfolie in zwei Reihen angeordnet. Die Verbindungslinien führen zu den jeweiligen Beschriftungen; mögliche Familienwappen sind als Vermutung gekennzeichnet.</p>
      <figure class="shield-plate">
        <div class="shield-plate__canvas">
          <svg class="shield-plate__leaders" viewBox="0 0 1280 720" preserveAspectRatio="none" aria-hidden="true">
            <path d="M 315 126 L 430 280" />
            <path d="M 625 126 L 565 280" />
            <path d="M 920 136 L 740 280" />
            <path d="M 280 342 L 320 342 L 470 475" />
            <path d="M 307 574 L 495 574 L 635 505" />
            <path d="M 1010 352 L 925 352 L 830 475" />
            <path d="M 1010 580 L 950 580 L 900 505" />
          </svg>
          <a class="shield-plate__image" href="#page/16" aria-label="Seite 16 (Bl. 4v) mit den sieben Heerschilden im Viewer öffnen">
            <img src="${shields.imageServiceUrl}/pct:5,63,55,30/900,/0/default.jpg" alt="Die sieben Heerschilde in der Dresdner Bilderhandschrift, Bl. 4v: in der oberen Reihe Adler, geistlicher Fürst und Löwe; darunter Andreaskreuz, Löwe mit Schrägbalken, rot-silbern geteilter und leerer Schild" loading="lazy" />
          </a>
          ${SHIELD_INFO.map((item, i) => html`<button type="button" class="shield-choice shield-choice--${i + 1}" data-shield-choice="${i}" aria-pressed="${i === 0}">
          <span class="shield-choice__number">Schild ${i + 1}</span><b class="shield-choice__motif">${item.motif}</b><span class="shield-choice__rank">→ ${item.rank}</span><small class="shield-choice__attribution">${item.attribution}</small>
          </button>`)}
        </div>
        <figcaption class="meta-source">Heerschilde der Dresdner Bilderhandschrift, Bl. 4v (S. 16). Das Bild öffnet den <a href="#page/16">Viewer</a>; die Auswahl einer Beschriftung zeigt die Einordnung darunter.</figcaption>
      </figure>
      <div class="shield-explorer__detail" aria-live="polite">
        <b data-shield-name>Schild 1 · ${SHIELD_INFO[0].motif}</b>
        <p data-shield-description>${SHIELD_INFO[0].explanation}</p>
      </div>
      <p class="meta-source">Die Abfolge orientiert sich am Bildstreifen der Dresdner Bilderhandschrift. Bildzeichen sind keine sichere Identifikation eines konkreten Wappens; auch die Deutung des siebten Schildes bleibt offen.</p>
    </div>
    <p class="meta-source">Quellenhinweise: Ldr. III 52–53 zu Fahnenlehen und Grafschaften; Lnr. 1 zu geistlichen Lehen; Lnr. 3–4 zu Huldigung und Reichsdienst; Lnr. 7 zu Grenzen der Weitergabe. Die Einzelheiten richten sich nach dem jeweiligen Lehen, nicht allein nach der Schildstufe.</p>
    ${links(data, [["lr-i-3", "LR I 3"], ["lehnrecht-1", "Lehnrecht 1"], ["lehnrecht-2", "Lehnrecht 2"]])}
  </section>`;
}

function grenzen(data) {
  return html`<section class="diagram" id="grenzen" aria-labelledby="dG">
    <div class="diagram__head"><h2 id="dG">Grenzen der Heerschildordnung</h2></div>
    <p class="diagram__sub">Lehnsrechtliche Rangordnung – keine vollständige Sozialordnung</p>
    <div class="box-grid">
      <div class="box box--lehn"><h3>Was die Ordnung sichtbar macht</h3><ul><li>Rang und Ebenbürtigkeit im Lehnsverband</li><li>Beziehungen zwischen Lehnsherren und Mannen</li><li>bestimmte Rechte zu Zeugnis, Urteil und Weitergabe</li></ul><p>Ihr Blick richtet sich auf lehnsfähige Personen und Rechtsbeziehungen, nicht auf die gesamte Bevölkerung.</p></div>
      <div class="box box--lehn"><h3>Was nur teilweise vorkommt</h3><ul><li>Frauen: lehnsrechtliche Möglichkeiten waren eingeschränkt und abhängig vom konkreten Lehen</li><li>Juden: eigene rechtliche Zuordnungen, nicht in der Heerschildfolge abgebildet</li><li>Bauern, Laten und Eigenleute: unterschiedliche Formen von Freiheit, Besitz und Abhängigkeit</li><li>Stadtbewohner: städtische Rechte und Ämter passen nicht in diese Rangfolge</li></ul></div>
      <div class="box box--key"><h3>Quellenkritische Grenze</h3><p>Die Heerschildordnung zeigt eine normative Rechtsvorstellung. Sie sagt nicht unmittelbar, wie häufig eine Stellung vorkam, wie viel Besitz jemand hatte oder wie Macht im Alltag ausgeübt wurde. Landrecht, Grundherrschaft, Geschlecht, Religion, Herkunft und Stadt-Land-Kontext müssen ergänzend betrachtet werden.</p></div>
    </div>
    <div class="box-grid diagram__followup">
      <div class="box box--land"><h3>Auf dem Land</h3><p>Gerichtszugehörigkeit, Eigenbesitz, grundherrliche Bindungen und Dorfämter strukturierten die Stellung. Freie, Pfleghafte, Landsassen, Laten und Eigenleute sind keine einfache, überall gleiche Rangtreppe.</p></div>
      <div class="box box--heck"><h3>In der Stadt</h3><p>Rat, Bürgerrecht, Zünfte und Zugang zu Handel oder Handwerk prägten andere Hierarchien. Ihre Gestalt variierte von Stadt zu Stadt; sie lässt sich nicht eins zu eins aus den ländlichen Kategorien ableiten.</p></div>
    </div>
    ${links(data, [["lr-i-3", "LR I 3"], ["lehnrecht-2", "Lehnrecht 2"]])}
  </section>`;
}

// ---------- B · Landrecht / Rechtsstellungen ----------
function landrecht(data) {
  return html`<section class="diagram" id="landrecht" aria-labelledby="dB">
    <div class="diagram__head"><h2 id="dB">B · Landrecht / Rechtsstellungen</h2><span class="flag flag--recon" title="Hauptteil aus dem Wortlaut von LR I 2 rekonstruiert; die Vorlage lag nur teilweise vor">rekonstruiert</span></div>
    <p class="diagram__sub">Drei Arten der Freiheit nach LR I 2 – unterschieden durch Gerichtszugehörigkeit und Besitzbezug</p>
    <p class="diagram__prose">Landrecht I 2 ordnet drei Gruppen freier Menschen anhand konkreter Rechte und Pflichten. Entscheidend sind unter anderem das besuchte geistliche Sendgericht, das zuständige weltliche Ding und die Frage, ob jemand Eigen im Land hat. Die Gruppen sind keine moderne soziale Klassenlehre und sollten nicht als starre, überall gültige Rangstufen verstanden werden.</p>
    <div class="land-scheme" role="group" aria-label="Schaubild zu den drei Freiengruppen nach Landrecht I 2">
      <div class="land-scheme__heading"><b>Landrecht I 2</b><span>Freiheit wird an Gericht und Eigenbesitz unterschieden</span></div>
      <div class="box-grid">
        <div class="box box--land"><h3>Schöffenbare</h3><p>Voll Freie mit Schöffenfähigkeit; sie besuchen das Send des Bischofs und das Grafending unter Königsbann.</p><span class="land-scheme__tag">Send: Bischof · Ding: Graf</span></div>
        <div class="box box--land"><h3>Pfleghafte</h3><p>Freie mit Eigen; sie besuchen das Send der Dompröpste und das Ding des Schultheißen. Aus ihrem Kreis wird der Fronbote gewählt.</p><span class="land-scheme__tag">Send: Dompropst · Ding: Schultheiß</span></div>
        <div class="box box--land"><h3>Landsassen</h3><p>Freie ohne Eigen im Land; sie besuchen das Send der Erzpriester und das Ding des Gografen.</p><span class="land-scheme__tag">Send: Erzpriester · Ding: Gograf</span></div>
      </div>
      <div class="land-scheme__basis"><span aria-hidden="true">↓</span> Unterscheidungsmerkmale: Gerichtsstand · Eigenbesitz · konkrete Pflichten</div>
    </div>
    <p class="eyebrow" style="margin:20px 0 8px">Nicht vollständig erfasst:</p>
    <div class="box-grid">
      <div class="box box--heck"><h3>Laten und Eigenleute</h3><p>Abhängigkeiten konnten an Person, Arbeit, Abgaben oder Grundherrschaft geknüpft sein; die Formen waren nicht einheitlich.</p></div>
      <div class="box box--heck"><h3>Ministeriale</h3><p>Dienstleute in enger Herrschaftsbindung, die zugleich wichtige militärische und administrative Aufgaben übernehmen konnten.</p></div>
      <div class="box box--land"><h3>Frauen und Familien</h3><p>Rechte und Handlungsspielräume unterschieden sich nach Geschlecht, Familienstand und konkreter Besitz- oder Lehnsform.</p></div>
    </div>
    <div class="society-comparison">
      <article class="society-comparison__panel society-comparison__panel--rural">
        <span class="eyebrow">Land / Dorf</span>
        <h3>Besitz, Gericht und Grundherrschaft</h3>
        <p>Auf dem Land zählten Eigenbesitz, Abhängigkeit von einem Grundherrn, Gerichtszugehörigkeit und Pflichten in der Dorf- oder Bauerschaft. Bauermeister und Gemeinderechte bildeten eigene lokale Strukturen.</p>
      </article>
      <div class="society-comparison__divider" aria-hidden="true">≠</div>
      <article class="society-comparison__panel society-comparison__panel--urban">
        <span class="eyebrow">Stadt</span>
        <h3>Bürgerrecht, Rat und Zunft</h3>
        <p>Städtische Schichtung konnte Ratsfamilien und Patrizier, Kaufleute, Zunftmeister, Handwerker, Gesellen, Tagelöhner und Arme umfassen. Bürgerrecht und Zugang zu Rat oder Zunft waren je nach Stadt verschieden geregelt.</p>
      </article>
    </div>
    <p class="diagram__prose">Diese Gegenüberstellung ist ein Lesehinweis, keine vollständige Ständetafel: Stadt und Land waren jeweils vielfältig, und Frauen, Geistliche sowie jüdische Bewohnerinnen und Bewohner hatten weitere, teils eigene Rechtslagen. Landrecht I 2 beschreibt Freie – nicht die ganze Gesellschaft.</p>
    ${links(data, [["lr-i-2", "LR I 2"], ["lr-i-16", "LR I 16"], ["lr-i-3", "LR I 3"]])}
  </section>`;
}

function freiheitTabelle(data) {
  const rows = [
    ["Schöffenbare", "Send des Bischofs", "Grafending unter Königsbann", "alle 18 Wochen; bei Ungericht auch das nach 14 Nächten angesetzte Ding", "§ 1, § 2"],
    ["Pfleghafte", "Send der Dompröpste", "Ding des Schultheißen (von ihrem Eigen)", "alle 6 Wochen; Wahl des Fronboten aus ihrem Kreis", "§ 1, § 3"],
    ["Landsassen (ohne Eigen im Land)", "Send der Erzpriester", "Ding des Gografen", "alle 6 Wochen; Rügepflicht des Bauermeisters im Vogtding", "§ 1, § 4"],
  ];
  return html`<section class="diagram" id="freiheit" aria-labelledby="dT">
    <div class="diagram__head"><h2 id="dT">Freiheit und Gerichtszugehörigkeit</h2><span class="flag flag--recon">aus dem Wortlaut rekonstruiert</span></div>
    <p class="diagram__sub">Landrecht I 2 §§ 1–4: geistliches und weltliches Gericht der drei Freiengruppen</p>
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th scope="col">Gruppe</th><th scope="col">geistlich (Send)</th><th scope="col">weltliches Gericht</th><th scope="col">Turnus / Besonderheit</th><th scope="col">LR I 2</th></tr></thead>
        <tbody>${rows.map((r) => html`<tr><th scope="row" style="background:none;color:var(--heading)">${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><a href="#article/lr-i-2?s=${r[4].match(/\d/)[0] === "1" ? r[4].split(", ")[1].replace("§ ", "") : 1}">${r[4]}</a></td></tr>`)}</tbody>
      </table>
    </div>
    <p class="meta-source">Jeder Christ besucht ab Mündigkeit dreimal jährlich das Send seines Bistums (§ 1). Die Bauermeister rügen Gerüfte, blutende Wunden, gezückte Schwerter, Dingversäumnis und Ungericht an Leib oder Hand (§ 4).</p>
    ${links(data, [["lr-i-2", "LR I 2"]])}
  </section>`;
}

// ---------- Hecks Deutungsmodell ----------
function heck(data) {
  return html`<section class="diagram" id="heck" aria-labelledby="dH">
    <div class="diagram__head"><h2 id="dH">Hecks Deutungsmodell</h2><span class="flag flag--research">Forschungsdeutung, nicht Wortlaut Eikes</span></div>
    <div class="heck-grid" style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;align-items:stretch">
      <div style="display:grid;gap:10px">
        <div class="bar" style="text-align:center;margin:0">Ausgangspunkt im Sachsenspiegel (LR I 2)</div>
        <div class="box box--lehn"><h3>Schöffenbarfreie</h3><p>voll frei, schöffenbar, eigener Gerichtsstand</p></div>
        <div class="box box--lehn"><h3>Pfleghafte</h3><p>frei, aber mit Schutz-/Abhängigkeitsbezügen</p></div>
        <div class="box box--lehn"><h3>Landsassen</h3><p>Freie minderen Ranges, ohne gleiche Vorrechte</p></div>
      </div>
      <div style="display:grid;gap:10px;align-content:start">
        <div class="bar" style="text-align:center;margin:0;background:color-mix(in srgb,var(--c-land) 18%,var(--surface));border-color:var(--c-land)">Kriterien der Unterscheidung</div>
        <div class="box box--land" style="display:grid;gap:8px">
          ${["Gerichtsstand", "Geburt / Herkunft", "Besitz", "Herrschaftsbindung", "soziale Geltung"].map((k) => html`<div style="text-align:center;font-weight:700;padding:6px;border-radius:8px;border:1px solid var(--c-land)">${k}</div>`)}
        </div>
        <svg class="svg-diagram" viewBox="0 0 300 60" aria-hidden="true"><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--accent)"/></marker></defs><line x1="10" y1="20" x2="290" y2="20" stroke="var(--accent)" stroke-width="2.5" marker-end="url(#ah)"/><line x1="10" y1="45" x2="290" y2="45" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 5" marker-end="url(#ah)"/></svg>
      </div>
      <div style="display:grid;gap:10px;align-content:start">
        <div class="bar" style="text-align:center;margin:0;background:color-mix(in srgb,var(--c-heck) 18%,var(--surface));border-color:var(--c-heck)">Hecks Deutungsmodell</div>
        <div class="box box--heck"><h3>Alte Freie</h3><ul><li>ältere Geburtsfreie</li><li>stärker mit den Schöffenbarfreien verbunden</li><li>volle / ältere Freiheitsqualität</li></ul></div>
        <div class="box box--heck"><h3>Neue Freie</h3><ul><li>später freigewordene oder geschützte Freie</li><li>Freiheit mit Bindungen</li><li>näher an Pfleghaften und Teilen der Landsassen</li></ul></div>
      </div>
    </div>
    <p class="meta-source" style="text-align:center;font-style:italic">Heuristische Zuordnung nach Heck – nicht der Wortlaut Eikes. Durchgezogen: Schöffenbarfreie → Alte Freie; Pfleghafte → Neue Freie; gestrichelt: Landsassen (teilweise) → Neue Freie.</p>
    ${links(data, [["lr-i-2", "LR I 2"], ["lr-i-3", "LR I 3"]])}
  </section>`;
}

// ---------- Gesamtmodell ----------
function gesamt(data) {
  const dims = [
    ["Lehnsrang / Heerschild", "var(--c-lehn)"],
    ["Freiheit / Unfreiheit", "var(--c-heck)"],
    ["Besitz / Herkunft / Gerichtsstand", "var(--c-land)"],
    ["Herrschaftsbindung / Dienst", "var(--c-violet)"],
    ["Rechtsstatus im Landrecht", "var(--c-land)"],
  ];
  const cx = 210, cy = 170, R = 125;
  const nodes = dims.map(([l, c], i) => {
    const ang = -Math.PI / 2 + (i * 2 * Math.PI) / dims.length;
    return { l, c, x: cx + R * Math.cos(ang), y: cy + R * Math.sin(ang) };
  });
  const wrap = (s) => s.split(" / ").reduce((lines, w, i, arr) => (i < arr.length - 1 ? [...lines, w + " /"] : [...lines, w]), []);
  const svg = `<svg class="svg-diagram" viewBox="0 0 420 340" role="img" aria-labelledby="gmT"><title id="gmT">Soziale Stellung als Zusammenspiel von fünf Dimensionen</title>
    <defs><marker id="ah2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--text-2)"/></marker></defs>
    ${nodes.map((n) => { const dx = cx - n.x, dy = cy - n.y, d = Math.hypot(dx, dy); return `<line x1="${n.x + (dx / d) * 52}" y1="${n.y + (dy / d) * 36}" x2="${cx - (dx / d) * 62}" y2="${cy - (dy / d) * 62}" stroke="var(--text-2)" stroke-width="2" marker-end="url(#ah2)"/>`; }).join("")}
    <circle cx="${cx}" cy="${cy}" r="60" fill="var(--bar)" stroke="var(--bar-line)" stroke-width="3"/>
    <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="22" font-weight="700" style="fill:var(--heading)">soziale</text>
    <text x="${cx}" y="${cy + 22}" text-anchor="middle" font-size="22" font-weight="700" style="fill:var(--heading)">Stellung</text>
    ${nodes.map((n) => { const lines = wrap(n.l); return `<ellipse cx="${n.x}" cy="${n.y}" rx="62" ry="38" fill="color-mix(in srgb, ${n.c} 18%, var(--surface))" stroke="${n.c}" stroke-width="2"/>${lines.map((t, k) => `<text x="${n.x}" y="${n.y + (k - (lines.length - 1) / 2) * 14 + 4}" text-anchor="middle" font-size="11.5" font-weight="600">${t}</text>`).join("")}`; }).join("")}
  </svg>`;
  const examples = [
    ["Schöffenbarfreie", "hoher landrechtlicher Freiheitsrang"],
    ["Pfleghafte / Landsassen", "frei, aber abgestufte Rechtsstellung"],
    ["Ritter / Ministeriale", "lehnrechtlich wichtig, sozial aufstiegsfähig"],
    ["Laten / Eigenleute", "stärkere Abhängigkeit / Unfreiheit"],
    ["König / Fürsten", "Spitze der lehnrechtlichen Ordnung"],
  ];
  return html`<section class="diagram" id="gesamtmodell" aria-labelledby="dM">
    <div class="diagram__head"><h2 id="dM">Gesamtmodell der sozialen Stellung</h2><span class="flag flag--heuristic">heuristisch</span></div>
    <p class="diagram__prose">Das Modell verbindet drei unterschiedliche Zugänge, ohne sie zu einer einzigen Rangliste zu verschmelzen. Die Pfeile markieren, wie sich die Perspektiven ergänzen und gemeinsam eine differenzierte Beschreibung ermöglichen.</p>
    <div class="model-flow" aria-label="Heerschildordnung, Landrecht und Forschungsdeutung werden zur mehrdimensionalen Beschreibung einer Person verbunden">
      <div class="model-flow__node model-flow__node--lehn"><b>A · Lehnsrang</b><span>Wer ist wem lehnsrechtlich zugeordnet?</span></div>
      <span class="model-flow__join" aria-hidden="true">+</span>
      <div class="model-flow__node model-flow__node--land"><b>B · Landrecht</b><span>Welche Freiheit, Gerichte und Pflichten gelten?</span></div>
      <span class="model-flow__join" aria-hidden="true">+</span>
      <div class="model-flow__node model-flow__node--heck"><b>C · Forschungsdeutung</b><span>Welche Kriterien erklären Unterschiede unter Freien?</span></div>
      <span class="model-flow__arrow" aria-hidden="true">→</span>
      <div class="model-flow__result"><b>Mehrdimensionale Einordnung</b><span>Eine Person kann mehrere Rechtsstellungen zugleich haben.</span></div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;align-items:start">
      <div style="display:grid;gap:10px">
        <div class="bar" style="margin:0">1. Teilmodelle</div>
        <div class="box box--lehn"><h3>Modul A: Lehnrecht / Heerschildordnung</h3><ul><li>König</li><li>geistliche und weltliche Fürsten</li><li>freie Herren / Vasallen</li><li>Ritter / Ministeriale</li></ul><p style="margin-top:6px">ordnet lehnrechtlichen Rang und Dienstbindungen</p></div>
        <div class="box box--land"><h3>Modul B: Landrechtliche Gruppen</h3><ul><li>Schöffenbarfreie</li><li>Pfleghafte</li><li>Landsassen</li><li>Laten / Eigenleute / Unfreie</li></ul><p style="margin-top:6px">ordnet Rechtsstatus im Landrecht</p></div>
        <div class="box box--heck"><h3>Modul C: Bestimmung der Freien (Heck)</h3><ul><li>Alte Freie</li><li>Neue Freie</li></ul><p style="margin-top:6px"><span class="flag flag--research">Forschungsdeutung, nicht Wortlaut Eikes</span></p></div>
      </div>
      <div style="display:grid;gap:10px">
        <div class="bar" style="margin:0;background:color-mix(in srgb,var(--c-land) 16%,var(--surface));border-color:var(--c-land)">2. Überführung / Verknüpfung</div>
        ${[
          ["Heerschild", "= lehnrechtlicher Rang, nicht allgemeine Sozialpyramide.", "A ergänzt"],
          ["Landrecht", "= Freiheit / Unfreiheit und Gerichtsstand.", "B präzisiert"],
          ["Heck", "differenziert die Freien zusätzlich in alte und neue Freie.", "C überlagert sich"],
          ["Mehrfachzugehörigkeit", ": Eine Person kann mehreren Ordnungen zugleich angehören.", ""],
        ].map(([b, t, tag], i) => html`<div class="box box--land" style="display:flex;gap:10px;align-items:flex-start"><b style="display:grid;place-items:center;min-width:28px;height:28px;border-radius:50%;background:var(--c-land);color:#fff">${i + 1}</b><p style="margin:0"><b>${b}</b> ${t}${tag ? html`<br /><small style="color:var(--muted)">${tag}</small>` : ""}</p></div>`)}
      </div>
      <div style="display:grid;gap:10px">
        <div class="bar" style="margin:0">3. Gesamtmodell</div>
        <div class="box" style="padding:8px">${raw(svg)}</div>
        <div class="table-wrap"><table class="data-table"><thead><tr><th>Beispiel</th><th>zuordnend aus den Kriterien</th></tr></thead>
        <tbody>${examples.map(([a, b]) => html`<tr><td><b>${a}</b></td><td>${b}</td></tr>`)}</tbody></table></div>
      </div>
    </div>
    ${links(data, [["lr-i-2", "LR I 2"], ["lr-i-3", "LR I 3"], ["lehnrecht-1", "Lehnrecht 1"], ["lehnrecht-2", "Lehnrecht 2"]])}
  </section>`;
}

// ---------- Netzdiagramm ----------
const AXES = ["Lehnsrang / Heerschild", "Freiheit / Unfreiheit", "Besitz / Herkunft / Gerichtsstand", "Herrschaftsbindung / Dienst", "Rechtsstatus im Landrecht"];
// Werte 0–10, nach dem Tafelbild (Bild12) abgelesen – heuristisch
const GROUPS = [
  ["König", "#2563eb", [10, 10, 10, 1, 10]],
  ["Fürsten / hoher Adel", "#dc2626", [8, 9, 9, 3, 9]],
  ["Ritter / Ministeriale", "#16a34a", [7, 5, 6, 8, 5]],
  ["Geistliche", "#9333ea", [6, 8, 7, 3, 8]],
  ["Schöffenbarfreie", "#eab308", [4, 9, 8, 2, 9]],
  ["Pfleghafte", "#0d9488", [3, 6, 5, 4, 6]],
  ["Landsassen", "#ea580c", [1, 5, 3, 7, 4]],
  ["Laten / Eigenleute", "#78350f", [0.5, 1, 2, 10, 2]],
];
const GROUP_RATIONALES = [
  ["Oberste Position in der dargestellten Heerschildfolge.", "Modelliert den König als höchsten Rechts- und Herrschaftsträger, nicht als vergleichbare Bevölkerungsgruppe.", "Höchstwert steht für Reichs- und Gerichtsgewalt, nicht für privaten Grundbesitz.", "Niedrig, weil der König im Modell nicht als gewöhnlicher Lehnsvasall erscheint; es bedeutet nicht Pflichtenfreiheit.", "Höchstwert bezeichnet die zentrale Herrschaftsposition; LR I 2 ordnet den König nicht als eine der drei Freiengruppen ein."],
  ["Fürsten stehen nahe an der Spitze der Lehnsordnung.", "Hohe Freiheit als Modellannahme für den fürstlichen Rang.", "Hoher angenommener Besitz- und Herrschaftsbezug, keine messbare Vermögensangabe.", "Dienstpflichten sind gegenüber dem König vorhanden, aber nicht mit denen nachgeordneter Mannen gleichgesetzt.", "Hohe landrechtliche Stellung als heuristische Übertragung; regionale Unterschiede bleiben unberücksichtigt."],
  ["Ritter und Ministeriale werden als lehnsrechtlich wichtige Gruppe eingeordnet.", "Mittelwert, weil Ministerialität und persönliche Freiheit nicht deckungsgleich sind.", "Mittlere bis starke Verbindung zu Gut, Herkunft und Gericht; keine Besitzstatistik.", "Hoher Wert bildet die im Modell betonte Dienstbindung ab, nicht eine identische Pflicht jedes Einzelnen.", "Mittelwert als grobe Einordnung; die Rechtslage einzelner Ritter und Ministerialen war verschieden."],
  ["Geistliche Fürsten werden im zweiten Schild verortet; „Geistliche“ ist hier eine vereinfachende Sammelgruppe.", "Hoher Modellwert berücksichtigt den besonderen geistlichen Status, nicht alle Kleriker gleichermaßen.", "Herrschaftsgüter geistlicher Institutionen sind gemeint, nicht persönliches Eigentum aller Geistlichen.", "Niedrigerer Wert steht für die anders geartete Bindung; weltliche Lehns- und Dienstpflichten konnten dennoch gelten.", "Hoher Wert für die Stellung geistlicher Fürsten, nicht für sämtliche Mitglieder des Klerus."],
  ["Schöffenbarfreie erscheinen im fünften Schild als Mannen freier Herren.", "Hoher Wert folgt ihrer hervorgehobenen Freiheit im Landrecht I 2.", "Eigenbesitz und Gerichtsrechte prägen den hohen Modellwert; es ist keine Aussage über individuellen Reichtum.", "Niedrigerer Wert setzt die Gruppe im Modell von stärker dienstgebundenen Gruppen ab.", "Hoher Wert entspricht ihrer besonders starken landrechtlichen Stellung unter den Freien."],
  ["Pfleghafte werden als freie, aber anders gerichtete und besitzbezogene Gruppe modelliert.", "Mittlerer Wert zwischen Schöffenbaren und stärker abhängigen Gruppen.", "Eigenbesitz ist in LR I 2 wichtig, aber der Score behauptet keine gleiche Vermögenshöhe.", "Mittlerer Wert ist eine Vergleichsannahme, keine aus LR I 2 abgeleitete Dienstquote.", "Mittlere Stellung im verwendeten Schema; die Quelle beschreibt konkrete Gerichte und Pflichten statt eines Zahlenranges."],
  ["Niedriger Wert, weil Landsassen in der Heerschildordnung nur am Rand erscheinen.", "Mittlerer Wert steht für eine freie Gruppe, deren Rechtslage nicht der der Schöffenbaren entspricht.", "Niedriger angesetzt, weil LR I 2 sie als ohne Eigen im Land beschreibt.", "Der relativ hohe Wert ist eine schematische Annahme der Präsentationsgrafik und keine Aussage, dass alle Landsassen gleich viel Dienst schuldeten.", "Mittlerer Modellwert; LR I 2 nennt eigene Gerichtszugehörigkeit und Pflichten, keine numerische Rangstufe."],
  ["Kein eigener Heerschildrang in der hier gezeigten Ordnung.", "Niedriger Wert veranschaulicht eingeschränkte Freiheit, nicht eine einheitliche Rechtslage aller Betroffenen.", "Niedriger Wert steht für begrenzten eigenen Besitzspielraum im Schema; die Verhältnisse waren vielfältig.", "Höchstwert deutet starke Abhängigkeit an, nicht eine messbare Dienstmenge oder überall gleiche Last.", "Niedriger Wert zeigt, dass diese Gruppe nicht als eine der drei Freiengruppen in LR I 2 erscheint."],
];

function radar(data) {
  const cx = 250, cy = 215, R = 150;
  const pt = (i, v) => {
    const ang = -Math.PI / 2 + (i * 2 * Math.PI) / AXES.length;
    return [cx + (R * v) / 10 * Math.cos(ang), cy + (R * v) / 10 * Math.sin(ang)];
  };
  const grid = [2, 4, 6, 8, 10].map((v) => `<polygon points="${AXES.map((_, i) => pt(i, v).join(",")).join(" ")}" fill="none" stroke="var(--line-strong)" stroke-width="1"/>`).join("");
  const spokes = AXES.map((_, i) => `<line x1="${cx}" y1="${cy}" x2="${pt(i, 10)[0]}" y2="${pt(i, 10)[1]}" stroke="var(--line-strong)"/>`).join("");
  const ticks = [0, 2, 4, 6, 8, 10].map((v) => `<text x="${cx - 8}" y="${cy - (R * v) / 10 + 4}" text-anchor="end" font-size="11" class="muted">${v}</text>`).join("");
  const labels = AXES.map((l, i) => {
    const [x, y] = pt(i, 12.2);
    const anchor = Math.abs(x - cx) < 10 ? "middle" : x > cx ? "start" : "end";
    const parts = l === "Rechtsstatus im Landrecht" ? ["Rechtsstatus", "im Landrecht"] : l.split(" / ");
    return parts.map((t, k) => `<text x="${x}" y="${y + (k - (parts.length - 1) / 2) * 15 + 4}" text-anchor="${anchor}" font-size="13" font-weight="700">${t}${k < parts.length - 1 ? " /" : ""}</text>`).join("");
  }).join("");
  const series = GROUPS.map(([name, color, vals], gi) => `<g data-series="${gi}"><polygon points="${vals.map((v, i) => pt(i, v).join(",")).join(" ")}" fill="${color}" fill-opacity=".06" stroke="${color}" stroke-width="2.4" stroke-linejoin="round"/>${vals.map((v, i) => `<circle cx="${pt(i, v)[0]}" cy="${pt(i, v)[1]}" r="4" fill="${color}"><title>${name}: ${AXES[i]} ≈ ${v}</title></circle>`).join("")}</g>`).join("");
  const svg = `<svg class="svg-diagram" viewBox="-40 0 580 440" role="img" aria-labelledby="rdT rdD" style="max-width:720px;margin:0 auto"><title id="rdT">Netzdiagramm der sozialen Stellung</title><desc id="rdD">Acht soziale Gruppen auf fünf Dimensionen (0–10, außen stärkere Ausprägung). Heuristische Werte nach dem Tafelbild.</desc>${grid}${spokes}${ticks}${series}${labels}</svg>`;
  return html`<section class="diagram" id="netz" aria-labelledby="dN">
    <div class="diagram__head"><h2 id="dN">Netzdiagramm der sozialen Stellung</h2><span class="flag flag--heuristic">heuristisch</span></div>
    <p class="diagram__sub">Die Linien zeigen ein mehrdimensionales Deutungsmodell. Gruppen über die Legende ein- und ausblenden; Erklärung und Wertetabelle sind standardmäßig geschlossen.</p>
    ${raw(svg)}
    <div class="legend" role="group" aria-label="Soziale Gruppen (im Sachsenspiegel)">
      ${GROUPS.map(([n, c], i) => html`<button type="button" aria-pressed="true" data-series-toggle="${i}"><i style="background:${c}"></i>${n}</button>`)}
    </div>
    <details class="radar-details">
      <summary>Skala, Begründung der Werte und Auswertung</summary>
      <div class="radar-details__body">
        <p><b>Was die Zahlen bedeuten:</b> Die Skala 0–10 ist eine ordinale, redaktionelle Einschätzung nach dem Vorbild der Präsentationsgrafik – keine Messung mittelalterlicher Wirklichkeit. Höhere Werte bedeuten eine stärkere Ausprägung der jeweiligen Achse, aber nicht automatisch mehr Ansehen oder „bessere“ Stellung.</p>
        <ul class="radar-axis-notes">
          <li><b>Lehnsrang / Heerschild:</b> Nähe zur Spitze der lehnsrechtlichen Rangordnung.</li>
          <li><b>Freiheit / Unfreiheit:</b> 0 steht im Schema für starke Abhängigkeit, 10 für weitgehende Freiheit.</li>
          <li><b>Besitz / Herkunft / Gerichtsstand:</b> angenommene Bedeutung von Eigen, Herkunft und eigener Gerichtszuständigkeit – nicht Geldvermögen.</li>
          <li><b>Herrschaftsbindung / Dienst:</b> Intensität der im Modell angenommenen Bindungs- und Dienstpflichten; mehr bedeutet hier stärkere Verpflichtung, nicht höheren Rang.</li>
          <li><b>Rechtsstatus im Landrecht:</b> Nähe zu den in LR I 2 beschriebenen privilegierten Freien; für Gruppen außerhalb dieses Artikels nur eine grobe Vergleichsmarke.</li>
        </ul>
        <div class="table-wrap"><table class="data-table radar-table">
          <thead><tr><th scope="col">Gruppe</th>${AXES.map((a) => html`<th scope="col">${a}</th>`)}</tr></thead>
          <tbody>${GROUPS.map(([n, , values], groupIndex) => html`<tr><th scope="row">${n}</th>${values.map((value, axisIndex) => html`<td><b>${value}</b><small>${GROUP_RATIONALES[groupIndex][axisIndex]}</small></td>`)}</tr>`)}</tbody>
        </table></div>
        <div class="radar-reading">
          <h3>Was das Modell über die Lehnsordnung erkennen lässt</h3>
          <p>Die Profile kreuzen sich: Ein hoher Lehnsrang geht nicht automatisch mit derselben Dienstlast einher wie eine nachgeordnete Lehnsstellung. Ebenso sind Freiheit, Besitz und Gerichtsstand eigene Achsen. Besonders wichtig ist, dass geistliche Fürsten, Schöffenbare und Landsassen nicht auf derselben Rechtsgrundlage verglichen werden.</p>
          <p>Das Netz macht damit sichtbar, dass die Gesellschaft nicht als eine einzige Leiter beschrieben werden kann. Die Werte vereinfachen jedoch lokale Unterschiede und wechselnde Rechtslagen stark; sie sind ein Gesprächs- und Leseinstrument, kein Beweis für tatsächliche soziale Verhältnisse.</p>
        </div>
      </div>
    </details>
    <p class="radar-conclusion">Die soziale Stellung ergibt sich aus dem Zusammenspiel mehrerer rechtlicher und sozialer Dimensionen.</p>
    ${links(data, [["lr-i-2", "LR I 2"], ["lr-i-3", "LR I 3"], ["lr-i-16", "LR I 16"], ["lehnrecht-2", "Lehnrecht 2"]])}
  </section>`;
}

export function renderContext(ctx, anchor) {
  const { data } = ctx;
  const nav = [["heerschild", "A · Heerschilde"], ["grenzen", "Grenzen"], ["landrecht", "B · Landrecht"], ["freiheit", "Tabelle LR I 2"], ["heck", "Heck"], ["gesamtmodell", "Gesamtmodell"], ["netz", "Netzdiagramm"]];
  const view = html`<div class="page">
    <header class="context-intro">
      <span class="eyebrow">Einordnung und Lesehilfe</span>
      <h1>Hintergrundwissen: Rechtsordnungen und soziale Stellung</h1>
      <p class="context-intro__lead">Die Schaubilder zeigen verschiedene rechtliche Blickwinkel – keine einzige Rangliste, die alle Menschen des Mittelalters einordnet.</p>
      <p>Am Anfang steht die Heerschildordnung: Sie beschreibt Rang und Bindungen im Lehensverband. Danach geht es um die landrechtliche Freiheit und die zugehörigen Gerichte. Hecks Deutungsmodell ist eine spätere Forschungsperspektive, nicht Eikes eigener Wortlaut. Das Gesamtmodell und das Netzdiagramm führen diese Aspekte zusammen, ohne sie gleichzusetzen. Eine Person kann mehreren Ordnungen zugleich angehören.</p>
      <p class="context-intro__note">Die Kennzeichnungen unterscheiden schematische Darstellungen, Rekonstruktionen aus dem Text und Forschungsdeutungen. So bleibt sichtbar, was im Sachsenspiegel steht – und was eine erklärende Einordnung ist.</p>
    </header>
    <nav class="art-tools" aria-label="Zu den Schaubildern">${nav.map(([id, l]) => html`<a class="chip chip--link" href="#context/${id}">${l}</a>`)}</nav>
    <div class="diagram-list">
      ${heerschild(data)}${grenzen(data)}${landrecht(data)}${freiheitTabelle(data)}${heck(data)}${gesamt(data)}${radar(data)}
    </div>
  </div>`;
  function mount(root) {
    $$("[data-shield-choice]", root).forEach((button) =>
      button.addEventListener("click", () => {
        $$("[data-shield-choice]", root).forEach((choice) => choice.setAttribute("aria-pressed", String(choice === button)));
        const index = Number(button.dataset.shieldChoice);
        const info = SHIELD_INFO[index];
        const heading = $("[data-shield-name]", root);
        const detail = $("[data-shield-description]", root);
        if (heading) heading.textContent = `Schild ${index + 1} · ${info.motif}`;
        if (detail) detail.textContent = info.explanation;
      })
    );
    $$("[data-series-toggle]", root).forEach((b) =>
      b.addEventListener("click", () => {
        const on = b.getAttribute("aria-pressed") !== "true";
        b.setAttribute("aria-pressed", String(on));
        const g = $(`[data-series="${b.dataset.seriesToggle}"]`, root);
        if (g) g.style.display = on ? "" : "none";
      })
    );
    const mq = matchMedia("(max-width: 900px)");
    const heckGrid = $(".heck-grid", root);
    const fit = () => (heckGrid.style.gridTemplateColumns = mq.matches ? "1fr" : "1fr 1fr 1fr");
    fit();
    mq.addEventListener?.("change", fit);
    if (anchor) requestAnimationFrame(() => $(`#${CSS.escape(anchor)}`, root)?.scrollIntoView({ block: "start" }));
    else window.scrollTo(0, 0);
    return () => mq.removeEventListener?.("change", fit);
  }
  return { html: view, mount, title: "Hintergrundwissen" };
}
