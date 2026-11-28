# Pilotbericht: Wissensgraph und Fragen-Seite

Stand 2026-11-28 · Branch `feature/wissensgraph` · Umfang: **Ldr. I 1–3, 31, 41–47** (11 Artikel, 20 §§)

Alle Übersetzungen, Titel, Beschreibungen, Rollen, Begriffe und Rechtssätze sind **KI-Entwürfe** (`ki-entwurf`).
Nichts ist als `geprüft` markiert. Der Massenlauf über die übrigen Artikel ist **nicht** gestartet.

## 1. Was jetzt läuft

| Bereich | Stand |
|---|---|
| Daten | 11 `data/articles/*.jsonld`, 66 Rechtssätze (je mit wörtlichem Anker im Originaltext), 57 Rollen und Begriffe, 17 geprüfte DRW-Links |
| Originaltext | 20 §§ am Druckbild von Lübben gegengelesen: 128 Korrekturen, 4 entfernte Apparatreste, 17 Fußnoten-Lesarten, 13 Zeichenhinweise |
| Fundstellen | Seite und Zeile bei Lübben für 967 von 996 §§, mit Link ins Digitalisat |
| Validierung | JSON-Schema, Zusatzregeln (Wortlaut-Anker, OCR-Rechnung, Status, geprüfte Felder), SHACL auf 4 098 Tripeln: fehlerfrei |
| CQs | 30/30 per SPARQL (Oxigraph) – `build/cq-report.md` |
| Suche | Recall 0,97 über 27 Positiv-CQs (Embedding + BM25 + Graph); Ldr. I 45 als Kernstelle für die Witwen-Frage stets unter den Belegen |
| Seite | `#fragen` (WebLLM im Browser oder lokales Ollama), `#graph`, erweiterte Artikelansicht; im echten Browser getestet (Abschnitt 7) |
| Start | `start.cmd` / `start.sh`: Ollama + Modell installieren/starten, Webserver, Browser – lokal oder GitHub Page |
| CI | `.github/workflows/knowledge-graph.yml` |

## 2. Beispieldatei

`data/articles/lr-i-45.jsonld` (gekürzt):

```json
{
  "id": "lr-i-45", "zitierform": "Ldr. I 45", "status": "ki-entwurf",
  "titel_modern": { "text": "Vormundschaft des Ehemanns über die Frau, Rückfall der Witwe in das Recht ihrer Geburt und Verfügungsverbote der Ehefrau", "provenienz": "ki-entwurf" },
  "rollen": { "ids": ["rolle:ehemann", "rolle:ehefrau", "rolle:witwe", "rolle:schwertmage", …], "provenienz": "ki-entwurf" },
  "paragraphen": [{
    "id": "lr-i-45-s1", "zitierform": "Ldr. I 45 § 1",
    "luebben": { "seite": "27", "zeile": 7, "blatt": 61, "bild": "https://archive.org/details/dersachsenspiege00lbbe/page/n60/mode/1up", … },
    "kapitel_oldenburg": { "text": "XXI", "provenienz": "ki-entwurf", … },
    "text_ocr": "Alne si en man sinen wiue nicht euenborclich, … Swen auer he steift, so is se ledich uan sinen rechte unde bebalt recht na erer bort; dor dat mot ir uoremunde sin ere neste euenbordigbe swertmacb, unde nicht eres mannes.",
    "text_original": { "text": "Alne si en man sinen wiue nicht euenbordich, … Swen auer he sterft, so is se ledich uan sinen rechte unde behalt recht na erer bort; dor dat mot ir uoremunde sin ere neste euenbordighe swertmach, unde nicht eres mannes.", "provenienz": "ki-entwurf" },
    "ocr_hinweise": [{ "art": "korrigiert", "ocr": "steift", "lesung": "sterft", "beleg_druck": "Druckbild Lübben S. 27", "provenienz": "ki-entwurf" }, …],
    "rechtssaetze": [{
      "id": "lr-i-45-s1-r4", "adressat": "rolle:schwertmage", "modalitaet": "muss",
      "handlung": "Vormund der Witwe sein (der nächste ebenbürtige Schwertmage der Frau)", "objekt_rolle": "rolle:witwe",
      "bedingung": "nach dem Tod des Ehemanns; der nächste und ebenbürtige Schwertmage der Frau",
      "ausnahme": "nicht der Schwertmage des Mannes",
      "wortlaut": "dor dat mot ir uoremunde sin ere neste euenbordighe swertmach, unde nicht eres mannes",
      "beleg": "lr-i-45 § 1", "provenienz": "ki-entwurf" }, …]
  }, …]
}
```

Weitere Beispiele: alle Dateien unter [`data/articles/`](../../data/articles/), Konzepte in [`data/concepts.jsonld`](../../data/concepts.jsonld).

## 3. Datenqualität: Befunde

1. **Ältere Korrekturen widersprachen dem Druck.** Die bisherige `corrections.json` hat an mehreren Stellen normalisiert,
   statt Lübben wiederzugeben, z. B. *lanceten → lantseten* (Lübben druckt *lanceten*, Fn.: Taf. *lantcetenen*),
   *conincg → coninc*, *ernen → eren*, *bischepdome → bischopdome*, *nan → van* (Druck: *uan*), *ruebt → ruchte* (Druck: *rucht*),
   *entweldighed 1 was → entweldighed was* (Druck: *entweldighet*, kursives t). Im neuen Schema gilt nur, was am Druckbild belegt ist.
   Die übrige App nutzt `corrections.json` weiterhin für die nicht migrierten Artikel; dort stecken vermutlich weitere
   solche Normalisierungen.
2. **„ü“ im OCR ist im Druck meist „ů“** (u mit übergesetztem o), „ö“ oft „ő“. Das ist als `zeichen`-Hinweis vermerkt, der
   Text nicht umgeschrieben.
3. **Kursivsatz bei Lübben = Ergänzung oder Besserung des Herausgebers** (z. B. *wiues* in I 42 § 2, *ouer eren uoremunden* in
   I 44, *t* in *entweldighet*). Das OCR verliert diese Information; sie steht jetzt in den `fussnote`-Hinweisen.
4. **Fußnotentext im Fließtext**: In I 43 § 1 hatte das OCR den Fußnotenapparat von S. 26 mitten in den Paragraphen gezogen.
   Er ist jetzt als `apparat` entfernt und dokumentiert.
5. **Fundstellen**: 29 §§ in umgestellten Bereichen der Oldenburger Hs. (z. B. Ldr. I 61 §§ 2–4, II 5–7, II 34–39) ließen sich
   automatisch nicht verorten. Sie liegen nicht im Pilot.
6. **Zitatprüfung erkennt keine inhaltlichen Fehler**: Ein Satz mit gültigem Zitat kann den Beleg trotzdem falsch
   wiedergeben (siehe Frage 2 unten). Die Seite sagt das ausdrücklich und zeigt die Belege immer mit an.

## 4. Competency Questions

30 Fragen in [`data/cq.yaml`](../../data/cq.yaml) zu Rollen, Rechten, Pflichten, Verboten, Ausnahmen, Verfahren und Begriffen,
dazu 2 Graph-Fragen und 3 Negativfragen. SPARQL-Ergebnis: **30/30** liefern genau die erwarteten Artikel
([`build/cq-report.md`](../../build/cq-report.md)).

Einschränkung: Abfragen und Daten stammen aus derselben Hand. Die CQs sichern daher vor allem, dass der Graph **konsistent**
ist und bei künftigen Änderungen konsistent bleibt (Regressionstest). Eine unabhängige Prüfung leistet erst die fachliche
Durchsicht der Rechtssätze.

Retrieval über dieselben Fragen ([`eval-retrieval.md`](eval-retrieval.md)): mittlerer Recall **0,97**, der erwartete
Artikel steht bei 19 von 27 Fragen auf Rang 1. In keiner Positivfrage fehlte die erwartete Stelle ganz.

## 5. Zehn Testfragen mit Antworten

Antworten von **Gemma 4 E2B** (über Ollama `gemma4:e2b` als Stellvertreter für `gemma-4-E2B-it-q4f16_1-MLC` in WebLLM)
mit genau dem Prompt, dem Belegpaket und der Zitatprüfung der Seite (Prompt-Stand nach Runde 2, siehe unten).
Belege mit * wurden vom Graphen ergänzt. Alle 30 Fragen: [`eval-gemma4-e2b.md`](eval-gemma4-e2b.md).

| # | Frage | Belege | Antwort (gekürzt) | Prüfung | Bewertung |
|---|---|---|---|---|---|
| 1 | Wer ist Vormund einer Witwe? | I 41 § 1, I 45 §§ 1–2, I 42 § 1, I 47 § 2 | Stirbt der Mann, ist die Frau von seinem Recht frei und behält das Recht ihrer Geburt; ihr nächster ebenbürtiger Schwertmage muss ihr Vormund sein, nicht der Schwertmage des Mannes [Ldr. I 45 § 1]. | ok | **richtig** |
| 2 | Wer ist Vormund einer Ehefrau? | I 45 §§ 1–2, I 41 § 1, I 42 § 1, I 31 § 1 | Der Mann ist Vormund seiner Frau; sie tritt in sein Recht, sobald sie in sein Bett geht [Ldr. I 45 § 1] … dazu ein Satz zu I 31 § 1. | ok | **richtig, unscharf**: Satz zu I 31 § 1 passt nicht zur Frage; I 42 § 2 fehlt |
| 3 | Was darf eine Ehefrau ohne Zustimmung ihres Mannes nicht tun? | I 45 §§ 1–2, I 31 §§ 1–2, I 42 § 1 | Nichts von ihrem Gut weggeben, kein Eigen verkaufen, keine Leibzucht auflassen [Ldr. I 45 § 2]. „Eine Frau **kann** vom Gut ihres Mannes ohne seinen Willen etwas so weggeben …“ [Ldr. I 31 § 1]. | ok | **teilweise falsch**: im letzten Satz fehlt die Verneinung (Text: *Nin wif ne mach …*) |
| 4 | Darf eine unverheiratete Frau ihr Eigen ohne Erlaubnis ihres Vormunds verkaufen? | I 45 §§ 1–2, I 41, I 47, I 31 § 2* | Ja, es sei denn, der Vormund ist Erbe daran [Ldr. I 45 § 2]. | ok | **richtig** |
| 5 | Was kann eine Jungfrau oder Witwe tun, wenn ihr Vormund sie aus ihrem Gut verdrängt? | I 41 § 1, I 45, I 42 § 1, I 44 § 1 | Klage nach Landrecht; erscheint der Vormund nach Ladung zu drei Gerichtstagen nicht, wird ihm jede Vormundschaft abgesprochen; der Richter setzt sie wieder in ihr Gut ein [Ldr. I 41 § 1]; für die Klage gibt ihr das Gericht einen Vormund [Ldr. I 44 § 1]. | ok | **richtig, vollständig** |
| 6 | Wann darf oder muss der Richter einer Frau einen Vormund geben? | I 41, I 47 §§ 1–2, I 43, I 44, I 45 § 1* | Bei Notklage ohne Kampf und bei handhafter Tat, wenn der rechte Vormund nicht zur Hand ist [Ldr. I 43 § 1]; bei Klage gegen den eigenen Vormund [Ldr. I 44 § 1]; dazu ein Satz zur Wiedereinsetzung [Ldr. I 41 § 1]. | ok | **richtig** (ein Nebensatz zur Frage unpassend) |
| 7 | Müssen Frauen vor Gericht einen Vormund haben? | I 41, I 47 §§ 1–2, I 46, I 42 § 1, I 44* | Ja, in jeder Klage, weil man sie ihrer Worte und Taten vor Gericht nicht überführen kann [Ldr. I 46 § 1]. | ok | **richtig** |
| 8 | Wer leistet den Eid, wenn eine Frau schwören muss? | I 47 §§ 1–2, I 41, I 43, I 46 | Die Frau selbst, nicht ihr Vormund [Ldr. I 47 § 1]. | ok | **richtig** |
| 9 | Ab welchem Alter ist ein Mann mündig? | I 42 §§ 1–2, I 2 § 1, I 45 | Mit einundzwanzig Jahren; über sechzig darf er einen Vormund haben, ohne Buße oder Wergeld zu mindern [Ldr. I 42 § 1]. | ok | **richtig** |
| 10 | Darf eine Witwe wieder heiraten? (Negativfrage) | I 41, I 45, I 44, I 47, I 31 § 2* | „Dazu enthält der Sachsenspiegel-Text hier keine Aussage.“ | Ablehnung | **richtig** |

**Bewertung**: 7 richtig, 2 richtig mit einem unpassenden Nebensatz, 1 mit sachlichem Fehler trotz gültigem Zitat (verlorene
Verneinung). Die Belege enthielten in allen zehn Fällen die richtige Stelle.

Über alle 30 Fragen: 30/30 Antworten mit ausschließlich gültigen Zitaten, keine verworfen, erwarteter Artikel in 26 von 27
Positivfragen zitiert, Ablehnung in 29 von 30 Fällen richtig (falsch abgelehnt nur cq-27 – eine reine Graph-Frage, die
`#graph` beantwortet), 1 unvollständige Antwort (cq-21: Send der Dompröpste aus I 2 § 1 fehlt). Ø 0,7 s je Antwort über Ollama.

**Zwei Prompt-Runden.** In Runde 1 erfand das Modell bei Frage 2 eine Ausnahme („es sei denn, es ist der Schwertmage des
Mannes“) und lehnte cq-25 (Erbfolge) fälschlich ab. Runde 2 ergänzte zwei Regeln (Bedingungen und Ausnahmen nur wie im
Beleg, Verneinungen nicht verkehren; alle passenden Belege berücksichtigen): cq-25 und Frage 2 sind behoben, dafür trat bei
Frage 3 der Verneinungsfehler auf. **Fazit:** Ein 2-Mrd.-Modell gibt Belege meist treu wieder, aber nicht verlässlich. Die
Zitatprüfung schützt vor erfundenen Fundstellen, nicht vor falsch wiedergegebenem Inhalt – deshalb stehen die Belege mit
Original und Übersetzung immer direkt unter der Antwort.

## 6. Modellvergleich

Alle 30 CQs, identisches Belegpaket und identischer Prompt (Ministral und Qwen3.5 mit dem Prompt aus Runde 1), Temperatur 0,1; lokal über Ollama als Stellvertreter für die
gleichnamigen WebLLM-Modelle (andere Quantisierung, daher nur Richtwerte).

| Modell (Ollama) | Zitate gültig / Ablehnung | verworfen | erwarteter Artikel zitiert | Ablehnung richtig | Ø Zeit |
|---|---|---|---|---|---|
| **gemma4:e2b** (Runde 2) | **30/30** | **0** | **26/27** | **29/30** | 0,7 s |
| gemma4:e2b (Runde 1) | 30/30 | 0 | 25/27 | 28/30 | 0,8 s |
| ministral-3:3b | 25/30 | 5 (Zitate außerhalb der Belege) | 19/27 | 24/30 | 0,6 s |
| qwen3.5:4b | 10/30 | 20 (meist ganz ohne Zitate) | 8/27 | 28/30 | 1,2 s |
| qwen3:4b | – | – | – | – | Abbruch nach 2 Fragen: das Ollama-Modell gibt trotz `think: false` seine Überlegungen auf Englisch aus (Thinking-Variante); nicht repräsentativ für die hybride WebLLM-Variante |

Folgerungen: **Gemma 4 E2B ist Standard.** Die Nachkontrolle hat bei Ministral und Qwen3.5 genau die Antworten verworfen,
die Zitate außerhalb der Belege oder gar keine enthielten – sie arbeitet wie vorgesehen. Inhaltlich waren die
Qwen3.5-Antworten oft richtig, aber unbelegt; ohne Zitat werden sie bewusst nicht gezeigt.
Rohdaten: [`eval-gemma4-e2b.md`](eval-gemma4-e2b.md), [`eval-ministral-3-3b.md`](eval-ministral-3-3b.md),
[`eval-qwen3.5-4b.md`](eval-qwen3.5-4b.md).

## 7. Test im Browser (WebLLM)

Echter Durchlauf im Browser (Microsoft Edge, WebGPU, headless per Playwright) mit `gemma-4-E2B-it-q4f16_1-MLC` über
WebLLM 0.2.89 im Web Worker und `multilingual-e5-small` über transformers.js:

- Laden beim ersten Mal 390 s (Download ca. 2,8 GB + Kompilierung); danach aus dem Browser-Cache.
- Keine JavaScript-Fehler; bestehende Ansichten (Übersicht, Artikel, Handschrift, Suche, Kontext, Notizen) unverändert.

| Frage | Antwort (WebLLM, Browser) | Prüfung | Bewertung |
|---|---|---|---|
| Wer ist Vormund einer Witwe? | „… der nächste ebenbürtige Schwertmage der Frau [muss] ihr Vormund sein und nicht der Schwertmage des Mannes“ [Ldr. I 45 § 1] – der erste Satz ist sprachlich verunglückt | ok | richtig, holprig |
| Was darf eine Ehefrau ohne Zustimmung ihres Mannes nicht tun? | Gut weggeben, Eigen verkaufen, Leibzucht auflassen [Ldr. I 45 § 2]; vom Gut des Mannes nichts ohne seinen Willen weggeben [Ldr. I 31 § 1]; keine Gabe an den Mann zulasten ihrer Erben [Ldr. I 31 § 2] | ok | **richtig und vollständig** |
| Darf eine Witwe wieder heiraten? (Negativfrage) | statt Ablehnung: belegte, aber nicht passende Aussagen zu Ldr. I 45 § 1 (Rückfall in das Geburtsrecht, Schwertmage als Vormund) | ok | **keine Ablehnung** – nichts Falsches, aber die Frage wird nicht beantwortet, ohne das zu sagen |

Die WebLLM-Variante (q4f16) verhält sich also nicht identisch zum Ollama-Stellvertreter: Die Ehefrau-Frage war im Browser
besser, die Negativfrage schlechter. Für eine belastbare Aussage sollte der Evaluationsmodus `#fragen?eval=1` einmal auf
dem Zielrechner laufen (exportiert alle 30 Antworten als JSON).

Zusätzlich getestet: die Fragen-Seite mit **lokalem Ollama** als Backend (`#fragen?backend=ollama`, wie vom Startskript
geöffnet) – Verbindung, Streaming, Zitatprüfung und klickbare Zitate funktionieren; ebenso alle drei Webserver-Varianten
des Startskripts (Python, Node, eingebauter PowerShell-Server).

## 8. Bitte prüfen (Projektinhaber)

1. **OCR-Lesungen** der 20 Pilot-§§: Liste je § in der Artikelansicht („Text am Druck geprüft …“) oder in den `ocr_hinweise`
   der Dateien; jede Korrektur nennt die Druckseite.
2. **Rechtssätze** (66): vor allem die Zerlegung in Adressat/Modalität/Bedingung/Ausnahme, z. B. Ldr. I 45 § 2 r5
   (Umkehrschluss aus der Ausnahme, als Hinweis markiert) und I 1 § 1 r5 (Adressat „geistliche Gewalt“).
3. **Übersetzungen**: Ldr. I 42 § 2 „vnde dar to wes he sal“ ist als unsicher markiert.
4. **Konzepte**: Zuschnitt der Rollen (Maget ⊂ unverheiratete Frau ⊂ Frau; Witwe ⊂ unverheiratete Frau) und die
   Definitionen; DRW-Links für Vormund/Vormundschaft/Gewere fehlen bewusst (kein eindeutiger Artikel abrufbar).
5. Freigabe für den **Massenlauf** und die Tranchengröße.

Wer prüft, setzt im JSON `"provenienz": "geprüft"` und `"geprueft_am": "JJJJ-MM-TT"` am jeweiligen Feld; der Validator
rechnet den Artikelstatus nach und verhindert spätere stille Änderungen an geprüften Feldern.
