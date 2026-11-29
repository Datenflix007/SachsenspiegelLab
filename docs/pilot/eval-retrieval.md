# Evaluation: Retrieval

```json
{
  "modell": null,
  "embedding": "Xenova/multilingual-e5-small",
  "fragen": 114,
  "retrieval": {
    "recallMittel": 0.902,
    "ersterTrefferAufRang1": 89,
    "ohneTreffer": [
      "cq-25",
      "cq-41",
      "cq-48",
      "cq-69",
      "cq-100",
      "cq-102",
      "cq-108"
    ]
  }
}
```

## cq-01: Wer ist Vormund einer Witwe?

Erkannte Konzepte: rolle:witwe, rolle:vormund  
Belege: Ldr. I 23 § 2 · Ldr. I 41 § 1 · Wissen: Witwe und Dreißigster (wissen) · Wissen: Munt und Vormundschaft (wissen) · Ldr. I 20 § 3 (Grundlage des Hintergrundwissens) · Ldr. III 38 § 3 (Grundlage des Hintergrundwissens) · Ldr. I 44 § 1 · Begriff: Witwe (begriff) · Begriff: Vormund (begriff) · Begriff: Rechter (natürlicher) Vormund (begriff) · Begriff: Kind / Minderjähriger (begriff) · Begriff: Vormundschaft (begriff)  
Erwartet: lr-i-23, lr-i-45 · Treffer: 0.5

## cq-02: Wer ist Vormund einer Ehefrau?

Erkannte Konzepte: rolle:ehefrau, rolle:vormund  
Belege: Ldr. I 45 § 1 · Ldr. III 45 § 3 · Wissen: Munt und Vormundschaft (wissen) · Ldr. I 23 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 31 § 1 (Grundlage des Hintergrundwissens) · Ldr. I 42 § 2 · Ldr. I 47 § 1 · Begriff: Ehefrau (begriff) · Begriff: Vormund (begriff) · Begriff: Ehemann (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Ebenbürtigkeit (begriff)  
Erwartet: lr-i-42, lr-i-45, lr-iii-45 · Treffer: 1

## cq-03: Was darf eine Ehefrau ohne Zustimmung ihres Mannes nicht tun?

Erkannte Konzepte: rolle:mann, rolle:ehefrau, begriff:nachbarrecht  
Belege: Lnr. 31 § 1 · Ldr. I 21 § 1 · Ldr. I 25 § 4 · Ldr. I 45 § 2 · Ldr. I 20 § 1 · Ldr. I 34 § 1 · Ldr. I 21 § 2 (querverweis von Lnr. 31) · Begriff: Mann (begriff) · Begriff: Ehefrau (begriff) · Begriff: Nachbarrecht (begriff) · Begriff: Leibzucht (begriff) · Begriff: Gedinge (Anwartschaftslehen) (begriff) · Begriff: Zeugenbeweis (Gerichtszeugnis) (begriff)  
Erwartet: lr-i-31, lr-i-45, lr-iii-38, lr-iii-74 · Treffer: 0.25

## cq-04: Darf eine unverheiratete Frau ihr Eigen ohne Erlaubnis ihres Vormunds verkaufen?

Erkannte Konzepte: rolle:frau, rolle:unverheiratete-frau, rolle:vormund, begriff:eigen, begriff:verfuegung, rolle:veraeusserer, begriff:kauf  
Belege: Ldr. I 45 § 2 · Ldr. I 34 § 1 · Wissen: Munt und Vormundschaft (wissen) · Ldr. I 23 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 31 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 44 § 1 · Begriff: Frau (begriff) · Begriff: Unverheiratete Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Eigen (begriff) · Begriff: Verfügung über Gut (begriff) · Begriff: Veräußerer (Verkäufer) (begriff)  
Erwartet: lr-i-45 · Treffer: 1

## cq-05: Wann braucht eine unverheiratete Frau doch die Erlaubnis ihres Vormunds, um ihr Eigen zu verkaufen?

Erkannte Konzepte: rolle:frau, rolle:unverheiratete-frau, rolle:vormund, begriff:eigen, begriff:verfuegung, rolle:veraeusserer, begriff:kauf  
Belege: Ldr. I 45 § 2 · Ldr. I 34 § 1 · Wissen: Munt und Vormundschaft (wissen) · Ldr. I 23 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 31 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 44 § 1 · Begriff: Frau (begriff) · Begriff: Unverheiratete Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Eigen (begriff) · Begriff: Verfügung über Gut (begriff) · Begriff: Veräußerer (Verkäufer) (begriff)  
Erwartet: lr-i-45 · Treffer: 1

## cq-06: Was kann eine Jungfrau oder Witwe tun, wenn ihr Vormund sie aus ihrem Gut verdrängt?

Erkannte Konzepte: rolle:maget, rolle:witwe, rolle:vormund, begriff:nachbarrecht  
Belege: Ldr. I 41 § 1 · Ldr. I 44 § 1 · Wissen: Witwe und Dreißigster (wissen) · Wissen: Munt und Vormundschaft (wissen) · Ldr. I 20 § 3 (Grundlage des Hintergrundwissens) · Ldr. III 38 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 45 § 2 · Ldr. I 46 § 1 · Begriff: Jungfrau (Maget) (begriff) · Begriff: Witwe (begriff) · Begriff: Vormund (begriff) · Begriff: Nachbarrecht (begriff) · Begriff: Klage (begriff) · Begriff: Eigen (begriff) · Begriff: Lehen (begriff) · Begriff: Leibzucht (begriff)  
Erwartet: lr-i-41 · Treffer: 1

## cq-07: Was geschieht mit einem Vormund, der nach dreimaliger Ladung nicht vor Gericht erscheint?

Erkannte Konzepte: rolle:vormund, begriff:ladung  
Belege: Ldr. I 41 § 1 · Ldr. I 63 § 5 · Wissen: Munt und Vormundschaft (wissen) · Ldr. I 23 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 31 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 67 § 2 · Begriff: Vormund (begriff) · Begriff: Ladung vor Gericht (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Klage (begriff) · Begriff: Eigen (begriff) · Begriff: Lehen (begriff)  
Erwartet: lr-i-41 · Treffer: 1

## cq-08: Wann wird der Richter selbst Vormund einer Frau?

Erkannte Konzepte: rolle:frau, rolle:vormund, rolle:richter  
Belege: Ldr. I 41 § 1 · Ldr. I 43 § 1 · Wissen: Munt und Vormundschaft (wissen) · Ldr. I 23 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 31 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 44 § 1 · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Richter (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Klage (begriff)  
Erwartet: lr-i-41 · Treffer: 1

## cq-09: Wann darf oder muss der Richter einer Frau einen Vormund geben?

Erkannte Konzepte: rolle:frau, rolle:vormund, rolle:richter  
Belege: Ldr. I 43 § 1 · Ldr. I 41 § 1 · Wissen: Munt und Vormundschaft (wissen) · Ldr. I 23 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 31 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 44 § 1 · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Richter (begriff) · Begriff: Notklage (begriff) · Begriff: Handhafte Tat (begriff)  
Erwartet: lr-i-43, lr-i-44 · Treffer: 1

## cq-10: Wer kann Vormund einer Frau sein, wenn die Klage zum Zweikampf führt?

Erkannte Konzepte: rolle:frau, rolle:vormund, begriff:klage, rolle:klaeger  
Belege: Ldr. I 43 § 1 · Ldr. I 48 § 2 · Wissen: Munt und Vormundschaft (wissen) · Ldr. I 23 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 31 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 46 § 1 · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Klage (begriff) · Begriff: Kläger (begriff) · Begriff: Richter (begriff) · Begriff: Notklage (begriff) · Begriff: Handhafte Tat (begriff)  
Erwartet: lr-i-43 · Treffer: 1

## cq-11: Müssen Frauen vor Gericht einen Vormund haben?

Erkannte Konzepte: rolle:frau, rolle:vormund  
Belege: Ldr. I 46 § 1 · Ldr. I 47 § 1 · Wissen: Munt und Vormundschaft (wissen) · Ldr. I 23 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 31 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 41 § 1 · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Klage (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Eid (begriff)  
Erwartet: lr-i-46 · Treffer: 1

## cq-12: Wer leistet den Eid, wenn eine Frau vor Gericht schwören muss?

Erkannte Konzepte: rolle:frau, begriff:eid  
Belege: Ldr. I 47 § 1 · Ldr. III 88 § 3 · Ldr. II 11 § 1 · Ldr. III 88 § 4 · Lnr. 65 § 11 · Lnr. 66 § 2 · Ldr. I 43 § 1 (querverweis von Ldr. I 47) · Ldr. I 66 § 1 (querverweis von Ldr. III 88) · Lnr. 75 § 3 (gleiche Rolle) · Begriff: Frau (begriff) · Begriff: Eid (begriff) · Begriff: Vormund (begriff) · Begriff: Rechter (natürlicher) Vormund (begriff)  
Erwartet: lr-i-47 · Treffer: 1

## cq-13: Wie lange dauert die Vormundschaft eines vom Gericht bestellten Vormunds?

Erkannte Konzepte: rolle:vormund, rolle:gerichtlicher-vormund, begriff:vormundschaft  
Belege: Ldr. I 47 § 2 · Ldr. I 44 § 1 · Wissen: Munt und Vormundschaft (wissen) · Ldr. I 23 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 31 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 47 § 1 · Begriff: Vormund (begriff) · Begriff: Vom Gericht bestellter Vormund (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Frau (begriff) · Begriff: Gewähr (Gewährschaft) (begriff) · Begriff: Richter (begriff) · Begriff: Unverheiratete Frau (begriff)  
Erwartet: lr-i-47 · Treffer: 1

## cq-14: Wer muss für eine Frau die Gewähr geloben und leisten?

Erkannte Konzepte: rolle:frau, begriff:gewaehrschaft  
Belege: Ldr. I 47 § 1 · Ldr. I 47 § 2 · Ldr. II 15 § 1 · Lnr. 75 § 3 · Ldr. II 15 § 2 · Lnr. 33 § 2 · Ldr. I 43 § 1 (querverweis von Ldr. I 47) · Lnr. 56 § 5 (gleiche Rolle) · Begriff: Frau (begriff) · Begriff: Gewähr (Gewährschaft) (begriff) · Begriff: Eid (begriff) · Begriff: Vormund (begriff) · Begriff: Rechter (natürlicher) Vormund (begriff)  
Erwartet: lr-i-47 · Treffer: 1

## cq-15: Ab welchem Alter ist ein Mann mündig?

Erkannte Konzepte: rolle:mann, begriff:muendigkeit  
Belege: Ldr. I 42 § 1 · Ldr. II 65 § 1 · Wissen: Erbfähigkeit und Alter: keine Grenze von 14 Jahren (wissen) · Ldr. I 33 § 1 (Grundlage des Hintergrundwissens) · Lnr. 26 § 3 · Wissen: Mündigkeit: Jahre und Tage (wissen) · Begriff: Mann (begriff) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Klage (begriff) · Begriff: Buße und Wergeld (begriff) · Begriff: Kind / Minderjähriger (begriff) · Begriff: Leibes- und Lebensstrafe (begriff)  
Erwartet: lr-i-42 · Treffer: 1

## cq-16: Verliert ein alter Mann Buße oder Wergeld, wenn er einen Vormund nimmt?

Erkannte Konzepte: rolle:mann, rolle:vormund, begriff:muendigkeit, begriff:busse-wergeld  
Belege: Ldr. I 42 § 1 · Ldr. II 65 § 1 · Wissen: Wergeld, Buße und Gewette (wissen) · Wissen: Erbfähigkeit und Alter: keine Grenze von 14 Jahren (wissen) · Ldr. I 53 § 1 (Grundlage des Hintergrundwissens) · Ldr. I 65 § 3 (Grundlage des Hintergrundwissens) · Ldr. I 42 § 2 · Begriff: Mann (begriff) · Begriff: Vormund (begriff) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Buße und Wergeld (begriff) · Begriff: Vormundschaft (begriff)  
Erwartet: lr-i-42 · Treffer: 1

## cq-17: Woran erkennt man, ob jemand mündig ist, wenn sein Alter unbekannt ist?

Erkannte Konzepte: begriff:muendigkeit  
Belege: Ldr. I 42 § 1 · Ldr. I 23 § 1 · Wissen: Erbfähigkeit und Alter: keine Grenze von 14 Jahren (wissen) · Ldr. I 33 § 1 (Grundlage des Hintergrundwissens) · Lnr. 26 § 3 · Wissen: Mündigkeit: Jahre und Tage (wissen) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Mann (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Klage (begriff) · Begriff: Buße und Wergeld (begriff) · Begriff: Schwertmage (begriff)  
Erwartet: lr-i-42 · Treffer: 1

## cq-18: Wer hat die Gewere am Gut der Ehefrau?

Erkannte Konzepte: rolle:ehefrau, begriff:gewere, rolle:gewaehrsmann  
Belege: Ldr. I 31 § 1 · Ldr. I 45 § 2 · Ldr. I 20 § 4 · Ldr. I 31 § 2 · Ldr. I 20 § 6 · Ldr. I 20 § 7 · Ldr. I 45 § 1 (querverweis von Ldr. I 31) · Begriff: Ehefrau (begriff) · Begriff: Gewere (begriff) · Begriff: Gewährsmann (begriff) · Begriff: Ehemann (begriff) · Begriff: Fahrende Habe (begriff) · Begriff: Gerade (begriff)  
Erwartet: lr-i-31 · Treffer: 1

## cq-19: Was vererbt eine Frau, die vor ihrem Mann stirbt?

Erkannte Konzepte: rolle:mann, rolle:frau, rolle:ehemann, rolle:ehefrau  
Belege: Ldr. I 31 § 1 · Ldr. III 38 § 3 · Ldr. I 27 § 1 · Ldr. I 11 § 1 · Ldr. II 21 § 3 · Ldr. I 20 § 7 · Ldr. I 45 § 1 (querverweis von Ldr. I 31) · Ldr. I 44 § 1 (querverweis von Ldr. I 31) · Begriff: Mann (begriff) · Begriff: Frau (begriff) · Begriff: Ehemann (begriff) · Begriff: Ehefrau (begriff) · Begriff: Gewere (begriff)  
Erwartet: lr-i-20, lr-i-31 · Treffer: 1

## cq-20: In welches Recht fällt eine Witwe nach dem Tod ihres Mannes zurück?

Erkannte Konzepte: rolle:mann, rolle:witwe  
Belege: Ldr. III 76 § 3 · Ldr. I 45 § 1 · Wissen: Witwe und Dreißigster (wissen) · Ldr. III 38 § 3 (Grundlage des Hintergrundwissens) · Ldr. I 20 § 3 · Ldr. I 20 § 2 · Ldr. I 20 § 7 · Ldr. I 27 § 1 · Ldr. I 20 § 4 (querverweis von Ldr. III 76) · Begriff: Mann (begriff) · Begriff: Witwe (begriff) · Begriff: Ehemann (begriff) · Begriff: Ackerbau auf fremdem Land (begriff) · Begriff: Verdientes Gut (begriff)  
Erwartet: lr-i-45 · Treffer: 1

## cq-21: Welche Gerichte müssen die Pfleghaften besuchen?

Erkannte Konzepte: rolle:pfleghafter  
Belege: Ldr. I 2 § 3 · Ldr. I 2 § 2 · Wissen: Pfleghafte und Biergelden (wissen) · Ldr. III 45 § 4 (Grundlage des Hintergrundwissens) · Ldr. III 80 § 1 (Grundlage des Hintergrundwissens) · Ldr. I 2 § 1 · Ldr. I 2 § 4 · Wissen: Drei Gruppen von Freien (wissen) · Ldr. III 64 § 8 (gleiche Rolle) · Begriff: Pfleghafter (begriff) · Begriff: Gerichtspflicht (Dingpflicht) (begriff) · Begriff: Eigen (begriff) · Begriff: Fronbote (begriff) · Begriff: Schöffenbarfreier (begriff) · Begriff: Ungericht (Straftat) (begriff)  
Erwartet: lr-i-2 · Treffer: 1

## cq-22: Was muss der Bauermeister im Gericht anzeigen?

Erkannte Konzepte: rolle:bauermeister, begriff:ruege  
Belege: Ldr. I 2 § 4 · Ldr. III 91 § 1 · Wissen: Bauermeister (wissen) · Ldr. I 68 § 2 (Grundlage des Hintergrundwissens) · Ldr. II 13 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 13 § 2 · Ldr. III 64 § 11 · Begriff: Bauermeister (begriff) · Begriff: Rüge (Anzeige von Vergehen) (begriff) · Begriff: Landsasse (begriff) · Begriff: Gerichtspflicht (Dingpflicht) (begriff) · Begriff: Ungericht (Straftat) (begriff) · Begriff: Wirt (Hauswirt) (begriff) · Begriff: Bauer (begriff)  
Erwartet: lr-i-2 · Treffer: 1

## cq-23: Wer hat den ersten Heerschild?

Erkannte Konzepte: begriff:heerschild  
Belege: Lnr. 1 § 1 · Ldr. I 3 § 2 · Wissen: Heerschildordnung (wissen) · Lnr. 21 § 1 (Grundlage des Hintergrundwissens) · Lnr. 54 § 2 (Grundlage des Hintergrundwissens) · Lnr. 2 § 5 · Lnr. 69 § 1 · Lnr. 2 § 6 · Begriff: Heerschild (begriff) · Begriff: König (begriff) · Begriff: Laienfürst (begriff) · Begriff: Geistliche (Bischöfe, Äbte, Äbtissinnen) (begriff) · Begriff: Freier Herr (begriff) · Begriff: Schöffenbarfreier (begriff) · Begriff: Sohn (begriff) · Begriff: Ebenbürtigkeit (begriff)  
Erwartet: lehnrecht-1, lehnrecht-69, lr-i-3 · Treffer: 1

## cq-24: Wem hat Gott das weltliche Schwert gegeben?

Erkannte Konzepte: begriff:waffen  
Belege: Ldr. I 1 § 1 · Ldr. III 63 § 1 · Wissen: Vorrede: Gott und Recht (wissen) · Ldr. III 44 § 1 (Grundlage des Hintergrundwissens) · Wissen: Zwei Schwerter (wissen) · Lnr. 69 § 12 · Lnr. 67 § 1 · Begriff: Waffen (begriff) · Begriff: Papst (begriff) · Begriff: Zwei-Schwerter-Lehre (begriff) · Begriff: Kaiser (begriff) · Begriff: Geistliche (Bischöfe, Äbte, Äbtissinnen) (begriff) · Begriff: Richter (begriff)  
Erwartet: lr-i-1, lr-iii-44 · Treffer: 1

## cq-25: Wer erbt zuerst, wenn mehrere Verwandte vorhanden sind?

Erkannte Konzepte: –  
Belege: Lnr. 49 § 2 · Wissen: Erbrecht und Sippe (wissen) · Wissen: Nicht vorhandene Artikel (wissen) · Ldr. III 46 § 2 · Ldr. I 22 § 5 · Ldr. I 9 § 2 · Ldr. III 76 § 1 · Lnr. 65 § 4 (querverweis von Lnr. 49) · Begriff: Lehnsmann (Mann) (begriff) · Begriff: Gedinge (Anwartschaftslehen) (begriff) · Begriff: Belehnung (begriff) · Begriff: Kläger (begriff) · Begriff: Körperverletzung (begriff) · Begriff: Klage (begriff) · Begriff: Schwertmage (begriff) · Begriff: Heergewäte (begriff)  
Erwartet: lr-i-3 · Treffer: 0

## cq-26: Welche Regeln gelten für Frauen (einschließlich Ehefrauen, Witwen und Jungfrauen)?

Erkannte Konzepte: rolle:frau, rolle:ehefrau, rolle:maget, rolle:witwe  
Belege: Ldr. I 45 § 2 · Ldr. I 45 § 1 · Wissen: Geltung bis in die Neuzeit (wissen) · Wissen: Witwe und Dreißigster (wissen) · Ldr. I 41 § 1 · Ldr. I 46 § 1 · Ldr. I 44 § 1 · Ldr. III 45 § 2 · Begriff: Frau (begriff) · Begriff: Ehefrau (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Witwe (begriff) · Begriff: Verfügung über Gut (begriff) · Begriff: Gewere (begriff)  
Erwartet: lehnrecht-31, lehnrecht-34, lehnrecht-56, lehnrecht-75, lr-i-11, lr-i-17, lr-i-20, lr-i-21, lr-i-22, lr-i-24, lr-i-25, lr-i-27, lr-i-31, lr-i-32, lr-i-33, lr-i-41, lr-i-45, lr-i-46, lr-i-47, lr-i-5, lr-i-51, lr-i-52, lr-ii-21, lr-ii-23, lr-ii-63, lr-ii-64, lr-iii-3, lr-iii-38, lr-iii-45, lr-iii-74, lr-iii-75, lr-iii-76 · Treffer: 0.125

## cq-27: Welche Artikel verweisen auf Ldr. I 45?

Erkannte Konzepte: –  
Belege: Ldr. I 45 § 1 · Ldr. I 45 § 2 · Wissen: Nicht vorhandene Artikel (wissen) · Lnr. 40 § 1 · Lnr. 45 § 4 · Ldr. I 31 § 1 (querverweis von Ldr. I 45) · Ldr. I 43 § 1 (querverweis von Ldr. I 45) · Begriff: Ehemann (begriff) · Begriff: Ehefrau (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Ebenbürtigkeit (begriff) · Begriff: Recht der Geburt (Stand) (begriff)  
Erwartet: lr-i-23, lr-i-31, lr-i-41, lr-i-42 · Treffer: 0.25

## cq-28: Darf eine Witwe wieder heiraten?

Erkannte Konzepte: rolle:witwe, begriff:ehe  
Belege: Ldr. II 23 § 1 · Ldr. I 31 § 2 · Wissen: Witwe und Dreißigster (wissen) · Ldr. I 20 § 2 (Grundlage des Hintergrundwissens) · Ldr. III 38 § 3 (Grundlage des Hintergrundwissens) · Ldr. II 33 § 1 · Ldr. I 41 § 1 · Begriff: Witwe (begriff) · Begriff: Ehe (begriff) · Begriff: Mann (begriff) · Begriff: Frau (begriff) · Begriff: Eheliche Geburt (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Ehemann (begriff) · Begriff: Gewere (begriff)  
Erwartet: (keine Aussage) · Treffer: –

## cq-29: Welche Strafe steht auf Diebstahl?

Erkannte Konzepte: begriff:diebstahl  
Belege: Ldr. II 13 § 1 · Ldr. II 13 § 6 · Wissen: Strafen (wissen) · Wissen: Häufigkeit von Strafen: keine Zahlen (wissen) · Ldr. II 28 § 3 (Grundlage des Hintergrundwissens) · Ldr. II 39 § 1 (Grundlage des Hintergrundwissens) · Ldr. II 13 § 2 · Ldr. II 13 § 3 · Ldr. II 13 § 8 · Ldr. II 13 § 4 · Ldr. II 14 § 1 (querverweis von Ldr. II 13) · Begriff: Diebstahl (begriff) · Begriff: Täter (Verbrecher) (begriff) · Begriff: Leibes- und Lebensstrafe (begriff) · Begriff: Bauermeister (begriff) · Begriff: Rechtlosigkeit (begriff)  
Erwartet: lr-ii-13 · Treffer: 1

## cq-30: Was darf ein Mann seiner Frau als Morgengabe geben?

Erkannte Konzepte: rolle:mann, rolle:frau, rolle:ehemann, rolle:ehefrau, begriff:morgengabe  
Belege: Ldr. I 20 § 8 · Ldr. I 20 § 1 · Wissen: Gerade, Heergewäte, Musteil und Morgengabe (wissen) · Ldr. I 22 § 4 (Grundlage des Hintergrundwissens) · Ldr. I 24 § 1 (Grundlage des Hintergrundwissens) · Ldr. I 20 § 9 · Ldr. III 38 § 3 · Ldr. I 20 § 4 · Ldr. I 20 § 6 · Ldr. I 21 § 1 (querverweis von Ldr. I 20) · Begriff: Mann (begriff) · Begriff: Frau (begriff) · Begriff: Ehemann (begriff) · Begriff: Ehefrau (begriff)  
Erwartet: lr-i-20 · Treffer: 1

## cq-31: Wie lange dauert der Mutterschutz?

Erkannte Konzepte: –  
Belege: Ldr. I 47 § 2 · Ldr. III 75 § 3 · Wissen: Heerschildordnung (wissen) · Lnr. 68 § 13 · Ldr. III 63 § 3 · Ldr. I 62 § 9 · Ldr. I 43 § 1 (querverweis von Ldr. I 47) · Ldr. I 21 § 1 (querverweis von Ldr. III 75) · Begriff: Vom Gericht bestellter Vormund (begriff) · Begriff: Frau (begriff) · Begriff: Gewähr (Gewährschaft) (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Richter (begriff) · Begriff: Lehen (begriff) · Begriff: Lehnsmann (Mann) (begriff) · Begriff: Lehnsgericht (begriff)  
Erwartet: (keine Aussage) · Treffer: –

## cq-32: Was regelt der Sachsenspiegel zum Buchdruck?

Erkannte Konzepte: –  
Belege: Wissen: Aufbau: Landrecht und Lehnrecht (wissen) · Wissen: Kurfürsten: Sachsenspiegel und Goldene Bulle im Vergleich (wissen) · Ldr. I 61 § 4 · Ldr. I 18 § 3 · Ldr. III 70 § 1 · Ldr. I 18 § 1 · Begriff: Klage (begriff) · Begriff: Vorsprecher (begriff) · Begriff: Bürgschaft und Gelöbnis (begriff) · Begriff: Gewette (begriff) · Begriff: Buße und Wergeld (begriff) · Begriff: Sachse (begriff) · Begriff: Urteilsschelte (begriff) · Begriff: Gerichtlicher Zweikampf (begriff)  
Erwartet: (keine Aussage) · Treffer: –

## cq-33: Was darf ein Mann von ritterlicher Art seiner Frau als Morgengabe geben?

Erkannte Konzepte: rolle:mann, rolle:frau, rolle:ehemann, rolle:ehefrau, rolle:ritterbuertiger, begriff:morgengabe  
Belege: Ldr. I 20 § 8 · Ldr. I 20 § 1 · Wissen: Gerade, Heergewäte, Musteil und Morgengabe (wissen) · Ldr. I 22 § 4 (Grundlage des Hintergrundwissens) · Ldr. I 24 § 1 (Grundlage des Hintergrundwissens) · Ldr. I 20 § 4 · Ldr. I 20 § 9 · Ldr. II 21 § 1 · Ldr. I 20 § 6 · Begriff: Mann (begriff) · Begriff: Frau (begriff) · Begriff: Ehemann (begriff) · Begriff: Ehefrau (begriff) · Begriff: Mann von ritterlicher Art (begriff)  
Erwartet: lr-i-20 · Treffer: 1

## cq-34: Wer erbt, wenn ein Mann ohne Kinder stirbt und sein Vater schon tot ist?

Erkannte Konzepte: rolle:mann, rolle:vater  
Belege: Ldr. I 17 § 1 · Ldr. I 11 § 1 · Ldr. I 52 § 1 · Ldr. III 72 § 1 · Ldr. III 10 § 1 · Wissen: Erbrecht und Sippe (wissen) · Ldr. I 5 § 1 (querverweis von Ldr. I 17) · Begriff: Mann (begriff) · Begriff: Vater (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Mutter (begriff) · Begriff: Sohn (begriff) · Begriff: Erbe (begriff)  
Erwartet: lr-i-17 · Treffer: 1

## cq-35: Welche Rechte behielten die Sachsen gegen den Willen Karls?

Erkannte Konzepte: rolle:sachse  
Belege: Ldr. I 18 § 1 · Ldr. I 18 § 3 · Wissen: Entstehung des Sachsenspiegels (wissen) · Wissen: Sprache des Sachsenspiegels (wissen) · Ldr. I 18 § 2 · Ldr. Vorr. § 3 · Ldr. III 62 § 2 · Ldr. III 70 § 2 · Ldr. I 19 § 2 (querverweis von Ldr. I 18) · Begriff: Sachse (begriff) · Begriff: Urteilsschelte (begriff) · Begriff: Gerichtlicher Zweikampf (begriff) · Begriff: Unschuldseid (begriff)  
Erwartet: lr-i-18 · Treffer: 1

## cq-36: Können Schwaben von der weiblichen Seite erben?

Erkannte Konzepte: rolle:erbe, begriff:erbe, rolle:schwabe  
Belege: Ldr. I 17 § 2 · Ldr. I 27 § 1 · Wissen: Deutschenspiegel und Schwabenspiegel (wissen) · Ldr. I 19 § 1 · Wissen: Sachsen, Thüringer und Schwaben (wissen) · Ldr. I 29 § 1 · Ldr. I 19 § 2 · Ldr. I 3 § 2 (querverweis von Ldr. I 17) · Begriff: Erbe (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Schwabe (begriff) · Begriff: Frau (begriff) · Begriff: Gerade (begriff) · Begriff: Sippe (Verwandtschaftsgrade) (begriff) · Begriff: Heergewäte (begriff)  
Erwartet: lr-i-17 · Treffer: 1

## cq-37: Was muss ein Vater seinen Kindern nach dem Tod der Mutter herausgeben?

Erkannte Konzepte: rolle:vater, rolle:mutter  
Belege: Ldr. I 11 § 1 · Ldr. I 17 § 1 · Ldr. I 25 § 5 · Ldr. I 33 § 1 · Ldr. I 13 § 1 · Begriff: Vater (begriff) · Begriff: Mutter (begriff) · Begriff: Kind / Minderjähriger (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Ehefrau (begriff)  
Erwartet: lr-i-11 · Treffer: 1

## cq-38: Muss ein Bruder den Schaden mittragen, wenn sein Bruder das gemeinsame Gut verspielt?

Erkannte Konzepte: rolle:bruder, begriff:gemeinschaftsgut  
Belege: Ldr. I 12 § 1 · Lnr. 32 § 2 · Lnr. 32 § 3 · Lnr. 8 § 1 · Ldr. III 76 § 2 · Lnr. 32 § 1 · Ldr. I 13 § 1 (querverweis von Ldr. I 12) · Begriff: Bruder (begriff) · Begriff: Gemeinsames Gut (begriff) · Begriff: Ehemann (begriff) · Begriff: Kind / Minderjähriger (begriff) · Begriff: Gesamthandslehen (begriff) · Begriff: Lehnserbrecht (begriff) · Begriff: Lehnsmann (Mann) (begriff)  
Erwartet: lr-i-12 · Treffer: 1

## cq-39: Was muss die Witwe als Heergewäte herausgeben?

Erkannte Konzepte: rolle:witwe, begriff:heergewaete  
Belege: Ldr. I 22 § 4 · Ldr. I 23 § 1 · Wissen: Gerade, Heergewäte, Musteil und Morgengabe (wissen) · Wissen: Witwe und Dreißigster (wissen) · Ldr. I 20 § 3 (Grundlage des Hintergrundwissens) · Ldr. I 27 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 24 § 1 · Ldr. I 22 § 5 · Begriff: Witwe (begriff) · Begriff: Heergewäte (begriff) · Begriff: Unschuldseid (begriff) · Begriff: Schwertmage (begriff) · Begriff: Sohn (begriff)  
Erwartet: lr-i-22 · Treffer: 1

## cq-40: Behält eine geschiedene Frau ihre Leibzucht?

Erkannte Konzepte: rolle:frau, begriff:leibzucht  
Belege: Ldr. III 74 § 1 · Ldr. I 21 § 2 · Wissen: Leibzucht (wissen) · Lnr. 31 § 1 (Grundlage des Hintergrundwissens) · Ldr. I 32 § 1 · Ldr. II 21 § 3 · Ldr. III 75 § 1 · Ldr. I 21 § 1 · Begriff: Frau (begriff) · Begriff: Leibzucht (begriff) · Begriff: Ehefrau (begriff) · Begriff: Scheidung (begriff) · Begriff: Gebäude (begriff)  
Erwartet: lr-i-21, lr-iii-74 · Treffer: 1

## cq-41: Was geschieht mit einem Nachlass, für den es keinen Erben gibt?

Erkannte Konzepte: rolle:erbe, begriff:erbe  
Belege: Ldr. I 6 § 1 · Ldr. I 6 § 4 · Ldr. II 58 § 1 · Ldr. I 5 § 3 · Ldr. I 6 § 2 · Ldr. I 3 § 3 · Begriff: Erbe (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Nachlassschulden (Erbenhaftung) (begriff) · Begriff: Zeugenbeweis (Gerichtszeugnis) (begriff) · Begriff: Verdientes Gut (begriff) · Begriff: Lehen (begriff)  
Erwartet: lr-i-28, lr-iii-56, lr-iii-80 · Treffer: 0

## cq-42: Verliert ein Mann sein Lehen, wenn er ins Kloster geht?

Erkannte Konzepte: rolle:mann, begriff:lehen  
Belege: Ldr. I 25 § 3 · Ldr. I 25 § 4 · Ldr. I 25 § 5 · Ldr. I 25 § 2 · Lnr. 20 § 4 · Ldr. III 75 § 2 · Ldr. I 5 § 2 (querverweis von Ldr. I 25) · Ldr. I 5 § 1 (querverweis von Ldr. I 25) · Begriff: Mann (begriff) · Begriff: Lehen (begriff) · Begriff: Mönch (begriff) · Begriff: Lehnrecht (begriff) · Begriff: Heerschild (begriff) · Begriff: Zeugenbeweis (Gerichtszeugnis) (begriff) · Begriff: Ehefrau (begriff)  
Erwartet: lr-i-25 · Treffer: 1

## cq-43: Muss der Vormund dem Erben des Kindes Rechenschaft ablegen?

Erkannte Konzepte: rolle:vormund, rolle:erbe, begriff:erbe  
Belege: Ldr. I 23 § 2 · Ldr. I 45 § 2 · Wissen: Munt und Vormundschaft (wissen) · Ldr. I 31 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 41 § 1 (Grundlage des Hintergrundwissens) · Begriff: Vormund (begriff) · Begriff: Erbe (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Rechter (natürlicher) Vormund (begriff) · Begriff: Kind / Minderjähriger (begriff) · Begriff: Vormundschaft (begriff)  
Erwartet: lr-i-23 · Treffer: 1

## cq-44: Was gehört zur Gerade einer Frau?

Erkannte Konzepte: rolle:frau, begriff:gerade  
Belege: Ldr. I 24 § 3 · Ldr. I 27 § 1 · Wissen: Gerade, Heergewäte, Musteil und Morgengabe (wissen) · Wissen: Kurfürsten: wer gehört dazu (wissen) · Ldr. I 22 § 4 (Grundlage des Hintergrundwissens) · Ldr. I 20 § 7 · Ldr. III 38 § 5 · Begriff: Frau (begriff) · Begriff: Gerade (begriff) · Begriff: Witwe (begriff) · Begriff: Erbe (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Sippe (Verwandtschaftsgrade) (begriff) · Begriff: Heergewäte (begriff)  
Erwartet: lr-i-24 · Treffer: 1

## cq-45: Wem gehört ein Schatz, der in der Erde gefunden wird?

Erkannte Konzepte: –  
Belege: Ldr. I 35 § 1 · Ldr. I 20 § 2 · Wissen: Kurfürsten: wer gehört dazu (wissen) · Ldr. III 57 § 2 (Grundlage des Hintergrundwissens) · Ldr. III 66 § 3 · Ldr. II 38 § 1 · Ldr. II 12 § 14 · Begriff: König (begriff) · Begriff: Schatzfund (begriff) · Begriff: Witwe (begriff) · Begriff: Kurfürst (Erstwähler) (begriff) · Begriff: Königswahl (begriff)  
Erwartet: lr-i-35 · Treffer: 1

## cq-46: Wer ist nach dem Sachsenspiegel rechtlos?

Erkannte Konzepte: rolle:rechtloser, begriff:rechtlosigkeit  
Belege: Ldr. I 38 § 1 · Ldr. I 38 § 2 · Wissen: Rechtlosigkeit und Ehrlosigkeit (wissen) · Wissen: Vorrede: Gott und Recht (wissen) · Ldr. I 37 § 1 (Grundlage des Hintergrundwissens) · Ldr. III 45 § 11 (Grundlage des Hintergrundwissens) · Ldr. I 48 § 1 · Ldr. I 51 § 1 · Ldr. II 18 § 2 · Begriff: Rechtloser (begriff) · Begriff: Rechtlosigkeit (begriff) · Begriff: Eheliche Geburt (begriff)  
Erwartet: lr-i-38 · Treffer: 1

## cq-47: Wie kann sich ein Rechtloser gegen den Vorwurf des Diebstahls verteidigen?

Erkannte Konzepte: rolle:rechtloser, begriff:diebstahl  
Belege: Ldr. I 39 § 1 · Ldr. I 48 § 3 · Wissen: Rechtlosigkeit und Ehrlosigkeit (wissen) · Wissen: Vorrede: Gott und Recht (wissen) · Ldr. I 37 § 1 (Grundlage des Hintergrundwissens) · Ldr. III 45 § 9 (Grundlage des Hintergrundwissens) · Ldr. I 38 § 1 · Ldr. II 13 § 1 · Begriff: Rechtloser (begriff) · Begriff: Diebstahl (begriff) · Begriff: Rechtlosigkeit (begriff) · Begriff: Unschuldseid (begriff)  
Erwartet: lr-i-39 · Treffer: 1

## cq-48: Erbt ein Kind, das erst nach dem Tod seines Vaters geboren wird?

Erkannte Konzepte: rolle:vater  
Belege: Ldr. I 11 § 1 · Ldr. I 17 § 1 · Ldr. III 72 § 1 · Lnr. 35 § 2 · Lnr. 35 § 1 · Begriff: Vater (begriff) · Begriff: Kind / Minderjähriger (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Ehefrau (begriff) · Begriff: Vormund (begriff) · Begriff: Mündel (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Mutter (begriff)  
Erwartet: lr-i-33 · Treffer: 0

## cq-49: Was geschieht mit dem Eigen und Lehen eines Geächteten?

Erkannte Konzepte: begriff:eigen, begriff:lehen, rolle:verfesteter, begriff:eigenlehen  
Belege: Ldr. I 38 § 2 · Lnr. 12 § 2 · Wissen: Besondere Lehen: Gericht, Eigen, Burg (wissen) · Lnr. 55 § 2 (Grundlage des Hintergrundwissens) · Lnr. 61 § 1 (Grundlage des Hintergrundwissens) · Ldr. III 16 § 3 · Lnr. 71 § 9 · Begriff: Eigen (begriff) · Begriff: Lehen (begriff) · Begriff: Verfesteter (begriff) · Begriff: Lehen an Eigen (begriff) · Begriff: Reichsacht (begriff)  
Erwartet: lr-i-38 · Treffer: 1

## cq-50: Darf ein Mann sein Eigen ohne Erlaubnis des Richters weggeben?

Erkannte Konzepte: rolle:mann, rolle:richter, begriff:eigen  
Belege: Ldr. I 34 § 1 · Ldr. I 45 § 2 · Ldr. I 52 § 1 · Ldr. I 31 § 1 · Ldr. III 66 § 4 · Ldr. III 66 § 2 · Ldr. I 52 § 2 (querverweis von Ldr. I 34) · Begriff: Mann (begriff) · Begriff: Richter (begriff) · Begriff: Eigen (begriff) · Begriff: Veräußerer (Verkäufer) (begriff) · Begriff: Auflassung (begriff) · Begriff: Ehefrau (begriff)  
Erwartet: lr-i-34 · Treffer: 1

## cq-51: Bis wann darf ein Mann seine fahrende Habe ohne Zustimmung der Erben verschenken?

Erkannte Konzepte: rolle:mann, rolle:erbe, begriff:fahrende-habe, begriff:erbe  
Belege: Ldr. I 52 § 1 · Ldr. I 52 § 2 · Wissen: Fahrende Habe und „Hand wahre Hand“ (wissen) · Ldr. II 36 § 1 (Grundlage des Hintergrundwissens) · Ldr. II 60 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 25 § 4 · Ldr. I 34 § 1 · Ldr. I 6 § 2 · Begriff: Mann (begriff) · Begriff: Erbe (begriff) · Begriff: Fahrende Habe (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Veräußerer (Verkäufer) (begriff) · Begriff: Verfügung über Gut (begriff)  
Erwartet: lr-i-52 · Treffer: 1

## cq-52: Wann muss man dem Richter Gewette zahlen?

Erkannte Konzepte: rolle:richter, begriff:gewette, begriff:zahlung  
Belege: Ldr. I 53 § 1 · Ldr. III 53 § 2 · Ldr. II 12 § 5 · Ldr. II 5 § 2 · Ldr. I 53 § 4 · Ldr. I 53 § 3 · Ldr. I 54 § 2 (querverweis von Ldr. I 53) · Begriff: Richter (begriff) · Begriff: Gewette (begriff) · Begriff: Zahlung (begriff) · Begriff: Gerichtspflicht (Dingpflicht) (begriff) · Begriff: Buße und Wergeld (begriff) · Begriff: Kläger (begriff) · Begriff: Urteilsschelte (begriff)  
Erwartet: lr-i-53, lr-ii-11, lr-ii-12, lr-ii-22, lr-ii-29, lr-ii-42, lr-ii-5, lr-ii-61, lr-iii-15, lr-iii-23, lr-iii-64 · Treffer: 0.2727272727272727

## cq-53: Was passiert, wenn ein Zinsmann seinen Zins nicht rechtzeitig zahlt?

Erkannte Konzepte: rolle:zinsmann, begriff:zins  
Belege: Ldr. I 54 § 2 · Lnr. 60 § 2 · Wissen: Vorrede: Gott und Recht (wissen) · Wissen: Personalität und Territorialität des Rechts (wissen) · Ldr. I 54 § 3 · Ldr. II 59 § 1 · Ldr. I 54 § 1 · Lnr. 65 § 7 · Ldr. I 53 § 1 (querverweis von Ldr. I 54) · Begriff: Zinsmann (begriff) · Begriff: Zins (begriff) · Begriff: Zinsgut (begriff) · Begriff: Mühle (begriff) · Begriff: Münzrecht (begriff) · Begriff: Zoll (begriff) · Begriff: Lehnsherr (Herr) (begriff)  
Erwartet: lr-i-54 · Treffer: 1

## cq-54: Wer wählt den Gografen?

Erkannte Konzepte: rolle:gograf  
Belege: Ldr. I 58 § 1 · Ldr. I 57 § 1 · Wissen: Gograf (wissen) · Ldr. I 2 § 4 (Grundlage des Hintergrundwissens) · Ldr. I 55 § 2 (Grundlage des Hintergrundwissens) · Ldr. III 64 § 10 · Ldr. I 71 § 1 · Ldr. I 56 § 1 · Ldr. I 58 § 2 (querverweis von Ldr. I 57) · Begriff: Gograf (begriff) · Begriff: Graf (begriff) · Begriff: Gogericht (begriff) · Begriff: Handhafte Tat (begriff) · Begriff: Landsasse (begriff)  
Erwartet: lr-i-55, lr-i-56 · Treffer: 1

## cq-55: Wer darf unter Königsbann Gericht halten?

Erkannte Konzepte: begriff:koenigsbann  
Belege: Ldr. I 59 § 2 · Ldr. I 59 § 1 · Wissen: Graf und Königsbann (wissen) · Wissen: König und Kaiser (wissen) · Ldr. III 52 § 3 (Grundlage des Hintergrundwissens) · Ldr. III 60 § 2 (Grundlage des Hintergrundwissens) · Ldr. III 64 § 5 · Begriff: Königsbann (begriff) · Begriff: Graf (begriff) · Begriff: Echtes Ding (begriff)  
Erwartet: lr-i-59 · Treffer: 1

## cq-56: Darf ein Rechtloser heiraten und eheliche Kinder haben?

Erkannte Konzepte: rolle:rechtloser, begriff:ehelichkeit, begriff:ehe  
Belege: Ldr. II 23 § 1 · Ldr. I 51 § 1 · Wissen: Ehe und eheliche Geburt (wissen) · Wissen: Rechtlosigkeit und Ehrlosigkeit (wissen) · Ldr. I 36 § 1 (Grundlage des Hintergrundwissens) · Ldr. I 45 § 1 (Grundlage des Hintergrundwissens) · Ldr. I 38 § 3 · Ldr. III 27 § 1 · Begriff: Rechtloser (begriff) · Begriff: Eheliche Geburt (begriff) · Begriff: Ehe (begriff) · Begriff: Mann (begriff)  
Erwartet: lr-i-51 · Treffer: 1

## cq-57: Wann muss ein Vorsprecher Bürgen stellen?

Erkannte Konzepte: rolle:buerge, rolle:vorsprecher, begriff:burg  
Belege: Ldr. I 61 § 4 · Ldr. I 61 § 1 · Wissen: Vorsprecher (wissen) · Wissen: Soziale Stellung nach dem Sachsenspiegel (wissen) · Ldr. I 59 § 2 (Grundlage des Hintergrundwissens) · Ldr. II 63 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 61 § 5 · Ldr. I 61 § 3 · Lnr. 67 § 5 · Begriff: Bürge (begriff) · Begriff: Vorsprecher (begriff) · Begriff: Burg (begriff) · Begriff: Klage (begriff) · Begriff: Bürgschaft und Gelöbnis (begriff)  
Erwartet: lr-i-61 · Treffer: 1

## cq-58: Wann wird jemand verfestet?

Erkannte Konzepte: rolle:verfesteter  
Belege: Ldr. I 68 § 5 · Ldr. II 10 § 1 · Wissen: Verfestung, Reichsacht und Bann (wissen) · Ldr. I 38 § 1 (Grundlage des Hintergrundwissens) · Ldr. I 67 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 66 § 2 · Ldr. I 68 § 1 · Ldr. III 17 § 1 · Ldr. III 23 § 1 · Ldr. I 67 § 1 (querverweis von Ldr. I 68) · Ldr. I 66 § 1 (querverweis von Ldr. I 68) · Begriff: Verfesteter (begriff) · Begriff: Verfestung (begriff) · Begriff: Gebundene Tage (begriff) · Begriff: Rechtloser (begriff)  
Erwartet: lr-i-67 · Treffer: 1

## cq-59: Was geschieht mit einem Verfesteten, der ungefangen vor Gericht erscheint?

Erkannte Konzepte: rolle:verfesteter  
Belege: Ldr. I 68 § 5 · Ldr. III 17 § 2 · Wissen: Verfestung, Reichsacht und Bann (wissen) · Ldr. I 38 § 1 (Grundlage des Hintergrundwissens) · Ldr. I 67 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 70 § 3 · Ldr. I 68 § 2 · Ldr. III 17 § 1 · Ldr. I 66 § 2 (querverweis von Ldr. I 68) · Begriff: Verfesteter (begriff) · Begriff: Verfestung (begriff) · Begriff: Richter (begriff) · Begriff: Bürgschaft und Gelöbnis (begriff)  
Erwartet: lr-i-68, lr-ii-4, lr-iii-17 · Treffer: 0.6666666666666666

## cq-60: Was muss der Bürge zahlen, wenn er den Verklagten nicht vor Gericht bringt?

Erkannte Konzepte: rolle:buerge, begriff:burg, begriff:zahlung  
Belege: Ldr. III 87 § 1 · Ldr. II 4 § 2 · Wissen: Besondere Lehen: Gericht, Eigen, Burg (wissen) · Lnr. 55 § 6 (Grundlage des Hintergrundwissens) · Lnr. 61 § 2 (Grundlage des Hintergrundwissens) · Ldr. II 5 § 1 · Ldr. I 65 § 3 · Ldr. III 85 § 4 · Ldr. III 13 § 1 · Begriff: Bürge (begriff) · Begriff: Burg (begriff) · Begriff: Zahlung (begriff) · Begriff: Kläger (begriff) · Begriff: Gerichtsstand (begriff) · Begriff: Zwei-Schwerter-Lehre (begriff)  
Erwartet: lr-i-65, lr-iii-9 · Treffer: 0.5

## cq-61: Welche Gründe gelten als echte Not?

Erkannte Konzepte: begriff:echte-not, begriff:notzucht  
Belege: Ldr. II 7 § 1 · Lnr. 24 § 8 · Wissen: Grundherrschaft (wissen) · Wissen: Universität Jena: Gründung (wissen) · Lnr. 24 § 7 · Ldr. II 4 § 3 · Lnr. 24 § 9 · Lnr. 43 § 2 · Begriff: Echte Not (begriff) · Begriff: Notzucht (begriff) · Begriff: Ladung vor Gericht (begriff) · Begriff: Lehnsmann (Mann) (begriff)  
Erwartet: lr-ii-7 · Treffer: 1

## cq-62: Welche Strafe bekommt ein Dieb?

Erkannte Konzepte: begriff:diebstahl, rolle:taeter  
Belege: Ldr. II 13 § 1 · Ldr. II 13 § 6 · Wissen: Häufigkeit von Strafen: keine Zahlen (wissen) · Ldr. II 28 § 3 (Grundlage des Hintergrundwissens) · Ldr. II 39 § 1 (Grundlage des Hintergrundwissens) · Ldr. II 64 § 2 · Wissen: Strafen (wissen) · Ldr. III 35 § 1 · Ldr. II 31 § 2 · Ldr. II 14 § 1 (querverweis von Ldr. II 13) · Begriff: Diebstahl (begriff) · Begriff: Täter (Verbrecher) (begriff) · Begriff: Leibes- und Lebensstrafe (begriff) · Begriff: Bauermeister (begriff) · Begriff: Rechtlosigkeit (begriff)  
Erwartet: lr-ii-13, lr-ii-28, lr-ii-39 · Treffer: 1

## cq-63: Was geschieht, wenn jemand einen anderen in Not erschlägt?

Erkannte Konzepte: begriff:notzucht  
Belege: Ldr. II 14 § 1 · Ldr. III 78 § 6 · Ldr. II 62 § 2 · Ldr. III 91 § 1 · Ldr. III 48 § 4 · Ldr. II 65 § 1 · Ldr. II 13 § 5 (querverweis von Ldr. II 14) · Begriff: Notzucht (begriff) · Begriff: Täter (Verbrecher) (begriff) · Begriff: Notwehr (begriff) · Begriff: Totschlag (begriff) · Begriff: Gewette (begriff) · Begriff: Buße und Wergeld (begriff)  
Erwartet: lr-ii-14 · Treffer: 1

## cq-64: Wohin zieht man ein gescholtenes Urteil?

Erkannte Konzepte: rolle:urteilsfinder  
Belege: Ldr. II 12 § 14 · Ldr. II 12 § 8 · Ldr. II 12 § 6 · Lnr. 69 § 9 · Ldr. II 12 § 11 · Lnr. 69 § 5 · Ldr. I 18 § 3 (querverweis von Ldr. II 12) · Ldr. I 29 § 1 (querverweis von Ldr. II 12) · Begriff: Urteilsfinder (begriff) · Begriff: Urteilsschelte (begriff) · Begriff: Sachse (begriff) · Begriff: Gerichtlicher Zweikampf (begriff) · Begriff: Reich (begriff)  
Erwartet: lehnrecht-69, lr-ii-12 · Treffer: 1

## cq-65: Wie viel ist für einen abgeschlagenen Finger zu zahlen?

Erkannte Konzepte: begriff:zahlung  
Belege: Ldr. II 16 § 6 · Ldr. III 40 § 4 · Ldr. III 40 § 2 · Ldr. III 85 § 4 · Ldr. III 85 § 2 · Ldr. III 40 § 1 · Ldr. II 13 § 5 (querverweis von Ldr. II 16) · Ldr. I 68 § 2 (querverweis von Ldr. II 16) · Ldr. I 65 § 3 (querverweis von Ldr. III 40) · Begriff: Zahlung (begriff) · Begriff: Täter (Verbrecher) (begriff) · Begriff: Körperverletzung (begriff) · Begriff: Buße und Wergeld (begriff) · Begriff: Schuldner (begriff) · Begriff: Münzrecht (begriff)  
Erwartet: lr-ii-16 · Treffer: 1

## cq-66: Wer haftet, wenn ein Hund oder Ochse jemanden verletzt?

Erkannte Konzepte: rolle:geschaedigter, begriff:tierschaden  
Belege: Ldr. II 40 § 1 · Ldr. II 40 § 5 · Ldr. II 40 § 4 · Ldr. III 49 § 1 · Ldr. II 62 § 1 · Ldr. II 62 § 2 · Ldr. II 38 § 1 (querverweis von Ldr. II 40) · Ldr. II 62 § 3 (querverweis von Ldr. II 40) · Begriff: Geschädigter (begriff) · Begriff: Tierschaden (begriff) · Begriff: Tierhalter (begriff) · Begriff: Schadensersatz (begriff) · Begriff: Buße und Wergeld (begriff)  
Erwartet: lr-ii-40, lr-ii-47, lr-ii-54, lr-ii-62, lr-iii-49 · Treffer: 0.6

## cq-67: Was geschieht mit einem Münzmeister, der falsche Pfennige ausgibt?

Erkannte Konzepte: rolle:muenzmeister, begriff:muenze  
Belege: Ldr. II 26 § 2 · Ldr. II 26 § 3 · Ldr. II 26 § 1 · Ldr. II 26 § 6 · Ldr. II 26 § 5 · Ldr. II 26 § 4 · Ldr. II 13 § 3 (querverweis von Ldr. II 26) · Ldr. III 53 § 3 (querverweis von Ldr. II 26) · Ldr. II 13 § 1 (querverweis von Ldr. II 26) · Begriff: Münzmeister (begriff) · Begriff: Münzrecht (begriff) · Begriff: Leibes- und Lebensstrafe (begriff) · Begriff: Rechtloser (begriff)  
Erwartet: lr-ii-26 · Treffer: 1

## cq-68: Wer ist vom Zoll befreit?

Erkannte Konzepte: begriff:zoll  
Belege: Ldr. II 27 § 2 · Ldr. II 27 § 1 · Wissen: Stapelrecht und Zoll (wissen) · Lnr. 11 § 3 · Ldr. II 27 § 3 · Lnr. 60 § 2 · Ldr. III 60 § 2 · Ldr. II 28 § 2 (querverweis von Ldr. II 27) · Ldr. II 28 § 1 (querverweis von Ldr. II 27) · Begriff: Zoll (begriff) · Begriff: Priester (Pfaffe) (begriff) · Begriff: Geleit (begriff) · Begriff: Schadensersatz (begriff) · Begriff: Markt (begriff)  
Erwartet: lr-ii-27 · Treffer: 1

## cq-69: Wie bekomme ich mein gestohlenes Gut von einem Käufer zurück?

Erkannte Konzepte: rolle:erwerber, begriff:kauf  
Belege: Ldr. III 4 § 1 · Ldr. III 4 § 2 · Lnr. 65 § 15 · Ldr. I 15 § 1 · Lnr. 22 § 2 · Ldr. I 9 § 5 · Begriff: Erwerber (Käufer) (begriff) · Begriff: Kauf und Verkauf (begriff) · Begriff: Zeugenbeweis (Gerichtszeugnis) (begriff) · Begriff: Fahrende Habe (begriff) · Begriff: Gewähr (Gewährschaft) (begriff)  
Erwartet: lr-ii-36 · Treffer: 0

## cq-70: Was bekommt ein Knecht, den der Herr vertreibt?

Erkannte Konzepte: rolle:lehnsherr, rolle:dienstherr  
Belege: Ldr. II 32 § 2 · Ldr. III 6 § 1 · Wissen: Knechte, Mägde und Gesinde (wissen) · Ldr. I 22 § 2 (Grundlage des Hintergrundwissens) · Ldr. II 32 § 3 · Ldr. III 6 § 3 · Ldr. II 34 § 1 · Begriff: Lehnsherr (Herr) (begriff) · Begriff: Dienstherr (begriff) · Begriff: Gesinde (begriff) · Begriff: Dienst und Lohn (begriff) · Begriff: Fahrende Habe (begriff)  
Erwartet: lr-ii-32 · Treffer: 1

## cq-71: Was muss man mit gefundenen Sachen tun?

Erkannte Konzepte: begriff:nachbarrecht  
Belege: Ldr. II 37 § 1 · Ldr. II 12 § 14 · Ldr. II 31 § 2 · Ldr. II 12 § 9 · Ldr. III 47 § 2 · Ldr. I 18 § 3 · Ldr. II 29 § 1 (querverweis von Ldr. II 37) · Begriff: Nachbarrecht (begriff) · Begriff: Fund (begriff) · Begriff: Geschädigter (begriff) · Begriff: Zeugenbeweis (Gerichtszeugnis) (begriff) · Begriff: Urteilsfinder (begriff) · Begriff: Urteilsschelte (begriff)  
Erwartet: lr-ii-29, lr-ii-37 · Treffer: 1

## cq-72: Was muss der Dorfhirte ersetzen?

Erkannte Konzepte: rolle:hirte  
Belege: Ldr. II 54 § 4 · Ldr. II 54 § 6 · Ldr. II 54 § 5 · Ldr. II 54 § 3 · Ldr. II 54 § 2 · Ldr. II 54 § 1 · Ldr. II 48 § 1 (querverweis von Ldr. II 54) · Ldr. II 47 § 1 (querverweis von Ldr. II 54) · Ldr. II 48 § 4 (querverweis von Ldr. II 54) · Begriff: Hirte (begriff) · Begriff: Weide und Viehtrieb (begriff) · Begriff: Schadensersatz (begriff) · Begriff: Gerüfte (begriff) · Begriff: Eid (begriff) · Begriff: Zeugenbeweis (Gerichtszeugnis) (begriff)  
Erwartet: lr-ii-48, lr-ii-54 · Treffer: 1

## cq-73: Kann die Minderheit im Dorf einem Beschluss widersprechen?

Erkannte Konzepte: –  
Belege: Ldr. II 55 § 1 · Wissen: Dorfgemeinde (wissen) · Wissen: Ostsiedlung und neue Dörfer (wissen) · Ldr. III 79 § 2 (Grundlage des Hintergrundwissens) · Lnr. 80 § 1 · Ldr. III 82 § 2 · Ldr. I 52 § 4 · Begriff: Bauer (begriff) · Begriff: Bauermeister (begriff) · Begriff: Dorfgemeinde (begriff) · Begriff: Dorfrecht und Siedlung (begriff) · Begriff: Gerichtsstand (begriff) · Begriff: Lehnsmann (Mann) (begriff)  
Erwartet: lr-ii-55 · Treffer: 1

## cq-74: Wie weit müssen Ofen und Schweinestall vom Zaun entfernt sein?

Erkannte Konzepte: begriff:nachbarrecht  
Belege: Ldr. II 51 § 1 · Ldr. II 51 § 2 · Ldr. II 50 § 1 · Ldr. II 52 § 1 · Ldr. II 52 § 2 · Ldr. II 49 § 2 · Ldr. II 49 § 1 (querverweis von Ldr. II 51) · Begriff: Nachbarrecht (begriff) · Begriff: Fahrlässigkeit (Warlose) (begriff)  
Erwartet: lr-ii-49, lr-ii-50, lr-ii-51 · Treffer: 1

## cq-75: Wann hat man an einem Gut rechte Gewere?

Erkannte Konzepte: begriff:gewere, rolle:gewaehrsmann, begriff:rechte-gewere  
Belege: Ldr. II 44 § 1 · Ldr. II 44 § 2 · Ldr. II 42 § 2 · Ldr. II 24 § 2 · Lnr. 37 § 3 · Ldr. I 15 § 1 · Ldr. II 42 § 4 (querverweis von Ldr. II 44) · Begriff: Gewere (begriff) · Begriff: Gewährsmann (begriff) · Begriff: Rechte Gewere (begriff) · Begriff: Klage (begriff) · Begriff: Gewähr (Gewährschaft) (begriff)  
Erwartet: lr-ii-44 · Treffer: 1

## cq-76: Wer muss den Damm gegen die Flut befestigen?

Erkannte Konzepte: begriff:deich, begriff:burg, begriff:befestigung  
Belege: Ldr. II 56 § 1 · Ldr. II 56 § 2 · Ldr. III 66 § 3 · Ldr. III 66 § 2 · Ldr. III 66 § 4 · Lnr. 72 § 7 · Ldr. II 55 § 1 (querverweis von Ldr. II 56) · Begriff: Deich- und Wasserrecht (begriff) · Begriff: Burg (begriff) · Begriff: Befestigung (begriff) · Begriff: Bauer (begriff) · Begriff: Dorfgemeinde (begriff) · Begriff: Gerüfte (begriff)  
Erwartet: lr-ii-56 · Treffer: 1

## cq-77: Wer weicht auf der Straße wem aus?

Erkannte Konzepte: –  
Belege: Wissen: Mühle, Straße und Wasser (wissen) · Ldr. II 59 § 3 · Ldr. II 28 § 3 (Grundlage des Hintergrundwissens) · Ldr. II 56 § 1 (Grundlage des Hintergrundwissens) · Ldr. III 48 § 4 · Lnr. 67 § 1 · Ldr. II 36 § 8 · Ldr. I 24 § 4 · Begriff: Straße und Vorfahrt (begriff) · Begriff: Reisender (begriff) · Begriff: Täter (Verbrecher) (begriff) · Begriff: Diebstahl (begriff) · Begriff: Leibes- und Lebensstrafe (begriff) · Begriff: Bauer (begriff)  
Erwartet: lr-ii-59 · Treffer: 1

## cq-78: Darf eine Frau Vorsprecherin vor Gericht sein?

Erkannte Konzepte: rolle:frau  
Belege: Ldr. II 63 § 1 · Ldr. I 46 § 1 · Wissen: Vorsprecher (wissen) · Ldr. I 59 § 2 (Grundlage des Hintergrundwissens) · Lnr. 67 § 5 (Grundlage des Hintergrundwissens) · Ldr. I 41 § 1 · Ldr. I 47 § 2 · Begriff: Frau (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Klage (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Graf (begriff)  
Erwartet: lr-ii-63 · Treffer: 1

## cq-79: Kann ein Kind wegen einer Tat sein Leben verwirken?

Erkannte Konzepte: –  
Belege: Ldr. II 31 § 3 · Ldr. II 65 § 1 · Ldr. III 84 § 2 · Ldr. III 20 § 3 · Ldr. III 56 § 2 · Ldr. III 84 § 3 · Ldr. II 13 § 6 (querverweis von Ldr. II 31) · Ldr. II 38 § 1 (querverweis von Ldr. II 65) · Begriff: Leibes- und Lebensstrafe (begriff) · Begriff: Gewere (begriff) · Begriff: Kind / Minderjähriger (begriff) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Vormund (begriff) · Begriff: Buße und Wergeld (begriff) · Begriff: Schadensersatz (begriff)  
Erwartet: lr-ii-65 · Treffer: 1

## cq-80: Welche Orte und Personen stehen unter dem alten Frieden?

Erkannte Konzepte: begriff:friedensbruch  
Belege: Ldr. II 66 § 1 · Ldr. II 66 § 2 · Wissen: Personalität und Territorialität des Rechts (wissen) · Wissen: Friedrich II. und Heinrich (VII.) (wissen) · Ldr. I 18 § 3 (Grundlage des Hintergrundwissens) · Ldr. I 29 § 1 (Grundlage des Hintergrundwissens) · Begriff: Friedensbruch (begriff) · Begriff: Geistliche (Bischöfe, Äbte, Äbtissinnen) (begriff) · Begriff: Alter Friede (begriff) · Begriff: Straße und Vorfahrt (begriff) · Begriff: Mühle (begriff)  
Erwartet: lr-ii-66 · Treffer: 1

## cq-81: Wann wird eine Burg verfestet?

Erkannte Konzepte: rolle:buerge, rolle:verfesteter, begriff:burg  
Belege: Ldr. II 72 § 1 · Ldr. II 72 § 2 · Wissen: Verfestung, Reichsacht und Bann (wissen) · Ldr. I 38 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 67 § 2 (Grundlage des Hintergrundwissens) · Ldr. III 17 § 2 · Ldr. III 66 § 4 · Ldr. I 68 § 5 · Begriff: Bürge (begriff) · Begriff: Verfesteter (begriff) · Begriff: Burg (begriff) · Begriff: Burgherr (begriff)  
Erwartet: lr-ii-72 · Treffer: 1

## cq-82: In welchen Wäldern ist das Jagen verboten?

Erkannte Konzepte: –  
Belege: Ldr. II 61 § 5 · Ldr. II 61 § 1 · Ldr. II 61 § 4 · Ldr. II 61 § 2 · Ldr. II 28 § 2 · Wissen: Mühle, Straße und Wasser (wissen) · Ldr. II 62 § 3 (querverweis von Ldr. II 61) · Ldr. II 28 § 1 (querverweis von Ldr. II 61) · Ldr. II 62 § 2 (querverweis von Ldr. II 61) · Begriff: Jagd und Bannforst (begriff) · Begriff: Ackerbau auf fremdem Land (begriff) · Begriff: Wald-, Wasser- und Weidenutzung (begriff)  
Erwartet: lr-ii-61 · Treffer: 1

## cq-83: Wie wird eine schwangere Frau bestraft?

Erkannte Konzepte: rolle:frau, rolle:schwangere  
Belege: Ldr. III 3 § 1 · Ldr. III 38 § 2 · Ldr. III 38 § 5 · Ldr. III 38 § 1 · Ldr. III 38 § 3 · Ldr. III 38 § 4 · Ldr. II 65 § 2 (querverweis von Ldr. III 3) · Ldr. I 4 § 1 (querverweis von Ldr. III 3) · Ldr. I 20 § 7 (querverweis von Ldr. III 38) · Begriff: Frau (begriff) · Begriff: Schwangere (begriff) · Begriff: Leibes- und Lebensstrafe (begriff) · Begriff: Unzurechnungsfähiger (begriff) · Begriff: Vormund (begriff)  
Erwartet: lr-iii-3 · Treffer: 1

## cq-84: Was gilt, wenn ein Jude gestohlene Sachen gekauft hat?

Erkannte Konzepte: rolle:jude  
Belege: Ldr. III 7 § 4 · Ldr. III 7 § 2 · Wissen: Juden im Sachsenspiegel (wissen) · Ldr. II 66 § 1 (Grundlage des Hintergrundwissens) · Ldr. III 2 § 1 (Grundlage des Hintergrundwissens) · Ldr. III 7 § 3 · Ldr. II 36 § 1 · Ldr. III 7 § 1 · Begriff: Jude (begriff) · Begriff: Recht der Juden (begriff) · Begriff: Diebstahl (begriff) · Begriff: Zeugenbeweis (Gerichtszeugnis) (begriff) · Begriff: Eid (begriff) · Begriff: Kauf und Verkauf (begriff) · Begriff: Leibes- und Lebensstrafe (begriff)  
Erwartet: lr-iii-7 · Treffer: 1

## cq-85: Muss der Verwahrer gestohlenes Gut ersetzen?

Erkannte Konzepte: begriff:verwahrung  
Belege: Ldr. III 5 § 3 · Ldr. III 5 § 1 · Ldr. III 5 § 4 · Ldr. III 5 § 2 · Ldr. III 5 § 5 · Ldr. III 15 § 3 · Ldr. II 60 § 2 (querverweis von Ldr. III 5) · Ldr. III 22 § 1 (querverweis von Ldr. III 5) · Ldr. II 60 § 1 (querverweis von Ldr. III 5) · Begriff: Verwahrung (begriff) · Begriff: Verwahrer und Entleiher (begriff) · Begriff: Eid (begriff) · Begriff: Leihe und Verpfändung von Fahrnis (begriff) · Begriff: Zeugenbeweis (Gerichtszeugnis) (begriff) · Begriff: Diebstahl (begriff) · Begriff: Verleiher und Verpfänder (begriff)  
Erwartet: lr-iii-5 · Treffer: 1

## cq-86: Woher kommt nach Eike von Repgow die Unfreiheit?

Erkannte Konzepte: rolle:eigenmann, begriff:unfreiheit  
Belege: Wissen: Eike von Repgow (wissen) · Ldr. III 42 § 6 · Wissen: Unfreiheit und Eigenleute (wissen) · Ldr. III 42 § 1 · Ldr. III 42 § 4 · Ldr. III 42 § 5 · Ldr. III 32 § 2 (querverweis von Ldr. III 42) · Ldr. III 32 § 4 (gleiche Rolle) · Ldr. I 16 § 1 (gleiche Rolle) · Begriff: Eigenmann (Unfreier) (begriff) · Begriff: Unfreiheit (Eigenschaft) (begriff) · Begriff: Freilassung (begriff)  
Erwartet: lr-iii-42 · Treffer: 1

## cq-87: Wie viel Wergeld hat ein Schöffenbarfreier?

Erkannte Konzepte: rolle:schoeffenbarfreier, begriff:busse-wergeld  
Belege: Ldr. III 45 § 1 · Ldr. I 51 § 4 · Wissen: Schöffenbarfreie (wissen) · Wissen: Richter und Schöffen (wissen) · Ldr. II 12 § 2 (Grundlage des Hintergrundwissens) · Ldr. III 26 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 2 § 2 · Ldr. III 45 § 11 · Begriff: Schöffenbarfreier (begriff) · Begriff: Buße und Wergeld (begriff) · Begriff: Fürst (begriff) · Begriff: Hantgemal (begriff) · Begriff: Gerichtlicher Zweikampf (begriff) · Begriff: Urteilsschelte (begriff)  
Erwartet: lr-iii-45 · Treffer: 1

## cq-88: Welche Buße bekommt ein Spielmann?

Erkannte Konzepte: begriff:busse-wergeld, rolle:spielmann  
Belege: Ldr. III 45 § 9 · Ldr. III 45 § 1 · Ldr. III 45 § 4 · Ldr. III 45 § 2 · Ldr. III 45 § 8 · Ldr. I 50 § 2 · Ldr. II 16 § 8 (querverweis von Ldr. III 45) · Ldr. I 38 § 3 (querverweis von Ldr. III 45) · Begriff: Buße und Wergeld (begriff) · Begriff: Spielmann (begriff) · Begriff: Rechtloser (begriff) · Begriff: Scheinbuße (begriff)  
Erwartet: lr-iii-45 · Treffer: 1

## cq-89: Wer ist Richter über den Kaiser?

Erkannte Konzepte: rolle:richter, rolle:kaiser  
Belege: Ldr. III 52 § 3 · Ldr. III 52 § 2 · Wissen: König und Kaiser (wissen) · Ldr. III 26 § 1 (Grundlage des Hintergrundwissens) · Ldr. III 57 § 1 (Grundlage des Hintergrundwissens) · Ldr. I 1 § 1 · Ldr. III 60 § 1 · Ldr. III 60 § 2 · Ldr. III 53 § 2 (querverweis von Ldr. III 52) · Begriff: Richter (begriff) · Begriff: Kaiser (begriff) · Begriff: Gerichtsleihe (begriff) · Begriff: Echtes Ding (begriff)  
Erwartet: lr-iii-52 · Treffer: 1

## cq-90: Was geschieht mit einem Schuldner, der nicht zahlen kann?

Erkannte Konzepte: rolle:schuldner, begriff:zahlung  
Belege: Ldr. III 39 § 1 · Ldr. III 39 § 2 · Ldr. III 40 § 4 · Ldr. III 85 § 2 · Ldr. III 40 § 2 · Ldr. III 40 § 3 · Ldr. I 70 § 3 (querverweis von Ldr. III 39) · Ldr. I 70 § 2 (querverweis von Ldr. III 39) · Begriff: Schuldner (begriff) · Begriff: Zahlung (begriff) · Begriff: Gläubiger (begriff) · Begriff: Schuldknechtschaft (begriff) · Begriff: Nachlassschulden (Erbenhaftung) (begriff)  
Erwartet: lr-iii-39 · Treffer: 1

## cq-91: Was kostet ein getötetes Huhn?

Erkannte Konzepte: –  
Belege: Ldr. III 51 § 1 · Ldr. II 48 § 5 · Ldr. III 48 § 2 · Ldr. III 48 § 1 · Wissen: Wergeld, Buße und Gewette (wissen) · Wissen: Münze und Markt (wissen) · Ldr. III 48 § 3 (querverweis von Ldr. III 51) · Ldr. II 54 § 5 (querverweis von Ldr. II 48) · Begriff: Täter (Verbrecher) (begriff) · Begriff: Wergeld der Tiere (begriff) · Begriff: Zehnt (begriff) · Begriff: Buße und Wergeld (begriff)  
Erwartet: lr-iii-48, lr-iii-51 · Treffer: 1

## cq-92: Wer wählt den König?

Erkannte Konzepte: rolle:koenig  
Belege: Ldr. III 52 § 2 · Ldr. III 54 § 2 · Ldr. III 59 § 2 · Ldr. III 59 § 1 · Ldr. I 58 § 1 · Lnr. 4 § 2 · Ldr. III 57 § 2 (querverweis von Ldr. III 52) · Begriff: König (begriff) · Begriff: Königswahl (begriff) · Begriff: Gerichtsstand (begriff) · Begriff: Kaiser (begriff) · Begriff: Fürst (begriff) · Begriff: Gerichtsleihe (begriff) · Begriff: Lehen (begriff) · Begriff: Eid (begriff)  
Erwartet: lr-iii-52, lr-iii-57 · Treffer: 1

## cq-93: Wer darf nicht zum König gewählt werden?

Erkannte Konzepte: rolle:koenig  
Belege: Ldr. III 54 § 4 · Ldr. III 54 § 2 · Lnr. 69 § 8 · Lnr. 4 § 2 · Ldr. III 54 § 3 · Ldr. I 71 § 1 · Begriff: König (begriff) · Begriff: Königswahl (begriff) · Begriff: Leibes- und Lebensstrafe (begriff) · Begriff: Eid (begriff) · Begriff: Reich (begriff) · Begriff: Lehnsmann (Mann) (begriff) · Begriff: Urteilsschelte (begriff)  
Erwartet: lr-iii-54 · Treffer: 1

## cq-94: Aus welchen Gründen darf der Papst den Kaiser bannen?

Erkannte Konzepte: rolle:papst, rolle:kaiser, begriff:koenigsbann, begriff:kirchenbann  
Belege: Ldr. III 57 § 1 · Ldr. III 63 § 1 · Wissen: Grundherrschaft (wissen) · Wissen: Universität Jena: Gründung (wissen) · Ldr. I 1 § 1 · Ldr. III 63 § 2 · Ldr. III 52 § 1 · Ldr. III 52 § 2 (querverweis von Ldr. III 57) · Begriff: Papst (begriff) · Begriff: Kaiser (begriff) · Begriff: Königsbann (begriff) · Begriff: Kirchenbann (begriff) · Begriff: Richter (begriff)  
Erwartet: lr-iii-57 · Treffer: 1

## cq-95: Darf man ohne Erlaubnis eine Burg bauen?

Erkannte Konzepte: rolle:buerge, begriff:burg  
Belege: Ldr. III 66 § 4 · Ldr. III 66 § 2 · Ldr. III 66 § 3 · Ldr. III 66 § 1 · Lnr. 72 § 5 · Ldr. III 67 § 1 · Ldr. II 72 § 3 (querverweis von Ldr. III 66) · Begriff: Bürge (begriff) · Begriff: Burg (begriff) · Begriff: Richter (begriff) · Begriff: Befestigung (begriff) · Begriff: Burgherr (begriff)  
Erwartet: lehnrecht-72, lr-iii-66 · Treffer: 1

## cq-96: Welche Pfalzen gibt es in Sachsen?

Erkannte Konzepte: rolle:sachse, begriff:hoftag, begriff:reichsgliederung  
Belege: Ldr. III 62 § 1 · Ldr. III 62 § 2 · Wissen: Entstehung des Sachsenspiegels (wissen) · Ldr. III 62 § 3 · Ldr. I 18 § 1 · Wissen: Pfalzen, Fahnenlehen und Bistümer in Sachsen (wissen) · Ldr. I 18 § 3 · Ldr. III 64 § 2 (querverweis von Ldr. III 62) · Ldr. III 53 § 1 (querverweis von Ldr. III 62) · Begriff: Sachse (begriff) · Begriff: Hoftag und Reichsdienst (begriff) · Begriff: Pfalzen, Fahnenlehen und Bistümer in Sachsen (begriff) · Begriff: König (begriff) · Begriff: Gerichtsleihe (begriff)  
Erwartet: lr-iii-62 · Treffer: 1

## cq-97: Darf man dem König oder Richter Widerstand leisten?

Erkannte Konzepte: rolle:richter, rolle:koenig, begriff:widerstand  
Belege: Ldr. III 78 § 1 · Ldr. III 78 § 2 · Wissen: Erniedrigung und Widerstand im Gesindedienst (wissen) · Lnr. 3 § 1 (Grundlage des Hintergrundwissens) · Lnr. 76 § 2 (Grundlage des Hintergrundwissens) · Wissen: Treue und Widerstandsrecht (wissen) · Ldr. I 58 § 2 · Ldr. III 26 § 1 · Ldr. II 12 § 4 · Ldr. II 71 § 1 (querverweis von Ldr. III 78) · Begriff: Richter (begriff) · Begriff: König (begriff) · Begriff: Widerstandsrecht (begriff) · Begriff: Treue (begriff) · Begriff: Leibes- und Lebensstrafe (begriff)  
Erwartet: lr-iii-78 · Treffer: 1

## cq-98: Was behält eine geschiedene Frau?

Erkannte Konzepte: rolle:frau  
Belege: Ldr. III 74 § 1 · Lnr. 75 § 3 · Ldr. I 20 § 7 · Ldr. I 27 § 1 · Lnr. 56 § 5 · Ldr. I 21 § 2 · Ldr. III 27 § 1 (querverweis von Ldr. III 74) · Begriff: Frau (begriff) · Begriff: Ehefrau (begriff) · Begriff: Scheidung (begriff) · Begriff: Leibzucht (begriff) · Begriff: Gebäude (begriff)  
Erwartet: lr-iii-74 · Treffer: 1

## cq-99: Muss ein Wende auf Deutsch antworten?

Erkannte Konzepte: rolle:wende  
Belege: Ldr. III 73 § 2 · Ldr. III 71 § 2 · Wissen: Wenden (wissen) · Wissen: Deutschenspiegel und Schwabenspiegel (wissen) · Ldr. III 70 § 2 (Grundlage des Hintergrundwissens) · Ldr. III 71 § 1 · Ldr. III 73 § 3 · Ldr. III 70 § 1 · Begriff: Wende (begriff) · Begriff: Dienstmann (Ministeriale) (begriff) · Begriff: Unfreiheit (Eigenschaft) (begriff) · Begriff: Recht der Geburt (Stand) (begriff)  
Erwartet: lr-iii-71 · Treffer: 1

## cq-100: Verliert ein Mörder sein Erbe am Opfer?

Erkannte Konzepte: rolle:erbe, begriff:erbe, begriff:totschlag, rolle:taeter  
Belege: Ldr. II 13 § 4 · Ldr. II 31 § 1 · Ldr. I 6 § 1 · Ldr. II 31 § 2 · Ldr. I 6 § 4 · Ldr. I 6 § 2 · Ldr. II 14 § 2 (querverweis von Ldr. II 13) · Ldr. II 16 § 2 (querverweis von Ldr. II 13) · Ldr. I 38 § 2 (querverweis von Ldr. II 13) · Begriff: Erbe (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Totschlag (begriff) · Begriff: Täter (Verbrecher) (begriff) · Begriff: Leibes- und Lebensstrafe (begriff) · Begriff: Raub (begriff)  
Erwartet: lr-iii-84 · Treffer: 0

## cq-101: Darf der Richter dem Land neue Abgaben auferlegen?

Erkannte Konzepte: rolle:richter, begriff:zins, begriff:landesbewilligung  
Belege: Ldr. III 91 § 3 · Ldr. III 79 § 1 · Wissen: Zins und Abgabetermine (wissen) · Ldr. I 54 § 2 (Grundlage des Hintergrundwissens) · Ldr. II 48 § 6 (Grundlage des Hintergrundwissens) · Ldr. III 77 § 1 · Ldr. I 28 § 1 · Wissen: Ostsiedlung und neue Dörfer (wissen) · Ldr. II 55 § 1 (querverweis von Ldr. III 79) · Begriff: Richter (begriff) · Begriff: Zins (begriff) · Begriff: Bewilligung des Landes (begriff) · Begriff: Dorfherr (begriff) · Begriff: Bauer (begriff)  
Erwartet: lr-iii-91 · Treffer: 1

## cq-102: Wer hat kein Lehnrecht?

Erkannte Konzepte: begriff:lehnrecht  
Belege: Ldr. I 56 § 1 · Ldr. III 59 § 1 · Ldr. I 4 § 1 · Lnr. 71 § 1 · Ldr. I 25 § 2 · Ldr. I 3 § 3 · Ldr. I 55 § 1 (querverweis von Ldr. I 56) · Begriff: Lehnrecht (begriff) · Begriff: Landsasse (begriff) · Begriff: Gogericht (begriff) · Begriff: Lehnsherr (Herr) (begriff) · Begriff: Geistliche (Bischöfe, Äbte, Äbtissinnen) (begriff) · Begriff: Belehnung (begriff)  
Erwartet: lehnrecht-2 · Treffer: 0

## cq-103: Wie lange muss ein Lehnsmann dem Reich auf eigene Kosten dienen?

Erkannte Konzepte: begriff:reich, rolle:lehnsmann  
Belege: Lnr. 4 § 1 · Lnr. 4 § 5 · Wissen: Unfreiheit und Eigenleute (wissen) · Ldr. I 16 § 1 (Grundlage des Hintergrundwissens) · Ldr. III 32 § 4 (Grundlage des Hintergrundwissens) · Lnr. 4 § 4 · Wissen: Reichsdienst und Romfahrt (wissen) · Lnr. 11 § 4 · Ldr. III 64 § 7 (querverweis von Lnr. 4) · Begriff: Reich (begriff) · Begriff: Lehnsmann (Mann) (begriff) · Begriff: Reichsdienst und Heerfahrt (begriff) · Begriff: Lehnsherr (Herr) (begriff) · Begriff: Schadensersatz (begriff)  
Erwartet: lehnrecht-4 · Treffer: 1

## cq-104: Was ist ein Gedinge im Lehnrecht?

Erkannte Konzepte: begriff:lehnrecht, begriff:gedinge  
Belege: Lnr. 71 § 4 · Lnr. 57 § 1 · Wissen: Gedinge und Anwartschaft (wissen) · Lnr. 5 § 1 (Grundlage des Hintergrundwissens) · Lnr. 11 § 4 (Grundlage des Hintergrundwissens) · Lnr. 71 § 1 · Lnr. 71 § 8 · Lnr. 57 § 3 · Ldr. III 52 § 2 (querverweis von Lnr. 71) · Begriff: Lehnrecht (begriff) · Begriff: Gedinge (Anwartschaftslehen) (begriff) · Begriff: Gerichtsleihe (begriff) · Begriff: Gesamthandslehen (begriff) · Begriff: Lehnsmann (Mann) (begriff)  
Erwartet: lehnrecht-5, lehnrecht-10 · Treffer: 0.5

## cq-105: Was muss ein Lehnsmann seinem Herrn schwören?

Erkannte Konzepte: rolle:lehnsherr, rolle:dienstherr, rolle:lehnsmann  
Belege: Lnr. 3 § 1 · Lnr. 71 § 9 · Lnr. 71 § 16 · Lnr. 66 § 2 · Ldr. II 18 § 2 · Ldr. I 6 § 3 · Begriff: Lehnsherr (Herr) (begriff) · Begriff: Dienstherr (begriff) · Begriff: Lehnsmann (Mann) (begriff) · Begriff: Huldigung und Mannschaft (begriff) · Begriff: Treue (begriff) · Begriff: Eid (begriff)  
Erwartet: lehnrecht-3 · Treffer: 1

## cq-106: Innerhalb welcher Frist muss ein Sohn sein Lehen beim Herrn muten?

Erkannte Konzepte: begriff:lehen, rolle:sohn, rolle:lehnsherr, rolle:dienstherr  
Belege: Lnr. 18 § 1 · Lnr. 71 § 10 · Lnr. 25 § 3 · Lnr. 25 § 4 · Lnr. 13 § 2 · Lnr. 22 § 5 · Ldr. III 58 § 1 (querverweis von Lnr. 71) · Begriff: Lehen (begriff) · Begriff: Sohn (begriff) · Begriff: Lehnsherr (Herr) (begriff) · Begriff: Dienstherr (begriff) · Begriff: Lehnsmann (Mann) (begriff)  
Erwartet: lehnrecht-22 · Treffer: 1

## cq-107: Wann darf der Herr die Mannschaft ablehnen?

Erkannte Konzepte: rolle:lehnsherr, rolle:dienstherr, begriff:huldigung  
Belege: Lnr. 23 § 1 · Lnr. 77 § 1 · Wissen: Mannschaft und Belehnung (wissen) · Lnr. 3 § 1 (Grundlage des Hintergrundwissens) · Lnr. 22 § 1 (Grundlage des Hintergrundwissens) · Lnr. 64 § 2 · Lnr. 55 § 6 · Begriff: Lehnsherr (Herr) (begriff) · Begriff: Dienstherr (begriff) · Begriff: Huldigung und Mannschaft (begriff) · Begriff: Lehnsmann (Mann) (begriff) · Begriff: Mutung (Sinnen) (begriff) · Begriff: Belehnung (begriff)  
Erwartet: lehnrecht-23 · Treffer: 1

## cq-108: Was passiert mit dem Lehen, wenn der Herr dem Mann die Treue aufsagt?

Erkannte Konzepte: rolle:mann, begriff:lehen, rolle:lehnsherr, rolle:dienstherr, begriff:treue, rolle:lehnsmann, begriff:satzung  
Belege: Lnr. 55 § 6 · Lnr. 13 § 3 · Wissen: Treue und Widerstandsrecht (wissen) · Ldr. III 78 § 8 (Grundlage des Hintergrundwissens) · Lnr. 3 § 1 (Grundlage des Hintergrundwissens) · Lnr. 20 § 4 · Lnr. 55 § 1 · Begriff: Mann (begriff) · Begriff: Lehen (begriff) · Begriff: Lehnsherr (Herr) (begriff) · Begriff: Dienstherr (begriff) · Begriff: Treue (begriff) · Begriff: Lehnsmann (Mann) (begriff)  
Erwartet: lehnrecht-76 · Treffer: 0

## cq-109: Muss ein Burgmann Heerfahrt leisten?

Erkannte Konzepte: rolle:burgherr, begriff:reichsdienst, rolle:burgmann  
Belege: Lnr. 71 § 18 · Lnr. 71 § 16 · Lnr. 71 § 9 · Lnr. 72 § 4 · Lnr. 71 § 14 · Lnr. 4 § 3 · Ldr. III 52 § 2 (querverweis von Lnr. 71) · Begriff: Burgherr (begriff) · Begriff: Reichsdienst und Heerfahrt (begriff) · Begriff: Burgmann (begriff) · Begriff: Lehnsherr (Herr) (begriff) · Begriff: Burglehen (begriff) · Begriff: Burgrecht (Burggericht) (begriff)  
Erwartet: lehnrecht-71 · Treffer: 1

## cq-110: Was ist ein Fluchtsal?

Erkannte Konzepte: begriff:fluchtsal  
Belege: Lnr. 58 § 2 · Lnr. 58 § 1 · Lnr. 7 § 1 · Wissen: Gedinge und Anwartschaft (wissen) · Ldr. III 78 § 9 · Ldr. III 84 § 2 · Lnr. 26 § 5 (querverweis von Lnr. 58) · Begriff: Fluchtsal (begriff) · Begriff: Lehnsmann (Mann) (begriff) · Begriff: Lehnsherr (Herr) (begriff) · Begriff: Gewette (begriff) · Begriff: Treue (begriff)  
Erwartet: lehnrecht-58 · Treffer: 1

## cq-111: Darf der Lehnsherr im Haus oder in einer Burg Lehngericht halten?

Erkannte Konzepte: rolle:lehnsherr, rolle:buerge, begriff:gebaeude, begriff:burg  
Belege: Lnr. 65 § 17 · Lnr. 50 § 3 · Lnr. 68 § 10 · Wissen: Lehnsgericht (wissen) · Lnr. 71 § 19 · Lnr. 72 § 1 · Lnr. 66 § 5 (querverweis von Lnr. 65) · Lnr. 67 § 3 (querverweis von Lnr. 65) · Lnr. 25 § 4 (querverweis von Lnr. 50) · Begriff: Lehnsherr (Herr) (begriff) · Begriff: Bürge (begriff) · Begriff: Gebäude (begriff) · Begriff: Burg (begriff) · Begriff: Lehnsgericht (begriff) · Begriff: Lehnsmann (Mann) (begriff) · Begriff: Mutung (Sinnen) (begriff)  
Erwartet: lehnrecht-65 · Treffer: 1

## cq-112: Ab welchem Alter ist ein Kind im Lehnrecht mündig?

Erkannte Konzepte: begriff:lehnrecht, begriff:muendigkeit  
Belege: Ldr. I 42 § 1 · Ldr. I 25 § 2 · Wissen: Erbfähigkeit und Alter: keine Grenze von 14 Jahren (wissen) · Wissen: Mündigkeit: Jahre und Tage (wissen) · Ldr. I 33 § 1 (Grundlage des Hintergrundwissens) · Lnr. 26 § 1 (Grundlage des Hintergrundwissens) · Begriff: Lehnrecht (begriff) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Mann (begriff) · Begriff: Vormundschaft (begriff)  
Erwartet: lehnrecht-26 · Treffer: 1

## cq-113: Wie viel Gewette zahlt ein Lehnsmann seinem Herrn?

Erkannte Konzepte: rolle:lehnsherr, begriff:gewette, rolle:dienstherr, rolle:lehnsmann  
Belege: Ldr. II 42 § 4 · Lnr. 68 § 1 · Lnr. 55 § 2 · Lnr. 65 § 1 · Lnr. 65 § 6 · Lnr. 68 § 8 · Ldr. II 44 § 3 (querverweis von Ldr. II 42) · Ldr. II 43 § 1 (querverweis von Ldr. II 42) · Lnr. 65 § 8 (querverweis von Lnr. 68) · Begriff: Lehnsherr (Herr) (begriff) · Begriff: Gewette (begriff) · Begriff: Dienstherr (begriff) · Begriff: Lehnsmann (Mann) (begriff) · Begriff: Lehen (begriff)  
Erwartet: lehnrecht-68 · Treffer: 1

## cq-114: Können Brüder ein Lehen gemeinsam empfangen?

Erkannte Konzepte: begriff:lehen, rolle:erwerber, rolle:bruder, begriff:gesamthand  
Belege: Lnr. 71 § 4 · Ldr. I 12 § 1 · Lnr. 32 § 1 · Lnr. 32 § 3 · Lnr. 32 § 2 · Lnr. 8 § 1 · Ldr. III 52 § 2 (querverweis von Lnr. 71) · Ldr. III 58 § 1 (querverweis von Lnr. 71) · Begriff: Lehen (begriff) · Begriff: Erwerber (Käufer) (begriff) · Begriff: Bruder (begriff) · Begriff: Gesamthandslehen (begriff) · Begriff: Gerichtsleihe (begriff) · Begriff: Gedinge (Anwartschaftslehen) (begriff)  
Erwartet: lehnrecht-32 · Treffer: 1
