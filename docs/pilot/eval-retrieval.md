# Evaluation: Retrieval

```json
{
  "modell": null,
  "embedding": "Xenova/multilingual-e5-small",
  "fragen": 30,
  "retrieval": {
    "recallMittel": 0.968,
    "ersterTrefferAufRang1": 19,
    "ohneTreffer": []
  }
}
```

## cq-01: Wer ist Vormund einer Witwe?

Erkannte Konzepte: rolle:witwe, rolle:vormund  
Belege: Ldr. I 41 § 1 · Ldr. I 45 § 1 · Ldr. I 45 § 2 · Ldr. I 42 § 1 · Ldr. I 47 § 2  
Erwartet: lr-i-45 · Treffer: 1

## cq-02: Wer ist Vormund einer Ehefrau?

Erkannte Konzepte: rolle:ehefrau, rolle:vormund  
Belege: Ldr. I 45 § 2 · Ldr. I 41 § 1 · Ldr. I 45 § 1 · Ldr. I 42 § 1 · Ldr. I 31 § 1  
Erwartet: lr-i-42, lr-i-45 · Treffer: 1

## cq-03: Was darf eine Ehefrau ohne Zustimmung ihres Mannes nicht tun?

Erkannte Konzepte: rolle:mann, rolle:ehefrau  
Belege: Ldr. I 45 § 2 · Ldr. I 42 § 1 · Ldr. I 31 § 1 · Ldr. I 45 § 1 · Ldr. I 31 § 2  
Erwartet: lr-i-31, lr-i-45 · Treffer: 1

## cq-04: Darf eine unverheiratete Frau ihr Eigen ohne Erlaubnis ihres Vormunds verkaufen?

Erkannte Konzepte: rolle:frau, rolle:unverheiratete-frau, rolle:vormund, begriff:eigen, begriff:verfuegung  
Belege: Ldr. I 45 § 2 · Ldr. I 41 § 1 · Ldr. I 47 § 1 · Ldr. I 45 § 1 · Ldr. I 47 § 2 · Ldr. I 31 § 2 (querverweis von Ldr. I 45)  
Erwartet: lr-i-45 · Treffer: 1

## cq-05: Wann braucht eine unverheiratete Frau doch die Erlaubnis ihres Vormunds, um ihr Eigen zu verkaufen?

Erkannte Konzepte: rolle:frau, rolle:unverheiratete-frau, rolle:vormund, begriff:eigen, begriff:verfuegung  
Belege: Ldr. I 45 § 2 · Ldr. I 41 § 1 · Ldr. I 47 § 1 · Ldr. I 47 § 2 · Ldr. I 42 § 1  
Erwartet: lr-i-45 · Treffer: 1

## cq-06: Was kann eine Jungfrau oder Witwe tun, wenn ihr Vormund sie aus ihrem Gut verdrängt?

Erkannte Konzepte: rolle:maget, rolle:witwe, rolle:vormund  
Belege: Ldr. I 41 § 1 · Ldr. I 45 § 2 · Ldr. I 45 § 1 · Ldr. I 42 § 1 · Ldr. I 44 § 1  
Erwartet: lr-i-41 · Treffer: 1

## cq-07: Was geschieht mit einem Vormund, der nach dreimaliger Ladung nicht vor Gericht erscheint?

Erkannte Konzepte: rolle:vormund, begriff:ladung  
Belege: Ldr. I 41 § 1 · Ldr. I 42 § 1 · Ldr. I 47 § 2 · Ldr. I 45 § 2 · Ldr. I 45 § 1  
Erwartet: lr-i-41 · Treffer: 1

## cq-08: Wann wird der Richter selbst Vormund einer Frau?

Erkannte Konzepte: rolle:frau, rolle:vormund, rolle:richter  
Belege: Ldr. I 41 § 1 · Ldr. I 47 § 2 · Ldr. I 47 § 1 · Ldr. I 43 § 1 · Ldr. I 45 § 1 · Ldr. I 44 § 1 (querverweis von Ldr. I 41)  
Erwartet: lr-i-41 · Treffer: 1

## cq-09: Wann darf oder muss der Richter einer Frau einen Vormund geben?

Erkannte Konzepte: rolle:frau, rolle:vormund, rolle:richter  
Belege: Ldr. I 41 § 1 · Ldr. I 47 § 2 · Ldr. I 47 § 1 · Ldr. I 43 § 1 · Ldr. I 44 § 1 · Ldr. I 45 § 1 (querverweis von Ldr. I 41)  
Erwartet: lr-i-43, lr-i-44 · Treffer: 1

## cq-10: Wer kann Vormund einer Frau sein, wenn die Klage zum Zweikampf führt?

Erkannte Konzepte: rolle:frau, rolle:vormund, begriff:klage  
Belege: Ldr. I 41 § 1 · Ldr. I 47 § 2 · Ldr. I 43 § 1 · Ldr. I 47 § 1 · Ldr. I 42 § 1 · Ldr. I 44 § 1 (querverweis von Ldr. I 41)  
Erwartet: lr-i-43 · Treffer: 1

## cq-11: Müssen Frauen vor Gericht einen Vormund haben?

Erkannte Konzepte: rolle:frau, rolle:vormund  
Belege: Ldr. I 41 § 1 · Ldr. I 47 § 2 · Ldr. I 47 § 1 · Ldr. I 46 § 1 · Ldr. I 42 § 1 · Ldr. I 44 § 1 (querverweis von Ldr. I 41)  
Erwartet: lr-i-46 · Treffer: 1

## cq-12: Wer leistet den Eid, wenn eine Frau vor Gericht schwören muss?

Erkannte Konzepte: rolle:frau, begriff:eid  
Belege: Ldr. I 47 § 1 · Ldr. I 47 § 2 · Ldr. I 41 § 1 · Ldr. I 43 § 1 · Ldr. I 46 § 1  
Erwartet: lr-i-47 · Treffer: 1

## cq-13: Wie lange dauert die Vormundschaft eines vom Gericht bestellten Vormunds?

Erkannte Konzepte: rolle:vormund, rolle:gerichtlicher-vormund, begriff:vormundschaft  
Belege: Ldr. I 47 § 2 · Ldr. I 41 § 1 · Ldr. I 42 § 1 · Ldr. I 45 § 2 · Ldr. I 47 § 1  
Erwartet: lr-i-47 · Treffer: 1

## cq-14: Wer muss für eine Frau die Gewähr geloben und leisten?

Erkannte Konzepte: rolle:frau, begriff:gewaehrschaft  
Belege: Ldr. I 47 § 1 · Ldr. I 47 § 2 · Ldr. I 41 § 1 · Ldr. I 43 § 1 · Ldr. I 46 § 1  
Erwartet: lr-i-47 · Treffer: 1

## cq-15: Ab welchem Alter ist ein Mann mündig?

Erkannte Konzepte: rolle:mann, begriff:muendigkeit  
Belege: Ldr. I 42 § 1 · Ldr. I 2 § 1 · Ldr. I 42 § 2 · Ldr. I 45 § 1 · Ldr. I 45 § 2  
Erwartet: lr-i-42 · Treffer: 1

## cq-16: Verliert ein alter Mann Buße oder Wergeld, wenn er einen Vormund nimmt?

Erkannte Konzepte: rolle:mann, rolle:vormund, begriff:muendigkeit, begriff:busse-wergeld  
Belege: Ldr. I 42 § 1 · Ldr. I 41 § 1 · Ldr. I 45 § 2 · Ldr. I 45 § 1 · Ldr. I 47 § 2  
Erwartet: lr-i-42 · Treffer: 1

## cq-17: Woran erkennt man, ob jemand mündig ist, wenn sein Alter unbekannt ist?

Erkannte Konzepte: begriff:muendigkeit  
Belege: Ldr. I 42 § 1 · Ldr. I 2 § 1 · Ldr. I 42 § 2 · Ldr. I 2 § 4 · Ldr. I 2 § 2  
Erwartet: lr-i-42 · Treffer: 1

## cq-18: Wer hat die Gewere am Gut der Ehefrau?

Erkannte Konzepte: rolle:ehefrau, begriff:gewere  
Belege: Ldr. I 45 § 2 · Ldr. I 31 § 1 · Ldr. I 31 § 2 · Ldr. I 41 § 1 · Ldr. I 45 § 1 · Ldr. I 43 § 1 (querverweis von Ldr. I 45)  
Erwartet: lr-i-31 · Treffer: 1

## cq-19: Was vererbt eine Frau, die vor ihrem Mann stirbt?

Erkannte Konzepte: rolle:mann, rolle:frau, rolle:ehemann, rolle:ehefrau  
Belege: Ldr. I 45 § 1 · Ldr. I 31 § 1 · Ldr. I 45 § 2 · Ldr. I 31 § 2 · Ldr. I 42 § 1  
Erwartet: lr-i-31 · Treffer: 1

## cq-20: In welches Recht fällt eine Witwe nach dem Tod ihres Mannes zurück?

Erkannte Konzepte: rolle:mann, rolle:witwe  
Belege: Ldr. I 45 § 1 · Ldr. I 41 § 1 · Ldr. I 42 § 1 · Ldr. I 45 § 2 · Ldr. I 44 § 1  
Erwartet: lr-i-45 · Treffer: 1

## cq-21: Welche Gerichte müssen die Pfleghaften besuchen?

Erkannte Konzepte: rolle:pfleghafter  
Belege: Ldr. I 2 § 1 · Ldr. I 2 § 3 · Ldr. I 2 § 2 · Ldr. I 2 § 4 · Ldr. I 47 § 2  
Erwartet: lr-i-2 · Treffer: 1

## cq-22: Was muss der Bauermeister im Gericht anzeigen?

Erkannte Konzepte: rolle:bauermeister, begriff:ruege  
Belege: Ldr. I 2 § 4 · Ldr. I 2 § 1 · Ldr. I 2 § 2 · Ldr. I 47 § 2 · Ldr. I 41 § 1  
Erwartet: lr-i-2 · Treffer: 1

## cq-23: Wer hat den ersten Heerschild?

Erkannte Konzepte: begriff:heerschild  
Belege: Ldr. I 3 § 2 · Ldr. I 3 § 3 · Ldr. I 3 § 1 · Ldr. I 1 § 1  
Erwartet: lr-i-3 · Treffer: 1

## cq-24: Wem hat Gott das weltliche Schwert gegeben?

Erkannte Konzepte: –  
Belege: Ldr. I 1 § 1 · Ldr. I 2 § 4 · Ldr. I 2 § 2 · Ldr. I 3 § 2  
Erwartet: lr-i-1 · Treffer: 1

## cq-25: Wer erbt zuerst, wenn mehrere Verwandte vorhanden sind?

Erkannte Konzepte: –  
Belege: Ldr. I 31 § 1 · Ldr. I 3 § 3 · Ldr. I 45 § 2 · Ldr. I 3 § 2  
Erwartet: lr-i-3 · Treffer: 1

## cq-26: Welche Regeln gelten für Frauen (einschließlich Ehefrauen, Witwen und Jungfrauen)?

Erkannte Konzepte: rolle:frau, rolle:ehefrau, rolle:maget, rolle:witwe  
Belege: Ldr. I 45 § 2 · Ldr. I 45 § 1 · Ldr. I 41 § 1 · Ldr. I 31 § 1 · Ldr. I 47 § 1 · Ldr. I 31 § 2 (querverweis von Ldr. I 45)  
Erwartet: lr-i-31, lr-i-41, lr-i-45, lr-i-46, lr-i-47 · Treffer: 0.8

## cq-27: Welche Artikel verweisen auf Ldr. I 45?

Erkannte Konzepte: –  
Belege: Ldr. I 3 § 2 · Ldr. I 3 § 3 · Ldr. I 42 § 1  
Erwartet: lr-i-31, lr-i-41, lr-i-42 · Treffer: 0.3333333333333333

## cq-28: Darf eine Witwe wieder heiraten?

Erkannte Konzepte: rolle:witwe  
Belege: Ldr. I 41 § 1 · Ldr. I 45 § 1 · Ldr. I 45 § 2 · Ldr. I 44 § 1 · Ldr. I 47 § 1 · Ldr. I 31 § 2 (querverweis von Ldr. I 45)  
Erwartet: (keine Aussage) · Treffer: –

## cq-29: Welche Strafe steht auf Diebstahl?

Erkannte Konzepte: –  
Belege: Ldr. I 3 § 3 · Ldr. I 45 § 2 · Ldr. I 45 § 1 · Ldr. I 41 § 1  
Erwartet: (keine Aussage) · Treffer: –

## cq-30: Wie viel Morgengabe erhält eine Ehefrau?

Erkannte Konzepte: rolle:ehefrau  
Belege: Ldr. I 45 § 2 · Ldr. I 31 § 1 · Ldr. I 45 § 1 · Ldr. I 31 § 2 · Ldr. I 47 § 1 · Ldr. I 43 § 1 (querverweis von Ldr. I 45)  
Erwartet: (keine Aussage) · Treffer: –
