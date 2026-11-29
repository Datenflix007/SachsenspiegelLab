# Fragen-Seite: vom Sachsenspiegel-Chat zum mediävistisch-rechtshistorischen Assistenten

Branch: `feature/fragen-mediaevistik` · Reihenfolge: A/B → C/E → D → F → G

## A. Lesbarkeit der Antwort
- [x] Nach der Antwort nicht ans Seitenende scrollen; die Antwort ist von Anfang an lesbar
- [x] Belege (Quellenangaben) standardmäßig eingeklappt
- [x] Aufbau (große Modelle): 1. fachliche Antwort mit Kontext, 2. „Am Text“, 3. „Erläuterung“, 4. „Einordnung“
- [ ] Wirkung mit gemma3:12b evaluieren (`node scripts/kg/eval.mjs --llm gemma3:12b`)
- [ ] Vergleichsfragen dürfen nicht an einem Artikel hängen bleiben (Beispiel „Vergleiche Landrecht und Lehnrecht“: nur Ldr. I 14 § 1)

## B. Gesellschaftliche Ordnung / soziale Stellung
- [x] knowledge.md: fünf Dimensionen, Gruppen im Vergleich, Grenzen der Heerschildordnung
- [x] Kontextseite: Tabelle „Verleihung und Gegenleistung“ in die Heerschild-Abbildung integriert (schon auf main)
- [ ] Im Graphen: Gruppe × Dimension (Heerschild, Freiheit, Gericht, Besitz, Bindung, Wergeld) als abfragbare Relationen
- [ ] Fragen-Seite: bei Fragen zu Stand und Schichtung die passende Abbildung der Kontextseite verlinken

## C. Dreistufige Antwortsuche
- [ ] Stufe 1 Sachsenspiegel, Stufe 2 knowledge.md, Stufe 3 externe Nachschlagewerke; nächste Stufe nur bei Bedarf
- [ ] Herkunft jeder Aussage sichtbar; eigene Zitierform für Externes (Titel, Link, Abrufdatum), `js/kg/cite.js` erweitern

## D. Externe Quellen
- [ ] Wikipedia über die MediaWiki-API (CC BY-SA: Quelle und Lizenz nennen)
- [ ] Grimm, Mittelniederdeutsches Wörterbuch, DRW: Schnittstelle, CORS und Nutzungsbedingungen prüfen
- [ ] LexMA und HRG sind lizenzpflichtig: nicht crawlen, nur verlinken oder selbst exzerpierte Auszüge zitieren
- [ ] Ohne CORS: versionierter Zwischenspeicher im Repo (GitHub Pages hat keinen Server)
- [ ] Schalter „externe Quellen“ (Suchwörter verlassen den Rechner)

## E. Frage zerlegen
- [ ] Frage → Entitäten (Rollen, Begriffe, Orte, Zeiten) und Relationen; anzeigen und korrigierbar machen
- [ ] Alt- und niederdeutsche Wörter erkennen und nachschlagen

## F. Suchgraph
- [ ] Baut sich während der Suche auf, minimiert sich zu einem Symbol an der Antwort, wieder aufklappbar
- [ ] Weg Frage → Entität → Beleg → Aussage, geschichtswissenschaftlich beschriftet (Quelle, Überlieferung, Edition, Norm, Begriff, Forschungsdeutung, Nachschlagewerk)
- [ ] Trace im Chatverlauf speichern; Tastatur und Textalternative

## G. Weitere Quellentexte (langfristig)
- [ ] Goldene Bulle 1356 (Zeumer 1908), Confoederatio 1220, Statutum 1231/32, Mainzer Landfriede 1235
- [ ] Schwabenspiegel, Deutschenspiegel, Magdeburger Recht, Mühlhäuser Reichsrechtsbuch
- [ ] Datenmodell für mehrere Werke (Zitierform, IDs, Filter nach Werk)
