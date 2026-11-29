# PLAN – SachsenspiegelLab als fragebeantwortender Wissensgraph

Stand: 2026-11-29 · Phase: **alle 313 Artikel vertieft (siehe 0.6)**
(Branch `feature/wissensgraph`; Bericht: [`docs/pilot/BERICHT.md`](pilot/BERICHT.md))

Dieses Dokument wird laufend fortgeschrieben. Abschnitt 0 fasst den Umsetzungsstand zusammen; die Abschnitte 1–9 sind
die ursprüngliche Analyse und Planung (Entscheidungen aus Abschnitt 9 siehe 0.2).

---

## 0. Umsetzungsstand

### 0.1 Erledigt

| Schritt | Ergebnis |
|---|---|
| 1 Datenschema | `data/articles/*.jsonld` (11 Pilotartikel, 20 §§, 66 Rechtssätze), `data/concepts.jsonld` (57 Rollen/Begriffe, 17 DRW-Links nach Abruf), `ontology.ttl`, `context.jsonld`, JSON-Schema, SHACL |
| Fundstellen | `scripts/locate-luebben.mjs`: Seite/Zeile/Blatt bei Lübben aus dem hOCR für 967 von 996 §§ |
| OCR | 20 Pilot-§§ am Druckbild Lübben gegengelesen: 128 Korrekturen, 4 entfernte Apparatreste, 17 Fußnoten-Lesarten, 13 Zeichenhinweise, je mit Beleg; ältere Korrekturen, die dem Druck widersprachen, verworfen |
| 2 Competency Questions | `data/cq.yaml`: 30 CQs (27 positiv, 3 negativ) mit SPARQL und erwarteten Artikeln – 30/30 |
| 3 Build-Pipeline | `scripts/kg/*`: validate, build (graph.ttl/.jsonld, Index, Embeddings, Manifest), run-cq, eval; GitHub Action `knowledge-graph.yml` |
| 4 Frontend | Artikelansicht erweitert; neue Seiten `#fragen` (WebLLM, Zitatprüfung, Fallback) und `#graph` |
| 5 Pilot | Evaluation: Retrieval (Recall 0,97), Antworten mit Ollama-Stellvertretern und im Browser (WebLLM) – siehe Bericht |

### 0.2 Entscheidungen (aus Abschnitt 9, ohne Gegenrede als Standard übernommen)

1. **Zählung**: Randzählung, wie Lübben sie druckt (= bisherige IDs); Kapitelzahl der Oldenburger Hs. als `kapitel_oldenburg`.
2. **Korrekturen**: `text_ocr` unverändert; `text_original` nur mit am Druckbild eindeutig belegten Korrekturen, jede als
   `ocr_hinweis`; Lübbens Fußnoten (Lesarten der Hs.) als `fussnote`-Hinweise.
3. **Pilot**: Ldr. I 1–3, 31, 41–47 (I 48/49 nicht).
4. **`build/` wird committet**; die Action prüft Aktualität (Embeddings mit Toleranz), statt selbst zu committen.
5. **Branch** `feature/wissensgraph`.
6. **Modellvergleich** durchgeführt (siehe 0.3).

### 0.3 Modellwahl

- **Embedding**: `Xenova/multilingual-e5-small` (q8, 384 Dim.) – im Build (Node) und im Browser identisch über
  transformers.js 4.3.2. Eingebettet wird heutiges Deutsch (Übersetzung, Rechtssatz, Titel); Mittelniederdeutsch erreicht
  die Suche über BM25 und die `formen_original` der Konzepte. Recall über die 27 Positiv-CQs: 0,97.
- **Sprachmodell (WebLLM 0.2.89)**: Standard **Gemma 4 E2B** (`gemma-4-E2B-it-q4f16_1-MLC`, 2,80 GB Download;
  ohne `shader-f16` automatisch die q4f32-Variante). Begründung: Im Test mit demselben Prompt hielt die Gemma-4-E2B-Familie
  die Zitierregeln in 30/30 Fällen ein, lehnte alle Negativfragen korrekt ab und schreibt gutes Deutsch; das
  Ollama-`qwen3:4b` gab dagegen trotz abgeschaltetem Denkmodus seine Überlegungen auf Englisch aus. Wählbar bleiben
  Qwen3 4B (2,26 GB, Denkmodus per `enable_thinking: false` aus), Ministral 3 3B (1,93 GB) und Qwen3 1.7B (0,97 GB) als
  leichte Variante. Temperatur 0,1, top_p 0,9, max. 400 Tokens.

### 0.5 Stand nach dem Ausbau (2026-11-28, Auftrag „alle Artikel“)

- **Basisstufe für alle 313 Artikel** (`stufe: "basis"`): OCR-Text unverändert, ältere Korrekturvorschläge nur als
  „unsicher“, Übersetzung, Titel und Beschreibung (KI-Entwurf). Über „Fragen“ auffindbar (1070 Chunks, Recall 1,0 über die
  Positiv-CQs). Die Artikelansicht zeigt bei Basisartikeln weiter den bisherigen Text.
- **Vertiefung** (`stufe: "vertieft"`) in Tranchen. Ablauf je Tranche:
  1. `python scripts/ocr/crop_sections.py <ids…>` – Ausschnitte je § aus dem Lübben-Druck (`.cache/ocr/`; Seitenbilder
     aus dem PDF des Digitalisats, `.cache/luebben/lubben.pdf`), `… --fn <blätter…>` für die Fußnoten (Lesarten der Hs.),
     `python scripts/ocr/sheet.py <präfix> 2600 <ausschnitte…>` setzt sie zu Prüftafeln zusammen
  2. Prüfprotokoll `data/source/ocr-review/<tranche>.json` schreiben → `node scripts/ocr/apply-review.mjs <protokoll>`
  3. neue Rollen/Begriffe `data/source/vertiefung/konzepte-<tranche>.json` → `node scripts/kg/add-concepts.mjs <liste>`
  4. Rechtssätze, Titel, Beschreibung, Querverweise `data/source/vertiefung/<tranche>.json`
     → `node scripts/kg/apply-vertiefung.mjs <spec>` (setzt „vertieft“ erst, wenn alle §§ am Druck geprüft sind; prüft Wortlaut-Anker)
  5. `npm run build`, CQs ergänzen (zu weit gewordene SPARQL-Abfragen älterer CQs schärfen), `npm run check`, commit, push
- Tranchen: **t1 = Ldr. I 4–10** (44 Rechtssätze), **t2 = I 11–20** (48), **t3 = I 21–30** (42; Art. 26 fehlt nach Lübben
  in der Hs.), **t4 = I 32–40** (24), **t5 = I 48–59** (49). Zusammen mit dem Pilot sind Ldr. I 1–59 vertieft (117 Konzepte,
  CQ 1–56). Offen: I 60–71, Bücher II/III, Lehnrecht. Details in der lokalen `TODO.md`.
- Antworten großer Modelle (gemma3:12b, Stil „erklärend“): Zitatprüfung toleriert Beugung bei Begriffszitaten; Begriffsverweise
  ohne mitgelieferte Erklärung werden nur markiert. Vergleich auf dem Stand nach t3/t4: gemma3:12b 2/44 verworfen,
  Ablehnungen 42/44, erwarteter Artikel 35/39; qwen3:14b 4/50 verworfen, 47/50, 35/45 (`docs/pilot/eval-*.md`).
  gemma3:12b bleibt das große Standardmodell der Startskripte.

### 0.6 Abschluss der Vertiefung (2026-11-29)

- **Alle 313 Artikel sind vertieft**: 1479 Rechtssätze, 260 Konzepte, 112 positive CQs (112/112). Alles `ki-entwurf`.
- Tranchen: Ldr. I t6 (60–71), Ldr. II t1–t4, Ldr. III t1–t5, Lehnrecht t1–t8 (t8 mit Vorrede). Jeder § wurde am Seitenbild
  des Lübben-Drucks gegengelesen, auch die §§ ohne Fundstelle im hOCR-Index (Druckseite steht im Prüfprotokoll).
- **Neues Eingabeformat**: `data/source/vertiefung/<tranche>.txt` (kompakt) → `node scripts/kg/tranche.mjs expand <tranche>`
  erzeugt Prüfprotokoll, Vertiefungs-Spec und Konzeptliste. Häufige OCR-Verlesungen stehen dort als REGELN; jede wirksame
  Ersetzung wird als Einzelhinweis protokolliert. Anschließend wie in 0.5 (add-concepts, apply-review, apply-vertiefung, build).
- **Rechtssätze** übernehmen meist den Satz der Übertragung. Titel/Beschreibung blieben, wo sie schon trafen, aus der Basisstufe.
- **Berichtigte Übertragungen** (am Druck, je mit Hinweis): u. a. Ldr. II 12 § 6, II 13 §§ 1–2, II 16 § 6, II 26 § 2, III 26 § 2,
  III 42 § 5, III 89, Lnr. 52, 67 § 5, 78 § 1.
- **Retrieval** (`docs/pilot/eval-retrieval.md`): mittlerer Recall 0,89 (zuvor 1,0 auf kleinerem Bestand); CQs mit vielen erwarteten
  Artikeln drücken den Wert, acht Fragen bleiben ohne Treffer und sind der nächste Ansatzpunkt. Einige ältere CQs wurden
  wegen des größeren Bestands geschärft oder um zutreffende Artikel ergänzt; `erwartet` folgt dort den neuen Daten.
- **Offen**: fachliche Prüfung durch den Projektinhaber; unsichere Lesungen (Hinweise im Feld `uebersetzung_frei.hinweis`,
  z. B. Ldr. III 51 „dat swert“, III 56 „erstadeliche corn“, III 89 „na mer lüde wane“); Antwort-Evaluation der Sprachmodelle
  auf dem neuen Datenstand; Ldr. II 18 heißt im Druck „II 19“ (Zählung der Anker beibehalten).

### 0.4 Nächste Schritte (nach Freigabe)

1. Prüfung der Pilotdaten durch den Projektinhaber (`geprüft` setzen; Liste der offenen Punkte im Bericht).
2. Massenlauf in Tranchen (je ca. 20 Artikel: Migration → OCR am Druck → Rechtssätze → CQs ergänzen → Evaluation).
3. Fehlende Fundstellen (29 §§ in umgestellten Bereichen) von Hand verorten.
4. Schritt 6 (Desktop-Variante) – erst später.

---

## 1. Bestandsaufnahme

### 1.1 Technik

| Aspekt | Befund |
|---|---|
| Auslieferung | GitHub Pages direkt aus `main` (Wurzelverzeichnis, `.nojekyll`), rein statisch |
| Frontend | Vanilla-JS, ES-Module ohne Bundler, Hash-Routing (`js/app.js`), Tagged-Template-HTML (`js/util.js`) |
| Externe Libs | OpenSeadragon 4.1.1 (cdnjs, Version fixiert), Google Fonts, gemeinsamer Seitenkopf von datenflix007.github.io |
| Build | Kein Bundler. Node-Skripte ohne Abhängigkeiten (`scripts/*.mjs`), ein Python-Skript (`detect-lines.py`, PIL+numpy). **Die erzeugten JSON-Dateien werden committet.** |
| CI | Keine (`.github/` fehlt), kein `package.json`, keine Tests |
| Größe | 68 Dateien, ca. 12 MB (davon ca. 2 MB `transcriptions.json`) |

### 1.2 Datenfluss heute

```
archive.org djvu.txt ──import-luebben.mjs──► data/source/luebben-sections.json   (996 §§, alle „anchor“-geprüft)
                         ▲ luebben-anchors.json (Anfangsworte je §, Gliederung verbindlich)
luebben-sections + corrections.json + page-map.json + content/*.json + line-regions.json
                    ──build-data.mjs──► data/articles.json (315 Artikel) + data/transcriptions.json (996 §§)
App: js/data.js lädt articles/transcriptions/pages/themes/synonyms/annotations/line-regions per fetch
```

- **Originaltext**: `transcriptions[].plainText`, je § getrennt, aus dem Lübben-OCR, Feld `ocr: raw | cleaned | corrected`.
- **Übertragung, Titel, Kernpunkte, Bedeutung, Schlagworte**: von Hand gepflegt in `data/content/*.json`
  (13 Dateien, je Buch in Tranchen), Status `metaStatus` (`verified` nur LR I 1–3, aus den Tafelbildern).
- **Status je §**: `transcriptions[].status`. `build-data.mjs` überschreibt `verified` nie.
- **Suche** (`js/search.js`): clientseitiger Volltext mit Synonymgruppen und Schreibvarianten-Toleranz.

### 1.3 Befunde, die die Datenqualität betreffen

1. **Seite/Zeile bei Lübben fehlen.** `import-luebben.mjs` verwirft Seitenzahlen und Kolumnentitel als
   „page furniture“. Für das neue Schema (Beleg mit Seite/Zeile) brauchen wir eine zweite Quelle:
   archive.org stellt **hOCR** (`_hocr.html`, Wort-Bounding-Boxes + `x_wconf`) und `_page_numbers.json`
   (Blatt → gedruckte Seitenzahl) bereit. Machbarkeitstest: LR I 45 § 1 beginnt auf **Lübben S. 28, Z. 9**
   (Blatt 62), erkannt über die Anfangsworte „Alne si en man sinen wiue“. Achtung: hOCR hat 198 Seiten,
   `page_numbers.json` 196 Blätter. Die Zuordnung muss geprüft und nicht blind über den Index erfolgen.
2. **OCR-Qualität ist uneinheitlich.** Auch „bereinigte“ §§ enthalten deutliche Fehler, z. B. LR I 41 § 1
   „Avedcwe“ (wedewe), „noreinünde“ (uoremunde), „initvveldeghe“, „Sint si“ (Sint se?); LR I 31 § 1 „litte»“ (liue).
   Die hOCR-Wortkonfidenzen liegen durchgehend niedrig (oft < 40) und taugen nur als Hinweis, nicht als Filter.
   Belastbar ist erst der Abgleich mit dem **Druckbild bei Lübben**, das über archive.org als Seitenbild
   (und per Bounding-Box als Ausschnitt) verfügbar ist.
3. **Korrekturen sind heute nur halb transparent.** `corrections.json` dokumentiert Ersetzungspaare, die App zeigt
   aber nur den Endtext. Das neue Schema macht jede Abweichung vom OCR als `ocr_hinweise`-Eintrag sichtbar.
4. **Zählung.** Die IDs folgen der **Randzählung, die Lübben druckt** (Homeyer, z. B. „I, 45, §. 1.“).
   Lübben druckt zusätzlich die **Kapitelzahlen der Oldenburger Handschrift** (z. B. „XXI.“ vor I 45), die der
   Import heute entfernt. Besonderheiten: LR I 26 und LR II 19 sind bei Lübben nicht ausgewiesen (`missing`), die
   Oldenburger Hs. stellt einige §§ um (z. B. LR I 60 § 3 – 62). → Entscheidung 9.1.
5. **Übertragungen sind Entwürfe** und sollten im Pilot noch einmal gegen den Text gelesen werden. Beispiel LR I 42 § 2:
   „vnde dar to wes he sal“ ist frei wiedergegeben als „und auch über das, was es betreuen soll“. Die Stelle ist
   unsicher und sollte als solche markiert werden.
6. `scripts/__pycache__/*.pyc` ist versioniert. Das ist Kleinkram und gehört in `.gitignore`.

### 1.4 Pilot-Artikel (Lübben-Randzählung, Landrecht I)

Ermittelt über Volltext („uoremunde“ u. a.) und Inhalt:

| Artikel | §§ | Inhalt (Entwurf) | Pilot |
|---|---|---|---|
| LR I 1, 2, 3 | 1 / 4 / 3 | Zweischwerterlehre, Gerichtspflicht, Heerschilde/Sippe | ja (Vorgabe) |
| **LR I 31** | 2 | Ehegüterrecht: Mann hat das Frauengut „to rechter uoremuntscap“ in seiner Gewere | ja |
| **LR I 41** | 1 | Klage von Maget/Witwe gegen den Vormund, „balemünden“, Richter wird Vormund | ja |
| **LR I 42** | 2 | Mündigkeit; Mann als Vormund seiner Frau ab den Jahren | ja |
| **LR I 43** | 1 | Gerichtlicher Vormund für Frauen, Schwertmage bei Kampfklage | ja |
| **LR I 44** | 1 | Gerichtlicher Vormund bei Klage gegen den eigenen Vormund | ja |
| **LR I 45** | 2 | Ehemann ist Vormund; Witwe → nächster ebenbürtiger Schwertmage; Verfügungsverbote der Ehefrau | ja |
| **LR I 46** | 1 | Maget und Wif müssen in jeder Klage einen Vormund haben | ja |
| **LR I 47** | 2 | Eid leisten Frauen selbst; Gewähr durch den Vormund; gerichtlicher Vormund nur für die Dauer des Gerichts | ja |
| LR I 11, 23, 48, 49 | – | Vormundschaft über Kinder, Rechtlose, Lahme | nein, aber Kandidaten für Querverweise |
| LR II 63 § 1, LR III 45 § 3 | – | Frau ohne Vormund keine Klage; Mann Vormund ab Trauung | nein (außerhalb Buch I), als Querverweis markiert |

Zusammen **11 Artikel, 20 Paragraphen**. Die beiden Beispielfragen aus dem Auftrag lassen sich damit beantworten:
„Wer ist Vormund einer Witwe?“ → I 45 § 1 (+ I 41, I 43). „Was darf eine Ehefrau ohne Zustimmung ihres Mannes nicht tun?“
→ I 45 § 2, I 31 §§ 1–2.

---

## 2. Grundsätze für die Umsetzung

- **Einzige Textquelle: Lübben 1879.** `text_original` stammt nur aus dem Lübben-OCR. Erlaubt sind Korrekturen,
  die am **Lübben-Druckbild** belegt sind. Jede Korrektur steht in `ocr_hinweise` mit OCR-Form, Lesung und Beleg.
  Unsichere Stellen werden markiert und nicht korrigiert. Vorschlag zur Darstellung in 9.2.
- **Provenienz auf Feldebene** mit drei Werten: `quelle` (Lübben-OCR, ggf. belegte Korrektur), `ki-entwurf`, `geprüft`.
  `geprüft` setzt nur der Projektinhaber. Kein Skript überschreibt ein `geprüft`-Feld (wie heute bei `verified`).
- **Jeder Rechtssatz ist am Wortlaut verankert.** Zusätzlich zum `beleg` trägt er einen `wortlaut`-Anker, ein
  wörtliches Teilstück von `text_original` des belegten §. Der Validator prüft das maschinell. Ein Rechtssatz ohne
  Textstelle schlägt im Build fehl.
- **Nichts kaputt machen.** Die neuen Dateien sind für migrierte Artikel die Quelle der Wahrheit.
  `build-data.mjs` erzeugt daraus weiter `articles.json`/`transcriptions.json` im **bisherigen Format**. Artikelansicht,
  Suche, Viewer, Kontext und Notizen laufen ohne Änderung weiter. Neue Felder kommen nur hinzu.

---

## 3. Datenschema (Schritt 1)

### 3.1 Dateien

```
data/
├─ articles/<id>.jsonld        NEU – Quelle der Wahrheit je migriertem Artikel
├─ ontology.ttl                NEU – Klassen, Relationen, SKOS-Schemata
├─ concepts.jsonld             NEU – Rechtsbegriffe + Rollen (SKOS), mit DRW-Links
├─ cq.yaml                     NEU – Competency Questions
├─ schema/article.schema.json  NEU – JSON-Schema (Draft 2020-12)
├─ shapes.ttl                  NEU – SHACL-Shapes
├─ context.jsonld              NEU – gemeinsamer JSON-LD-@context
└─ source/luebben-hocr-index.json  NEU, erzeugt – § → Lübben-Seite/Zeile/Blatt/BBox
```

Namensräume: `ssp:` = `https://datenflix007.github.io/SachsenspiegelLab/ontology#`,
Instanzen unter `https://datenflix007.github.io/SachsenspiegelLab/id/` (`id/lr-i-45`, `id/lr-i-45/s1`,
`id/lr-i-45/s1/r2`, `id/begriff/vormund`, `id/rolle/witwe`).

### 3.2 Beispiel (gekürzt, LR I 45)

*Nur zur Veranschaulichung der Struktur.* BBox, OCR-Hinweise und Rechtssätze sind Platzhalter und noch nicht am
Druckbild geprüft. Belegt sind bisher nur Seite 28, Zeile 9 und Blatt 62.

```json
{
  "@context": "../context.jsonld",
  "id": "lr-i-45",
  "@type": "Artikel",
  "buch": "lr-i", "artikel": 45, "zitierform": "Ldr. I 45",
  "kapitel_oldenburg": { "text": "XXI", "provenienz": "quelle", "hinweis": "OCR „XXL“" },
  "status": "ki-entwurf",
  "ueberschrift_original": null,
  "paragraphen": [
    {
      "id": "lr-i-45/s1", "nr": 1, "zitierform": "Ldr. I 45 § 1",
      "luebben": { "seite": 28, "zeile": 9, "blatt": 62,
                   "scan": "https://archive.org/details/dersachsenspiege00lbbe/page/n61/mode/1up",
                   "bbox": [752, 1028, 2100, 1700] },
      "handschrift": { "seiten": [36], "zuordnung": "estimate-lines" },
      "text_ocr": "Alne si en man sinen wiue nicht euenborclich, … ere neste euenbordigbe swertmacb, …",
      "text_original": { "text": "Alne si en man sinen wiue nicht euenbordich, … ere neste euenbordighe swertmach, …",
                         "provenienz": "quelle" },
      "ocr_hinweise": [
        { "ocr": "euenbordigbe", "lesung": "euenbordighe", "art": "korrigiert", "sicherheit": "sicher",
          "beleg": "Druckbild Lübben S. 28", "provenienz": "ki-entwurf" },
        { "ocr": "steift", "lesung": "sterft", "art": "unsicher", "sicherheit": "unsicher",
          "beleg": "Druckbild unscharf", "provenienz": "ki-entwurf" }
      ],
      "uebersetzung_frei": { "text": "Auch wenn ein Mann seiner Frau nicht ebenbürtig ist, …", "provenienz": "ki-entwurf" },
      "rechtssaetze": [
        { "id": "lr-i-45/s1/r1",
          "adressat": "rolle:ehemann", "modalitaet": "ist",
          "handlung": "Vormund seiner Ehefrau sein", "objekt": "rolle:ehefrau",
          "bedingung": null, "ausnahme": null,
          "hinweis": "gilt auch, wenn er ihr nicht ebenbürtig ist",
          "wortlaut": "Alne si en man sinen wiue nicht euenbordich, he is doch ere uoremunde",
          "beleg": "lr-i-45 § 1", "begriffe": ["begriff:vormund", "begriff:ebenbuertigkeit"],
          "provenienz": "ki-entwurf" },
        { "id": "lr-i-45/s1/r3",
          "adressat": "rolle:schwertmage", "modalitaet": "muss",
          "handlung": "Vormund der Witwe sein", "objekt": "rolle:witwe",
          "bedingung": "nächster ebenbürtiger Schwertmage der Frau; nach dem Tod des Ehemanns",
          "ausnahme": "nicht der Schwertmage des Mannes",
          "wortlaut": "dor dat mot ir uoremunde sin ere neste euenbordighe swertmach, unde nicht eres mannes",
          "beleg": "lr-i-45 § 1", "provenienz": "ki-entwurf" }
      ]
    }
  ],
  "titel_modern": { "text": "Vormundschaft des Ehemanns und Rückfall der Witwe in das Recht ihrer Geburt", "provenienz": "ki-entwurf" },
  "beschreibung_modern": { "text": "…2–4 Sätze…", "provenienz": "ki-entwurf" },
  "begriffe": ["begriff:vormund", "begriff:gewere", "begriff:leibzucht", "begriff:schwertmage", "begriff:ebenbuertigkeit"],
  "rollen":   ["rolle:ehemann", "rolle:ehefrau", "rolle:witwe", "rolle:maget", "rolle:schwertmage"],
  "querverweise": [
    { "ziel": "lr-i-31", "art": "inhaltlich", "grund": "Gewere des Mannes am Frauengut", "provenienz": "ki-entwurf" },
    { "ziel": "lr-iii-45", "paragraph": 3, "art": "parallel", "provenienz": "ki-entwurf" }
  ],
  "legacy": { "title": "Ehe und Vormundschaft über die Frau", "keyPoints": ["…"], "significance": "…" }
}
```

Notizen zum Schema:

- **Provenienz pro Feld**: Jedes Text- oder Deutungsfeld ist ein kleines Objekt `{ text, provenienz, geprueft_am?, geprueft_von? }`.
  In RDF wird es zu einem Knoten mit `rdf:value` und `ssp:provenienz`, ist also einheitlich und per SHACL prüfbar.
  Rechtssätze, Hinweise und Querverweise tragen ihre Provenienz selbst. `status` des Artikels wird aggregiert
  (alles `geprüft` → `geprüft`) und im Build geprüft, nicht frei gesetzt.
- **`text_ocr`** hält den unveränderten OCR-Text (nach der bisherigen automatischen Bereinigung von
  Fußnoten und Silbentrennung). Daraus ist jede Abweichung in `text_original` nachvollziehbar. Der Build prüft,
  dass sich `text_original` aus `text_ocr` und den `korrigiert`-Hinweisen ergibt.
- **Modalitäten**: `darf | muss | darf_nicht | ist | wird` wie vorgegeben. In der Ontologie werden sie auf deontische
  Kategorien abgebildet (`darf` → Erlaubnis, `muss` → Gebot, `darf_nicht` → Verbot, `ist`/`wird` → konstitutive bzw.
  Folgen-Sätze). Das lehnt sich an LegalRuleML an, ohne dessen Komplexität zu übernehmen.
- **Rollen und Begriffe** sind SKOS-Konzepte in zwei Schemata (`ssp:Rollen`, `ssp:Rechtsbegriffe`) mit `skos:prefLabel`
  (heutiges Deutsch), `skos:altLabel` (mnd. Formen aus dem Text, z. B. „uoremunde“, „swertmach“, „maget“) und
  `skos:broader` (z. B. Witwe ⊂ Frau). Die mnd. Formen speisen zugleich die Suche. **DRW-Links** (`skos:exactMatch`)
  nur, wenn der Lemma-Eintrag aufgerufen und inhaltlich passend befunden wurde, sonst kein Link.
- **`legacy`** hält die bisherigen Felder (Titel, Kernpunkte, Bedeutung, Schlagworte), damit die Artikelansicht
  unverändert weiterläuft. LR I 1–3 behalten ihren Status `verified` (Tafelbilder), dies wird als `geprüft` übernommen.
- **Zitierform** `Ldr. I 45 § 1` bzw. `Lnr. 26 § 1`, Vorrede `Ldr. Vorr.`. Die ID bleibt `lr-i-45`.

### 3.3 Ontologie (`data/ontology.ttl`), Kern

| Klasse | Bedeutung |
|---|---|
| `ssp:Artikel` | Artikel nach Lübben-Randzählung |
| `ssp:Paragraph` | § eines Artikels |
| `ssp:Rechtssatz` | atomare Norm, aus genau einem § abgeleitet |
| `ssp:Rolle` ⊂ `skos:Concept` | soziale Gruppe/Rolle |
| `ssp:Rechtsbegriff` ⊂ `skos:Concept` | Rechtsbegriff |
| `ssp:Modalitaet` | Aufzählung (darf, muss, darf_nicht, ist, wird) |
| `ssp:Provenienz` | Aufzählung (quelle, ki-entwurf, geprueft) |
| `ssp:OcrHinweis` | Korrektur oder unsichere Lesung |

| Relation | Domäne → Bereich |
|---|---|
| `ssp:hatParagraph` / `ssp:teilVon` | Artikel ↔ Paragraph (invers) |
| `ssp:hatRechtssatz` / `ssp:belegtIn` | Paragraph ↔ Rechtssatz (invers) |
| `ssp:adressat`, `ssp:objektRolle` | Rechtssatz → Rolle |
| `ssp:modalitaet` | Rechtssatz → Modalitaet |
| `ssp:handlung`, `ssp:objekt`, `ssp:bedingung`, `ssp:ausnahme`, `ssp:wortlaut` | Rechtssatz → Literal |
| `ssp:betrifftBegriff`, `ssp:betrifftRolle` | Artikel/Paragraph/Rechtssatz → Konzept |
| `ssp:verweistAuf` (Unterrelationen `parallel`, `inhaltlich`, `ausdruecklich`) | Artikel/Paragraph → Artikel/Paragraph |
| `ssp:luebbenSeite`, `ssp:luebbenZeile`, `ssp:luebbenScan`, `ssp:handschriftSeite` | Paragraph → Literal/IRI |
| `ssp:provenienz`, `ssp:status` | beliebig → Provenienz |

Wiederverwendet: `skos:`, `dcterms:` (Quelle, Titel), `prov:wasDerivedFrom` (Paragraph → Lübben-Seite).

### 3.4 Validierung

- **JSON-Schema** (ajv): Struktur, Pflichtfelder, Aufzählungswerte, ID-Muster, Provenienz in jedem Deutungsfeld.
- **SHACL** (rdf-validate-shacl) auf dem RDF-Graph, unter anderem:
  - jeder Rechtssatz hat genau einen Adressaten (Rolle), eine Modalität, einen Beleg und einen Wortlaut,
  - `belegtIn` zeigt auf einen existierenden Paragraph,
  - Rollen und Begriffe existieren in `concepts.jsonld`,
  - Querverweise zeigen auf existierende Artikel-IDs.
- **Zusätzliche Prüfungen in JS**, die SHACL nicht leistet: `wortlaut` ist Teilstück von `text_original` des belegten §,
  `text_original` folgt aus `text_ocr` und den Korrekturen, ein `geprüft`-Feld wurde nicht verändert
  (Vergleich mit dem letzten Commit), `zitierform` ist korrekt aus der ID gebildet.

---

## 4. Competency Questions (Schritt 2)

`data/cq.yaml`, 20–30 Einträge:

```yaml
- id: cq-01
  frage: "Wer ist Vormund einer Witwe?"
  kategorie: rolle
  sparql: |
    PREFIX ssp: <https://datenflix007.github.io/SachsenspiegelLab/ontology#>
    SELECT DISTINCT ?artikel WHERE {
      ?rs a ssp:Rechtssatz ; ssp:objektRolle ssp-rolle:witwe ; ssp:handlung ?h ;
          ssp:betrifftBegriff ssp-begriff:vormund ; ssp:belegtIn/ssp:teilVon ?artikel .
    }
  erwartet: [lr-i-45]
  auch_akzeptiert: [lr-i-41, lr-i-43, lr-i-44]
  im_pilot: true
```

Abdeckung (Ziel): Rollen (Wer ist …?), Rechte (darf), Pflichten (muss), Verbote (darf_nicht), Ausnahmen und Bedingungen,
Verfahren (Klage, Ladung, Eid, Gewähr, Kampf), Begriffe (Was ist Gewere/Leibzucht?), Querverweise.
Dazu **3–4 Negativfragen**, auf die das Korpus keine Antwort hat (z. B. „Darf eine Witwe wieder heiraten?“ im Pilot),
um „Dazu enthält der Sachsenspiegel-Text hier keine Aussage“ zu testen. Fragen, die erst nach dem Massenlauf beantwortbar
sind, tragen `im_pilot: false` und werden bis dahin übersprungen und nicht als Fehler gewertet.

---

## 5. Build-Pipeline (Schritt 3)

Neu: `package.json` (nur `devDependencies`, Node ≥ 20), Skripte in `scripts/`:

| Skript | Aufgabe |
|---|---|
| `locate-luebben.mjs` | hOCR + page_numbers → `data/source/luebben-hocr-index.json` (Seite, Zeile, Blatt, BBox je §-Anfang; Fuzzy-Abgleich der Anfangsworte, Protokoll bei Unsicherheit) |
| `migrate-articles.mjs` | erzeugt Erstfassungen `data/articles/<id>.jsonld` aus den heutigen Quellen; **überschreibt nie** vorhandene Dateien oder `geprüft`-Felder; nur für ausdrücklich genannte IDs |
| `validate.mjs` | JSON-Schema + SHACL + Zusatzprüfungen; Exit ≠ 0 bei Fehlern |
| `build-graph.mjs` | → `build/graph.ttl`, `build/graph.jsonld` (inkl. Ontologie und Konzepte) |
| `build-index.mjs` | → `build/search-index.json` (Chunks: § und Rechtssätze mit Text, Metadaten, Graph-Nachbarn) und `build/embeddings.bin` (Int8 oder Float16, siehe 5.1) |
| `run-cq.mjs` | führt alle CQs per SPARQL (Oxigraph, WASM) aus, vergleicht mit `erwartet`, schreibt `build/cq-report.json` und eine lesbare Zusammenfassung |
| `build-manifest.mjs` | → `build/manifest.json`: Version, Git-Commit, SHA-256 aller `build/`-Dateien, Embedding-Modell + Revision + Dimension + Quantisierung, Zahl der Artikel/§§/Rechtssätze, CQ-Ergebnis |
| `build-data.mjs` (erweitert) | liest `data/articles/*.jsonld` vorrangig vor `content/*.json`; Ausgabeformat bleibt kompatibel, neue Felder kommen nur hinzu |

Abhängigkeiten (Vorschlag): `ajv`, `ajv-formats`, `jsonld`, `n3`, `rdf-validate-shacl`, `oxigraph`, `js-yaml`,
`@huggingface/transformers`. Das Frontend bleibt ohne Bundler. Browser-Bibliotheken kommen wie OpenSeadragon mit fester
Version vom CDN.

**GitHub Action** `.github/workflows/data.yml`, bei Push/PR auf `data/**`, `scripts/**`, `package*.json`:
`npm ci` → `validate` → `build-graph` → `build-index` → `run-cq` → `build-manifest`. Ein Fehler in Validierung oder
einer Pilot-CQ lässt den Lauf scheitern. Zur Auslieferung der `build/`-Dateien siehe Entscheidung 9.4.

### 5.1 Embedding-Modell

Anforderung: mehrsprachig, als ONNX für transformers.js verfügbar, im Browser vertretbar groß. **Dasselbe Modell und
dieselbe Quantisierung** laufen in Node (Build) und im Browser (Frage). Das sichert die transformers.js-Bibliothek auf beiden
Seiten, und `manifest.json` hält Modell, Revision und Quantisierung fest. Das Frontend prüft das beim Laden.

| Kandidat | Dim. | Größe (q8) | Bewertung |
|---|---|---|---|
| **`Xenova/multilingual-e5-small`** | 384 | ca. 120 MB | **Vorschlag**: bewährt, gutes Deutsch, klein; Präfixe `query:`/`passage:` beachten |
| `onnx-community/embeddinggemma-300m-ONNX` | 768 (MRL → 256) | ca. 200–300 MB | vermutlich stärker, größer; im Pilot vergleichen |
| `Xenova/paraphrase-multilingual-MiniLM-L12-v2` | 384 | ca. 120 MB | Alternative, schwächer bei langen Passagen |

Wichtig: Kein Modell versteht Mittelniederdeutsch zuverlässig. Eingebettet wird deshalb pro Chunk
**heutiges Deutsch** (Übersetzung bzw. Rechtssatz als Satz, z. B. „Der nächste ebenbürtige Schwertmage muss Vormund der
Witwe sein …“) plus Titel und Begriffslabels. Der Originaltext dient nur der lexikalischen Suche. Ergänzt wird eine
**hybride Suche**: Die bestehende Volltextsuche mit Synonymen und den `altLabel`s der Konzepte liefert ein zweites
Ranking, beide werden per Reciprocal Rank Fusion zusammengeführt. Die endgültige Modellwahl fällt im Pilot nach
Recall@5 über die CQs.

---

## 6. Frontend (Schritt 4)

### 6.1 Artikelansicht (Erweiterung, nichts entfällt)

- Im Kopf: `titel_modern` und `beschreibung_modern` mit Provenienz-Badge „KI-Entwurf“ oder „geprüft“. Die bisherigen
  Kernpunkte und „Bedeutung“ bleiben.
- Je §: die bekannte Zeile *Original | Übertragung | Annotationen*. Das Original zeigt OCR-Hinweise inline
  (korrigierte Stellen unterstrichen mit Tooltip „OCR: …“, unsichere Stellen markiert), dazu „Lübben S. 28, Z. 9 ↗“
  (Scan) neben dem bestehenden Handschriften-Chip.
- Unter jedem § eine aufklappbare Liste „Rechtssätze“: Adressat · Modalität · Handlung · Bedingung · Ausnahme,
  Wortlaut-Anker im Original hervorgehoben beim Überfahren.
- Am Artikelende: Begriffe und Rollen als Chips (Klick → „Graph erkunden“), Querverweise als Links.
- Für Artikel ohne `.jsonld` sieht alles aus wie heute.

### 6.2 Neue Seite „Fragen“ (`#fragen`, Navigationspunkt)

Ablauf:

```
Frage ─► Embedding (transformers.js, q8, Web Worker)
      ─► Top-k Chunks (Kosinus über embeddings.bin)  ⊕  Volltext-Ranking  ─RRF─►  Top 6–8
      ─► Graph-Erweiterung: gleiche Rolle/Begriff im selben Rechtssatz-Muster, Querverweise (max. +4, gekennzeichnet)
      ─► Belegpaket: je § Zitierform, Übersetzung, Original, zugehörige Rechtssätze  (Budget ≈ 2 500 Tokens)
      ─► WebLLM (Temperatur 0.1, top_p 0.9, max. 400 Tokens)
      ─► Nachkontrolle der Zitate ─► Anzeige
```

- **Systemprompt** (Kern): „Du beantwortest Fragen zum Sachsenspiegel ausschließlich anhand der gelieferten Belege.
  Zitiere jede Aussage im Format [Ldr. I 45 § 1]. Verwende nur Zitierformen, die in den Belegen stehen. Wenn die Belege
  die Frage nicht beantworten, antworte genau: ‚Dazu enthält der Sachsenspiegel-Text hier keine Aussage.‘ Kein
  Vorwissen, keine Vermutungen, keine heutige Rechtslage.“ Die Belege stehen in nummerierten Blöcken mit Zitierform.
- **Nachkontrolle**: Alle `[…]`-Zitate werden geparst und normalisiert. Zitate, die nicht im Belegpaket stehen, führen
  zum Verwerfen der Antwort mit Hinweis und Trefferliste. Fehlt in einem Absatz jedes Zitat, wird er als „unbelegt“
  markiert. Eine Antwort ganz ohne Zitate, die nicht die Ablehnungsformel ist, wird verworfen.
- **Darstellung**: Antwort mit klickbaren Zitaten (→ `#article/lr-i-45?s=1`). Darunter die verwendeten Belege mit
  Original, Übersetzung und Rechtssätzen, Graph-Erweiterungen als solche gekennzeichnet. Hinweis, dass die Antwort ein
  maschinell erzeugter Entwurf ist.
- **Laden**: erst nach Klick auf „Sprachmodell laden“. Vorher wird die **Downloadgröße** angezeigt (zur Laufzeit aus der
  Modell-Konfiguration ermittelt), dazu ein Hinweis auf den Browser-Cache (Cache Storage, einmaliger Download,
  „Cache löschen“-Knopf). Fortschrittsbalken über `initProgressCallback`, WebGPU-Check vorab, auch `shader-f16`.
- **Fallback ohne WebGPU** (oder vor dem Laden): Trefferliste aus Embedding + Volltext mit Rechtssätzen. Ist auch das
  Embedding-Modell nicht ladbar, bleibt der reine Volltext. Dazu die Pilot-CQs als klickbare Beispielfragen.
- **Evaluationsmodus** `#fragen?eval=1`: läuft alle CQs durch und exportiert Fragen, Belege, Antworten, Zitatprüfung
  und Laufzeiten als JSON. Damit entsteht der Pilotbericht reproduzierbar.
- Optional **„Graph erkunden“** (`#graph/rolle/witwe`): Rolle oder Begriff wählen → alle Rechtssätze dazu, gruppiert
  nach Modalität. Läuft auf einer vorberechneten Nachbarschaftstabelle in `search-index.json`, ohne SPARQL im Browser.

### 6.3 Sprachmodell (WebLLM)

Geprüft wurde die Modellliste von WebLLM (`src/config.ts`, Release v0.2.89 vom 17.11.2026). Kandidaten zwischen 1 und 4 Mrd.
Parametern mit Blick auf Deutsch und Befehlstreue:

| Modell (q4f16_1) | VRAM laut WebLLM | Einschätzung |
|---|---|---|
| **`gemma-4-E2B-it`** | ca. 3,4 GB | **vorläufiger Favorit**: Gemma-Modelle sind unter den kleinen Modellen im Deutschen erfahrungsgemäß am stärksten, E2B ist effizient; braucht `shader-f16`, sonst die q4f32-Variante (3,9 GB) |
| `Qwen3-4B` | ca. 3,4 GB | sehr gute Befehlstreue und Zitierdisziplin, gutes Deutsch; Denkmodus abschalten (`/no_think`) |
| `Ministral-3-3B-Instruct-2512` | ca. 2,9 GB | Mistral, stark in europäischen Sprachen; im Pilot mittesten |
| `Qwen3-1.7B` | ca. 2,0 GB | **Leichtvariante** für schwächere GPUs |
| `Llama-3.2-3B-Instruct` | ca. 2,3 GB | Referenz, Deutsch eher schwächer |

Vorgehen: Im Pilot laufen die 10 Testfragen mit den drei oberen Kandidaten. Bewertet werden Zitat-Gültigkeit, korrekte
Ablehnung, sachliche Richtigkeit gegen die Rechtssätze, Deutsch und Laufzeit. Danach wird das Standardmodell festgelegt,
das leichte bleibt wählbar. Die Modell-IDs werden beim Einbau gegen die dann gepinnte WebLLM-Version geprüft. Ein Teil der
Liste wurde nur zusammengefasst und nicht wörtlich gelesen.

---

## 7. Pilot (Schritt 5) und Migrationsweg

1. `locate-luebben.mjs` für alle §§ ausführen. Das ist nur ein Index und ändert keinen Inhalt. Die Pilot-§§ werden einzeln
   geprüft.
2. `migrate-articles.mjs lr-i-1 lr-i-2 lr-i-3 lr-i-31 lr-i-41 … lr-i-47` → 11 Erstfassungen aus den bestehenden Daten
   (`text_ocr`, bisherige Korrekturen als `ocr_hinweise`, Übersetzung als `ki-entwurf`, `legacy`).
3. **OCR-Durchsicht** der 20 Pilot-§§ am Lübben-Druckbild (archive.org-Seitenbilder): Korrekturen nur, wo das
   Druckbild eindeutig ist, sonst als `unsicher` markieren.
4. Übersetzung gegenlesen und unsichere Stellen kennzeichnen. Danach `titel_modern`, `beschreibung_modern`, Begriffe,
   Rollen, Rechtssätze und Querverweise als `ki-entwurf` anlegen. DRW-Links nur nach Aufruf des Lemmas.
5. `concepts.jsonld` (ca. 15–25 Konzepte für den Pilot), `ontology.ttl`, Schema, Shapes, `cq.yaml`.
6. Pipeline + Action, dann Frontend.
7. **Stopp und Bericht**: Beispieldateien, CQ-Ergebnisse, 10 Testfragen mit Antworten und Belegen (über den
   Evaluationsmodus), Bewertung der Antwortqualität je Modell, Liste offener OCR-Stellen zur Prüfung.

Nach Freigabe des Massenlaufs: weitere Artikel in Tranchen (z. B. je 20 Artikel, ein Commit pro Tranche, CQ-Bericht pro
Tranche). Sobald alle migriert sind, entfallen `data/content/*.json`. Das bleibt eine eigene, spätere Entscheidung.

### Geplante Commits (Pilot)

1. `docs: PLAN.md – Analyse und Plan` (dieser Commit)
2. `chore: package.json, .gitignore (__pycache__)`
3. `feat(data): Ontologie, JSON-LD-Kontext, JSON-Schema, SHACL-Shapes`
4. `feat(data): Lübben-Seiten-/Zeilenindex aus hOCR`
5. `feat(data): Migrationsskript + Erstfassungen der Pilotartikel`
6. `feat(data): OCR-Durchsicht Pilot` · `feat(data): Rechtssätze, Begriffe, Rollen Pilot` (je Artikelgruppe)
7. `feat(data): Competency Questions`
8. `feat(build): Validierung, Graph, Index/Embeddings, Manifest, CQ-Lauf` · `ci: GitHub Action`
9. `feat(ui): Artikelansicht – neue Felder` · `feat(ui): Seite „Fragen“` · `feat(ui): Graph erkunden` (optional)
10. `docs: Pilotbericht`

---

## 8. Schritt 6 (später, nicht Teil dieser Arbeit)

Desktop-Variante (Python + llama.cpp/Ollama), die `build/manifest.json`, `graph.ttl`, `search-index.json` und
`embeddings.bin` von GitHub Pages lädt. Das ist schon jetzt berücksichtigt: Das Format von `build/` ist sprachunabhängig
(JSON, Turtle, Binärvektoren mit Kopf im Manifest), das Embedding-Modell gibt es auch für Python
(sentence-transformers, gleiches Basismodell). Die Prüfsummen im Manifest erlauben Cache-Validierung.

---

## 9. Offene Entscheidungen (bitte vor Schritt 1 beantworten)

1. **Zählung.** Vorschlag: ID und Zitierform nach der **Randzählung, wie Lübben sie druckt** (= heutige IDs). Die
   Kapitelzahl der Oldenburger Hs. wird als Zusatzfeld `kapitel_oldenburg` aus dem OCR übernommen. Oder ist mit
   „Lübben-Zählung“ die Oldenburger Kapitelzählung gemeint?
2. **Korrekturen im Originaltext.** Vorschlag: `text_ocr` bleibt unverändert. `text_original` enthält nur am
   Lübben-Druckbild **eindeutig** belegte Korrekturen, jede als `ocr_hinweise`-Eintrag. Unsichere Stellen bleiben in
   OCR-Form und werden markiert. Alternative: `text_original` = OCR ohne jede Korrektur, alle Lesungen nur als Hinweise.
3. **Pilotumfang.** LR I 1–3, 31, 41–47 (11 Artikel, 20 §§). Soll I 31 dazugehören (nötig für die Ehefrau-Frage)?
   Sollen I 48/49 (Vormund für Lahme, Rechtlose) mit hinein?
4. **Auslieferung von `build/`.** Vorschlag: `build/` wird **committet** wie heute `articles.json`. So läuft die Seite
   lokal ohne Node, und Pages bleibt auf „Deploy from branch“. Die Action validiert, baut neu und prüft die Aktualität,
   Embeddings mit numerischer Toleranz. Alternative: Pages auf „GitHub Actions“ umstellen, `build/` nicht im Repo.
   Dafür musst du die Pages-Einstellung ändern.
5. **Branch.** Vorschlag: Arbeit auf `feature/wissensgraph`, Pull Request nach `main` erst nach dem Pilotbericht.
6. **Modellvergleich.** Einverstanden, dass im Pilot drei LLMs und zwei Embedding-Modelle verglichen werden, bevor eines
   festgelegt wird? Die Testläufe im Browser brauchen eine GPU mit WebGPU. Wenn ich sie nicht selbst ausführen kann,
   liefere ich den Evaluationsmodus, und du startest ihn einmal und gibst mir die JSON-Datei.
