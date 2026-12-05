# SachsenspiegelLab

Der Sachsenspiegel des Eike von Repgow Artikel für Artikel: **Originaltext**, **freie Übertragung ins heutige Deutsch**
und **eigene Annotationen** nebeneinander, dazu alle 196 Seiten der **Dresdner Bilderhandschrift**
(SLUB Dresden, Mscr.Dresd.M.32) im IIIF-Viewer.

Unterseite von [datenflix007.github.io](https://datenflix007.github.io/), rein statisch (HTML/CSS/JS, ES-Module), ohne Build-Server.

## Schnellstart: Fragen mit lokalem Sprachmodell

**Ohne Repository:** Auf der Seite „Fragen“ → Einstellungen das Startskript herunterladen –
[Windows (.bat)](downloads/sachsenspiegel-lokal-windows.bat) per Doppelklick,
[macOS/Linux (.sh)](downloads/sachsenspiegel-lokal.sh) mit `bash ~/Downloads/sachsenspiegel-lokal.sh`.
Es installiert bei Bedarf Ollama und das Modell (klein `gemma4:e2b` oder groß für ≥ 12 GB Grafikspeicher),
gibt die GitHub Page in Ollama frei (`OLLAMA_ORIGINS`) und öffnet „Fragen“ bereits verbunden.

**Mit geklontem Repository (Entwicklung):** `start.cmd` doppelklicken bzw. `./start.sh`.

Das Skript
1. prüft, ob [Ollama](https://ollama.com) installiert ist, und bietet sonst die Installation an (winget bzw. brew/Installationsskript),
2. startet Ollama mit Freigabe für die Webseite (`OLLAMA_ORIGINS`: localhost und datenflix007.github.io),
3. lädt einmalig das Sprachmodell `gemma4:e2b` (ca. 4,6 GB), falls es fehlt,
4. startet einen lokalen Webserver (Python, sonst Node, sonst ein eingebauter PowerShell-Server) und
5. öffnet `#fragen` im Browser, bereits mit Ollama verbunden.

| Aufruf | Wirkung |
|---|---|
| `start.cmd` / `./start.sh` | diese Arbeitskopie unter http://localhost:8000 |
| `start.cmd -Ziel github` / `./start.sh --github` | die GitHub Page öffnen und dort das lokale Ollama nutzen (Browser fragt ggf. nach Zugriff aufs lokale Netzwerk) |
| `start.cmd -Modell ministral-3:3b` / `--modell …` | anderes Ollama-Modell |
| `start.cmd -OhneOllama` / `--ohne-ollama` | kein Ollama; die Seite lädt das Modell per WebLLM direkt im Browser (WebGPU nötig) |
| `start.cmd -Port 8080 -KeinBrowser` | anderer Port, Browser nicht öffnen |

Ohne Skript geht es auch so: Seite über einen Webserver öffnen, unter „Fragen“ entweder ein WebLLM-Modell laden
oder „Mit lokalem Ollama verbinden“ wählen.

## Kurationsmodus (nur lokal)

Die Markierungen im Handschriften-Ausschnitt (Zeilen/Sätze), die Zeichenbereiche des zugrunde gelegten
Editionstexts und die Seitenzuordnung lassen sich lokal mit der Maus korrigieren:

```bash
npm run dev            # oder: start.cmd -Kuration   → http://localhost:8000/#page/15?s=lr-i-1-s1&kuration=1
```

Die Artikelansicht führt mit „✎ Im Handschriften-Viewer kuratieren“ in den zentralen Arbeitsort. Alternativ die
Seitenadresse `#page/<seite>?s=<paragraph-id>&kuration=1` öffnen und bei der ausgewählten Textstelle
„Textgrenzen & Markierungen kuratieren“ wählen. Im Editor:
Markierung anklicken (Shift = mehrere), ziehen = verschieben, Anfasser = Größe, Pfeiltasten 1 px (Shift 10 px),
Alt+Pfeile = Größe, „▭ Neu“ zeichnen, Entf löschen, Teilen/Verbinden, Satz per Dropdown oder Klick in der Satzliste
zuordnen (Hover koppelt Markierung ↔ Satz in Original und Übertragung), Strg+Z/Strg+Y, „Vorher/Nachher“ (alte
Position rot gestrichelt), Mausrad = Zoom, Ziehen auf freier Fläche = Bild verschieben, Seitenzuordnung bestätigen oder
ändern. Unter **„Zeichengrenzen“** wird jede erkannte Handschriftenzeile cyan direkt über dem Bild gezeigt:
Zeile wählen, dann Beginn oder Ende mit `−`/`+` jeweils um ein sichtbares Zeichen verschieben
(`Alt`+`←`/`→`, mit Umschalt zehn Zeichen). Benachbarte Zeilen bleiben ohne Überlappung verbunden.
Zwischenstände bleiben im Browser (localStorage) erhalten.

„Kurationsvorschlag speichern“ schreibt `data/kuration/<artikel-id>.json` (W3C Web Annotation, `FragmentSelector`
`xywh=…` in Pixeln der IIIF-Bildressource in voller Auflösung, Provenienz je Markierung: automatisch (Claude) →
kuratiert (manuell) → bestätigt, mit Bearbeiter aus `git config user.name` und Datum) und bei einer
Zeichengrenzen-Kuration zusätzlich `paragraphen.<id>.textRegions` (`pageNumber`, `line`, `from`, `to`). Der
Dev-Server zeigt den Diff und aktualisiert die Artikeldaten (`build-data`). „Committen“ führt `git add`/`git commit` aus – auf `main`/`master` zuerst auf einem
neuen Branch `kuration/<datum>` – und **pusht nie**.

Der Schreib-Endpunkt existiert nur im Dev-Server (`scripts/dev-server.mjs`, lauscht nur auf 127.0.0.1, prüft Host und
Origin). Auf GitHub Pages fehlt er; der Editor wird dort nicht geladen, und der Schalter erscheint nicht. Kuratierte
Markierungen erscheinen öffentlich mit dem Badge „manuell kuratiert“ bzw. „bestätigt“ statt „unverifiziert“;
gespeicherte Zeichenbereiche werden in der normalen Textüberlagerung und Artikelansicht verwendet. Die
Zeichenbereichs-Kuration ist eine visuelle Zuordnung des **Editionstexts** zu einer Bildzeile und keine Behauptung,
dass der abweichende Dresdner Handschriftenwortlaut damit transkribiert sei. `npm run validate` prüft die
Kurationsdateien (Bildgrenzen, existierende Paragraphen und Sätze, Canvas, Provenienz sowie Zeichenbereiche).

Die Seitenbilder stammen direkt aus dem IIIF-Service der SLUB. `npm run build:pages` bevorzugt die in der offiziellen
OAI-METS-Antwort ausgewiesenen `ORIGINAL`-Dateien gegenüber den 1000-px-Manifestderivaten; Zeilen- und
Annotationskoordinaten bleiben dabei normiert und damit lagegleich.

## Funktionen

- **Übersicht** – Themenkarten (Landrecht/Lehnrecht) mit konkreten Artikelintervallen und ein Gesamtverzeichnis
  aller 315 Artikel (Vorrede, LR I–III, Lehnrecht) im Stil von gesetze-im-internet.de.
- **Artikel** – Verzeichnis links, Artikelkopf mit Kernpunkten und „Bedeutung“, darunter je § eine Zeile
  *Original | Übertragung | Annotationen*. Das Handschriften-Panel lässt sich einblenden; Vor/Zurück mit `[` und `]`.
- **Handschrift** – Galerie aller 196 Seiten (lazy geladene IIIF-Thumbnails), Viewer mit Zoom/Pan
  (OpenSeadragon 4.1.1), Vollbild, Sprung zu Seite oder Blatt („4r“), Filmstreifen, „Quelle ↗“ zu sachsen.digital.
  **Text über dem Bild:** Die Transkription liegt zeilengenau und transparent auf der Handschrift (Deckkraft
  einstellbar). Ein Klick auf Original oder Übertragung markiert die Zeilen im Bild, ein Klick auf eine Zeile
  springt zum §. Die Zeilen sind automatisch erkannt, die Zuordnung ist geschätzt.
  **Werkzeuge wie in Transkribus:** Rechteck, Linie und Freihand mit Farbe und Strichstärke, dazu Glossen im
  Rich-Text-Editor. Ebenen: Eigene (Sitzung), Projekt (Repo-Datei), Importiert (Datei).
- **Kontext** – Schaubilder der Tafelbilder als HTML/SVG: Heerschilde, Grenzen der Heerschildordnung, Landrecht,
  Tabelle zu LR I 2, Hecks Deutungsmodell, Gesamtmodell, Netzdiagramm – mit Kennzeichnungen
  („Forschungsdeutung, nicht Wortlaut Eikes“, „heuristisch“, „rekonstruiert“).
- **Suche** – Volltext über Original, Übertragung, Titel, Kernpunkte, Schlagworte und Synonyme;
  **Regex-Modus**, Synonymgruppen (Gewere ↔ Besitz …), Toleranz für Schreibvarianten (u/v/w, i/j/y, c/k, gh/g, th/t …).
- **Fragen** (`#fragen`) – Fragen in heutigem Deutsch, z. B. „Wer ist Vormund einer Witwe?“. Die Antwort entsteht
  vollständig im Browser: Embedding der Frage (transformers.js, `multilingual-e5-small`), Suche nach Bedeutung, Wörtern
  und im Wissensgraphen, Ergänzung über Querverweise und Rollen, dann ein lokales Sprachmodell (WebLLM/WebGPU,
  Standard: Gemma 4 E2B), das **nur** aus den gelieferten Belegen antworten und jede Aussage mit `[Ldr. I 45 § 1]`
  zitieren darf. Eine Nachkontrolle verwirft Antworten mit Zitaten außerhalb der Belege. Ohne WebGPU: Belege und
  Rechtssätze als Trefferliste. Erschlossen sind alle 313 Artikel.
  Die Seite ist ein Chat: links die Chats der Sitzung (nur in diesem Browser gespeichert), Rückfragen beziehen den
  Verlauf ein, die gewählte Modell-Einstellung wird gemerkt. Unter jeder Antwort: „Angabe nicht korrekt“ bzw.
  „Wissen ergänzen“ öffnet einen vorbereiteten Vorschlag (Pull Request) nach `knowledge/beitraege/`.
- **Hintergrundwissen** – [`knowledge.md`](knowledge.md) (Eike von Repgow, Entstehung, Überlieferung, Bilderhandschriften …),
  je Abschnitt mit Status und Quellen. Die Fragen-Seite nutzt es bei Hintergrundfragen als eigens gekennzeichneten
  Beleg `[Wissen: …]` – nie als Sachsenspiegel-Text. Beiträge werden geprüft und erst dann übernommen.
- **Graph erkunden** (`#graph`) – Rolle oder Rechtsbegriff wählen (Witwe, Vormund, Gewere …) → alle Rechtssätze dazu,
  nach Modalität (muss, darf, darf nicht, ist, wird) gruppiert, optional mit Unterrollen.
- **Wissensgraph in der Artikelansicht** – für ausgewertete Artikel: moderner Titel und Beschreibung, Rollen, Begriffe,
  Querverweise, je § die atomaren Rechtssätze mit Wortlaut-Anker, die am Druckbild geprüften OCR-Korrekturen und die
  Fundstelle bei Lübben (Seite/Zeile, Link ins Digitalisat). Jedes Feld zeigt seine Provenienz (Quelle, KI-Entwurf, geprüft).
- **Textexport (.txt)** – einzelne Paragraphen (⤓ neben der §-Nummer), ganze Artikel oder der gesamte Text
  („⤓ Als .txt herunterladen“ in der Artikelansicht; auf der Startseite „⤓ Text herunterladen“ im Einstieg sowie ⤓ je Artikel und Paragraph im Gesamtverzeichnis).
  Wahlweise Originaltext (Edition Lübben), Übertragung oder beides; der Text wird unverändert übernommen,
  ergänzt nur um Überschriften, Seitenangabe der Dresdner Hs. und Quellenhinweis (`js/export.js`).
- **Notizen** – Annotationen je §, Artikel oder Seite mit Tags, automatisch im `localStorage`;
  Export/Import als JSON (Zusammenführen oder Ersetzen).
- Dunkles Design passend zur Hauptseite, umschaltbar auf ein helles „Pergament“-Theme; mobil mit Tabs
  *Original | Übertragung | Notizen | Handschrift*.

## Deep Links

| Adresse | Ziel |
|---|---|
| `#article/lr-i-2` | Artikel |
| `#article/lr-i-2?s=3` | Artikel, zu § 3 springen |
| `#article/lr-i-2?page=15` | Artikel mit Handschriften-Panel auf Seite 15 |
| `#page/15` | Viewer, Seite 15 (Bl. 4r) |
| `#manuscript` | Galerie |
| `#search?q=herw[ea]de&mode=regex` | Suche |
| `#theme/erbrecht` | Themenfeld |
| `#context/heck` | Schaubild |
| `#notes` | eigene Annotationen |
| `#fragen?q=Wer ist Vormund einer Witwe?` | Frage stellen |
| `#fragen?eval=1` | Evaluationsmodus: alle Competency Questions, Export als JSON |
| `#graph/rolle:witwe` | Rechtssätze zu einer Rolle (`?unter=0` ohne Unterrollen) |

## Bearbeitungsstand

| Teil | Status |
|---|---|
| Vorrede, Landrecht I–III, Lehnrecht | Text aus der Edition (Lübben 1879), freie Übertragung, Metadaten – **Entwurf** (313 Artikel) |
| LR I 26, LR II 19 | fehlen in der Oldenburger Hs. – Status **missing** |
| LR I 1–3 (Seiten 14–17, 33) | Seitenzuordnung manuell geprüft; übrige Seiten geschätzt |

Titel, Kernpunkte und „Bedeutung“ von LR I 1–3 stammen wörtlich aus den Tafelbildern (`metaStatus: verified`).
Alle übrigen erzeugten Inhalte sind Entwürfe. Den Status **verified** setzt nur der Projektinhaber.

## Quellen

- **Handschrift:** Die Dresdner Bilderhandschrift des Sachsenspiegels, SLUB Dresden, Mscr.Dresd.M.32 –
  [sachsen.digital/werk/6439](https://sachsen.digital/werk/6439), IIIF-Manifest
  `https://iiif.slub-dresden.de/iiif/2/272362328/manifest.json`, Public Domain Mark 1.0.
  Kein iframe; die Bilder kommen direkt vom IIIF-Server, nichts liegt im Repository.
- **Text:** A. Lübben (Hg.), *Der Sachsenspiegel, Landrecht und Lehnrecht, nach dem Oldenburger Codex picturatus
  von 1336*, Oldenburg 1879 (gemeinfrei, [archive.org](https://archive.org/details/dersachsenspiege00lbbe)), OCR, bereinigt.
  Es handelt sich um eine Edition der Oldenburger Handschrift, nicht um eine Lesung der Dresdner Handschrift.
- **Übertragungen, Kernpunkte, Schaubild-Nachbauten:** SachsenspiegelLab (Entwurf).

## Entwicklung

Voraussetzung: Node ≥ 18 (nur für die Skripte), beliebiger statischer Webserver.

```bash
node scripts/build-page-index.mjs        # IIIF-Manifest → data/manuscript-pages.json
node scripts/import-luebben.mjs          # Edition (OCR) → data/source/luebben-sections.json
node scripts/build-data.mjs              # → data/articles.json, data/transcriptions.json
python -m http.server 8000               # dann http://localhost:8000/
```

Neue Bücher freischalten: Anker in `data/source/luebben-anchors.json` ergänzen, Inhalte unter
`data/content/` anlegen, in `scripts/build-data.mjs` `released: true` setzen und die Skripte erneut ausführen.
Das Datenmodell beschreibt [`docs/datenmodell.md`](docs/datenmodell.md).

### Wissensgraph (Pilot)

Quelle der Wahrheit für ausgewertete Artikel sind `data/articles/<id>.jsonld` (Schema, Ontologie und Provenienz:
[`docs/datenmodell.md`](docs/datenmodell.md#wissensgraph), Plan und Stand: [`docs/PLAN.md`](docs/PLAN.md)).

```bash
npm ci                                   # einmalig (Node ≥ 20)
npm run validate                         # JSON-Schema, Wortlaut-Anker, OCR-Hinweise, SHACL
npm run build:data                       # articles.json / transcriptions.json (Artikelansicht)
npm run build:kg                         # build/: Graph (TTL, JSON-LD), Suchindex, Embeddings, Manifest
npm run cq                               # Competency Questions per SPARQL → build/cq-report.md
npm test                                 # Unit-Tests
node scripts/kg/eval.mjs [--llm gemma4:e2b]   # Retrieval-/Antwort-Evaluation (Antworten über lokales Ollama)
node scripts/migrate-articles.mjs lr-i-48     # weiteren Artikel ins neue Schema übernehmen (überschreibt nie)
```

`build/` wird mitcommittet; die GitHub Action `knowledge-graph.yml` prüft bei jeder Datenänderung Validierung,
Aktualität von `build/`, alle CQs und die Tests.

## Struktur

```
index.html            App-Shell (Hash-Routing)
css/                  tokens.css · layout.css · components.css
js/app.js             Router, Dialoge, Theme
js/data.js · search.js · util.js
js/views/             home · article · manuscript · search · context · notes
js/components/        viewer (OpenSeadragon/IIIF) · notes · toc
js/annotations/       store (localStorage, Export/Import)
js/kg/                Fragen-Kette: retrieve (Suche), prompt, cite (Zitatprüfung), engine (WebLLM, transformers.js)
data/                 JSON-Daten (siehe docs/datenmodell.md); data/articles/*.jsonld = Wissensgraph
build/                vorgebauter Graph, Suchindex, Embeddings, Manifest (erzeugt, committet)
scripts/              Build-Skripte (Node)
reference/tafelbilder Vorlagen (Tafelbilder)
```
