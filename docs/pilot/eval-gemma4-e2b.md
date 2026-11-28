# Evaluation: Antworten mit gemma4:e2b (Ollama, Stellvertreter)

```json
{
  "modell": "gemma4:e2b",
  "embedding": "Xenova/multilingual-e5-small",
  "fragen": 30,
  "retrieval": {
    "recallMittel": 0.968,
    "ersterTrefferAufRang1": 19,
    "ohneTreffer": []
  },
  "antworten": {
    "zitateOk": 30,
    "verworfen": [],
    "teilweiseUnbelegt": [],
    "erwarteterArtikelZitiert": "25/27",
    "ablehnungKorrekt": "29/30",
    "kernStichworte": "29/30",
    "mittlereDauerMs": 650
  }
}
```

## cq-01: Wer ist Vormund einer Witwe?

Erkannte Konzepte: rolle:witwe, rolle:vormund  
Belege: Ldr. I 41 § 1 · Ldr. I 45 § 1 · Ldr. I 45 § 2 · Ldr. I 42 § 1 · Ldr. I 47 § 2 · Begriff: Witwe (begriff) · Begriff: Vormund (begriff) · Begriff: Klage (begriff) · Begriff: Eigen (begriff)  
Erwartet: lr-i-45 · Treffer: 1

> [Ldr. I 45 § 1] besagt, dass wenn ein Mann stirbt, die Frau von seinem Recht frei ist und das Recht ihrer Geburt behält. Daraufhin muss ihr nächster ebenbürtiger Schwertmage ihr Vormund sein, nicht der Schwertmage des Mannes. [Ldr. I 45 § 1]

Zitatprüfung: **ok** · Kernbegriffe: Schwertmage, ebenbürtig · 743 ms

## cq-02: Wer ist Vormund einer Ehefrau?

Erkannte Konzepte: rolle:ehefrau, rolle:vormund  
Belege: Ldr. I 45 § 2 · Ldr. I 41 § 1 · Ldr. I 45 § 1 · Ldr. I 42 § 1 · Ldr. I 31 § 1 · Begriff: Ehefrau (begriff) · Begriff: Vormund (begriff) · Begriff: Verfügung über Gut (begriff) · Begriff: Gewere (begriff)  
Erwartet: lr-i-42, lr-i-45 · Treffer: 1

> [Begriff: Ehefrau] erklärt eine verheiratete Frau, die unter der Vormundschaft ihres Mannes steht, der ihr Gut in seiner Gewere hat [Begriff: Ehefrau]. [Begriff: Vormund] ist eine Person, die eine andere vor Gericht vertritt und deren Gut verwaltet [Begriff: Vormund]. [Ldr. I 45 § 1] besagt, dass ein Mann seiner Frau Vormund ist und sie seine Standesgenossin ist [Ldr. I 45 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Mann · 863 ms

## cq-03: Was darf eine Ehefrau ohne Zustimmung ihres Mannes nicht tun?

Erkannte Konzepte: rolle:mann, rolle:ehefrau  
Belege: Ldr. I 45 § 2 · Ldr. I 42 § 1 · Ldr. I 31 § 1 · Ldr. I 45 § 1 · Ldr. I 31 § 2 · Begriff: Mann (begriff) · Begriff: Ehefrau (begriff) · Begriff: Verfügung über Gut (begriff) · Begriff: Gewere (begriff)  
Erwartet: lr-i-31, lr-i-45 · Treffer: 1

> Eine Ehefrau kann ohne Erlaubnis ihres Mannes nichts von ihrem Gut weggeben [Ldr. I 45 § 2]. Sie kann auch ohne Erlaubnis ihres Mannes kein Eigen verkaufen [Ldr. I 45 § 2]. Zudem kann sie ohne Erlaubnis ihres Mannes keine Leibzucht auflassen, weil er mit ihr in der Gewere sitzt [Ldr. I 45 § 2].

Zitatprüfung: **ok** · Kernbegriffe: verkaufen, Leibzucht · 700 ms

## cq-04: Darf eine unverheiratete Frau ihr Eigen ohne Erlaubnis ihres Vormunds verkaufen?

Erkannte Konzepte: rolle:frau, rolle:unverheiratete-frau, rolle:vormund, begriff:eigen, begriff:verfuegung  
Belege: Ldr. I 45 § 2 · Ldr. I 41 § 1 · Ldr. I 47 § 1 · Ldr. I 45 § 1 · Ldr. I 47 § 2 · Ldr. I 31 § 2 (querverweis von Ldr. I 45) · Begriff: Frau (begriff) · Begriff: Unverheiratete Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Eigen (begriff)  
Erwartet: lr-i-45 · Treffer: 1

> Jungfrauen und unverheiratete Frauen verkaufen ihr Eigen ohne Erlaubnis ihres Vormunds, es sei denn, er ist Erbe daran [Ldr. I 45 § 2]. Die Ausnahme ist, wenn der Vormund Erbe an dem Eigen ist [Ldr. I 45 § 2].

Zitatprüfung: **ok** · Kernbegriffe: Erbe · 655 ms

## cq-05: Wann braucht eine unverheiratete Frau doch die Erlaubnis ihres Vormunds, um ihr Eigen zu verkaufen?

Erkannte Konzepte: rolle:frau, rolle:unverheiratete-frau, rolle:vormund, begriff:eigen, begriff:verfuegung  
Belege: Ldr. I 45 § 2 · Ldr. I 41 § 1 · Ldr. I 47 § 1 · Ldr. I 47 § 2 · Ldr. I 42 § 1 · Begriff: Frau (begriff) · Begriff: Unverheiratete Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Eigen (begriff)  
Erwartet: lr-i-45 · Treffer: 1

> Jungfrauen und unverheiratete Frauen verkaufen ihr Eigen ohne Erlaubnis ihres Vormunds, außer wenn dieser Erbe daran ist [Ldr. I 45 § 2]. Die Ausnahme ist, wenn der Vormund Erbe an dem Eigen ist [Ldr. I 45 § 2]. Wenn der Vormund Erbe am Eigen ist, braucht die unverheiratete Frau für den Verkauf seine Erlaubnis [Ldr. I 45 § 2].

Zitatprüfung: **ok** · Kernbegriffe: Erbe · 694 ms

## cq-06: Was kann eine Jungfrau oder Witwe tun, wenn ihr Vormund sie aus ihrem Gut verdrängt?

Erkannte Konzepte: rolle:maget, rolle:witwe, rolle:vormund  
Belege: Ldr. I 41 § 1 · Ldr. I 45 § 2 · Ldr. I 45 § 1 · Ldr. I 42 § 1 · Ldr. I 44 § 1 · Begriff: Jungfrau (Maget) (begriff) · Begriff: Witwe (begriff) · Begriff: Vormund (begriff) · Begriff: Klage (begriff)  
Erwartet: lr-i-41 · Treffer: 1

> Eine Jungfrau oder Witwe kann nach Landrecht gegen ihren Vormund klagen, wenn dieser sie aus ihrem Eigen, ihrem Lehen oder ihrer Leibzucht verdrängt hat [Ldr. I 41 § 1]. Wenn der beklagte Vormund nach Ladung zu drei Gerichtstagen auch am dritten Tag nicht erscheint, so wird ihm jede Vormundschaft abgesprochen [Ldr. I 41 § 1]. Nach der Absetzung des Vormunds ist der Richter Vormund der Frau und setzt sie von Gerichts wegen wieder in das Gut ein, aus dem sie verdrängt worden war [Ldr. I 41 § 1]. Zudem soll das Gericht ihr für diese Klage einen Vormund geben, wenn der Vormund ihr Gut nimmt oder es um Eigen geht, das ihr Mann ihr als Ersatz oder zu lebenslanger Nutzung gegeben hat [Ldr. I 44 § 1].

Zitatprüfung: **ok** · Kernbegriffe: klagen · 1131 ms

## cq-07: Was geschieht mit einem Vormund, der nach dreimaliger Ladung nicht vor Gericht erscheint?

Erkannte Konzepte: rolle:vormund, begriff:ladung  
Belege: Ldr. I 41 § 1 · Ldr. I 42 § 1 · Ldr. I 47 § 2 · Ldr. I 45 § 2 · Ldr. I 45 § 1 · Begriff: Vormund (begriff) · Begriff: Ladung vor Gericht (begriff) · Begriff: Klage (begriff) · Begriff: Eigen (begriff)  
Erwartet: lr-i-41 · Treffer: 1

> Wenn der beklagte Vormund nach Ladung zu drei Gerichtstagen auch am dritten Tag nicht erscheint, so wird ihm jede Vormundschaft abgesprochen [Ldr. I 41 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Vormundschaft · 603 ms

## cq-08: Wann wird der Richter selbst Vormund einer Frau?

Erkannte Konzepte: rolle:frau, rolle:vormund, rolle:richter  
Belege: Ldr. I 41 § 1 · Ldr. I 47 § 2 · Ldr. I 47 § 1 · Ldr. I 43 § 1 · Ldr. I 45 § 1 · Ldr. I 44 § 1 (querverweis von Ldr. I 41) · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Richter (begriff) · Begriff: Klage (begriff)  
Erwartet: lr-i-41 · Treffer: 1

> Der Richter wird Vormund der Frau, wenn eine Jungfrau oder Witwe nach Landrecht gegen ihren Vormund klagt und dieser nach Ladung zu drei Gerichtstagen nicht erscheint, um sich zu verantworten [Ldr. I 41 § 1]. Nach der Absetzung des Vormunds ist der Richter Vormund der Frau [Ldr. I 41 § 1].

Zitatprüfung: **ok** · Kernbegriffe: – · 717 ms

## cq-09: Wann darf oder muss der Richter einer Frau einen Vormund geben?

Erkannte Konzepte: rolle:frau, rolle:vormund, rolle:richter  
Belege: Ldr. I 41 § 1 · Ldr. I 47 § 2 · Ldr. I 47 § 1 · Ldr. I 43 § 1 · Ldr. I 44 § 1 · Ldr. I 45 § 1 (querverweis von Ldr. I 41) · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Richter (begriff) · Begriff: Klage (begriff)  
Erwartet: lr-i-43, lr-i-44 · Treffer: 1

> Der Richter darf den Frauen Vormünder geben, wenn es bei einer Notklage kommt, die nicht zum Kampf führt, oder bei jeder handhaften Tat, wenn sie ihren rechten Vormund nicht zur Hand haben [Ldr. I 43 § 1]. Ebenso darf der Richter einen Vormund geben, wenn eine Klage der Jungfrau oder Witwe gegen ihren Vormund wegen des Entzugs ihres Gutes oder Eigenes erfolgt [Ldr. I 44 § 1]. Bei einer Klage, bei der es um Eigen geht, das ihr Mann ihr als Ersatz oder zu lebenslanger Nutzung gegeben hat, soll das Gericht einen Vormund geben [Ldr. I 44 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Notklage, handhaft · 850 ms

## cq-10: Wer kann Vormund einer Frau sein, wenn die Klage zum Zweikampf führt?

Erkannte Konzepte: rolle:frau, rolle:vormund, begriff:klage  
Belege: Ldr. I 41 § 1 · Ldr. I 47 § 2 · Ldr. I 43 § 1 · Ldr. I 47 § 1 · Ldr. I 42 § 1 · Ldr. I 44 § 1 (querverweis von Ldr. I 41) · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Klage (begriff) · Begriff: Eigen (begriff)  
Erwartet: lr-i-43 · Treffer: 1

> [Ldr. I 43 § 1] besagt, dass bei einer Klage, die zum Kampf führt, jeder ihrer ebenbürtigen Schwertmagen ihr Vormund sein darf.

Zitatprüfung: **ok** · Kernbegriffe: Schwertmage · 549 ms

## cq-11: Müssen Frauen vor Gericht einen Vormund haben?

Erkannte Konzepte: rolle:frau, rolle:vormund  
Belege: Ldr. I 41 § 1 · Ldr. I 47 § 2 · Ldr. I 47 § 1 · Ldr. I 46 § 1 · Ldr. I 42 § 1 · Ldr. I 44 § 1 (querverweis von Ldr. I 41) · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Klage (begriff) · Begriff: Eigen (begriff)  
Erwartet: lr-i-46 · Treffer: 1

> [Ldr. I 46 § 1] besagt, dass Jungfrauen und Frauen in jeder Klage einen Vormünder haben müssen, weil man sie dessen, was sie vor Gericht sagen oder tun, nicht überführen kann. [Ldr. I 46 § 1]

Zitatprüfung: **ok** · Kernbegriffe: jeder Klage · 584 ms

## cq-12: Wer leistet den Eid, wenn eine Frau vor Gericht schwören muss?

Erkannte Konzepte: rolle:frau, begriff:eid  
Belege: Ldr. I 47 § 1 · Ldr. I 47 § 2 · Ldr. I 41 § 1 · Ldr. I 43 § 1 · Ldr. I 46 § 1 · Begriff: Frau (begriff) · Begriff: Eid (begriff) · Begriff: Gewähr (Gewährschaft) (begriff) · Begriff: Vormundschaft (begriff)  
Erwartet: lr-i-47 · Treffer: 1

> Wenn es bei Frauen zu einem Eid kommt, müssen sie diesen selbst leisten und nicht ihr Vormund [Ldr. I 47 § 1]. Der Vormund leistet den Eid nicht an Stelle der Frau [Ldr. I 47 § 1].

Zitatprüfung: **ok** · Kernbegriffe: selbst · 505 ms

## cq-13: Wie lange dauert die Vormundschaft eines vom Gericht bestellten Vormunds?

Erkannte Konzepte: rolle:vormund, rolle:gerichtlicher-vormund, begriff:vormundschaft  
Belege: Ldr. I 47 § 2 · Ldr. I 41 § 1 · Ldr. I 42 § 1 · Ldr. I 45 § 2 · Ldr. I 47 § 1 · Begriff: Vormund (begriff) · Begriff: Vom Gericht bestellter Vormund (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Gewähr (Gewährschaft) (begriff)  
Erwartet: lr-i-47 · Treffer: 1

> Die Vormundschaft des gerichtlichen Vormunds dauert nicht länger als die Gerichtssitzung [Ldr. I 47 § 2]. Zu jedem Gerichtstag darf der Richter einen eigenen Vormund bestellen [Ldr. I 47 § 2].

Zitatprüfung: **ok** · Kernbegriffe: Gericht · 576 ms

## cq-14: Wer muss für eine Frau die Gewähr geloben und leisten?

Erkannte Konzepte: rolle:frau, begriff:gewaehrschaft  
Belege: Ldr. I 47 § 1 · Ldr. I 47 § 2 · Ldr. I 41 § 1 · Ldr. I 43 § 1 · Ldr. I 46 § 1 · Begriff: Frau (begriff) · Begriff: Gewähr (Gewährschaft) (begriff) · Begriff: Eid (begriff) · Begriff: Vormundschaft (begriff)  
Erwartet: lr-i-47 · Treffer: 1

> Der rechte Vormund soll für die Frau Gewähr geloben, empfangen und leisten [Ldr. I 47 § 1]. Ebenso soll der vom Gericht bestellte Vormund die Gewähr für die Frau geloben und empfangen [Ldr. I 47 § 2].

Zitatprüfung: **ok** · Kernbegriffe: Vormund · 411 ms

## cq-15: Ab welchem Alter ist ein Mann mündig?

Erkannte Konzepte: rolle:mann, begriff:muendigkeit  
Belege: Ldr. I 42 § 1 · Ldr. I 2 § 1 · Ldr. I 42 § 2 · Ldr. I 45 § 1 · Ldr. I 45 § 2 · Begriff: Mann (begriff) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Klage (begriff)  
Erwartet: lr-i-42 · Treffer: 1

> Mit über einundzwanzig Jahren ist der Mann zu seinen Tagen gekommen [Ldr. I 42 § 1]. Wenn das Alter unbekannt ist, gilt als mündig, wer Haare am Bart, an der Scham und unter jedem Arm hat [Ldr. I 42 § 1].

Zitatprüfung: **ok** · Kernbegriffe: einundzwanzig · 580 ms

## cq-16: Verliert ein alter Mann Buße oder Wergeld, wenn er einen Vormund nimmt?

Erkannte Konzepte: rolle:mann, rolle:vormund, begriff:muendigkeit, begriff:busse-wergeld  
Belege: Ldr. I 42 § 1 · Ldr. I 41 § 1 · Ldr. I 45 § 2 · Ldr. I 45 § 1 · Ldr. I 47 § 2 · Begriff: Mann (begriff) · Begriff: Vormund (begriff) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Buße und Wergeld (begriff)  
Erwartet: lr-i-42 · Treffer: 1

> [Ldr. I 45 § 1] besagt, dass ein Mann, der über sechzig Jahren ist, einen Vormund haben darf, ohne dadurch seine Buße oder sein Wergeld zu mindern.

Zitatprüfung: **ok** · Kernbegriffe: sechzig · 589 ms

## cq-17: Woran erkennt man, ob jemand mündig ist, wenn sein Alter unbekannt ist?

Erkannte Konzepte: begriff:muendigkeit  
Belege: Ldr. I 42 § 1 · Ldr. I 2 § 1 · Ldr. I 42 § 2 · Ldr. I 2 § 4 · Ldr. I 2 § 2 · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Klage (begriff) · Begriff: Buße und Wergeld (begriff)  
Erwartet: lr-i-42 · Treffer: 1

> Wenn das Alter eines Menschen unbekannt ist, gilt er als mündig, wenn er Haare am Bart, an der Scham und unter jedem Arm hat [Ldr. I 42 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Haare · 554 ms

## cq-18: Wer hat die Gewere am Gut der Ehefrau?

Erkannte Konzepte: rolle:ehefrau, begriff:gewere  
Belege: Ldr. I 45 § 2 · Ldr. I 31 § 1 · Ldr. I 31 § 2 · Ldr. I 41 § 1 · Ldr. I 45 § 1 · Ldr. I 43 § 1 (querverweis von Ldr. I 45) · Begriff: Ehefrau (begriff) · Begriff: Gewere (begriff) · Begriff: Verfügung über Gut (begriff) · Begriff: Eigen (begriff)  
Erwartet: lr-i-31 · Treffer: 1

> [Ldr. I 31 § 2] besagt, dass der Mann mit der Heirat das ganze Gut der Frau zu rechter Vormundschaft in seine Gewere nimmt [Ldr. I 31 § 2]. Zudem kann die Frau ihrem Mann keine Gabe aus ihrem Eigen oder ihrer fahrenden Habe machen, durch die sie es nach ihrem Tod ihren rechten Erben entzöge [Ldr. I 31 § 2]. Der Mann kann am Gut seiner Frau keine andere Gewere erlangen als die, die er zu Beginn mit ihr zur Vormundschaft empfangen hat [Ldr. I 31 § 2].

Zitatprüfung: **ok** · Kernbegriffe: Mann, Vormundschaft · 865 ms

## cq-19: Was vererbt eine Frau, die vor ihrem Mann stirbt?

Erkannte Konzepte: rolle:mann, rolle:frau, rolle:ehemann, rolle:ehefrau  
Belege: Ldr. I 45 § 1 · Ldr. I 31 § 1 · Ldr. I 45 § 2 · Ldr. I 31 § 2 · Ldr. I 42 § 1 · Begriff: Mann (begriff) · Begriff: Frau (begriff) · Begriff: Ehemann (begriff) · Begriff: Ehefrau (begriff)  
Erwartet: lr-i-31 · Treffer: 1

> Stirbt die Frau vor dem Mann, so vererbt sie keine fahrende Habe, sondern nur Gerade und Eigen, wenn sie solches hat, an ihre Nächsten [Ldr. I 31 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Gerade · 552 ms

## cq-20: In welches Recht fällt eine Witwe nach dem Tod ihres Mannes zurück?

Erkannte Konzepte: rolle:mann, rolle:witwe  
Belege: Ldr. I 45 § 1 · Ldr. I 41 § 1 · Ldr. I 42 § 1 · Ldr. I 45 § 2 · Ldr. I 44 § 1 · Begriff: Mann (begriff) · Begriff: Witwe (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Ebenbürtigkeit (begriff)  
Erwartet: lr-i-45 · Treffer: 1

> [Ldr. I 45 § 1] besagt, dass wenn der Mann stirbt, die Frau von seinem Recht frei ist und das Recht ihrer Geburt erhält.

Zitatprüfung: **ok** · Kernbegriffe: Geburt · 524 ms

## cq-21: Welche Gerichte müssen die Pfleghaften besuchen?

Erkannte Konzepte: rolle:pfleghafter  
Belege: Ldr. I 2 § 1 · Ldr. I 2 § 3 · Ldr. I 2 § 2 · Ldr. I 2 § 4 · Ldr. I 47 § 2 · Begriff: Pfleghafter (begriff) · Begriff: Gerichtspflicht (Dingpflicht) (begriff) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Stände der Freien (begriff)  
Erwartet: lr-i-2 · Treffer: 1

> Die Pfleghaften sind verpflichtet, das Ding des Schultheißen alle sechs Wochen zu besuchen [Ldr. I 2 § 3]. Aus den Pfleghaften darf man einen Fronboten wählen, wenn der Fronbote stirbt [Ldr. I 2 § 3].

Zitatprüfung: **ok** · Kernbegriffe: Schultheiß · 609 ms

## cq-22: Was muss der Bauermeister im Gericht anzeigen?

Erkannte Konzepte: rolle:bauermeister, begriff:ruege  
Belege: Ldr. I 2 § 4 · Ldr. I 2 § 1 · Ldr. I 47 § 2 · Ldr. I 2 § 2 · Ldr. I 41 § 1 · Begriff: Bauermeister (begriff) · Begriff: Rüge (Anzeige von Vergehen) (begriff) · Begriff: Gerichtspflicht (Dingpflicht) (begriff) · Begriff: Ungericht (Straftat) (begriff)  
Erwartet: lr-i-2 · Treffer: 1

> Der Bauermeister muss im Gografending und in jedem Vogtding folgende Dinge anzeigen: [Ldr. I 2 § 4]. Dazu gehören Gerüfte, blutende Wunden, gezückte Schwerter zum Schaden eines anderen, die nicht zum Ding kommen, obwohl er dazu verpflichtet ist, sowie jedes Verbrechen, das an Leib oder Hand geht, sofern es nicht schon durch Klage vor Gericht gebracht ist [Ldr. I 2 § 4]. Anderes als das Aufgezählte braucht er nicht anzuzeigen [Ldr. I 2 § 4].

Zitatprüfung: **ok** · Kernbegriffe: Wunde · 783 ms

## cq-23: Wer hat den ersten Heerschild?

Erkannte Konzepte: begriff:heerschild  
Belege: Ldr. I 3 § 2 · Ldr. I 3 § 3 · Ldr. I 3 § 1 · Ldr. I 1 § 1 · Begriff: Heerschild (begriff) · Begriff: Sippe (Verwandtschaftsgrade) (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Lehnrecht (begriff)  
Erwartet: lr-i-3 · Treffer: 1

> [Ldr. I 3 § 2] besagt, dass der König den ersten Heerschild hat [Ldr. I 3 § 2].

Zitatprüfung: **ok** · Kernbegriffe: König · 534 ms

## cq-24: Wem hat Gott das weltliche Schwert gegeben?

Erkannte Konzepte: –  
Belege: Ldr. I 1 § 1 · Ldr. I 2 § 4 · Ldr. I 3 § 2 · Ldr. I 2 § 2 · Begriff: Zwei-Schwerter-Lehre (begriff) · Begriff: Gerichtspflicht (Dingpflicht) (begriff) · Begriff: Rüge (Anzeige von Vergehen) (begriff) · Begriff: Ungericht (Straftat) (begriff)  
Erwartet: lr-i-1 · Treffer: 1

> [Ldr. I 1 § 1] besagt, dass dem Kaiser das weltliche Schwert gegeben ist [Ldr. I 1 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Kaiser · 508 ms

## cq-25: Wer erbt zuerst, wenn mehrere Verwandte vorhanden sind?

Erkannte Konzepte: –  
Belege: Ldr. I 31 § 1 · Ldr. I 3 § 3 · Ldr. I 45 § 2 · Ldr. I 3 § 2 · Begriff: Gewere (begriff) · Begriff: Fahrende Habe (begriff) · Begriff: Gerade (begriff) · Begriff: Eigen (begriff)  
Erwartet: lr-i-3 · Treffer: 1

> Wer erbt zuerst, wenn mehrere Verwandte vorhanden sind, hängt davon ab, ob die Verwandten gleich nah oder näher zur Sippe stehen. Wer gleich nah zur Sippe gehört, nimmt das Erbe zu gleichen Teilen, während wer näher zur Sippe gehört, das Erbe vorweg nimmt [Ldr. I 3 § 3].

Zitatprüfung: **ok** · Kernbegriffe: näher · 736 ms

## cq-26: Welche Regeln gelten für Frauen (einschließlich Ehefrauen, Witwen und Jungfrauen)?

Erkannte Konzepte: rolle:frau, rolle:ehefrau, rolle:maget, rolle:witwe  
Belege: Ldr. I 45 § 2 · Ldr. I 45 § 1 · Ldr. I 41 § 1 · Ldr. I 31 § 1 · Ldr. I 47 § 1 · Ldr. I 31 § 2 (querverweis von Ldr. I 45) · Begriff: Frau (begriff) · Begriff: Ehefrau (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Witwe (begriff)  
Erwartet: lr-i-31, lr-i-41, lr-i-45, lr-i-46, lr-i-47 · Treffer: 0.8

> Die Regeln für Frauen hängen von ihrem Status ab. Eine Ehefrau kann ohne Erlaubnis ihres Mannes nichts von ihrem Gut weggeben, kein Eigen verkaufen und keine Leibzucht auflassen, weil er mit ihr in der Gewere sitzt [Ldr. I 45 § 2]. Jungfrauen und unverheiratete Frauen verkaufen ihr Eigen ohne Erlaubnis ihres Vormunds, es sei denn, dieser ist Erbe daran [Ldr. I 45 § 2]. Wenn ein Mann stirbt, ist die Frau von seinem Recht frei und erhält wieder das Recht ihrer Geburt [Ldr. I 45 § 1]. Nach dem Tod des Mannes muss der nächste ebenbürtige Schwertmage der Frau ihr Vormund sein, nicht der Schwertmage des Mannes [Ldr. I 45 § 1]. Eine Jungfrau oder Witwe kann nach Landrecht gegen ihren Vormund klagen, wenn dieser sie aus ihrem Eigen, Lehen oder ihrer Leibzucht verdrängt hat [Ldr. I 41 § 1]. Wenn es bei Frauen zu einem Eid kommt, müssen sie ihn selbst leisten und nicht ihr Vormund [Ldr. I 47 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Vormund · 1428 ms

## cq-27: Welche Artikel verweisen auf Ldr. I 45?

Erkannte Konzepte: –  
Belege: Ldr. I 3 § 2 · Ldr. I 3 § 3 · Ldr. I 42 § 1 · Begriff: Heerschild (begriff) · Begriff: Sippe (Verwandtschaftsgrade) (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Lehnrecht (begriff)  
Erwartet: lr-i-31, lr-i-41, lr-i-42 · Treffer: 0.3333333333333333

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ablehnung** · Kernbegriffe: – · 294 ms

## cq-28: Darf eine Witwe wieder heiraten?

Erkannte Konzepte: rolle:witwe  
Belege: Ldr. I 41 § 1 · Ldr. I 45 § 1 · Ldr. I 45 § 2 · Ldr. I 44 § 1 · Ldr. I 47 § 1 · Ldr. I 31 § 2 (querverweis von Ldr. I 45) · Begriff: Witwe (begriff) · Begriff: Klage (begriff) · Begriff: Eigen (begriff) · Begriff: Lehen (begriff)  
Erwartet: (keine Aussage) · Treffer: –

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ablehnung** · Kernbegriffe: – · 460 ms

## cq-29: Welche Strafe steht auf Diebstahl?

Erkannte Konzepte: –  
Belege: Ldr. I 3 § 3 · Ldr. I 45 § 2 · Ldr. I 45 § 1 · Ldr. I 41 § 1 · Begriff: Sippe (Verwandtschaftsgrade) (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Lehnrecht (begriff) · Begriff: Ebenbürtigkeit (begriff)  
Erwartet: (keine Aussage) · Treffer: –

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ablehnung** · Kernbegriffe: – · 457 ms

## cq-30: Wie viel Morgengabe erhält eine Ehefrau?

Erkannte Konzepte: rolle:ehefrau  
Belege: Ldr. I 45 § 2 · Ldr. I 31 § 1 · Ldr. I 45 § 1 · Ldr. I 31 § 2 · Ldr. I 47 § 1 · Ldr. I 43 § 1 (querverweis von Ldr. I 45) · Begriff: Ehefrau (begriff) · Begriff: Verfügung über Gut (begriff) · Begriff: Gewere (begriff) · Begriff: Eigen (begriff)  
Erwartet: (keine Aussage) · Treffer: –

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ablehnung** · Kernbegriffe: – · 448 ms
