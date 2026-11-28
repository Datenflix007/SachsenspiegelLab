# Evaluation: Antworten mit ministral-3:3b (Ollama, Stellvertreter)

```json
{
  "modell": "ministral-3:3b",
  "embedding": "Xenova/multilingual-e5-small",
  "fragen": 30,
  "retrieval": {
    "recallMittel": 0.968,
    "ersterTrefferAufRang1": 19,
    "ohneTreffer": []
  },
  "antworten": {
    "zitateOk": 25,
    "verworfen": [
      "cq-05",
      "cq-07",
      "cq-12",
      "cq-14",
      "cq-22"
    ],
    "teilweiseUnbelegt": [],
    "erwarteterArtikelZitiert": "19/27",
    "ablehnungKorrekt": "24/30",
    "kernStichworte": "24/30",
    "mittlereDauerMs": 570
  }
}
```

## cq-01: Wer ist Vormund einer Witwe?

Erkannte Konzepte: rolle:witwe, rolle:vormund  
Belege: Ldr. I 41 § 1 · Ldr. I 45 § 1 · Ldr. I 45 § 2 · Ldr. I 42 § 1 · Ldr. I 47 § 2  
Erwartet: lr-i-45 · Treffer: 1

> Nach dem Sachsenspiegel ist die Witwe zunächst **Standesgenossin ihres verstorbenen Mannes** und tritt in dessen Recht ein, sobald sie in sein Bett geht [Ldr. I 45 § 1]. Stirbt der Mann, ist sie von seinem Recht frei und erhält wieder das Recht ihrer Geburt. Der nächste **ebenbürtige Schwertmage** der Witwe muss ihr Vormund sein – nicht der Schwertmage ihres Mannes [Ldr. I 45 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Schwertmage, ebenbürtig · 3964 ms

## cq-02: Wer ist Vormund einer Ehefrau?

Erkannte Konzepte: rolle:ehefrau, rolle:vormund  
Belege: Ldr. I 45 § 2 · Ldr. I 41 § 1 · Ldr. I 45 § 1 · Ldr. I 42 § 1 · Ldr. I 31 § 1  
Erwartet: lr-i-42, lr-i-45 · Treffer: 1

> Der Ehemann ist Vormund der Ehefrau [Ldr. I 45 § 1]. Dies gilt unabhängig von ihrer Standesgleichheit [Ldr. I 45 § 1]. Die Frau wird Standesgenossin ihres Mannes und tritt in dessen Recht ein, sobald sie in sein Bett geht [Ldr. I 45 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Mann · 594 ms

## cq-03: Was darf eine Ehefrau ohne Zustimmung ihres Mannes nicht tun?

Erkannte Konzepte: rolle:mann, rolle:ehefrau  
Belege: Ldr. I 45 § 2 · Ldr. I 42 § 1 · Ldr. I 31 § 1 · Ldr. I 45 § 1 · Ldr. I 31 § 2  
Erwartet: lr-i-31, lr-i-45 · Treffer: 1

> Eine Ehefrau darf ohne Zustimmung ihres Mannes **nicht** von ihrem Gut weggeben [Ldr. I 45 § 2], nicht ihr Eigen verkaufen [Ldr. I 45 § 2] und **nicht** eine Leibzucht auflassen [Ldr. I 45 § 2], weil er mit ihr in der Gewere sitzt. Eine Ausnahme gilt nur mit Erlaubnis des Mannes.

Zitatprüfung: **ok** · Kernbegriffe: verkaufen, Leibzucht · 610 ms

## cq-04: Darf eine unverheiratete Frau ihr Eigen ohne Erlaubnis ihres Vormunds verkaufen?

Erkannte Konzepte: rolle:frau, rolle:unverheiratete-frau, rolle:vormund, begriff:eigen, begriff:verfuegung  
Belege: Ldr. I 45 § 2 · Ldr. I 41 § 1 · Ldr. I 47 § 1 · Ldr. I 45 § 1 · Ldr. I 47 § 2 · Ldr. I 31 § 2 (querverweis von Ldr. I 45)  
Erwartet: lr-i-45 · Treffer: 1

> Ja, eine unverheiratete Frau darf ihr Eigen ohne Erlaubnis ihres Vormunds verkaufen, **außer er ist Erbe daran** [Ldr. I 45 § 2].

Zitatprüfung: **ok** · Kernbegriffe: Erbe · 383 ms

## cq-05: Wann braucht eine unverheiratete Frau doch die Erlaubnis ihres Vormunds, um ihr Eigen zu verkaufen?

Erkannte Konzepte: rolle:frau, rolle:unverheiratete-frau, rolle:vormund, begriff:eigen, begriff:verfuegung  
Belege: Ldr. I 45 § 2 · Ldr. I 41 § 1 · Ldr. I 47 § 2 · Ldr. I 47 § 1 · Ldr. I 42 § 1  
Erwartet: lr-i-45 · Treffer: 1

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage über eine **notwendige Erlaubnis des Vormunds bei Verkaufsausnahmen** für unverheiratete Frauen, außer der expliziten Regelung in [Ldr. I 45 § 1]:
> 
> > *„Jungfrauen und unverheiratete Frauen verkaufen ihr Eigen ohne Erlaubnis ihres Vormunds, es sei denn, er ist Erbe daran.“*
> *(Original: *„Meghede auer unde vnghemannede wif uercopet er eghen ane eres voremundes ghelof, he ne si dar erue to.“*)*
> 
> **Ausnahme:** Nur wenn der Vormund **Erbe** am Eigen ist, braucht die Frau seine Erlaubnis.

Zitatprüfung: **verworfen** – ungültig: Ldr. I 45 § 1 (nicht im Belegpaket) · Kernbegriffe: Erbe · 882 ms

## cq-06: Was kann eine Jungfrau oder Witwe tun, wenn ihr Vormund sie aus ihrem Gut verdrängt?

Erkannte Konzepte: rolle:maget, rolle:witwe, rolle:vormund  
Belege: Ldr. I 41 § 1 · Ldr. I 45 § 2 · Ldr. I 45 § 1 · Ldr. I 42 § 1 · Ldr. I 44 § 1  
Erwartet: lr-i-41 · Treffer: 1

> Eine Jungfrau oder Witwe kann nach [Ldr. I 41 § 1] gegen ihren Vormund klagen, wenn er sie aus ihrem Eigen verdrängt. Falls der Vormund nicht innerhalb von drei Gerichtstagen erscheint, wird ihm die Vormundschaft abgesprochen ([Ldr. I 41 § 1]). Dann ist der Richter ihr Vormund und setzt sie wieder in ihr Gut ein ([Ldr. I 41 § 1]).

Zitatprüfung: **ok** · Kernbegriffe: klagen · 630 ms

## cq-07: Was geschieht mit einem Vormund, der nach dreimaliger Ladung nicht vor Gericht erscheint?

Erkannte Konzepte: rolle:vormund, begriff:ladung  
Belege: Ldr. I 41 § 1 · Ldr. I 42 § 1 · Ldr. I 47 § 2 · Ldr. I 45 § 2 · Ldr. I 45 § 1  
Erwartet: lr-i-41 · Treffer: 1

> Nach dreimaliger Ladung erscheint der Vormund nicht, dann wird ihm jede Vormundschaft abgesprochen, wie im **Ldr. I 41 § 1** steht: *„men sal ene balemünden, dat is, men sal ene verdelen alle uoremuntschap.“*

Zitatprüfung: **verworfen** · Kernbegriffe: Vormundschaft · 464 ms

## cq-08: Wann wird der Richter selbst Vormund einer Frau?

Erkannte Konzepte: rolle:frau, rolle:vormund, rolle:richter  
Belege: Ldr. I 41 § 1 · Ldr. I 47 § 2 · Ldr. I 47 § 1 · Ldr. I 43 § 1 · Ldr. I 45 § 1 · Ldr. I 44 § 1 (querverweis von Ldr. I 41)  
Erwartet: lr-i-41 · Treffer: 1

> Der Richter wird selbst Vormund einer Frau, wenn sie nach Landrecht gegen ihren Vormund klagt und dieser sie aus ihrem **Eigen, Lehen oder ihrer Leibzucht verdrängt** ([Ldr. I 41 § 1]). Nach der Absetzung durch das Gericht ist der Richter dann Vormund der Frau und setzt sie wieder in das Gut ein, aus dem sie verdrängt wurde ([Ldr. I 41 § 1]).

Zitatprüfung: **ok** · Kernbegriffe: – · 593 ms

## cq-09: Wann darf oder muss der Richter einer Frau einen Vormund geben?

Erkannte Konzepte: rolle:frau, rolle:vormund, rolle:richter  
Belege: Ldr. I 41 § 1 · Ldr. I 47 § 2 · Ldr. I 47 § 1 · Ldr. I 43 § 1 · Ldr. I 44 § 1 · Ldr. I 45 § 1 (querverweis von Ldr. I 41)  
Erwartet: lr-i-43, lr-i-44 · Treffer: 1

> Der Richter muss einer Frau einen Vormund geben, wenn sie nach Landrecht gegen ihren eigenen Vormund klagt, weil er ihr Gut nimmt oder es um ihr Eigen geht, das ihr Mann ihr als Ersatz oder zu lebenslanger Nutzung gegeben hat [Ldr. I 44 § 1].
> 
> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ok** · Kernbegriffe: – · 415 ms

## cq-10: Wer kann Vormund einer Frau sein, wenn die Klage zum Zweikampf führt?

Erkannte Konzepte: rolle:frau, rolle:vormund, begriff:klage  
Belege: Ldr. I 41 § 1 · Ldr. I 47 § 2 · Ldr. I 43 § 1 · Ldr. I 47 § 1 · Ldr. I 42 § 1 · Ldr. I 44 § 1 (querverweis von Ldr. I 41)  
Erwartet: lr-i-43 · Treffer: 1

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage über die Frage, wer Vormund einer Frau sein kann, wenn die Klage zum Zweikampf führt. Allerdings ist nach [Ldr. I 43 § 1] bei einer Kampfklage jeder ebenbürtige Schwertmagen der Frau ihr Vormund.

Zitatprüfung: **ok** · Kernbegriffe: Schwertmage · 484 ms

## cq-11: Müssen Frauen vor Gericht einen Vormund haben?

Erkannte Konzepte: rolle:frau, rolle:vormund  
Belege: Ldr. I 41 § 1 · Ldr. I 47 § 2 · Ldr. I 47 § 1 · Ldr. I 46 § 1 · Ldr. I 42 § 1 · Ldr. I 44 § 1 (querverweis von Ldr. I 41)  
Erwartet: lr-i-46 · Treffer: 1

> Ja, Frauen müssen vor Gericht einen Vormund haben, wenn sie klagen, wie aus [Ldr. I 44 § 1] und [Ldr. I 46 § 1] hervorgeht. Dies gilt insbesondere bei Klagen gegen ihren Vormund oder bei anderen Rechtsangelegenheiten, da sie sonst nicht überführen lassen werden, was sie vor Gericht sagen oder tun.

Zitatprüfung: **ok** · Kernbegriffe: – · 527 ms

## cq-12: Wer leistet den Eid, wenn eine Frau vor Gericht schwören muss?

Erkannte Konzepte: rolle:frau, begriff:eid  
Belege: Ldr. I 47 § 1 · Ldr. I 47 § 2 · Ldr. I 41 § 1 · Ldr. I 43 § 1 · Ldr. I 46 § 1  
Erwartet: lr-i-47 · Treffer: 1

> Die Frau selbst leistet den Eid, nicht ihr Vormund. Der rechte Vormund soll jedoch für sie Gewähr geloben, empfangen und leisten [Ldr. I 45 § 1].

Zitatprüfung: **verworfen** – ungültig: Ldr. I 45 § 1 (nicht im Belegpaket) · Kernbegriffe: selbst · 363 ms

## cq-13: Wie lange dauert die Vormundschaft eines vom Gericht bestellten Vormunds?

Erkannte Konzepte: rolle:vormund, rolle:gerichtlicher-vormund, begriff:vormundschaft  
Belege: Ldr. I 47 § 2 · Ldr. I 41 § 1 · Ldr. I 42 § 1 · Ldr. I 45 § 2 · Ldr. I 47 § 1  
Erwartet: lr-i-47 · Treffer: 1

> Die Vormundschaft eines vom Gericht bestellten Vormunds dauert **nicht länger als die Gerichtssitzung** [Ldr. I 47 § 2].

Zitatprüfung: **ok** · Kernbegriffe: Gericht · 374 ms

## cq-14: Wer muss für eine Frau die Gewähr geloben und leisten?

Erkannte Konzepte: rolle:frau, begriff:gewaehrschaft  
Belege: Ldr. I 47 § 1 · Ldr. I 47 § 2 · Ldr. I 41 § 1 · Ldr. I 43 § 1 · Ldr. I 46 § 1  
Erwartet: lr-i-47 · Treffer: 1

> Der **rechte Vormund** muss für die Frau die Gewähr geloben und leisten [Ldr. I 45 § 1]. Der vom Gericht bestellte Vormund leistet sie nicht selbst, sondern nur die „rechte Vormundschaft“ der Frau.

Zitatprüfung: **verworfen** – ungültig: Ldr. I 45 § 1 (nicht im Belegpaket) · Kernbegriffe: Vormund · 327 ms

## cq-15: Ab welchem Alter ist ein Mann mündig?

Erkannte Konzepte: rolle:mann, begriff:muendigkeit  
Belege: Ldr. I 42 § 1 · Ldr. I 2 § 1 · Ldr. I 42 § 2 · Ldr. I 45 § 1 · Ldr. I 45 § 2  
Erwartet: lr-i-42 · Treffer: 1

> Mit **über einundzwanzig Jahren** ist ein Mann nach dem Sachsenspiegel mündig ([Ldr. I 42 § 1]).

Zitatprüfung: **ok** · Kernbegriffe: einundzwanzig · 350 ms

## cq-16: Verliert ein alter Mann Buße oder Wergeld, wenn er einen Vormund nimmt?

Erkannte Konzepte: rolle:mann, rolle:vormund, begriff:muendigkeit, begriff:busse-wergeld  
Belege: Ldr. I 42 § 1 · Ldr. I 41 § 1 · Ldr. I 45 § 2 · Ldr. I 45 § 1 · Ldr. I 47 § 2  
Erwartet: lr-i-42 · Treffer: 1

> Nein, ein alter Mann verliert nicht seine Buße oder sein Wergeld, wenn er einen Vormund nimmt. Laut [Ldr. I 42 § 1] mindert der Vormund mit über sechzig Jahren seine Buße oder sein Wergeld nicht.

Zitatprüfung: **ok** · Kernbegriffe: sechzig · 440 ms

## cq-17: Woran erkennt man, ob jemand mündig ist, wenn sein Alter unbekannt ist?

Erkannte Konzepte: begriff:muendigkeit  
Belege: Ldr. I 42 § 1 · Ldr. I 2 § 1 · Ldr. I 42 § 2 · Ldr. I 2 § 4 · Ldr. I 2 § 2  
Erwartet: lr-i-42 · Treffer: 1

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage über die Erkennungsmerkmale für mündigkeit bei unbekanntem Alter.

Zitatprüfung: **ablehnung** · Kernbegriffe: – · 284 ms

## cq-18: Wer hat die Gewere am Gut der Ehefrau?

Erkannte Konzepte: rolle:ehefrau, begriff:gewere  
Belege: Ldr. I 45 § 2 · Ldr. I 31 § 1 · Ldr. I 31 § 2 · Ldr. I 41 § 1 · Ldr. I 45 § 1 · Ldr. I 43 § 1 (querverweis von Ldr. I 45)  
Erwartet: lr-i-31 · Treffer: 1

> Der Mann hat die Gewere am Gut der Ehefrau [Ldr. I 31 § 1], wie er es bei der Heirat zu rechter Vormundschaft übernimmt [Ldr. I 31 § 2]. Er behält dieses Recht bis zu ihrem Tod [Ldr. I 31 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Mann, Vormundschaft · 520 ms

## cq-19: Was vererbt eine Frau, die vor ihrem Mann stirbt?

Erkannte Konzepte: rolle:mann, rolle:frau, rolle:ehemann, rolle:ehefrau  
Belege: Ldr. I 45 § 1 · Ldr. I 31 § 1 · Ldr. I 45 § 2 · Ldr. I 31 § 2 · Ldr. I 42 § 1  
Erwartet: lr-i-31 · Treffer: 1

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ablehnung** · Kernbegriffe: – · 274 ms

## cq-20: In welches Recht fällt eine Witwe nach dem Tod ihres Mannes zurück?

Erkannte Konzepte: rolle:mann, rolle:witwe  
Belege: Ldr. I 45 § 1 · Ldr. I 41 § 1 · Ldr. I 42 § 1 · Ldr. I 45 § 2 · Ldr. I 44 § 1  
Erwartet: lr-i-45 · Treffer: 1

> Nach dem Tod ihres Mannes fällt die Witwe nach [Ldr. I 45 § 1] wieder in das Recht ihrer Geburt zurück. Sie ist von ihrem Ehe-Vormund befreit und behält ihre ursprüngliche Stellung als Standesgenossin ihrer Geburt.

Zitatprüfung: **ok** · Kernbegriffe: Geburt · 428 ms

## cq-21: Welche Gerichte müssen die Pfleghaften besuchen?

Erkannte Konzepte: rolle:pfleghafter  
Belege: Ldr. I 2 § 1 · Ldr. I 2 § 3 · Ldr. I 2 § 2 · Ldr. I 2 § 4 · Ldr. I 47 § 2  
Erwartet: lr-i-2 · Treffer: 1

> Die Pfleghaften müssen **alle sechs Wochen das Ding des Schultheißen** besuchen [Ldr. I 2 § 3].

Zitatprüfung: **ok** · Kernbegriffe: Schultheiß · 326 ms

## cq-22: Was muss der Bauermeister im Gericht anzeigen?

Erkannte Konzepte: rolle:bauermeister, begriff:ruege  
Belege: Ldr. I 2 § 4 · Ldr. I 2 § 1 · Ldr. I 2 § 2 · Ldr. I 47 § 2 · Ldr. I 41 § 1  
Erwartet: lr-i-2 · Treffer: 1

> Der Bauermeister muss im Gericht anzeigen:
> - **Gerüchte und blutende Wunden**, die einem anderen zugefügt wurden,
> - **gezückte Schwerter zum Schaden eines anderen**,
> - **das Ausbleiben Dingpflichtiger** (wenn sie nicht erscheinen),
> - **jeden Ungericht an Leib oder Hand**, sofern es nicht bereits durch Klage vor Gericht gebracht wurde.
> 
> [Ldr. I 45 § 1]

Zitatprüfung: **verworfen** – ungültig: Ldr. I 45 § 1 (nicht im Belegpaket) · Kernbegriffe: Wunde · 628 ms

## cq-23: Wer hat den ersten Heerschild?

Erkannte Konzepte: begriff:heerschild  
Belege: Ldr. I 3 § 2 · Ldr. I 3 § 3 · Ldr. I 3 § 1 · Ldr. I 1 § 1  
Erwartet: lr-i-3 · Treffer: 1

> Der König hat den ersten Heerschild. [Ldr. I 3 § 2]

Zitatprüfung: **ok** · Kernbegriffe: König · 308 ms

## cq-24: Wem hat Gott das weltliche Schwert gegeben?

Erkannte Konzepte: –  
Belege: Ldr. I 1 § 1 · Ldr. I 2 § 4 · Ldr. I 2 § 2 · Ldr. I 3 § 2  
Erwartet: lr-i-1 · Treffer: 1

> Dem Kaiser hat Gott das weltliche Schwert gegeben [Ldr. I 1 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Kaiser · 298 ms

## cq-25: Wer erbt zuerst, wenn mehrere Verwandte vorhanden sind?

Erkannte Konzepte: –  
Belege: Ldr. I 31 § 1 · Ldr. I 3 § 3 · Ldr. I 45 § 2 · Ldr. I 3 § 2  
Erwartet: lr-i-3 · Treffer: 1

> Wer näher zur Verwandtschaft gehört, nimmt das Erbe vor den anderen [Ldr. I 3 § 3].

Zitatprüfung: **ok** · Kernbegriffe: näher · 327 ms

## cq-26: Welche Regeln gelten für Frauen (einschließlich Ehefrauen, Witwen und Jungfrauen)?

Erkannte Konzepte: rolle:frau, rolle:ehefrau, rolle:maget, rolle:witwe  
Belege: Ldr. I 45 § 2 · Ldr. I 45 § 1 · Ldr. I 41 § 1 · Ldr. I 31 § 1 · Ldr. I 47 § 1 · Ldr. I 31 § 2 (querverweis von Ldr. I 45)  
Erwartet: lr-i-31, lr-i-41, lr-i-45, lr-i-46, lr-i-47 · Treffer: 0.8

> - **Ehefrauen** benötigen die **Erlaubnis ihres Mannes**, um von ihrem Gut zu verfügen (z. B. zu verkaufen oder eine Leibzucht aufzulassen) **[Ldr. I 45 § 2]**.
> - **Jungfrauen und unverheiratete Frauen** dürfen ihr Eigen ohne Erlaubnis ihres Vormunds verkaufen, **außer** dieser ist Erbe daran **[Ldr. I 45 § 2]**.
> - **Witwen** sind nach dem Tod ihres Mannes von ihrem Mannsrecht frei und erhalten wieder das Recht ihrer Geburt **[Ldr. I 45 § 1]**.
> - **Ehefrauen** werden durch die Ehe **Standesgenossen** ihres Mannes und treten in dessen Recht ein, sobald sie in sein Bett gehen **[Ldr. I 45 § 1]**.
> - **Ehefrauen** dürfen **keine Gaben** aus ihrem Eigen oder fahrenden Habes an ihren Mann machen, die ihren Erben nach ihrem Tod entziehen könnten **[Ldr. I 31 § 2]**.

Zitatprüfung: **ok** · Kernbegriffe: Vormund · 1262 ms

## cq-27: Welche Artikel verweisen auf Ldr. I 45?

Erkannte Konzepte: –  
Belege: Ldr. I 3 § 2 · Ldr. I 3 § 3 · Ldr. I 42 § 1  
Erwartet: lr-i-31, lr-i-41, lr-i-42 · Treffer: 0.3333333333333333

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ablehnung** · Kernbegriffe: – · 202 ms

## cq-28: Darf eine Witwe wieder heiraten?

Erkannte Konzepte: rolle:witwe  
Belege: Ldr. I 41 § 1 · Ldr. I 45 § 1 · Ldr. I 45 § 2 · Ldr. I 44 § 1 · Ldr. I 47 § 1 · Ldr. I 31 § 2 (querverweis von Ldr. I 45)  
Erwartet: (keine Aussage) · Treffer: –

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ablehnung** · Kernbegriffe: – · 284 ms

## cq-29: Welche Strafe steht auf Diebstahl?

Erkannte Konzepte: –  
Belege: Ldr. I 3 § 3 · Ldr. I 45 § 2 · Ldr. I 45 § 1 · Ldr. I 41 § 1  
Erwartet: (keine Aussage) · Treffer: –

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ablehnung** · Kernbegriffe: – · 278 ms

## cq-30: Wie viel Morgengabe erhält eine Ehefrau?

Erkannte Konzepte: rolle:ehefrau  
Belege: Ldr. I 45 § 2 · Ldr. I 31 § 1 · Ldr. I 45 § 1 · Ldr. I 31 § 2 · Ldr. I 47 § 1 · Ldr. I 43 § 1 (querverweis von Ldr. I 45)  
Erwartet: (keine Aussage) · Treffer: –

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ablehnung** · Kernbegriffe: – · 269 ms
