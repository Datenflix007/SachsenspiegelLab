# Datenmodell – SachsenspiegelLab

Alle Daten liegen als statisches JSON unter `data/` und werden von der App per `fetch` geladen.
Bilder der Handschrift werden **nicht** gespeichert, sondern direkt vom IIIF-Server der SLUB geladen.

```
data/
├─ manuscript-pages.json     erzeugt: scripts/build-page-index.mjs
├─ articles.json             erzeugt: scripts/build-data.mjs
├─ transcriptions.json       erzeugt: scripts/build-data.mjs
├─ themes.json               gepflegt (Themenkarten)
├─ synonyms.json             gepflegt (Synonymgruppen für die Suche)
├─ project-annotations.json  gepflegt (mitgelieferte Bildmarkierungen, nur lesbar)
├─ content/lr-i-*.json       gepflegt (Titel, Kernpunkte, Bedeutung, Übertragungen)
└─ source/
   ├─ luebben-sections.json  erzeugt: scripts/import-luebben.mjs (Editionstext je §)
   ├─ luebben-anchors.json   gepflegt (Anfangsworte je § → verbindliche Gliederung)
   ├─ corrections.json       gepflegt (OCR-Korrekturen je §)
   └─ page-map.json          gepflegt (Buchgrenzen, geprüfte Seitenzuordnungen)
```

## Pipeline

```
IIIF-Manifest ──build-page-index.mjs──► manuscript-pages.json
archive.org OCR ──import-luebben.mjs──► source/luebben-sections.json  (+ luebben-anchors.json)
source/* + content/* + manuscript-pages.json ──build-data.mjs──► articles.json, transcriptions.json
```

`build-data.mjs` **überschreibt niemals** Einträge in `transcriptions.json`, deren `status` bereits
`"verified"` ist. Nur der Projektinhaber setzt `verified`.

---

## `manuscript-pages.json`

| Feld | Typ | Bedeutung |
|---|---|---|
| `pageNumber` | number | laufende Nummer 1–196 = Canvas-Reihenfolge = `sachsen.digital/werk/6439/<n>` |
| `label` | string \| null | Blattangabe aus dem Manifest, z. B. `"4r"`; `null` bei Einband/ohne Zählung |
| `displayLabel` | string | Anzeigeform (`"Bl. 4r"` oder z. B. `"Einband (alt)"`) |
| `canvasId` | string | IIIF-Canvas-URI |
| `width`, `height` | number | Canvas-Maße laut Manifest |
| `imageServiceUrl` | string | IIIF-Image-Service (ohne `/info.json`) |
| `thumbnailUrl` | string | `…/full/250,/0/default.jpg` (Galerie) |
| `previewUrl` | string | `…/full/500,/0/default.jpg` |
| `sachsenDigitalUrl` | string | `https://sachsen.digital/werk/6439/<pageNumber>` |
| `sections` | string[] | Gliederung des Manifests (z. B. `"Bl. 4 ff. Landrecht I"`) |

Kopf: `title`, `manifestUrl`, `attribution`, `license` (Public Domain Mark 1.0), `structures[]` mit
`label`, `firstPage`, `lastPage`.

Hinweis: Der SLUB-Server liefert höchstens ca. 1000 px Breite (`*.medium.jpg`); der Viewer zoomt daher etwa auf das 2–3-Fache.

## `articles.json`

```json
{
  "books": [{ "id": "lr-i", "label": "Landrecht I", "short": "LR I", "part": "landrecht", "count": 71, "released": true }],
  "counts": { "verified": 0, "draft": 71, "missing": 244 },
  "articles": [ … ]
}
```

| Feld | Typ | Bedeutung |
|---|---|---|
| `id` | string | `lr-prolog`, `lr-i-1` … `lr-i-71`, `lr-ii-*`, `lr-iii-*`, `lehnrecht-*` |
| `book` | string | `lr-i` \| `lr-ii` \| `lr-iii` \| `lehnrecht` |
| `article` | number | Artikelnummer nach Homeyer (0 = Vorrede) |
| `label` | string | z. B. `"LR I 2"` |
| `title` | string \| null | Sachtitel, z. B. `"Zweischwerterlehre"` |
| `metaStatus` | `verified` \| `draft` \| `missing` | Status von Titel/Kernpunkten/Bedeutung (`verified` = wörtlich aus den Tafelbildern) |
| `keyPoints` | string[] | Kernpunkte |
| `significance` | string | Kasten „Bedeutung“ |
| `keywords` | string[] | Schlagworte (durchsuchbar) |
| `synonyms` | string[] | artikelspezifische Synonyme (durchsuchbar) |
| `note` | string \| null | redaktioneller Hinweis (z. B. LR I 26 fehlt in der Hs.) |
| `status` | `verified` \| `draft` \| `missing` | aggregiert aus den §§: alle verified → verified; keine §§ → missing |
| `sectionCount` | number | Anzahl §§ |
| `pages[]` | object[] | `{ pageNumber, canvasId, label, mappingStatus: "verified"\|"unverified", method }` |

`method` der Seitenzuordnung:

- `claude-visual` – am IIIF-Bild abgeglichen (Rubriken, Textanfänge, Bildstreifen), noch unbestätigt
- `claude-visual-estimate` – teils abgeglichen, teils geschätzt
- `manifest-structure` – aus der Gliederung des Manifests (z. B. Prolog = S. 14)
- `estimate-text-length` – linear nach Textmenge innerhalb der Buchgrenzen des Manifests geschätzt

Artikel ohne erhaltene oder zugeordnete Seite haben `pages: []`.

## `transcriptions.json`

Ein Eintrag je §:

| Feld | Typ | Bedeutung |
|---|---|---|
| `articleId` | string | z. B. `lr-i-2` |
| `sectionId` | string | `<articleId>-s<§>`, z. B. `lr-i-2-s3` |
| `section` | number | § |
| `pageNumber` | number \| null | erste zugeordnete Seite |
| `pages` | number[] | alle Seiten, auf denen der § (vermutlich) steht |
| `canvasId` | string \| null | Canvas der ersten Seite |
| `pageMapping` | string | Methode wie oben |
| `plainText` | string | Originaltext |
| `translation` | string | freie Übertragung ins heutige Deutsch |
| `status` | `verified` \| `draft` \| `missing` | nur der Projektinhaber setzt `verified` |
| `basis` | `edition` \| `manuscript-reading` | `edition` = Text aus einer Edition; `manuscript-reading` = direkt aus dem IIIF-Bild gelesen |
| `edition` | string | z. B. `"Lübben 1879"` |
| `ocr` | `raw` \| `cleaned` \| `corrected` | Bearbeitungsstand des OCR-Textes |
| `sourceNote` | string | vollständiger Quellennachweis |
| `textRegions` | object[] | optional, für spätere Trefferhervorhebung: `{ pageNumber, region: {x,y,w,h} }` (Anteile 0..1) |

Artikel ohne Eintrag gelten als `missing`; die App zeigt dann:
„Für diese Stelle liegt noch keine projektgepflegte Transkription vor.“

### Textgrundlage

August Lübben (Hg.): *Der Sachsenspiegel, Landrecht und Lehnrecht, nach dem Oldenburger Codex picturatus von 1336*,
Oldenburg 1879 – gemeinfrei, Digitalisat <https://archive.org/details/dersachsenspiege00lbbe>.
Die Edition gibt den mittelniederdeutschen Text der Oldenburger Bilderhandschrift mit Homeyers Artikelzählung am Rand.
Das ist **nicht** der Wortlaut der Dresdner Handschrift (mitteldeutsch). Die Oldenburger Handschrift stellt einige §§
um (z. B. LR I 60 § 3 – 62) und weist LR I 26 nicht als eigenen Artikel aus.

## `line-regions.json` und `textRegions` (Text über dem Bild)

`scripts/detect-lines.py` erkennt je Seite die Textspalte und die Zeilen per Bildanalyse (PIL + numpy, ohne OCR):
Der rechte Spaltenrand ist scharf, links liegt ein tintenarmer Steg zum Bildstreifen, Zeilen kommen aus dem
horizontalen Projektionsprofil. Ergebnis:

```json
{ "pages": { "16": { "width": 1000, "height": 1275, "column": [0.47, 0.84],
                     "lines": [[0.476, 0.091, 0.36, 0.024], …] } } }   // x, y, w, h als Anteile
```

`build-data.mjs` verteilt den Text jedes § stückweise linear nach Zeichenzahl auf die Zeilenfolge
(Landrecht S. 14–119, Lehnrecht S. 121–191), zwischen Ankerpunkten aus `page-map.json → lineAnchors`
(am Bild bestimmt, z. B. „Incipit liber II“ auf S. 51). Die Trennstellen werden auf Wortgrenzen gerückt.
Je § entsteht:

```json
"textRegions": [ { "pageNumber": 16, "line": 11, "from": 0, "to": 46 }, … ]
```

`line` verweist auf `line-regions.json`, `from`/`to` sind Zeichenbereiche in `plainText`.
**Näherung:** Die Dresdner Handschrift hat einen anderen (mitteldeutschen) Wortlaut als die Edition;
die Zuordnung ist geschätzt (`pageMapping: "estimate-lines"`) und wird in der App so gekennzeichnet.

## Annotationen v2: Formen, Farben, Glossen, Ebenen

Seit `schemaVersion: 2` können Annotationen zusätzlich enthalten:

```json
{
  "target": { "type": "page", "pageNumber": 16,
              "shape": { "type": "line", "points": [[0.3, 0.2], [0.52, 0.24]] } },  // rect | line | path
  "style": { "color": "#ef4444", "width": 3 },
  "html": "<b>Abschnittsgrenze</b> zwischen <i>I 2</i> und I 3",   // Glosse, bereinigt (Whitelist)
  "text": "Abschnittsgrenze zwischen I 2 und I 3"                    // Klartext für die Suche
}
```

v1-Dateien (nur `region`) werden weiter importiert. HTML wird beim Speichern und Anzeigen auf eine
Whitelist (b, i, u, s, Listen, Zitat, Links http/https) reduziert.

Im Viewer gibt es drei **Ebenen**:

| Ebene | Quelle | bearbeitbar |
|---|---|---|
| Eigene | `localStorage` (`ssl.annotations.v1`), Sitzung | ja |
| Projekt (Repo) | `data/project-annotations.json` | nein („Übernehmen“ kopiert in Eigene) |
| Importiert | Importdatei, „als Ebene laden“ (`ssl.layer.imported.v1`) | nein; „in eigene Notizen übernehmen“ |

## `themes.json`

```json
{ "id": "erbrecht", "group": "landrecht", "title": "Erbrecht",
  "meta": "v. a. LR I · Art. 3–6, 17, 24–33 · LR III · Art. 72, 80–81",
  "summary": "Regeln zu Erbfolge, Verwandtschaft und Nachlass.",
  "refs": [ { "book": "lr-i", "from": 3, "to": 6 }, { "book": "lehnrecht", "from": 71, "to": 71, "sections": [21, 22] } ] }
```

`meta` ist die Anzeigezeile, `refs` die maschinenlesbaren Intervalle (optional mit §§).

## `synonyms.json`

`groups: string[][]` – ein Suchbegriff aus einer Gruppe findet alle Wörter der Gruppe (heutige Begriffe ↔ Formen der Edition).

## Annotationen (localStorage, Export)

Gespeichert unter `ssl.annotations.v1` im Browser. Export/Import als JSON:

```json
{
  "schemaVersion": 1,
  "app": "SachsenspiegelLab",
  "exportedAt": "2026-11-19T18:00:00.000Z",
  "count": 1,
  "annotations": [
    {
      "id": "note-…",
      "target": {
        "type": "section",            // "section" | "article" | "page"
        "articleId": "lr-i-3",
        "sectionId": "lr-i-3-s2",
        "pageNumber": 16,             // optional
        "canvasId": "https://iiif.slub-dresden.de/iiif/2/272362328/canvas/PHYS_0016",
        "region": { "x": 0.088, "y": 0.663, "w": 0.107, "h": 0.098 }   // optional, Anteile 0..1
      },
      "text": "Adler = König",
      "tags": ["Heerschild"],
      "createdAt": "…", "updatedAt": "…"
    }
  ]
}
```

Import-Validierung: gültiges JSON, `schemaVersion` ≤ 1, `annotations` als Liste; je Eintrag `id`, `text`
(≤ 20 000 Zeichen), `tags` als Zeichenketten, gültiger `target.type` mit Pflichtfeldern, `pageNumber` 1–196,
Region im Bereich 0..1. Fehlerhafte Einträge werden übersprungen und gemeldet.
Modi: **zusammenführen** (bei gleicher `id` gewinnt das neuere `updatedAt`) oder **ersetzen**.

## `project-annotations.json`

Wie Annotationen, aber nur lesbar und mit `label`/`title`. Derzeit: die sieben Heerschilde auf S. 16 (Bl. 4v)
nach dem Tafelbild „Die Heerschilde in der Dresdner Bilderhandschrift“.

---

## Wissensgraph

Ausgewertete Artikel liegen je Datei unter `data/articles/<id>.jsonld` und sind für ihre §§ die **Quelle der Wahrheit**:
`build-data.mjs` übernimmt von dort Originaltext und Übersetzung in `transcriptions.json` (die Zeilenschätzung der übrigen §§
bleibt unverändert). Ein Massenlauf ist bewusst nur mit `migrate-articles.mjs --alle` möglich.

```
data/articles/<id>.jsonld     Artikel (JSON-LD, Kontext data/context.jsonld)
data/concepts.jsonld          Rollen und Rechtsbegriffe (SKOS), DRW-Links nur nach Abruf geprüft
data/ontology.ttl             Klassen und Relationen (ssp:)
data/shapes.ttl               SHACL-Shapes
data/schema/*.schema.json     JSON-Schema (Draft 2020-12)
data/cq.yaml                  Competency Questions (SPARQL + erwartete Artikel)
data/source/luebben-hocr-index.json   Fundstellen bei Lübben (Seite, Zeile, Blatt) aus dem hOCR
build/                        erzeugt: graph.ttl, graph.jsonld, kg.json, search-index.json, embeddings.bin, manifest.json
```

### Provenienz

Jedes Deutungsfeld ist ein Objekt `{ "text": …, "provenienz": "quelle" | "ki-entwurf" | "geprüft", "geprueft_am"?: "YYYY-MM-DD", "hinweis"? }`;
Listen (`rollen`, `begriffe`) tragen `{ "ids": […], "provenienz": … }`, Rechtssätze, OCR-Hinweise und Querverweise je Eintrag
ein Feld `provenienz`. `status` des Artikels ist aggregiert (nur `geprüft`, wenn alle Felder `quelle` oder `geprüft` sind)
und wird vom Validator nachgerechnet. **`geprüft` setzt nur der Projektinhaber.** Ändert sich ein geprüftes Feld, verlangt
der Validator ein neues `geprueft_am`.

### Artikel

| Feld | Bedeutung |
|---|---|
| `id`, `buch`, `artikel` | Randzählung, wie Lübben sie druckt (= IDs der App) |
| `zitierform` | `Ldr. I 45`, `Lnr. 26`, `Ldr. Vorr.` |
| `titel_modern`, `beschreibung_modern` | juristisch formulierter Titel, 2–4 Sätze Beschreibung |
| `rollen`, `begriffe` | Verweise auf `data/concepts.jsonld` (`rolle:witwe`, `begriff:gewere`) |
| `querverweise[]` | `{ ziel, art: inhaltlich|parallel|ausdruecklich|gegensatz, grund, provenienz }` |
| `paragraphen[]` | siehe unten |

### Paragraph

| Feld | Bedeutung |
|---|---|
| `id`, `nr`, `zitierform` | `lr-i-45-s1`, 1, `Ldr. I 45 § 1` |
| `luebben` | `{ seite, zeile, bis_seite, bis_zeile, blatt, bild, methode }` – Zeile ohne Kolumnentitel; `bild` = Seite im Digitalisat |
| `kapitel_oldenburg` | Kapitelzahl der Oldenburger Hs., die Lübben vor dem Abschnitt druckt |
| `handschrift` | Seiten der Dresdner Hs. (geschätzt, wie bisher) |
| `text_ocr` | Lübben-OCR nach rein technischer Bereinigung (Fußnotenzeichen, Silbentrennung) |
| `text_original` | `text_ocr` + alle Hinweise `korrigiert`/`apparat` (der Validator rechnet das nach) |
| `ocr_hinweise[]` | `{ art, ocr, lesung, beleg_druck, hinweis, provenienz }` |
| `uebersetzung_frei` | freie Übertragung ins heutige Deutsch |
| `rechtssaetze[]` | atomare Normen, siehe unten |

`art` der OCR-Hinweise: `korrigiert` (eindeutiger Lesefehler, am Druckbild belegt), `unsicher` (nicht korrigiert, nur markiert),
`apparat` (Kapitelzahl, Blattangabe oder Fußnotentext, der ins OCR geraten ist – entfernt), `fussnote` (Lübbens Lesarten der Hs.,
Text unverändert), `zeichen` (z. B. OCR „ü“ = Druck „ů“).

### Rechtssatz

```json
{ "id": "lr-i-45-s1-r4", "typ": "Rechtssatz",
  "satz": "Nach dem Tod des Mannes muss der nächste ebenbürtige Schwertmage der Frau ihr Vormund sein, nicht der Schwertmage des Mannes.",
  "adressat": "rolle:schwertmage", "modalitaet": "muss", "handlung": "Vormund der Witwe sein …",
  "objekt": null, "objekt_rolle": "rolle:witwe",
  "bedingung": "nach dem Tod des Ehemanns; …", "ausnahme": "nicht der Schwertmage des Mannes",
  "wortlaut": "dor dat mot ir uoremunde sin ere neste euenbordighe swertmach, unde nicht eres mannes",
  "beleg": "lr-i-45 § 1", "begriffe": ["begriff:vormundschaft", "begriff:ebenbuertigkeit"], "provenienz": "ki-entwurf" }
```

`modalitaet`: `darf` (Erlaubnis), `muss` (Pflicht), `darf_nicht` (Verbot/Nicht-Können), `ist` (Stellung), `wird` (Rechtsfolge).
**`wortlaut` muss wörtlich in `text_original` des belegten § stehen** – sonst scheitert der Build.

### RDF

`build/graph.ttl` enthält zusätzlich abgeleitete Tripel: `ssp:teilVon` (§ → Artikel), `ssp:belegtIn` (Rechtssatz → §),
`ssp:betrifftRolle`/`ssp:betrifftBegriff`, `ssp:verweistAuf`, Typen der Hilfsknoten (`ssp:Feld`, `ssp:Fundstelle` …).
Beispiel-SPARQL siehe `data/cq.yaml`.

### Suchindex (`build/search-index.json`, `build/embeddings.bin`)

Ein Chunk je § und je Rechtssatz: `{ id, typ, sectionId, articleId, zitierform, text, tags, roles, modalitaet, lex }`.
`text` wird mit `passage: ` eingebettet (Fragen mit `query: `), Modell und Quantisierung stehen in `manifest.json → embedding`;
die Fragen-Seite nutzt **dasselbe** Modell. `embeddings.bin` = Int8 (`round(v·127)`), Zeile für Zeile in Chunk-Reihenfolge.

---

## Kuration der Handschriften-Markierungen (`data/kuration/<artikel-id>.json`)

W3C-Web-Annotation-Seite (`"type": "AnnotationPage"`). Automatisch erzeugte Markierungen (aus `line-regions.json` +
`textRegions` + Satzzuordnung) bleiben unverändert; die Datei überschreibt sie **je Paragraph**:

```json
{
  "@context": ["http://www.w3.org/ns/anno.jsonld", { "ssl": "…/ontology#", … }],
  "type": "AnnotationPage", "artikel": "lr-i-1",
  "paragraphen": {
    "lr-i-1-s1": { "kuratiert": true,
                   "seiten": { "werte": [15], "status": "bestätigt", "bearbeiter": "…", "datum": "2026-11-28" },
                   "textRegions": [
                     { "pageNumber": 15, "line": 7, "from": 0, "to": 42 },
                     { "pageNumber": 15, "line": 8, "from": 42, "to": 84 }
                   ] }
  },
  "items": [{
    "id": "auto:lr-i-1-s1:p15:s1:1", "type": "Annotation", "motivation": "identifying",
    "target": { "type": "SpecificResource",
                "source": { "id": "https://iiif.slub-dresden.de/iiif/2/272362328/canvas/PHYS_0015", "type": "Canvas" },
                "selector": { "type": "FragmentSelector", "conformsTo": "http://www.w3.org/TR/media-frags/", "value": "xywh=534,182,336,25" } },
    "bild": { "id": "<IIIF-Image-Service>", "width": 1000, "height": 1317 },
    "artikel": "lr-i-1", "paragraph": "lr-i-1-s1", "seite": 15, "satz": 1, "satzText": "Dem Papst ist das geistliche …",
    "provenienz": "kuratiert", "basiertAuf": "auto:lr-i-1-s1:p15:s1:1",
    "creator": { "type": "Person", "name": "…" }, "modified": "…"
  }]
}
```

- Koordinaten in Pixeln der Bildressource in voller Auflösung (`info.json` width/height; bei der SLUB = Canvas-Maße).
- `kuratiert: true` → `items` enthält die **vollständige** Markierungsmenge des Paragraphen (unveränderte mit
  `provenienz: "automatisch"`); ohne Eintrag gelten die automatischen Markierungen.
- `satz` = Index der Satzzuordnung Übertragung ↔ Original (`js/components/sentences.js`), `satzText` dient als Kontrolle.
- `provenienz`: `automatisch` (Claude) → `kuratiert` (manuell) → `bestätigt`.
- `textRegions` ist optional und überschreibt nur die automatische Zeichen-/Zeilenzuordnung des angegebenen
  Paragraphen. Jeder Eintrag `{ pageNumber, line, from, to }` verweist auf eine erkannte Zeile und einen
  exklusiven Zeichenbereich in `plainText`. Die Grenzen werden im lokalen Kurationseditor graphemweise bewegt;
  sie müssen geordnet, überlappungsfrei und innerhalb des Editionstextes liegen. Diese visuelle Zuordnung ist
  keine diplomatische Transkription der Dresdner Handschrift.
- `build-data.mjs` übernimmt kuratierte Paragraphen als `transcriptions[].curation = { status, marks: [{ page, satz, rect }] }`
  (rect in Seitenanteilen), `textRegions` als `transcriptions[].textRegions` mit
  `textRegionsStatus: "kuratiert"` und bestätigte/korrigierte Seiten als `pages`/`pageMapping`.
