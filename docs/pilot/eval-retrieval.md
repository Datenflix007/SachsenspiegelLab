# Evaluation: Retrieval

```json
{
  "modell": null,
  "embedding": "Xenova/multilingual-e5-small",
  "fragen": 38,
  "retrieval": {
    "recallMittel": 1,
    "ersterTrefferAufRang1": 30,
    "ohneTreffer": []
  }
}
```

## cq-01: Wer ist Vormund einer Witwe?

Erkannte Konzepte: rolle:witwe, rolle:vormund  
Belege: Ldr. I 41 § 1 · Ldr. I 44 § 1 · Ldr. I 45 § 1 · Ldr. I 45 § 2 · Ldr. I 43 § 1 · Ldr. I 46 § 1 · Ldr. I 47 § 1 (gleiche Rolle) · Begriff: Witwe (begriff) · Begriff: Vormund (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Klage (begriff)  
Erwartet: lr-i-45 · Treffer: 1

## cq-02: Wer ist Vormund einer Ehefrau?

Erkannte Konzepte: rolle:ehefrau, rolle:vormund  
Belege: Ldr. I 45 § 1 · Ldr. I 42 § 2 · Ldr. I 41 § 1 · Ldr. I 45 § 2 · Ldr. I 47 § 1 · Ldr. I 44 § 1 · Begriff: Ehefrau (begriff) · Begriff: Vormund (begriff) · Begriff: Ehemann (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Ebenbürtigkeit (begriff) · Begriff: Recht der Geburt (Stand) (begriff) · Begriff: Witwe (begriff)  
Erwartet: lr-i-42, lr-i-45 · Treffer: 1

## cq-03: Was darf eine Ehefrau ohne Zustimmung ihres Mannes nicht tun?

Erkannte Konzepte: rolle:mann, rolle:ehefrau  
Belege: Ldr. I 20 § 1 · Ldr. I 45 § 2 · Ldr. I 31 § 1 · Ldr. I 31 § 2 · Ldr. I 45 § 1 · Ldr. I 11 § 1 · Ldr. I 21 § 1 (querverweis von Ldr. I 20) · Begriff: Mann (begriff) · Begriff: Ehefrau (begriff) · Begriff: Mann von ritterlicher Art (begriff)  
Erwartet: lr-i-31, lr-i-45 · Treffer: 1

## cq-04: Darf eine unverheiratete Frau ihr Eigen ohne Erlaubnis ihres Vormunds verkaufen?

Erkannte Konzepte: rolle:frau, rolle:unverheiratete-frau, rolle:vormund, begriff:eigen, begriff:verfuegung, rolle:veraeusserer  
Belege: Ldr. I 45 § 2 · Ldr. I 44 § 1 · Ldr. I 45 § 1 · Ldr. I 9 § 1 · Ldr. I 9 § 2 · Ldr. I 9 § 4 · Begriff: Frau (begriff) · Begriff: Unverheiratete Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Eigen (begriff)  
Erwartet: lr-i-45 · Treffer: 1

## cq-05: Wann braucht eine unverheiratete Frau doch die Erlaubnis ihres Vormunds, um ihr Eigen zu verkaufen?

Erkannte Konzepte: rolle:frau, rolle:unverheiratete-frau, rolle:vormund, begriff:eigen, begriff:verfuegung, rolle:veraeusserer  
Belege: Ldr. I 45 § 2 · Ldr. I 44 § 1 · Ldr. I 9 § 1 · Ldr. I 45 § 1 · Ldr. I 9 § 2 · Ldr. I 9 § 4 · Begriff: Frau (begriff) · Begriff: Unverheiratete Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Eigen (begriff)  
Erwartet: lr-i-45 · Treffer: 1

## cq-06: Was kann eine Jungfrau oder Witwe tun, wenn ihr Vormund sie aus ihrem Gut verdrängt?

Erkannte Konzepte: rolle:maget, rolle:witwe, rolle:vormund  
Belege: Ldr. I 41 § 1 · Ldr. I 44 § 1 · Ldr. I 45 § 2 · Ldr. I 46 § 1 · Ldr. I 45 § 1 · Ldr. I 20 § 3 · Ldr. I 11 § 1 (gleiche Rolle) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Witwe (begriff) · Begriff: Vormund (begriff) · Begriff: Klage (begriff)  
Erwartet: lr-i-41 · Treffer: 1

## cq-07: Was geschieht mit einem Vormund, der nach dreimaliger Ladung nicht vor Gericht erscheint?

Erkannte Konzepte: rolle:vormund, begriff:ladung  
Belege: Ldr. I 41 § 1 · Ldr. I 67 § 2 · Ldr. I 63 § 5 · Ldr. I 44 § 1 · Ldr. I 42 § 1 · Ldr. I 46 § 1 · Begriff: Vormund (begriff) · Begriff: Ladung vor Gericht (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Klage (begriff) · Begriff: Eigen (begriff) · Begriff: Lehen (begriff) · Begriff: Leibzucht (begriff) · Begriff: Witwe (begriff)  
Erwartet: lr-i-41 · Treffer: 1

## cq-08: Wann wird der Richter selbst Vormund einer Frau?

Erkannte Konzepte: rolle:frau, rolle:vormund, rolle:richter  
Belege: Ldr. I 41 § 1 · Ldr. I 43 § 1 · Ldr. I 47 § 2 · Ldr. I 44 § 1 · Ldr. I 47 § 1 · Ldr. I 46 § 1 · Ldr. I 45 § 1 (querverweis von Ldr. I 41) · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Richter (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Klage (begriff)  
Erwartet: lr-i-41 · Treffer: 1

## cq-09: Wann darf oder muss der Richter einer Frau einen Vormund geben?

Erkannte Konzepte: rolle:frau, rolle:vormund, rolle:richter  
Belege: Ldr. I 43 § 1 · Ldr. I 44 § 1 · Ldr. I 41 § 1 · Ldr. I 47 § 2 · Ldr. I 47 § 1 · Ldr. I 46 § 1 · Ldr. I 45 § 2 (gleiche Rolle) · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Richter (begriff) · Begriff: Notklage (begriff) · Begriff: Handhafte Tat (begriff)  
Erwartet: lr-i-43, lr-i-44 · Treffer: 1

## cq-10: Wer kann Vormund einer Frau sein, wenn die Klage zum Zweikampf führt?

Erkannte Konzepte: rolle:frau, rolle:vormund, begriff:klage, rolle:klaeger  
Belege: Ldr. I 43 § 1 · Ldr. I 42 § 2 · Ldr. I 42 § 1 · Ldr. I 46 § 1 · Ldr. I 41 § 1 · Ldr. I 44 § 1 · Ldr. I 47 § 1 (querverweis von Ldr. I 43) · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Klage (begriff) · Begriff: Kläger (begriff)  
Erwartet: lr-i-43 · Treffer: 1

## cq-11: Müssen Frauen vor Gericht einen Vormund haben?

Erkannte Konzepte: rolle:frau, rolle:vormund  
Belege: Ldr. I 46 § 1 · Ldr. I 47 § 1 · Ldr. I 41 § 1 · Ldr. I 44 § 1 · Ldr. I 43 § 1 · Ldr. I 47 § 2 · Ldr. I 45 § 2 (gleiche Rolle) · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Klage (begriff)  
Erwartet: lr-i-46 · Treffer: 1

## cq-12: Wer leistet den Eid, wenn eine Frau vor Gericht schwören muss?

Erkannte Konzepte: rolle:frau, begriff:eid  
Belege: Ldr. I 47 § 1 · Ldr. I 20 § 9 · Ldr. I 20 § 6 · Ldr. I 47 § 2 · Ldr. II 11 § 1 · Ldr. I 7 § 1 · Ldr. I 43 § 1 (querverweis von Ldr. I 47) · Ldr. I 21 § 1 (querverweis von Ldr. I 20) · Ldr. I 22 § 4 (querverweis von Ldr. I 20) · Begriff: Frau (begriff) · Begriff: Eid (begriff) · Begriff: Vormund (begriff) · Begriff: Rechter (natürlicher) Vormund (begriff)  
Erwartet: lr-i-47 · Treffer: 1

## cq-13: Wie lange dauert die Vormundschaft eines vom Gericht bestellten Vormunds?

Erkannte Konzepte: rolle:vormund, rolle:gerichtlicher-vormund, begriff:vormundschaft  
Belege: Ldr. I 47 § 2 · Ldr. I 44 § 1 · Ldr. I 47 § 1 · Ldr. I 43 § 1 · Ldr. I 41 § 1 · Ldr. I 42 § 1 · Begriff: Vormund (begriff) · Begriff: Vom Gericht bestellter Vormund (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Frau (begriff)  
Erwartet: lr-i-47 · Treffer: 1

## cq-14: Wer muss für eine Frau die Gewähr geloben und leisten?

Erkannte Konzepte: rolle:frau, begriff:gewaehrschaft  
Belege: Ldr. I 47 § 1 · Ldr. I 47 § 2 · Ldr. II 15 § 1 · Ldr. I 9 § 1 · Ldr. I 9 § 5 · Ldr. III 85 § 1 · Ldr. I 43 § 1 (querverweis von Ldr. I 47) · Ldr. I 46 § 1 (gleiche Rolle) · Begriff: Frau (begriff) · Begriff: Gewähr (Gewährschaft) (begriff) · Begriff: Eid (begriff) · Begriff: Vormund (begriff)  
Erwartet: lr-i-47 · Treffer: 1

## cq-15: Ab welchem Alter ist ein Mann mündig?

Erkannte Konzepte: rolle:mann, begriff:muendigkeit  
Belege: Ldr. I 42 § 1 · Ldr. I 42 § 2 · Ldr. I 2 § 1 · Ldr. I 6 § 1 · Ldr. II 65 § 1 · Ldr. I 19 § 2 · Ldr. I 45 § 1 (querverweis von Ldr. I 42) · Begriff: Mann (begriff) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Klage (begriff) · Begriff: Buße und Wergeld (begriff)  
Erwartet: lr-i-42 · Treffer: 1

## cq-16: Verliert ein alter Mann Buße oder Wergeld, wenn er einen Vormund nimmt?

Erkannte Konzepte: rolle:mann, rolle:vormund, begriff:muendigkeit, begriff:busse-wergeld  
Belege: Ldr. I 42 § 1 · Ldr. I 42 § 2 · Ldr. I 41 § 1 · Ldr. I 8 § 2 · Ldr. I 44 § 1 · Ldr. I 45 § 2 · Begriff: Mann (begriff) · Begriff: Vormund (begriff) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Buße und Wergeld (begriff)  
Erwartet: lr-i-42 · Treffer: 1

## cq-17: Woran erkennt man, ob jemand mündig ist, wenn sein Alter unbekannt ist?

Erkannte Konzepte: begriff:muendigkeit  
Belege: Ldr. I 42 § 1 · Ldr. I 42 § 2 · Ldr. I 2 § 1 · Ldr. I 19 § 2 · Ldr. III 29 § 2 · Ldr. III 42 § 6 · Ldr. I 45 § 2 (querverweis von Ldr. I 42) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Mann (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Klage (begriff) · Begriff: Buße und Wergeld (begriff) · Begriff: Kind / Minderjähriger (begriff)  
Erwartet: lr-i-42 · Treffer: 1

## cq-18: Wer hat die Gewere am Gut der Ehefrau?

Erkannte Konzepte: rolle:ehefrau, begriff:gewere  
Belege: Ldr. I 31 § 1 · Ldr. I 45 § 2 · Ldr. I 20 § 4 · Ldr. I 31 § 2 · Ldr. I 20 § 6 · Ldr. I 20 § 7 · Ldr. I 45 § 1 (querverweis von Ldr. I 31) · Begriff: Ehefrau (begriff) · Begriff: Gewere (begriff) · Begriff: Ehemann (begriff) · Begriff: Fahrende Habe (begriff) · Begriff: Gerade (begriff)  
Erwartet: lr-i-31 · Treffer: 1

## cq-19: Was vererbt eine Frau, die vor ihrem Mann stirbt?

Erkannte Konzepte: rolle:mann, rolle:frau, rolle:ehemann, rolle:ehefrau  
Belege: Ldr. I 31 § 1 · Ldr. I 20 § 7 · Ldr. I 11 § 1 · Ldr. I 31 § 2 · Ldr. I 45 § 1 · Ldr. I 20 § 4 · Begriff: Mann (begriff) · Begriff: Frau (begriff) · Begriff: Ehemann (begriff) · Begriff: Ehefrau (begriff) · Begriff: Gewere (begriff) · Begriff: Fahrende Habe (begriff) · Begriff: Gerade (begriff) · Begriff: Eigen (begriff)  
Erwartet: lr-i-20, lr-i-31 · Treffer: 1

## cq-20: In welches Recht fällt eine Witwe nach dem Tod ihres Mannes zurück?

Erkannte Konzepte: rolle:mann, rolle:witwe  
Belege: Ldr. I 45 § 1 · Ldr. I 20 § 3 · Ldr. I 20 § 2 · Ldr. I 20 § 7 · Ldr. I 20 § 4 · Ldr. I 41 § 1 · Begriff: Mann (begriff) · Begriff: Witwe (begriff) · Begriff: Ehemann (begriff) · Begriff: Ehefrau (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Ebenbürtigkeit (begriff) · Begriff: Recht der Geburt (Stand) (begriff) · Begriff: Schwertmage (begriff)  
Erwartet: lr-i-45 · Treffer: 1

## cq-21: Welche Gerichte müssen die Pfleghaften besuchen?

Erkannte Konzepte: rolle:pfleghafter  
Belege: Ldr. I 2 § 3 · Ldr. I 2 § 1 · Ldr. I 2 § 2 · Ldr. I 2 § 4 · Ldr. III 45 § 4 · Lnr. 79 § 1 · Begriff: Pfleghafter (begriff) · Begriff: Gerichtspflicht (Dingpflicht) (begriff) · Begriff: Eigen (begriff) · Begriff: Fronbote (begriff) · Begriff: Christ (jeder christliche Mann) (begriff) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Schöffenbarfreier (begriff) · Begriff: Stände der Freien (begriff)  
Erwartet: lr-i-2 · Treffer: 1

## cq-22: Was muss der Bauermeister im Gericht anzeigen?

Erkannte Konzepte: rolle:bauermeister, begriff:ruege  
Belege: Ldr. I 2 § 4 · Ldr. I 13 § 2 · Ldr. I 2 § 1 · Ldr. I 2 § 2 · Ldr. I 2 § 3 · Ldr. III 86 § 1 · Begriff: Bauermeister (begriff) · Begriff: Rüge (Anzeige von Vergehen) (begriff) · Begriff: Landsasse (begriff) · Begriff: Gerichtspflicht (Dingpflicht) (begriff) · Begriff: Ungericht (Straftat) (begriff) · Begriff: Kind / Minderjähriger (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Eid (begriff)  
Erwartet: lr-i-2 · Treffer: 1

## cq-23: Wer hat den ersten Heerschild?

Erkannte Konzepte: begriff:heerschild  
Belege: Ldr. I 3 § 2 · Ldr. I 3 § 1 · Ldr. I 3 § 3 · Lnr. 1 § 1 · Lnr. 54 § 2 · Lnr. 69 § 1 · Begriff: Heerschild (begriff) · Begriff: König (begriff) · Begriff: Geistliche (Bischöfe, Äbte, Äbtissinnen) (begriff) · Begriff: Laienfürst (begriff) · Begriff: Freier Herr (begriff)  
Erwartet: lr-i-3 · Treffer: 1

## cq-24: Wem hat Gott das weltliche Schwert gegeben?

Erkannte Konzepte: –  
Belege: Ldr. I 1 § 1 · Ldr. III 63 § 1 · Ldr. III 44 § 1 · Lnr. 67 § 1 · Ldr. I 2 § 4 · Begriff: Papst (begriff) · Begriff: Zwei-Schwerter-Lehre (begriff) · Begriff: Kaiser (begriff) · Begriff: Geistliche (Bischöfe, Äbte, Äbtissinnen) (begriff)  
Erwartet: lr-i-1 · Treffer: 1

## cq-25: Wer erbt zuerst, wenn mehrere Verwandte vorhanden sind?

Erkannte Konzepte: –  
Belege: Ldr. I 9 § 2 · Ldr. I 17 § 1 · Ldr. III 76 § 1 · Ldr. I 27 § 1 · Ldr. I 4 § 1 · Ldr. I 19 § 1 · Begriff: Veräußerer (Verkäufer) (begriff) · Begriff: Erbe (begriff) · Begriff: Auflassung (begriff) · Begriff: Lehen (begriff)  
Erwartet: lr-i-3 · Treffer: 1

## cq-26: Welche Regeln gelten für Frauen (einschließlich Ehefrauen, Witwen und Jungfrauen)?

Erkannte Konzepte: rolle:frau, rolle:ehefrau, rolle:maget, rolle:witwe  
Belege: Ldr. I 45 § 2 · Ldr. I 41 § 1 · Ldr. I 45 § 1 · Ldr. I 44 § 1 · Ldr. I 46 § 1 · Ldr. I 20 § 4 · Begriff: Frau (begriff) · Begriff: Ehefrau (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Witwe (begriff) · Begriff: Verfügung über Gut (begriff) · Begriff: Gewere (begriff) · Begriff: Eigen (begriff)  
Erwartet: lr-i-5, lr-i-11, lr-i-17, lr-i-20, lr-i-31, lr-i-41, lr-i-45, lr-i-46, lr-i-47 · Treffer: 0.4444444444444444

## cq-27: Welche Artikel verweisen auf Ldr. I 45?

Erkannte Konzepte: –  
Belege: Wissen: Aufbau: Landrecht und Lehnrecht (wissen) · Wissen: Kirchliche Kritik (wissen) · Ldr. III 44 § 3 · Ldr. II 46 § 1 · Lnr. 40 § 1 · Ldr. I 45 § 1  
Erwartet: lr-i-31, lr-i-41, lr-i-42 · Treffer: 0

## cq-28: Darf eine Witwe wieder heiraten?

Erkannte Konzepte: rolle:witwe  
Belege: Ldr. I 41 § 1 · Ldr. I 20 § 2 · Ldr. I 45 § 1 · Ldr. I 31 § 2 · Ldr. I 20 § 3 · Ldr. I 44 § 1 · Begriff: Witwe (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Vormund (begriff) · Begriff: Klage (begriff) · Begriff: Eigen (begriff) · Begriff: Lehen (begriff) · Begriff: Leibzucht (begriff)  
Erwartet: (keine Aussage) · Treffer: –

## cq-29: Welche Strafe steht auf Diebstahl?

Erkannte Konzepte: –  
Belege: Ldr. II 13 § 1 · Ldr. I 6 § 2 · Ldr. I 39 § 1 · Ldr. II 13 § 6 · Ldr. II 13 § 3 · Ldr. III 22 § 2 · Ldr. I 7 § 1 (querverweis von Ldr. I 6) · Ldr. I 4 § 1 (querverweis von Ldr. I 6) · Begriff: Erbe (begriff) · Begriff: Nachlassschulden (Erbenhaftung) (begriff) · Begriff: Fahrende Habe (begriff) · Begriff: Bürgschaft und Gelöbnis (begriff) · Begriff: Zeugenbeweis (Gerichtszeugnis) (begriff)  
Erwartet: lr-ii-13 · Treffer: 1

## cq-30: Was darf ein Mann seiner Frau als Morgengabe geben?

Erkannte Konzepte: rolle:mann, rolle:frau, rolle:ehemann, rolle:ehefrau, begriff:morgengabe  
Belege: Ldr. I 20 § 8 · Ldr. I 20 § 1 · Ldr. I 20 § 9 · Ldr. I 20 § 4 · Ldr. I 20 § 6 · Ldr. I 20 § 7 · Ldr. I 21 § 1 (querverweis von Ldr. I 20) · Ldr. I 22 § 4 (querverweis von Ldr. I 20) · Ldr. I 24 § 1 (querverweis von Ldr. I 20) · Begriff: Mann (begriff) · Begriff: Frau (begriff) · Begriff: Ehemann (begriff) · Begriff: Ehefrau (begriff) · Begriff: Morgengabe (begriff) · Begriff: Mann von ritterlicher Art (begriff) · Begriff: Eid (begriff)  
Erwartet: lr-i-20 · Treffer: 1

## cq-31: Wie lange dauert der Mutterschutz?

Erkannte Konzepte: –  
Belege: Ldr. I 47 § 2 · Ldr. III 75 § 3 · Lnr. 68 § 13 · Ldr. I 20 § 2 · Ldr. I 42 § 2 · Ldr. I 42 § 1 · Ldr. I 43 § 1 (querverweis von Ldr. I 47) · Begriff: Vom Gericht bestellter Vormund (begriff) · Begriff: Frau (begriff) · Begriff: Gewähr (Gewährschaft) (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Richter (begriff)  
Erwartet: (keine Aussage) · Treffer: –

## cq-32: Was regelt der Sachsenspiegel zum Buchdruck?

Erkannte Konzepte: –  
Belege: Ldr. I 18 § 3 · Ldr. I 18 § 1 · Ldr. I 18 § 2 · Ldr. I 61 § 4 · Ldr. II 66 § 1 · Ldr. III 70 § 1 · Ldr. I 17 § 1 (querverweis von Ldr. I 18) · Ldr. I 19 § 2 (querverweis von Ldr. I 18) · Begriff: Sachse (begriff) · Begriff: Urteilsschelte (begriff) · Begriff: Gerichtlicher Zweikampf (begriff)  
Erwartet: (keine Aussage) · Treffer: –

## cq-33: Was darf ein Mann von ritterlicher Art seiner Frau als Morgengabe geben?

Erkannte Konzepte: rolle:mann, rolle:frau, rolle:ehemann, rolle:ehefrau, rolle:ritterbuertiger, begriff:morgengabe  
Belege: Ldr. I 20 § 1 · Ldr. I 20 § 8 · Ldr. I 20 § 4 · Ldr. I 20 § 9 · Ldr. I 20 § 6 · Ldr. I 20 § 7 · Ldr. I 21 § 1 (querverweis von Ldr. I 20) · Ldr. I 22 § 4 (querverweis von Ldr. I 20) · Ldr. I 24 § 1 (querverweis von Ldr. I 20) · Begriff: Mann (begriff) · Begriff: Frau (begriff) · Begriff: Ehemann (begriff) · Begriff: Ehefrau (begriff) · Begriff: Mann von ritterlicher Art (begriff) · Begriff: Morgengabe (begriff) · Begriff: Musteil (begriff) · Begriff: Gerade (begriff)  
Erwartet: lr-i-20 · Treffer: 1

## cq-34: Wer erbt, wenn ein Mann ohne Kinder stirbt und sein Vater schon tot ist?

Erkannte Konzepte: rolle:mann, rolle:vater  
Belege: Ldr. I 17 § 1 · Ldr. I 11 § 1 · Ldr. I 13 § 1 · Ldr. I 10 § 1 · Ldr. III 10 § 1 · Begriff: Mann (begriff) · Begriff: Vater (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Mutter (begriff) · Begriff: Sohn (begriff) · Begriff: Erbe (begriff) · Begriff: Ganerben (begriff) · Begriff: Sippe (Verwandtschaftsgrade) (begriff)  
Erwartet: lr-i-17 · Treffer: 1

## cq-35: Welche Rechte behielten die Sachsen gegen den Willen Karls?

Erkannte Konzepte: rolle:sachse  
Belege: Ldr. I 18 § 1 · Ldr. I 18 § 3 · Ldr. I 18 § 2 · Ldr. Vorr. § 3 · Ldr. III 53 § 1 · Ldr. III 73 § 2 · Ldr. I 17 § 1 (querverweis von Ldr. I 18) · Begriff: Sachse (begriff) · Begriff: Urteilsschelte (begriff) · Begriff: Gerichtlicher Zweikampf (begriff) · Begriff: Unschuldseid (begriff)  
Erwartet: lr-i-18 · Treffer: 1

## cq-36: Können Schwaben von der weiblichen Seite erben?

Erkannte Konzepte: rolle:erbe, begriff:erbe, rolle:schwabe  
Belege: Ldr. I 17 § 2 · Ldr. I 19 § 1 · Ldr. I 19 § 2 · Ldr. I 17 § 1 · Ldr. I 5 § 2 · Ldr. I 27 § 1 · Begriff: Erbe (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Schwabe (begriff) · Begriff: Heergewäte (begriff) · Begriff: Sippe (Verwandtschaftsgrade) (begriff) · Begriff: Urteilsschelte (begriff)  
Erwartet: lr-i-17 · Treffer: 1

## cq-37: Was muss ein Vater seinen Kindern nach dem Tod der Mutter herausgeben?

Erkannte Konzepte: rolle:vater, rolle:mutter  
Belege: Ldr. I 11 § 1 · Ldr. I 17 § 1 · Ldr. I 13 § 1 · Ldr. I 10 § 1 · Ldr. I 20 § 5 · Ldr. I 20 § 7 · Begriff: Vater (begriff) · Begriff: Mutter (begriff) · Begriff: Kind / Minderjähriger (begriff) · Begriff: Vormundschaft (begriff)  
Erwartet: lr-i-11 · Treffer: 1

## cq-38: Muss ein Bruder den Schaden mittragen, wenn sein Bruder das gemeinsame Gut verspielt?

Erkannte Konzepte: rolle:bruder, begriff:gemeinschaftsgut  
Belege: Ldr. I 12 § 1 · Lnr. 32 § 2 · Lnr. 32 § 3 · Ldr. I 14 § 1 · Ldr. I 14 § 2 · Lnr. 8 § 1 · Ldr. I 13 § 1 (querverweis von Ldr. I 12) · Begriff: Bruder (begriff) · Begriff: Gemeinsames Gut (begriff) · Begriff: Ehemann (begriff)  
Erwartet: lr-i-12 · Treffer: 1
