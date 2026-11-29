# Evaluation: Antworten mit gemma4:e2b (Ollama, Stellvertreter)

```json
{
  "modell": "gemma4:e2b",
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
  },
  "antworten": {
    "zitateOk": 71,
    "verworfen": [
      "cq-06",
      "cq-30",
      "cq-39",
      "cq-43",
      "cq-82"
    ],
    "teilweiseUnbelegt": [
      "cq-03",
      "cq-07",
      "cq-09",
      "cq-17",
      "cq-18",
      "cq-20",
      "cq-22",
      "cq-25",
      "cq-26",
      "cq-27",
      "cq-32",
      "cq-33",
      "cq-35",
      "cq-46",
      "cq-49",
      "cq-52",
      "cq-54",
      "cq-58",
      "cq-60",
      "cq-62",
      "cq-67",
      "cq-69",
      "cq-71",
      "cq-72",
      "cq-77",
      "cq-80",
      "cq-81",
      "cq-89",
      "cq-90",
      "cq-92",
      "cq-93",
      "cq-94",
      "cq-98",
      "cq-102",
      "cq-106",
      "cq-107",
      "cq-108",
      "cq-110"
    ],
    "erwarteterArtikelZitiert": "94/109",
    "ablehnungKorrekt": "112/114",
    "kernStichworte": "136/158",
    "mittlereDauerMs": 647
  }
}
```

## cq-01: Wer ist Vormund einer Witwe?

Erkannte Konzepte: rolle:witwe, rolle:vormund  
Belege: Ldr. I 23 § 2 · Ldr. I 41 § 1 · Wissen: Witwe und Dreißigster (wissen) · Wissen: Munt und Vormundschaft (wissen) · Ldr. I 20 § 3 (Grundlage des Hintergrundwissens) · Ldr. III 38 § 3 (Grundlage des Hintergrundwissens) · Ldr. I 44 § 1 · Begriff: Witwe (begriff) · Begriff: Vormund (begriff) · Begriff: Rechter (natürlicher) Vormund (begriff) · Begriff: Kind / Minderjähriger (begriff) · Begriff: Vormundschaft (begriff)  
Erwartet: lr-i-23, lr-i-45 · Treffer: 0.5

> Der Ehemann ist der Vormund seiner Frau.
> 
> Der Ehemann ist Vormund seiner Frau [Begriff: Vormund]. Der Vormund wird im Text auch als der Vater der Kinder und der nächste ebenbürtige Schwertmage der Waisen und der unverheirateten oder verwitweten Frauen bezeichnet [Begriff: Vormund].

Zitatprüfung: **ok** · Kernbegriffe: Schwertmage, ebenbürtig · 722 ms

## cq-02: Wer ist Vormund einer Ehefrau?

Erkannte Konzepte: rolle:ehefrau, rolle:vormund  
Belege: Ldr. I 45 § 1 · Ldr. III 45 § 3 · Wissen: Munt und Vormundschaft (wissen) · Ldr. I 23 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 31 § 1 (Grundlage des Hintergrundwissens) · Ldr. I 42 § 2 · Ldr. I 47 § 1 · Begriff: Ehefrau (begriff) · Begriff: Vormund (begriff) · Begriff: Ehemann (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Ebenbürtigkeit (begriff)  
Erwartet: lr-i-42, lr-i-45, lr-iii-45 · Treffer: 1

> Der Ehemann ist Vormund seiner Frau, solange sie ihm angetraut ist und sie in sein Bett tritt. [Ldr. III 45 § 3]
> 
> Der Mann ist Vormund seiner Frau, sobald sie ihm angetraut ist [Ldr. III 45 § 3]. Die Frau wird mit der Ehe Standesgenossin ihres Mannes, sobald sie in sein Bett tritt [Ldr. III 45 § 3]. Zudem ist der Ehemann Vormund seiner Frau, auch wenn er seiner Frau nicht ebenbürtig ist [Ldr. I 45 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Mann · 530 ms

## cq-03: Was darf eine Ehefrau ohne Zustimmung ihres Mannes nicht tun?

Erkannte Konzepte: rolle:mann, rolle:ehefrau, begriff:nachbarrecht  
Belege: Lnr. 31 § 1 · Ldr. I 21 § 1 · Ldr. I 25 § 4 · Ldr. I 45 § 2 · Ldr. I 20 § 1 · Ldr. I 34 § 1 · Ldr. I 21 § 2 (querverweis von Lnr. 31) · Begriff: Mann (begriff) · Begriff: Ehefrau (begriff) · Begriff: Nachbarrecht (begriff) · Begriff: Leibzucht (begriff) · Begriff: Gedinge (Anwartschaftslehen) (begriff) · Begriff: Zeugenbeweis (Gerichtszeugnis) (begriff)  
Erwartet: lr-i-31, lr-i-45, lr-iii-38, lr-iii-74 · Treffer: 0.25

> Eine Ehefrau darf ohne die Zustimmung ihres Mannes bestimmte Handlungen bezüglich ihres Eigentums und ihrer Leibzucht nicht vornehmen.
> 
> Eine Ehefrau kann ohne Erlaubnis ihres Mannes nichts von ihrem Gut weggeben [Ldr. I 45 § 2]. Sie kann auch ohne Erlaubnis ihres Mannes kein Eigen verkaufen [Ldr. I 45 § 2]. Zudem kann sie ohne Erlaubnis ihres Mannes keine Leibzucht auflassen, weil er mit ihr in der Gewere sitzt [Ldr. I 45 § 2]. Eine Ausnahme besteht, wenn der Mann die Erlaubnis erteilt [Ldr. I 45 § 2].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: verkaufen, Leibzucht · 641 ms

## cq-04: Darf eine unverheiratete Frau ihr Eigen ohne Erlaubnis ihres Vormunds verkaufen?

Erkannte Konzepte: rolle:frau, rolle:unverheiratete-frau, rolle:vormund, begriff:eigen, begriff:verfuegung, rolle:veraeusserer, begriff:kauf  
Belege: Ldr. I 45 § 2 · Ldr. I 34 § 1 · Wissen: Munt und Vormundschaft (wissen) · Ldr. I 23 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 31 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 44 § 1 · Begriff: Frau (begriff) · Begriff: Unverheiratete Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Eigen (begriff) · Begriff: Verfügung über Gut (begriff) · Begriff: Veräußerer (Verkäufer) (begriff)  
Erwartet: lr-i-45 · Treffer: 1

> Eine unverheiratete Frau darf ihr Eigen ohne Erlaubnis ihres Vormunds verkaufen, es sei denn, der Vormund ist Erbe daran. Dies ergibt sich aus der Regel, dass Jungfrauen und unverheiratete Frauen ihr Eigen ohne Erlaubnis ihres Vormunds verkaufen dürfen, außer wenn dieser Erbe daran ist [Ldr. I 45 § 2].

Zitatprüfung: **ok** · Kernbegriffe: Erbe · 472 ms

## cq-05: Wann braucht eine unverheiratete Frau doch die Erlaubnis ihres Vormunds, um ihr Eigen zu verkaufen?

Erkannte Konzepte: rolle:frau, rolle:unverheiratete-frau, rolle:vormund, begriff:eigen, begriff:verfuegung, rolle:veraeusserer, begriff:kauf  
Belege: Ldr. I 45 § 2 · Ldr. I 34 § 1 · Wissen: Munt und Vormundschaft (wissen) · Ldr. I 23 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 31 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 44 § 1 · Begriff: Frau (begriff) · Begriff: Unverheiratete Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Eigen (begriff) · Begriff: Verfügung über Gut (begriff) · Begriff: Veräußerer (Verkäufer) (begriff)  
Erwartet: lr-i-45 · Treffer: 1

> Eine unverheiratete Frau benötigt die Erlaubnis ihres Vormunds, um ihr Eigen zu verkaufen, es sei denn, der Vormund ist Erbe daran. [Ldr. I 45 § 2]
> 
> Jungfrauen und unverheiratete Frauen verkaufen ihr Eigen ohne Erlaubnis ihres Vormunds, außer wenn dieser Erbe daran ist [Ldr. I 45 § 2]. Die Ausnahme besteht, wenn der Vormund Erbe an dem Eigen ist [Ldr. I 45 § 2]. Wenn der Vormund Erbe am Eigen ist, braucht die unverheiratete Frau für den Verkauf seine Erlaubnis [Ldr. I 45 § 2].

Zitatprüfung: **ok** · Kernbegriffe: Erbe · 365 ms

## cq-06: Was kann eine Jungfrau oder Witwe tun, wenn ihr Vormund sie aus ihrem Gut verdrängt?

Erkannte Konzepte: rolle:maget, rolle:witwe, rolle:vormund, begriff:nachbarrecht  
Belege: Ldr. I 41 § 1 · Ldr. I 44 § 1 · Wissen: Witwe und Dreißigster (wissen) · Wissen: Munt und Vormundschaft (wissen) · Ldr. I 20 § 3 (Grundlage des Hintergrundwissens) · Ldr. III 38 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 45 § 2 · Ldr. I 46 § 1 · Begriff: Jungfrau (Maget) (begriff) · Begriff: Witwe (begriff) · Begriff: Vormund (begriff) · Begriff: Nachbarrecht (begriff) · Begriff: Klage (begriff) · Begriff: Eigen (begriff) · Begriff: Lehen (begriff) · Begriff: Leibzucht (begriff)  
Erwartet: lr-i-41 · Treffer: 1

> Eine Jungfrau oder Witwe kann nach Landrecht gegen ihren Vormund klagen, wenn dieser sie aus ihrem Eigen, Lehen oder ihrer Leibzucht verdrängt hat. Die Rechtssätze zeigen, dass eine Jungfrau oder Witwe klagen kann, wenn ihr Vormund sie aus ihrem Eigen, Lehen oder ihrer Leibzucht verdrängt. Zudem kann eine Witwe gegen ihren Vormund klagen, wenn dieser sie aus ihrem Eigen, Lehen oder ihrer Leibzucht verdrängt. [Ldr. I 41 § 1]
> 
> [Ldr. I 41 § 1] – Klage der Jungfrau oder Witwe gegen den ungetreuen Vormund und dessen Absetzung
> [Rechtssätze]
> - Eine Jungfrau oder Witwe kann nach Landrecht gegen ihren Vormund klagen, wenn er sie aus ihrem Eigen, Lehen oder ihrer Leibzucht verdrängt. [Ldr. I 41 § 1]
> - Auch eine Witwe kann gegen ihren Vormund klagen, wenn er sie aus ihrem Eigen, Lehen oder ihrer Leibzucht verdrängt. [Ldr. I 41 § 1]
> 
> Wenn der beklagte Vormund nach Ladung zu drei Gerichtstagen auch am dritten Tag nicht erscheint, wird ihm jede Vormundschaft abgesprochen, und der Richter setzt die Frau von Gerichts wegen wieder in das Gut ein, aus dem sie verdrängt worden war. [Ldr. [Ldr. I 41 § 1]
> [Rechtssätze]
> - Erscheint der beklagte Vormund nach Ladung zu drei Gerichtstagen auch am dritten nicht, so wird ihm jede Vormundschaft abgesprochen. [Ldr. I 41 § 1]
> - Nach der Absetzung des Vormunds ist der Richter Vormund der Frau.
> - Der Richter setzt die Frau von Gerichts wegen wieder in das Gut ein, aus dem sie verdrängt worden war. [Ldr. I 41 § 1]
> 
> Des Weiteren soll das Gericht einer Jungfrau oder Witwe einen Vormund geben, wenn dieser ihr Gut nimmt oder wenn es um Eigen geht, das ihr Mann ihr als Ersatz oder zu lebenslanger Nutzung gegeben hat. [Ldr. I 44 § 1] – Gerichtlicher Vormund bei Klage der Frau gegen ihren eigenen Vormund
> [Rechtssätze]
> - Klagt eine Jungfrau oder Witwe nach Landrecht gegen ihren Vormund, weil er ihr Gut nimmt, so soll das Gericht ihr für diese Klage einen Vormund geben. [Ldr. I 44 § 1]
> - Dasselbe gilt, wenn es um Eigen geht, das ihr Mann ihr als Ersatz oder zu lebenslanger Nutzung gegeben hat. [Ldr. I 44 § 1]
> 
> Eine Ehefrau kann ohne Erlaubnis ihres Mannes nichts von ihrem Gut weggeben, kein Eigen verkaufen und keine Leibzucht auflassen, weil er mit ihr in der Gewere sitzt. [Ldr. I 45 § 2] – Vormundschaft des Ehemanns über die Frau, Rückfall der Witwe in das Recht ihrer Geburt und Verfügungsverbote der Ehefrau
> [Rechtssätze]
> - Eine Ehefrau kann ohne Erlaubnis ihres Mannes nichts von ihrem Gut weggeben. Ausnahme: mit Erlaubnis des Mannes. [Ldr. I 45 § 2]
> - Eine Ehefrau kann ohne Erlaubnis ihres Mannes kein Eigen verkaufen. [Ldr. I 45 § 2]
> - Eine Ehefrau

Zitatprüfung: **verworfen** – ungültig: Ldr. [Ldr. I 41 § 1 (Format nicht erkannt) · Kernbegriffe: klagen · 1797 ms

## cq-07: Was geschieht mit einem Vormund, der nach dreimaliger Ladung nicht vor Gericht erscheint?

Erkannte Konzepte: rolle:vormund, begriff:ladung  
Belege: Ldr. I 41 § 1 · Ldr. I 63 § 5 · Wissen: Munt und Vormundschaft (wissen) · Ldr. I 23 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 31 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 67 § 2 · Begriff: Vormund (begriff) · Begriff: Ladung vor Gericht (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Klage (begriff) · Begriff: Eigen (begriff) · Begriff: Lehen (begriff)  
Erwartet: lr-i-41 · Treffer: 1

> Wenn ein Vormund nach dreimaliger Ladung nicht vor Gericht erscheint, wird ihm jede Vormundschaft abgesprochen. Dies ergibt sich aus der Regelung des Gerichtlichen Zweikampfs.
> 
> Der Kläger soll zuerst in den Ring kommen; zögert der andere zu lange, so soll der Richter ihn durch den Fronboten in dem Haus vorladen lassen, in dem er sich rüstet, und zwei Schöffen mitschicken. So soll man ihn ein zweites und ein drittes Mal laden [Ldr. I 63 § 5]. Erscheint er auch auf die dritte Ladung nicht, so soll der Kläger aufstehen, sich zum Kampf bereit erklären, zwei Hiebe schlagen und einen Stich gegen den Wind führen. Damit hat er den anderen in der Sache besiegt, wegen der er ihn angesprochen hat, und der Richter soll über ihn richten, als wäre er im Kampf besiegt worden [Ldr. I 63 § 5]. Wer zum dritten Ding nicht erscheint, den verfestet man [Ldr. I 67 § 2].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Vormundschaft · 760 ms

## cq-08: Wann wird der Richter selbst Vormund einer Frau?

Erkannte Konzepte: rolle:frau, rolle:vormund, rolle:richter  
Belege: Ldr. I 41 § 1 · Ldr. I 43 § 1 · Wissen: Munt und Vormundschaft (wissen) · Ldr. I 23 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 31 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 44 § 1 · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Richter (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Klage (begriff)  
Erwartet: lr-i-41 · Treffer: 1

> Der Richter wird selbst Vormund einer Frau, wenn diese nach einer Klage gegen ihren Vormund wieder in die Gewere des Gutes gesetzt wird. [Ldr. I 41 § 1]
> 
> Wenn eine Jungfrau oder eine Witwe nach Landrecht gegen ihren Vormund klagt, und dieser nach Ladung zu drei Gerichtstagen nicht erscheint, so soll man ihm jede Vormundschaft absprechen [Ldr. I 41 § 1]. Nach dieser Absetzung des Vormunds ist der Richter Vormund der Frau [Ldr. I 41 § 1]. Zudem soll der Richter die Frau von Gerichts wegen wieder in das Gut einsetzen, aus dem sie verdrängt worden war [Ldr. I 41 § 1].

Zitatprüfung: **ok** · Kernbegriffe: – · 663 ms

## cq-09: Wann darf oder muss der Richter einer Frau einen Vormund geben?

Erkannte Konzepte: rolle:frau, rolle:vormund, rolle:richter  
Belege: Ldr. I 43 § 1 · Ldr. I 41 § 1 · Wissen: Munt und Vormundschaft (wissen) · Ldr. I 23 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 31 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 44 § 1 · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Richter (begriff) · Begriff: Notklage (begriff) · Begriff: Handhafte Tat (begriff)  
Erwartet: lr-i-43, lr-i-44 · Treffer: 1

> Der Richter kann einer Frau einen Vormund geben, abhängig von der Art der Klage und der Situation der Frau.
> 
> Bei einer Notklage, die nicht zum Kampf führt, und bei jeder handhaften Tat darf der Richter den Frauen Vormünder geben, wenn sie ihren rechten Vormund nicht zur Hand haben [Ldr. I 43 § 1]. Wenn die Klage jedoch zum Kampf führt, darf jeder ihrer ebenbürtigen Schwertmagen ihr Vormund sein [Ldr. I 43 § 1]. Des Weiteren soll das Gericht einer Jungfrau oder einer Witwe einen Vormund geben, wenn diese nach Landrecht gegen ihren Vormund klagen, weil dieser sie aus ihrem Eigen, ihrem Lehen oder ihrer Leibzucht verdrängt habe [Ldr. I 41 § 1]. Auch wenn eine Jungfrau oder eine Witwe nach Landrecht gegen ihren Vormund klagen, weil er ihr Gut nimmt, soll das Gericht ihr für diese Klage einen Vormund geben, ebenso wenn es um Eigen geht, das ihr Mann ihr als Ersatz oder auf Lebenszeit gegeben hat [Ldr. I 44 § 1].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Notklage, handhaft · 842 ms

## cq-10: Wer kann Vormund einer Frau sein, wenn die Klage zum Zweikampf führt?

Erkannte Konzepte: rolle:frau, rolle:vormund, begriff:klage, rolle:klaeger  
Belege: Ldr. I 43 § 1 · Ldr. I 48 § 2 · Wissen: Munt und Vormundschaft (wissen) · Ldr. I 23 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 31 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 46 § 1 · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Klage (begriff) · Begriff: Kläger (begriff) · Begriff: Richter (begriff) · Begriff: Notklage (begriff) · Begriff: Handhafte Tat (begriff)  
Erwartet: lr-i-43 · Treffer: 1

> Jeder ebenbürtige Schwertmage kann die Frau sein, wenn die Klage zum Zweikampf führt. Dies ergibt sich aus der Regel, dass bei einer Klage, die zum Kampf führt, der ebenbürtige Schwertmage die Vormundschaft der Frau erhalten kann [Ldr. I 43 § 1]. Die Grundlage dafür ist, dass bei einer Klage, die zum Kampf führt, jeder ihrer ebenbürtigen Schwertmagen ihr Vormund sein darf [Ldr. I 43 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Schwertmage · 584 ms

## cq-11: Müssen Frauen vor Gericht einen Vormund haben?

Erkannte Konzepte: rolle:frau, rolle:vormund  
Belege: Ldr. I 46 § 1 · Ldr. I 47 § 1 · Wissen: Munt und Vormundschaft (wissen) · Ldr. I 23 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 31 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 41 § 1 · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Klage (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Eid (begriff)  
Erwartet: lr-i-46 · Treffer: 1

> Frauen müssen in jeder Klage einen Vormund haben, weil man sie dessen, was sie vor Gericht sagen oder tun, nicht überführen kann [Ldr. I 46 § 1]. Auch eine Jungfrau muss in jeder Klage einen Vormund haben [Ldr. I 46 § 1].

Zitatprüfung: **ok** · Kernbegriffe: jeder Klage · 400 ms

## cq-12: Wer leistet den Eid, wenn eine Frau vor Gericht schwören muss?

Erkannte Konzepte: rolle:frau, begriff:eid  
Belege: Ldr. I 47 § 1 · Ldr. III 88 § 3 · Ldr. II 11 § 1 · Ldr. III 88 § 4 · Lnr. 65 § 11 · Lnr. 66 § 2 · Ldr. I 43 § 1 (querverweis von Ldr. I 47) · Ldr. I 66 § 1 (querverweis von Ldr. III 88) · Lnr. 75 § 3 (gleiche Rolle) · Begriff: Frau (begriff) · Begriff: Eid (begriff) · Begriff: Vormund (begriff) · Begriff: Rechter (natürlicher) Vormund (begriff)  
Erwartet: lr-i-47 · Treffer: 1

> Die Frau selbst muss den Eid leisten, wenn sie vor Gericht schwören muss. Wenn es bei Frauen zu einem Eid kommt, müssen sie ihn selbst leisten und nicht ihr Vormund [Ldr. I 47 § 1]. Der Vormund leistet den Eid nicht an Stelle der Frau [Ldr. I 47 § 1].

Zitatprüfung: **ok** · Kernbegriffe: selbst · 430 ms

## cq-13: Wie lange dauert die Vormundschaft eines vom Gericht bestellten Vormunds?

Erkannte Konzepte: rolle:vormund, rolle:gerichtlicher-vormund, begriff:vormundschaft  
Belege: Ldr. I 47 § 2 · Ldr. I 44 § 1 · Wissen: Munt und Vormundschaft (wissen) · Ldr. I 23 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 31 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 47 § 1 · Begriff: Vormund (begriff) · Begriff: Vom Gericht bestellter Vormund (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Frau (begriff) · Begriff: Gewähr (Gewährschaft) (begriff) · Begriff: Richter (begriff) · Begriff: Unverheiratete Frau (begriff)  
Erwartet: lr-i-47 · Treffer: 1

> Die Vormundschaft eines vom Gericht bestellten Vormunds dauert nicht länger als die Gerichtssitzung. Dies ergibt sich aus der Aussage, dass die Vormundschaft des gerichtlichen Vormunds nicht länger als die Gerichtssitzung dauert [Ldr. I 47 § 2].

Zitatprüfung: **ok** · Kernbegriffe: Gericht · 413 ms

## cq-14: Wer muss für eine Frau die Gewähr geloben und leisten?

Erkannte Konzepte: rolle:frau, begriff:gewaehrschaft  
Belege: Ldr. I 47 § 1 · Ldr. I 47 § 2 · Ldr. II 15 § 1 · Lnr. 75 § 3 · Ldr. II 15 § 2 · Lnr. 33 § 2 · Ldr. I 43 § 1 (querverweis von Ldr. I 47) · Lnr. 56 § 5 (gleiche Rolle) · Begriff: Frau (begriff) · Begriff: Gewähr (Gewährschaft) (begriff) · Begriff: Eid (begriff) · Begriff: Vormund (begriff) · Begriff: Rechter (natürlicher) Vormund (begriff)  
Erwartet: lr-i-47 · Treffer: 1

> Für eine Frau muss ihr rechter Vormund für sie Gewähr geloben, empfangen und leisten. [Ldr. I 47 § 1]
> 
> Wenn es bei Frauen zu einem Eid kommt, müssen sie diesen selbst leisten und nicht ihr Vormund [Ldr. I 47 § 1]. Der rechte Vormund soll für die Frau Gewähr geloben, empfangen und leisten [Ldr. I 47 § 1]. Ebenso soll der vom Gericht bestellte Vormund die Gewähr für die Frau geloben und empfangen [Ldr. I 47 § 2]. Zudem darf der Richter zu jedem Gerichtstag einen eigenen Vormund bestellen [Ldr. I 47 § 2].

Zitatprüfung: **ok** · Kernbegriffe: Vormund · 603 ms

## cq-15: Ab welchem Alter ist ein Mann mündig?

Erkannte Konzepte: rolle:mann, begriff:muendigkeit  
Belege: Ldr. I 42 § 1 · Ldr. II 65 § 1 · Wissen: Erbfähigkeit und Alter: keine Grenze von 14 Jahren (wissen) · Ldr. I 33 § 1 (Grundlage des Hintergrundwissens) · Lnr. 26 § 3 · Wissen: Mündigkeit: Jahre und Tage (wissen) · Begriff: Mann (begriff) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Klage (begriff) · Begriff: Buße und Wergeld (begriff) · Begriff: Kind / Minderjähriger (begriff) · Begriff: Leibes- und Lebensstrafe (begriff)  
Erwartet: lr-i-42 · Treffer: 1

> Ein Mann ist mündig, wenn er über einundzwanzig Jahre alt ist, oder er kann einen Vormund haben, wenn er dies wünscht. [Ldr. I 42 § 1]
> 
> Mit über einundzwanzig Jahren ist der Mann zu seinen Tagen gekommen [Ldr. I 42 § 1]. Mit über sechzig Jahren ist der Mann über seine Tage hinaus und darf einen Vormund haben, ohne dadurch seine Buße oder sein Wergeld zu mindern [Ldr. I 42 § 1]. Wenn das Alter eines Menschen nicht bekannt ist, gilt als mündig, wer Haare am Bart, an der Scham und unter jedem Arm hat [Ldr. I 42 § 1].

Zitatprüfung: **ok** · Kernbegriffe: einundzwanzig · 620 ms

## cq-16: Verliert ein alter Mann Buße oder Wergeld, wenn er einen Vormund nimmt?

Erkannte Konzepte: rolle:mann, rolle:vormund, begriff:muendigkeit, begriff:busse-wergeld  
Belege: Ldr. I 42 § 1 · Ldr. II 65 § 1 · Wissen: Wergeld, Buße und Gewette (wissen) · Wissen: Erbfähigkeit und Alter: keine Grenze von 14 Jahren (wissen) · Ldr. I 53 § 1 (Grundlage des Hintergrundwissens) · Ldr. I 65 § 3 (Grundlage des Hintergrundwissens) · Ldr. I 42 § 2 · Begriff: Mann (begriff) · Begriff: Vormund (begriff) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Buße und Wergeld (begriff) · Begriff: Vormundschaft (begriff)  
Erwartet: lr-i-42 · Treffer: 1

> Ein alter Mann mindert weder seine Buße noch sein Wergeld, wenn er einen Vormund nimmt. Dies ergibt sich aus der Regel, dass ein Mann über sechzig Jahren über seine Tage hinaus ist und einen Vormund haben darf, ohne dadurch seine Buße oder sein Wergeld zu mindern [Ldr. I 42 § 1].

Zitatprüfung: **ok** · Kernbegriffe: sechzig · 442 ms

## cq-17: Woran erkennt man, ob jemand mündig ist, wenn sein Alter unbekannt ist?

Erkannte Konzepte: begriff:muendigkeit  
Belege: Ldr. I 42 § 1 · Ldr. I 23 § 1 · Wissen: Erbfähigkeit und Alter: keine Grenze von 14 Jahren (wissen) · Ldr. I 33 § 1 (Grundlage des Hintergrundwissens) · Lnr. 26 § 3 · Wissen: Mündigkeit: Jahre und Tage (wissen) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Mann (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Klage (begriff) · Begriff: Buße und Wergeld (begriff) · Begriff: Schwertmage (begriff)  
Erwartet: lr-i-42 · Treffer: 1

> Man erkennt die Mündigkeit bei unbekanntem Alter anhand von Körper- und Gesichtszügen.
> 
> Wenn das Alter einer Person unbekannt ist, soll man davon ausgehen, dass diese zu seinen Tagen gekommen ist, wenn sie Haare am Bart, an der Scham und unter jedem Arm hat [Ldr. I 42 § 1]. Dies dient als Indikator für die Mündigkeit, wenn das Alter nicht bekannt ist [Wissen: Mündigkeit: Jahre und Tage].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Haare · 573 ms

## cq-18: Wer hat die Gewere am Gut der Ehefrau?

Erkannte Konzepte: rolle:ehefrau, begriff:gewere, rolle:gewaehrsmann  
Belege: Ldr. I 31 § 1 · Ldr. I 45 § 2 · Ldr. I 20 § 4 · Ldr. I 31 § 2 · Ldr. I 20 § 6 · Ldr. I 20 § 7 · Ldr. I 45 § 1 (querverweis von Ldr. I 31) · Begriff: Ehefrau (begriff) · Begriff: Gewere (begriff) · Begriff: Gewährsmann (begriff) · Begriff: Ehemann (begriff) · Begriff: Fahrende Habe (begriff) · Begriff: Gerade (begriff)  
Erwartet: lr-i-31 · Treffer: 1

> Der Ehemann hat die Gewere am Gut der Ehefrau.
> 
> Mit der Heirat nimmt der Mann das ganze Gut der Frau zu rechter Vormundschaft in seine Gewere [Ldr. I 31 § 2]. Der Mann kann am Gut seiner Frau keine andere Gewere erlangen als die, die er zu Beginn mit ihr zur Vormundschaft empfangen hat [Ldr. I 31 § 2]. Die Ehefrau kann ohne Erlaubnis ihres Mannes nichts von ihrem Gut weggeben [Ldr. I 45 § 2].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Mann, Vormundschaft · 508 ms

## cq-19: Was vererbt eine Frau, die vor ihrem Mann stirbt?

Erkannte Konzepte: rolle:mann, rolle:frau, rolle:ehemann, rolle:ehefrau  
Belege: Ldr. I 31 § 1 · Ldr. III 38 § 3 · Ldr. I 27 § 1 · Ldr. I 11 § 1 · Ldr. II 21 § 3 · Ldr. I 20 § 7 · Ldr. I 45 § 1 (querverweis von Ldr. I 31) · Ldr. I 44 § 1 (querverweis von Ldr. I 31) · Begriff: Mann (begriff) · Begriff: Frau (begriff) · Begriff: Ehemann (begriff) · Begriff: Ehefrau (begriff) · Begriff: Gewere (begriff)  
Erwartet: lr-i-20, lr-i-31 · Treffer: 1

> Eine Frau, die vor ihrem Mann stirbt, vererbt ihre Gerade und ihr Eigen an ihre Nächsten. [Ldr. I 31 § 1]
> 
> Dies ergibt sich aus den Rechtssätzen von [Ldr. I 31 § 1], welche festhalten, dass stirbt die Frau vor dem Mann, sie keine fahrende Habe, sondern nur Gerade und Eigen an ihre Nächsten vererbt, sofern sie solches hat [Ldr. I 31 § 1]. Zusätzlich wird erwähnt, dass die Nichte der Frau ihre Gerade nach ihrem Tod behält, mit besserem Recht als die Mutter des Mannes [Ldr. I 20 § 7]. Auch die Mutter ist in der Gewere des Sohnes und der Sohn in der der Mutter [Ldr. I 20 § 7].

Zitatprüfung: **ok** · Kernbegriffe: Gerade · 696 ms

## cq-20: In welches Recht fällt eine Witwe nach dem Tod ihres Mannes zurück?

Erkannte Konzepte: rolle:mann, rolle:witwe  
Belege: Ldr. III 76 § 3 · Ldr. I 45 § 1 · Wissen: Witwe und Dreißigster (wissen) · Ldr. III 38 § 3 (Grundlage des Hintergrundwissens) · Ldr. I 20 § 3 · Ldr. I 20 § 2 · Ldr. I 20 § 7 · Ldr. I 27 § 1 · Ldr. I 20 § 4 (querverweis von Ldr. III 76) · Begriff: Mann (begriff) · Begriff: Witwe (begriff) · Begriff: Ehemann (begriff) · Begriff: Ackerbau auf fremdem Land (begriff) · Begriff: Verdientes Gut (begriff)  
Erwartet: lr-i-45 · Treffer: 1

> Eine Witwe fällt nach dem Tod ihres Mannes in das Recht ihrer Geburt zurück. Dies wird durch die Regelungen im Sachsenspiegel deutlich.
> 
> Wenn ein Mann stirbt, ist die Frau von seinem Recht frei und erhält wieder das Recht ihrer Geburt [Ldr. I 45 § 1]. Die Frau tritt in sein Recht ein, sobald sie in sein Bett geht [Ldr. I 45 § 1]. Nach dem Tod des Mannes muss der nächste ebenbürtige Schwertmage der Frau ihr Vormund sein und nicht der Schwertmage des Mannes [Ldr. I 45 § 1].
> 
> Zusätzlich wird festgelegt, dass die Witwe im ungeteilten Gut bestimmte Rechte erhält [Ldr. III 76 § 3]. Wenn ein Mann eine Witwe nimmt, die Eigen, Lehen, Leibzucht oder Zinsgut hat, und stirbt seine Frau vor der Saat, so darf er das, was er in dem Gut mit seinem Pflug bearbeitet hat, bearbeiten, säen und schneiden, und Zins oder Abgabe soll er davon dem geben, auf den das Gut fällt [Ldr. III 76 § 3].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Geburt · 822 ms

## cq-21: Welche Gerichte müssen die Pfleghaften besuchen?

Erkannte Konzepte: rolle:pfleghafter  
Belege: Ldr. I 2 § 3 · Ldr. I 2 § 2 · Wissen: Pfleghafte und Biergelden (wissen) · Ldr. III 45 § 4 (Grundlage des Hintergrundwissens) · Ldr. III 80 § 1 (Grundlage des Hintergrundwissens) · Ldr. I 2 § 1 · Ldr. I 2 § 4 · Wissen: Drei Gruppen von Freien (wissen) · Ldr. III 64 § 8 (gleiche Rolle) · Begriff: Pfleghafter (begriff) · Begriff: Gerichtspflicht (Dingpflicht) (begriff) · Begriff: Eigen (begriff) · Begriff: Fronbote (begriff) · Begriff: Schöffenbarfreier (begriff) · Begriff: Ungericht (Straftat) (begriff)  
Erwartet: lr-i-2 · Treffer: 1

> Die Pfleghaften sind verpflichtet, das Ding des Schultheißen zu besuchen. Dies ergibt sich aus den Regelungen zur Gerichtspflicht der Christen und den drei Ständen der Freien. Die Pfleghaften müssen von ihrem Eigen aus alle sechs Wochen das Ding des Schultheißen besuchen [Ldr. I 2 § 3]. Zudem dürfen aus den Pfleghaften ein Fronbote gewählt werden, falls dieser stirbt [Ldr. I 2 § 3].

Zitatprüfung: **ok** · Kernbegriffe: Schultheiß · 550 ms

## cq-22: Was muss der Bauermeister im Gericht anzeigen?

Erkannte Konzepte: rolle:bauermeister, begriff:ruege  
Belege: Ldr. I 2 § 4 · Ldr. III 91 § 1 · Wissen: Bauermeister (wissen) · Ldr. I 68 § 2 (Grundlage des Hintergrundwissens) · Ldr. II 13 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 13 § 2 · Ldr. III 64 § 11 · Begriff: Bauermeister (begriff) · Begriff: Rüge (Anzeige von Vergehen) (begriff) · Begriff: Landsasse (begriff) · Begriff: Gerichtspflicht (Dingpflicht) (begriff) · Begriff: Ungericht (Straftat) (begriff) · Begriff: Wirt (Hauswirt) (begriff) · Begriff: Bauer (begriff)  
Erwartet: lr-i-2 · Treffer: 1

> Der Bauermeister ist verpflichtet, bestimmte Vergehen im Gericht anzuzeigen. Dies ergibt sich aus den Vorschriften des Sachsenspiegel.
> 
> Der Bauermeister muss im Gografending und in jedem Vogtding das Gerüfte, blutende Wunden, gezückte Schwerter zum Schaden eines anderen, das Ausbleiben Dingpflichtiger und jedes Ungericht an Leib oder Hand anzeigen [Ldr. I 2 § 4]. Diese Pflicht gilt, sofern das Verbrechen nicht bereits durch Klage vor Gericht gebracht wurde [Ldr. I 2 § 4]. Darüber hinaus muss der Bauermeister Vergehen im Vogtding rügen [Begriff: Rüge (Anzeige von Vergehen)].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Wunde · 631 ms

## cq-23: Wer hat den ersten Heerschild?

Erkannte Konzepte: begriff:heerschild  
Belege: Lnr. 1 § 1 · Ldr. I 3 § 2 · Wissen: Heerschildordnung (wissen) · Lnr. 21 § 1 (Grundlage des Hintergrundwissens) · Lnr. 54 § 2 (Grundlage des Hintergrundwissens) · Lnr. 2 § 5 · Lnr. 69 § 1 · Lnr. 2 § 6 · Begriff: Heerschild (begriff) · Begriff: König (begriff) · Begriff: Laienfürst (begriff) · Begriff: Geistliche (Bischöfe, Äbte, Äbtissinnen) (begriff) · Begriff: Freier Herr (begriff) · Begriff: Schöffenbarfreier (begriff) · Begriff: Sohn (begriff) · Begriff: Ebenbürtigkeit (begriff)  
Erwartet: lehnrecht-1, lehnrecht-69, lr-i-3 · Treffer: 1

> Der König besitzt den ersten Heerschild.
> 
> Der König hat den ersten Heerschild [Ldr. I 3 § 2]. Der Heerschild ist der Rang in der Lehnsordnung und der König hat den ersten Schild [Begriff: Heerschild].

Zitatprüfung: **ok** · Kernbegriffe: König · 391 ms

## cq-24: Wem hat Gott das weltliche Schwert gegeben?

Erkannte Konzepte: begriff:waffen  
Belege: Ldr. I 1 § 1 · Ldr. III 63 § 1 · Wissen: Vorrede: Gott und Recht (wissen) · Ldr. III 44 § 1 (Grundlage des Hintergrundwissens) · Wissen: Zwei Schwerter (wissen) · Lnr. 69 § 12 · Lnr. 67 § 1 · Begriff: Waffen (begriff) · Begriff: Papst (begriff) · Begriff: Zwei-Schwerter-Lehre (begriff) · Begriff: Kaiser (begriff) · Begriff: Geistliche (Bischöfe, Äbte, Äbtissinnen) (begriff) · Begriff: Richter (begriff)  
Erwartet: lr-i-1, lr-iii-44 · Treffer: 1

> Gott hat das weltliche Schwert dem Kaiser gegeben. [Ldr. I 1 § 1]
> 
> Dem Kaiser ist das weltliche Schwert gegeben [Ldr. I 1 § 1]. Dies ergibt sich aus der Lehre von den Zwei-Schwertern [Begriff: Zwei-Schwerter-Lehre], bei der Gott zwei Schwerter auf Erden ließ, um die Christenheit zu schützen [Ldr. I 1 § 1]. Dem Papst ist das geistliche Schwert gegeben [Ldr. I 1 § 1]. Der Kaiser ist somit der Träger des weltlichen Schwerts [Begriff: Kaiser].

Zitatprüfung: **ok** · Kernbegriffe: Kaiser · 550 ms

## cq-25: Wer erbt zuerst, wenn mehrere Verwandte vorhanden sind?

Erkannte Konzepte: –  
Belege: Lnr. 49 § 2 · Wissen: Erbrecht und Sippe (wissen) · Wissen: Nicht vorhandene Artikel (wissen) · Ldr. III 46 § 2 · Ldr. I 22 § 5 · Ldr. I 9 § 2 · Ldr. III 76 § 1 · Lnr. 65 § 4 (querverweis von Lnr. 49) · Begriff: Lehnsmann (Mann) (begriff) · Begriff: Gedinge (Anwartschaftslehen) (begriff) · Begriff: Belehnung (begriff) · Begriff: Kläger (begriff) · Begriff: Körperverletzung (begriff) · Begriff: Klage (begriff) · Begriff: Schwertmage (begriff) · Begriff: Heergewäte (begriff)  
Erwartet: lr-i-3 · Treffer: 0

> Der Erwerb des ersten Gutes richtet sich nach der Reihenfolge der Belehnung.
> 
> Wenn ein Herr zwei oder drei Mannen Gut verleiht, so soll der, der zuerst belehnt wurde, das erste Gut bekommen, das ihm frei wird [Lnr. 49 § 2]. Im Kontext des Erbrechts wird erklärt, dass bei der Verwandtschaft das Erben demjenigen zuteilwird, der am nächsten steht [Wissen: Erbrecht und Sippe]. Bei der Teilung wird der Ältere das Schwert vorwegnehmen, und der Übrige teilen sich gleichmäßig unter sich, wenn zwei oder drei Männer zu einem Heergewäte berechtigt sind [Ldr. I 22 § 5].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Erbe · 736 ms

## cq-26: Welche Regeln gelten für Frauen (einschließlich Ehefrauen, Witwen und Jungfrauen)?

Erkannte Konzepte: rolle:frau, rolle:ehefrau, rolle:maget, rolle:witwe  
Belege: Ldr. I 45 § 2 · Ldr. I 45 § 1 · Wissen: Geltung bis in die Neuzeit (wissen) · Wissen: Witwe und Dreißigster (wissen) · Ldr. I 41 § 1 · Ldr. I 46 § 1 · Ldr. I 44 § 1 · Ldr. III 45 § 2 · Begriff: Frau (begriff) · Begriff: Ehefrau (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Witwe (begriff) · Begriff: Verfügung über Gut (begriff) · Begriff: Gewere (begriff)  
Erwartet: lehnrecht-31, lehnrecht-34, lehnrecht-56, lehnrecht-75, lr-i-11, lr-i-17, lr-i-20, lr-i-21, lr-i-22, lr-i-24, lr-i-25, lr-i-27, lr-i-31, lr-i-32, lr-i-33, lr-i-41, lr-i-45, lr-i-46, lr-i-47, lr-i-5, lr-i-51, lr-i-52, lr-ii-21, lr-ii-23, lr-ii-63, lr-ii-64, lr-iii-3, lr-iii-38, lr-iii-45, lr-iii-74, lr-iii-75, lr-iii-76 · Treffer: 0.125

> Die Regeln für Frauen im Sachsenspiegel betreffen ihre Verfügungsrechte über ihr Gut und ihre Vormundschaftsverhältnisse.
> 
> Eine Ehefrau kann ohne Erlaubnis ihres Mannes nichts von ihrem Gut weggeben, kein Eigen verkaufen und keine Leibzucht auflassen, weil er mit ihr in der Gewere sitzt [Ldr. I 45 § 2]. Eine Ehefrau kann ohne Erlaubnis ihres Mannes kein Eigen verkaufen, mit Ausnahme der Erlaubnis des Mannes [Ldr. I 45 § 2]. Eine Ehefrau kann ohne Erlaubnis ihres Mannes keine Leibzucht auflassen, weil er mit ihr in der Gewere sitzt, mit Ausnahme der Erlaubnis des Mannes [Ldr. I 45 § 2]. Auch wenn ein Mann seiner Frau nicht ebenbürtig ist, ist er doch ihr Vormund, und sie tritt in sein Recht ein, sobald sie in sein Bett geht [Ldr. I 45 § 1]. Wenn der Mann stirbt, ist die Frau von seinem Recht frei und erhält wieder das Recht ihrer Geburt [Ldr. I 45 § 1]. Nach dem Tod des Mannes muss der nächste ebenbürtige Schwertmage der Frau ihr Vormund sein, nicht der Schwertmage des Mannes, außer der Schwertmage des Mannes [Ldr. I 45 § 1]. Jungfrauen und unverheiratete Frauen verkaufen ihr Eigen ohne Erlaubnis ihres Vormunds, außer wenn dieser Erbe daran ist [Ldr. I 45 § 2]. Wenn der Vormund Erbe am Eigen ist, braucht die unverheiratete Frau für den Verkauf seine Erlaubnis [Ldr. I 45 § 2]. Jungfrauen und Frauen müssen in jeder Klage Vormünder haben, weil man sie dessen, was sie vor Gericht sagen oder tun, nicht überführen kann [Ldr. I 46 § 1]. Auch eine Jungfrau muss in jeder Klage einen Vormund haben [Ldr. I 46 § 1]. Eine Jungfrau oder eine Witwe kann nach Landrecht gegen ihren Vormund klagen, wenn er sie aus ihrem Eigen, Lehen oder ihrer Leibzucht verdrängt hat [Ldr. I 41 § 1]. Wenn der beklagte Vormund nach Ladung zu drei Gerichtstagen auch am dritten nicht erscheint, so wird ihm jede Vormundschaft abgesprochen [Ldr. I 41 § 1]. Nach der Absetzung des Vormunds ist der Richter Vormund der Frau und setzt sie von Gerichts wegen wieder in das Gut ein, aus dem sie verdrängt worden war [Ldr. I 41 § 1]. Jede Frau hat die halbe Buße und das halbe Wergeld ihres Mannes [Ldr. III 45 § 2]. Jede Jungfrau und unverheiratete Frau hat die halbe Buße nach ihrer Geburt [Ldr. III 45 § 2].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Vormund · 1676 ms

## cq-27: Welche Artikel verweisen auf Ldr. I 45?

Erkannte Konzepte: –  
Belege: Ldr. I 45 § 1 · Ldr. I 45 § 2 · Wissen: Nicht vorhandene Artikel (wissen) · Lnr. 40 § 1 · Lnr. 45 § 4 · Ldr. I 31 § 1 (querverweis von Ldr. I 45) · Ldr. I 43 § 1 (querverweis von Ldr. I 45) · Begriff: Ehemann (begriff) · Begriff: Ehefrau (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Ebenbürtigkeit (begriff) · Begriff: Recht der Geburt (Stand) (begriff)  
Erwartet: lr-i-23, lr-i-31, lr-i-41, lr-i-42 · Treffer: 0.25

> Die Artikel, die auf Ldr. I 45 verweisen, sind Ldr. I 45 § 1, Ldr. I 45 § 2 und Ldr. I 43 § 1.
> 
> [Ldr. I 45 § 1] behandelt die Vormundschaft des Ehemanns über die Frau, den Rückfall der Witwe in das Recht ihrer Geburt und Verfügungsverbote der Ehefrau. [Ldr. I 45 § 2] regelt die Verfügungsverbote der Ehefrau bezüglich ihres Guts und ihrer Handlungen. Ebenso verweist [Ldr. I 43 § 1] auf die Regelungen bezüglich des Vormunds bei Notklagen und Kampfklagen.

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: – · 683 ms

## cq-28: Darf eine Witwe wieder heiraten?

Erkannte Konzepte: rolle:witwe, begriff:ehe  
Belege: Ldr. II 23 § 1 · Ldr. I 31 § 2 · Wissen: Witwe und Dreißigster (wissen) · Ldr. I 20 § 2 (Grundlage des Hintergrundwissens) · Ldr. III 38 § 3 (Grundlage des Hintergrundwissens) · Ldr. II 33 § 1 · Ldr. I 41 § 1 · Begriff: Witwe (begriff) · Begriff: Ehe (begriff) · Begriff: Mann (begriff) · Begriff: Frau (begriff) · Begriff: Eheliche Geburt (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Ehemann (begriff) · Begriff: Gewere (begriff)  
Erwartet: (keine Aussage) · Treffer: –

> Eine Witwe darf wieder heiraten, solange sie nicht ohne Frau sein will oder kann, auch wenn ihr Ehemann bereits verstorben ist. Dies wird durch die Regel [Ldr. II 23 § 1] belegt, welche besagt: „Solange ein Mann nicht ohne Frau sein will oder kann, darf er eine Ehefrau nehmen, auch wenn ihm drei oder vier Frauen oder mehr gestorben sind.“

Zitatprüfung: **ok** · Kernbegriffe: – · 479 ms

## cq-29: Welche Strafe steht auf Diebstahl?

Erkannte Konzepte: begriff:diebstahl  
Belege: Ldr. II 13 § 1 · Ldr. II 13 § 6 · Wissen: Strafen (wissen) · Wissen: Urteil und Strafe: der Richter findet sie nicht (wissen) · Ldr. II 28 § 3 (Grundlage des Hintergrundwissens) · Ldr. II 39 § 1 (Grundlage des Hintergrundwissens) · Ldr. II 13 § 2 · Ldr. II 13 § 3 · Ldr. II 13 § 8 · Ldr. II 13 § 4 · Ldr. II 14 § 1 (querverweis von Ldr. II 13) · Begriff: Diebstahl (begriff) · Begriff: Täter (Verbrecher) (begriff) · Begriff: Leibes- und Lebensstrafe (begriff) · Begriff: Bauermeister (begriff)  
Erwartet: lr-ii-13 · Treffer: 1

> Die Strafe für Diebstahl hängt von der Schwere und dem Zeitpunkt der Tat ab. Bei einem kleinen Diebstahl im Dorf bei Tag kann der Bauermeister den Täter an Haut und Haar richten oder ihn mit drei Schillingen ablösen lassen. Wer wegen eines kleinen Diebstahls an Haut und Haar gerichtet wird oder sich mit drei Schillingen löst, bleibt ehrlos und rechtlos [Ldr. II 13 § 1].

Zitatprüfung: **ok** · Kernbegriffe: – · 523 ms

## cq-30: Was darf ein Mann seiner Frau als Morgengabe geben?

Erkannte Konzepte: rolle:mann, rolle:frau, rolle:ehemann, rolle:ehefrau, begriff:morgengabe  
Belege: Ldr. I 20 § 8 · Ldr. I 20 § 1 · Wissen: Gerade, Heergewäte, Musteil und Morgengabe (wissen) · Ldr. I 22 § 4 (Grundlage des Hintergrundwissens) · Ldr. I 24 § 1 (Grundlage des Hintergrundwissens) · Ldr. I 20 § 9 · Ldr. III 38 § 3 · Ldr. I 20 § 4 · Ldr. I 20 § 6 · Ldr. I 21 § 1 (querverweis von Ldr. I 20) · Begriff: Mann (begriff) · Begriff: Frau (begriff) · Begriff: Ehemann (begriff) · Begriff: Ehefrau (begriff)  
Erwartet: lr-i-20 · Treffer: 1

> Ein Mann von ritterlicher Art darf seiner Frau als Morgengabe bestimmte Güter und Personen geben. [Ldr. I 20 § 1]
> 
> Ein Mann von ritterlicher Art darf seiner Frau als Morgengabe nur das beste Pferd oder Stück Vieh geben, das er hat [Ldr. I 20 § 8]. Ein Mann von ritterlicher Art darf seiner Frau am Morgen, wenn er mit ihr vor dem Essen zu Tisch geht, ohne Erlaubnis der Erben einen Knecht oder eine Magd geben, die noch unmündig sind, sowie Zäune, Gebäude und Weidevieh als Morgengabe [Ldr. I 20 § 1]. Darüber hinaus schenkt der Mann seiner Frau am Morgen nach der Hochzeit bei Ritterbürtigen Knecht und Magd, Gebäude und Weidevieh, sonst das beste Pferd oder Stück Vieh [Wissen: Morgengabe].

Zitatprüfung: **verworfen** – ungültig: Wissen: Morgengabe (nicht im Belegpaket) · Kernbegriffe: Morgengabe · 662 ms

## cq-31: Wie lange dauert der Mutterschutz?

Erkannte Konzepte: –  
Belege: Ldr. I 47 § 2 · Ldr. III 75 § 3 · Wissen: Heerschildordnung (wissen) · Lnr. 68 § 13 · Ldr. III 63 § 3 · Ldr. I 62 § 9 · Ldr. I 43 § 1 (querverweis von Ldr. I 47) · Ldr. I 21 § 1 (querverweis von Ldr. III 75) · Begriff: Vom Gericht bestellter Vormund (begriff) · Begriff: Frau (begriff) · Begriff: Gewähr (Gewährschaft) (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Richter (begriff) · Begriff: Lehen (begriff) · Begriff: Lehnsmann (Mann) (begriff) · Begriff: Lehnsgericht (begriff)  
Erwartet: (keine Aussage) · Treffer: –

> Der Sachsenspiegel enthält keine Aussage darüber, wie lange der Mutterschutz dauert. Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ablehnung** · Kernbegriffe: – · 291 ms

## cq-32: Was regelt der Sachsenspiegel zum Buchdruck?

Erkannte Konzepte: –  
Belege: Wissen: Aufbau: Landrecht und Lehnrecht (wissen) · Wissen: Kurfürsten: Sachsenspiegel und Goldene Bulle im Vergleich (wissen) · Ldr. I 61 § 4 · Ldr. I 18 § 3 · Ldr. III 70 § 1 · Ldr. I 18 § 1 · Begriff: Klage (begriff) · Begriff: Vorsprecher (begriff) · Begriff: Bürgschaft und Gelöbnis (begriff) · Begriff: Gewette (begriff) · Begriff: Buße und Wergeld (begriff) · Begriff: Sachse (begriff) · Begriff: Urteilsschelte (begriff) · Begriff: Gerichtlicher Zweikampf (begriff)  
Erwartet: (keine Aussage) · Treffer: –

> Der Sachsenspiegel enthält keine spezifischen Regelungen zum Buchdruck.
> 
> Das Hintergrundwissen, Aufbau: Landrecht und Lehnrecht, beschreibt die Struktur des Sachsenspiegel, indem es feststellt, dass das Landrecht Gericht und Verfahren, Frieden und Strafen, Familie und Erbe, Besitz, Schulden, Dorf und Nachbarschaft sowie Königswahl und Reich regelt, während das Lehnrecht das Verhältnis von Herrn und Mann am verliehenen Gut regelt. Das Wissen: Aufbau: Landrecht und Lehnrecht, erwähnt zudem, dass die heutige Zählung des Landrechts nach drei Büchern, Artikeln und Paragraphen Homeyers Ausgabe und der Glosse folgt. [Wissen: Aufbau: Landrecht und Lehnrecht]

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: – · 588 ms

## cq-33: Was darf ein Mann von ritterlicher Art seiner Frau als Morgengabe geben?

Erkannte Konzepte: rolle:mann, rolle:frau, rolle:ehemann, rolle:ehefrau, rolle:ritterbuertiger, begriff:morgengabe  
Belege: Ldr. I 20 § 8 · Ldr. I 20 § 1 · Wissen: Gerade, Heergewäte, Musteil und Morgengabe (wissen) · Ldr. I 22 § 4 (Grundlage des Hintergrundwissens) · Ldr. I 24 § 1 (Grundlage des Hintergrundwissens) · Ldr. I 20 § 4 · Ldr. I 20 § 9 · Ldr. II 21 § 1 · Ldr. I 20 § 6 · Begriff: Mann (begriff) · Begriff: Frau (begriff) · Begriff: Ehemann (begriff) · Begriff: Ehefrau (begriff) · Begriff: Mann von ritterlicher Art (begriff)  
Erwartet: lr-i-20 · Treffer: 1

> Ein Mann von ritterlicher Art darf seiner Frau als Morgengabe eine umfangreichere Auswahl an Gütern machen. Dies ergibt sich aus den Regelungen zur Morgengabe.
> 
> Ein Mann von ritterlicher Art kann seiner Frau als Morgengabe das beste Pferd oder ein Stück Vieh geben, das er besitzt [Ldr. I 20 § 8]. Ein Mann von ritterlicher Art darf seiner Frau am Morgen, wenn er mit ihr vor dem Essen zu Tisch geht, ohne Erlaubnis der Erben einen Knecht oder eine Magd geben, die noch unmündig sind, sowie Zäune, Gebäude und Weidevieh als Morgengabe [Ldr. I 20 § 1]. Zudem kann ein Mann von ritterlicher Art sein Gebäude auf Zinsgut an seine Erben vererben, sofern er seiner Frau nicht als Morgengabe gegeben hat [Ldr. II 21 § 1].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Knecht, Magd, Zäune, Vieh · 748 ms

## cq-34: Wer erbt, wenn ein Mann ohne Kinder stirbt und sein Vater schon tot ist?

Erkannte Konzepte: rolle:mann, rolle:vater  
Belege: Ldr. I 17 § 1 · Ldr. I 11 § 1 · Ldr. I 52 § 1 · Ldr. III 72 § 1 · Ldr. III 10 § 1 · Wissen: Erbrecht und Sippe (wissen) · Ldr. I 5 § 1 (querverweis von Ldr. I 17) · Begriff: Mann (begriff) · Begriff: Vater (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Mutter (begriff) · Begriff: Sohn (begriff) · Begriff: Erbe (begriff)  
Erwartet: lr-i-17 · Treffer: 1

> Der Erbe wird in diesem Fall von der Mutter mit besserem Recht als dem Bruder des Verstorbenen genommen. Dies ergibt sich aus den Regeln der Erbfolge und der Mutter als Erbin. Das Erbe von Vater und Mutter nimmt der Sohn und nicht die Tochter, es sei denn, es ist kein Sohn da, dann nimmt es die Tochter [Ldr. I 17 § 1]. Wenn der Vater nicht mehr lebt, nimmt die Mutter das Erbe mit besserem Recht als der Bruder des Verstorbenen [Rechtssätze].

Zitatprüfung: **ok** · Kernbegriffe: Mutter, Bruder · 588 ms

## cq-35: Welche Rechte behielten die Sachsen gegen den Willen Karls?

Erkannte Konzepte: rolle:sachse  
Belege: Ldr. I 18 § 1 · Ldr. I 18 § 3 · Wissen: Entstehung des Sachsenspiegels (wissen) · Wissen: Sprache des Sachsenspiegels (wissen) · Ldr. I 18 § 2 · Ldr. Vorr. § 3 · Ldr. III 62 § 2 · Ldr. III 70 § 2 · Ldr. I 19 § 2 (querverweis von Ldr. I 18) · Begriff: Sachse (begriff) · Begriff: Urteilsschelte (begriff) · Begriff: Gerichtlicher Zweikampf (begriff) · Begriff: Unschuldseid (begriff)  
Erwartet: lr-i-18 · Treffer: 1

> Die Sachsen behielten drei Rechte gegen den Willen Karls. Diese Rechte umfassten das schwäbische Recht, das wegen der Frauen besteht, sowie das Recht, ein vor dem Reich gefundenes Urteil anzufechten, und das Recht, ihr altes Recht zu behalten, sofern es nicht gegen das christliche Gesetz und den rechten Glauben verstieß.
> 
> Das erste Recht, das die Sachsen gegen den Willen Karls behielten, ist das schwäbische Recht, das wegen der Frauen besteht [Ldr. I 18 § 1]. Das dritte Recht betraf die Möglichkeit, ein vor dem Reich gefundenes Urteil anzufechten, indem man sich auf die „vordere Hand“ und die größere Zahl beruft und dieses Urteil selbst gegen sieben andere ausfechtet, wobei das Urteil gilt, wenn die größere Zahl siegt [Ldr. I 18 § 3]. Außerdem behielten die Sachsen ihr ganzes altes Recht, soweit es nicht gegen das christliche Gesetz und den rechten Glauben verstieß [Ldr. I 18 § 3]. Das zweite Recht war die Befreiung sich mit dem Unschuldseid, wenn jemand nichts vor Gericht getan hat, wie bekannt es auch sein mag, und man kann ihn dessen nicht überführen [Ldr. I 18 § 2].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Unschuld, Urteil · 925 ms

## cq-36: Können Schwaben von der weiblichen Seite erben?

Erkannte Konzepte: rolle:erbe, begriff:erbe, rolle:schwabe  
Belege: Ldr. I 17 § 2 · Ldr. I 27 § 1 · Wissen: Deutschenspiegel und Schwabenspiegel (wissen) · Ldr. I 19 § 1 · Wissen: Sachsen, Thüringer und Schwaben (wissen) · Ldr. I 29 § 1 · Ldr. I 19 § 2 · Ldr. I 3 § 2 (querverweis von Ldr. I 17) · Begriff: Erbe (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Schwabe (begriff) · Begriff: Frau (begriff) · Begriff: Gerade (begriff) · Begriff: Sippe (Verwandtschaftsgrade) (begriff) · Begriff: Heergewäte (begriff)  
Erwartet: lr-i-17 · Treffer: 1

> Schwaben können von der weiblichen Seite kein Erbe nehmen, weil die Frauen ihres Geschlechts wegen der Missetat ihrer Vorfahren erblos gemacht wurden. Dies wird durch die Regel [Ldr. I 17 § 2] belegt, die besagt: „Der Schwabe kann von der weiblichen Seite kein Erbe nehmen, weil die Frauen seines Geschlechts wegen der Missetat ihrer Vorfahren erblos gemacht worden sind.“

Zitatprüfung: **ok** · Kernbegriffe: Missetat · 480 ms

## cq-37: Was muss ein Vater seinen Kindern nach dem Tod der Mutter herausgeben?

Erkannte Konzepte: rolle:vater, rolle:mutter  
Belege: Ldr. I 11 § 1 · Ldr. I 17 § 1 · Ldr. I 25 § 5 · Ldr. I 33 § 1 · Ldr. I 13 § 1 · Begriff: Vater (begriff) · Begriff: Mutter (begriff) · Begriff: Kind / Minderjähriger (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Ehefrau (begriff)  
Erwartet: lr-i-11 · Treffer: 1

> Ein Vater muss seinen Kindern das gesamte Vermögen ihrer Mutter zurückgeben, wenn sie sich von ihm trennen. Dies ergibt sich aus der Regelung der Herausgabe des Mutterguts durch den Vater als Vormund. Die Rechtssätze besagen, dass ein Vater, der seine Kinder nach dem Tod ihrer Mutter in Vormundschaft hält, ihnen das ganze Gut ihrer Mutter zurückgeben muss, es sei denn, das Gut ist ihm durch Unglück und ohne seine Schuld verloren gegangen [Ldr. I 11 § 1]. Ebenso muss die Frau gegenüber den Kindern ihres Mannes tun, wenn deren Vater stirbt, und dies gilt für jeden, der Vormund von Kindern ist [Ldr. I 11 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Gut, Mutter · 640 ms

## cq-38: Muss ein Bruder den Schaden mittragen, wenn sein Bruder das gemeinsame Gut verspielt?

Erkannte Konzepte: rolle:bruder, begriff:gemeinschaftsgut  
Belege: Ldr. I 12 § 1 · Lnr. 32 § 2 · Lnr. 32 § 3 · Lnr. 8 § 1 · Ldr. III 76 § 2 · Lnr. 32 § 1 · Ldr. I 13 § 1 (querverweis von Ldr. I 12) · Begriff: Bruder (begriff) · Begriff: Gemeinsames Gut (begriff) · Begriff: Ehemann (begriff) · Begriff: Kind / Minderjähriger (begriff) · Begriff: Gesamthandslehen (begriff) · Begriff: Lehnserbrecht (begriff) · Begriff: Lehnsmann (Mann) (begriff)  
Erwartet: lr-i-12 · Treffer: 1

> Ein Bruder trägt den Schaden allein, wenn er das gemeinsame Gut ohne Zustimmung der Mitberechtigten verspielt, verhurt oder verschwendet. Dies ergibt sich aus der Regel, dass jeder den Schaden allein trägt, wenn er sein Gut ohne Zustimmung der Mitberechtigten verspielt, verhurt oder verschwendet, und dies wird im Rechtssatz „Verspielt, verhurt oder verschwendet einer sein Gut ohne Zustimmung der Mitberechtigten, so trägt er den Schaden allein“ festgehalten [Ldr. I 12 § 1].

Zitatprüfung: **ok** · Kernbegriffe: allein · 589 ms

## cq-39: Was muss die Witwe als Heergewäte herausgeben?

Erkannte Konzepte: rolle:witwe, begriff:heergewaete  
Belege: Ldr. I 22 § 4 · Ldr. I 23 § 1 · Wissen: Gerade, Heergewäte, Musteil und Morgengabe (wissen) · Wissen: Witwe und Dreißigster (wissen) · Ldr. I 20 § 3 (Grundlage des Hintergrundwissens) · Ldr. I 27 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 24 § 1 · Ldr. I 22 § 5 · Begriff: Witwe (begriff) · Begriff: Heergewäte (begriff) · Begriff: Unschuldseid (begriff) · Begriff: Schwertmage (begriff) · Begriff: Sohn (begriff)  
Erwartet: lr-i-22 · Treffer: 1

> Die Witwe muss als Heergewäte bestimmte Gegenstände herausgeben.
> 
> Die Frau soll als Heergewäte das Schwert ihres Mannes, das beste Ross gesattelt oder Pferd, den besten Harnisch und einen Heerpfühl (Bett, Kissen, Leintuch, Tischtuch, zwei Becken und ein Handtuch) herausgeben [Rechtssätze]. Wenn die Frau einzelne dieser Dinge nicht besitzt, muss sie sie nicht geben, wenn sie für jede Forderung einzeln ihren Unschuldseid leistet [Rechtssätze].

Zitatprüfung: **verworfen** · Kernbegriffe: Schwert, Pferd, Harnisch · 529 ms

## cq-40: Behält eine geschiedene Frau ihre Leibzucht?

Erkannte Konzepte: rolle:frau, begriff:leibzucht  
Belege: Ldr. III 74 § 1 · Ldr. I 21 § 2 · Wissen: Leibzucht (wissen) · Lnr. 31 § 1 (Grundlage des Hintergrundwissens) · Ldr. I 32 § 1 · Ldr. II 21 § 3 · Ldr. III 75 § 1 · Ldr. I 21 § 1 · Begriff: Frau (begriff) · Begriff: Leibzucht (begriff) · Begriff: Ehefrau (begriff) · Begriff: Scheidung (begriff) · Begriff: Gebäude (begriff)  
Erwartet: lr-i-21, lr-iii-74 · Treffer: 1

> Eine geschiedene Frau behält ihre Leibzucht, wenn diese an Eigen vererbt wurde. Dies ergibt sich aus der Regel, dass am Eigen die Leibzucht der Frau sicher ist, weil sie ihr niemand auf Lebenszeit brechen kann [Ldr. III 75 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Leibzucht, behält · 408 ms

## cq-41: Was geschieht mit einem Nachlass, für den es keinen Erben gibt?

Erkannte Konzepte: rolle:erbe, begriff:erbe  
Belege: Ldr. I 6 § 1 · Ldr. I 6 § 4 · Ldr. II 58 § 1 · Ldr. I 5 § 3 · Ldr. I 6 § 2 · Ldr. I 3 § 3 · Begriff: Erbe (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Nachlassschulden (Erbenhaftung) (begriff) · Begriff: Zeugenbeweis (Gerichtszeugnis) (begriff) · Begriff: Verdientes Gut (begriff) · Begriff: Lehen (begriff)  
Erwartet: lr-i-28, lr-iii-56, lr-iii-80 · Treffer: 0

> Wenn ein Mann nach seinem Tod keinen Lehnserben hat, soll derjenige, der sein Erbe nach Landrecht ist, sein verdientes Gut im Lehen nehmen. [Ldr. II 58 § 1]
> 
> Dies ergibt sich aus dem Beleg [Ldr. II 58 § 1] – Verdienstes Gut nach dem Tod; Fälligkeitstermine, der besagt, dass wenn der Mann nach seinem Tod keinen Lehnserben hat, so soll derjenige, der sein Erbe nach Landrecht ist, sein verdientes Gut im Lehen nehmen. Die Regelung bezieht sich auf den Fall, in dem kein Lehnserbe vorhanden ist.

Zitatprüfung: **ok** · Kernbegriffe: – · 578 ms

## cq-42: Verliert ein Mann sein Lehen, wenn er ins Kloster geht?

Erkannte Konzepte: rolle:mann, begriff:lehen  
Belege: Ldr. I 25 § 3 · Ldr. I 25 § 4 · Ldr. I 25 § 5 · Ldr. I 25 § 2 · Lnr. 20 § 4 · Ldr. III 75 § 2 · Ldr. I 5 § 2 (querverweis von Ldr. I 25) · Ldr. I 5 § 1 (querverweis von Ldr. I 25) · Begriff: Mann (begriff) · Begriff: Lehen (begriff) · Begriff: Mönch (begriff) · Begriff: Lehnrecht (begriff) · Begriff: Heerschild (begriff) · Begriff: Zeugenbeweis (Gerichtszeugnis) (begriff) · Begriff: Ehefrau (begriff)  
Erwartet: lr-i-25 · Treffer: 1

> Ein Mann verliert sein Lehen, wenn er mündig ins Kloster eintritt und den Heerschild aufgibt. Dies ergibt sich aus der Regel, dass ein mündiger Mann, der ins Kloster eintritt, sich des Landrechts und Lehnrechts begeben hat und seine Lehen werden frei, weil er den Heerschild aufgegeben hat [Ldr. I 25 § 3].

Zitatprüfung: **ok** · Kernbegriffe: Lehen, Heerschild · 457 ms

## cq-43: Muss der Vormund dem Erben des Kindes Rechenschaft ablegen?

Erkannte Konzepte: rolle:vormund, rolle:erbe, begriff:erbe  
Belege: Ldr. I 23 § 2 · Ldr. I 45 § 2 · Wissen: Munt und Vormundschaft (wissen) · Ldr. I 31 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 41 § 1 (Grundlage des Hintergrundwissens) · Begriff: Vormund (begriff) · Begriff: Erbe (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Rechter (natürlicher) Vormund (begriff) · Begriff: Kind / Minderjähriger (begriff) · Begriff: Vormundschaft (begriff)  
Erwartet: lr-i-23 · Treffer: 1

> Der Vormund muss dem Erben des Kindes Rechenschaft ablegen, es sei denn, der Vormund ist zugleich Erbe. Dies ergibt sich aus der Regel, dass dem Erben des Kindes der Vormund Jahr für Jahr über das Gut des Kindes Rechenschaft geben und Sicherheit leisten muss, dass es nicht pflichtwidrig verbraucht, mit der Ausnahme, dass der Vormund selbst Erbe ist [Rechtssätze]. Wenn der Vormund zugleich Erbe ist, braucht er niemandem über das Gut des Kindes Rechenschaft zu geben noch Bürgen zu stellen [Rechtssätze].

Zitatprüfung: **verworfen** · Kernbegriffe: Jahr, Erbe · 597 ms

## cq-44: Was gehört zur Gerade einer Frau?

Erkannte Konzepte: rolle:frau, begriff:gerade  
Belege: Ldr. I 24 § 3 · Ldr. I 27 § 1 · Wissen: Gerade, Heergewäte, Musteil und Morgengabe (wissen) · Wissen: Keine Statistik: wie viele Menschen gerädert wurden (wissen) · Ldr. I 22 § 4 (Grundlage des Hintergrundwissens) · Ldr. I 20 § 7 · Ldr. III 38 § 5 · Begriff: Frau (begriff) · Begriff: Gerade (begriff) · Begriff: Witwe (begriff) · Begriff: Erbe (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Sippe (Verwandtschaftsgrade) (begriff) · Begriff: Heergewäte (begriff)  
Erwartet: lr-i-24 · Treffer: 1

> Zur Gerade einer Frau gehören verschiedene Güter und Gegenstände, die im Erbgang an Frauen fallen. Die genannten Bestandteile umfassen Schafe, Gänse, Kisten mit aufklappbarem Deckel, Garn, Betten, Kissen, Leintücher, Tischtücher, Handtücher, Badetücher, Becken, Leuchter, Leinen und Frauenkleider. Zusätzlich gehören dazu Fingerringe, Armreifen, Kopfschmuck, Psalter und alle Bücher für den Gottesdienst, in denen Frauen zu lesen pflegen. [Ldr. I 24 § 3]
> 
> Diese Dinge sind Teil der Gerade der Frau, wie in [Ldr. I 24 § 3] dargelegt. Die Rechtssätze nennen die Frau als Empfänger von allem, was zur Gerade gehört, wie in [Rechtssätze]. Die Originalfassung beschreibt, dass die Frau alles nimmt, was zur Gerade gehört, wie in [Original (mittelniederdeutsch)].
> 
> Zusätzlich zu diesen Gegenständen gehören auch manches Kleinod, wie Bürsten, Scheren und Spiegel, zu der Gerade der Frau, wie in [Ldr. I 24 § 3]. Es wird jedoch festgehalten, dass ungeschnittenes Tuch sowie unverarbeitetes Gold und Silber nicht den Frauen gehören, wie in [Rechtssätze]. Was über die genannten Dinge hinausgeht, gehört zum Erbe, wie in [Ldr. I 24 § 3].

Zitatprüfung: **ok** · Kernbegriffe: Schafe, Gänse, Kleider · 1103 ms

## cq-45: Wem gehört ein Schatz, der in der Erde gefunden wird?

Erkannte Konzepte: –  
Belege: Ldr. I 35 § 1 · Ldr. I 20 § 2 · Wissen: Kurfürsten: wer gehört dazu (wissen) · Ldr. III 57 § 2 (Grundlage des Hintergrundwissens) · Ldr. III 66 § 3 · Ldr. II 38 § 1 · Ldr. II 12 § 14 · Begriff: König (begriff) · Begriff: Schatzfund (begriff) · Begriff: Witwe (begriff) · Begriff: Kurfürst (Erstwähler) (begriff) · Begriff: Königswahl (begriff)  
Erwartet: lr-i-35 · Treffer: 1

> Ein Schatz, der tiefer in der Erde vergraben liegt, gehört der königlichen Gewalt. Dies ergibt sich aus der Regelung zum Schatzfund. Jeder Schatz, der tiefer in der Erde vergraben liegt, als ein Pflug reicht, gehört der königlichen Gewalt [Ldr. I 35 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Pflug, königlich · 421 ms

## cq-46: Wer ist nach dem Sachsenspiegel rechtlos?

Erkannte Konzepte: rolle:rechtloser, begriff:rechtlosigkeit  
Belege: Ldr. I 38 § 1 · Ldr. I 38 § 2 · Wissen: Rechtlosigkeit und Ehrlosigkeit (wissen) · Wissen: Vorrede: Gott und Recht (wissen) · Ldr. I 37 § 1 (Grundlage des Hintergrundwissens) · Ldr. III 45 § 11 (Grundlage des Hintergrundwissens) · Ldr. I 48 § 1 · Ldr. I 51 § 1 · Ldr. II 18 § 2 · Begriff: Rechtloser (begriff) · Begriff: Rechtlosigkeit (begriff) · Begriff: Eheliche Geburt (begriff)  
Erwartet: lr-i-38 · Treffer: 1

> Nach dem Sachsenspiegel sind bestimmte Gruppen von Menschen rechtlos, die durch ihre Lebensumstände oder Taten begründet sind. Diese rechtlose Stellung ergibt sich aus verschiedenen Regelungen des Sachsenspiegel.
> 
> Lohnkämpfer und ihre Kinder, Spielleute, alle unehelich Geborenen, wer Diebstahl oder Raub durch Sühne oder Rückgabe beglichen hat und deswegen vor Gericht überführt wurde, sind rechtlos [Ldr. I 38 § 1]. Zudem wird jemand rechtlos erklärt, wenn er Jahr und Tag in der Acht des Reiches ist [Ldr. I 38 § 2]. Auch Personen, die sich rechtlos gemacht haben, können in ihren Klagen und im Kampf keinen Vormund haben [Ldr. I 48 § 1].
> 
> Zusätzlich wird eine rechtlose Stellung durch die Verurteilung eines Eigenleute durch den Herrn begründet, wenn dieser darauf schwört, dass er sein angeborener Eigenmann ist und an der Tat unschuldig sei [Ldr. II 18 § 2]. Die rechtloseigkeit bedeutet, dass diese Personen nicht mit Eid reinigen können [Begriff: Rechtloser].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Spielleute, unehelich · 956 ms

## cq-47: Wie kann sich ein Rechtloser gegen den Vorwurf des Diebstahls verteidigen?

Erkannte Konzepte: rolle:rechtloser, begriff:diebstahl  
Belege: Ldr. I 39 § 1 · Ldr. I 48 § 3 · Wissen: Rechtlosigkeit und Ehrlosigkeit (wissen) · Wissen: Vorrede: Gott und Recht (wissen) · Ldr. I 37 § 1 (Grundlage des Hintergrundwissens) · Ldr. III 45 § 9 (Grundlage des Hintergrundwissens) · Ldr. I 38 § 1 · Ldr. II 13 § 1 · Begriff: Rechtloser (begriff) · Begriff: Diebstahl (begriff) · Begriff: Rechtlosigkeit (begriff) · Begriff: Unschuldseid (begriff)  
Erwartet: lr-i-39 · Treffer: 1

> Ein Rechtloser hat verschiedene Möglichkeiten, sich gegen den Vorwurf des Diebstahls zu verteidigen. [Ldr. I 39 § 1]
> 
> Wer sein Recht durch Raub oder Diebstahl verloren hat, kann sich bei erneuter Beschuldigung nicht mit seinem Eid freischwören [Ldr. I 39 § 1]. Er hat drei Möglichkeiten zur Wahl: das glühende Eisen zu tragen, bis zum Ellenbogen in einen siedenden Kessel greifen oder sich gegen einen Kämpen zu verteidigen [Ldr. I 39 § 1]. Zudem kann ein Rechtloser, der sein Recht durch Diebstahl oder Raub verwirkt hat, als Buße zwei Besen und eine Schere als Sühne leisten [Ldr. III 45 § 9]. Bei einem Diebstahl, der im Dorf bei Tag geschieht und weniger als drei Schillinge wert ist, kann der Bauermeister den Täter an Haut und Haar richten oder ihn mit drei Schillingen ablösen lassen, wodurch der Täter ehrlos und rechtlos bleibt [Ldr. II 13 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Eisen, Kessel · 801 ms

## cq-48: Erbt ein Kind, das erst nach dem Tod seines Vaters geboren wird?

Erkannte Konzepte: rolle:vater  
Belege: Ldr. I 11 § 1 · Ldr. I 17 § 1 · Ldr. III 72 § 1 · Lnr. 35 § 2 · Lnr. 35 § 1 · Begriff: Vater (begriff) · Begriff: Kind / Minderjähriger (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Ehefrau (begriff) · Begriff: Vormund (begriff) · Begriff: Mündel (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Mutter (begriff)  
Erwartet: lr-i-33 · Treffer: 0

> Ein Kind, das erst nach dem Tod seines Vaters geboren wird, erbt nach den Regeln des Sachsenspiegel, je nach der Erbfolge und der Stellung des Kindes. Die Erbfolge legt fest, dass das Kind des Sohnes oder der Tochter das Erbe vor Vater und Mutter, Bruder und Schwester des Verstorbenen nimmt, solange ein ebenbürtiger Sohn vorhanden ist [Ldr. I 17 § 1]. Wenn kein Sohn vorhanden ist, nimmt die Tochter das Erbe [Ldr. I 17 § 1].

Zitatprüfung: **ok** · Kernbegriffe: – · 564 ms

## cq-49: Was geschieht mit dem Eigen und Lehen eines Geächteten?

Erkannte Konzepte: begriff:eigen, begriff:lehen, rolle:verfesteter, begriff:eigenlehen  
Belege: Ldr. I 38 § 2 · Lnr. 12 § 2 · Wissen: Besondere Lehen: Gericht, Eigen, Burg (wissen) · Lnr. 55 § 2 (Grundlage des Hintergrundwissens) · Lnr. 61 § 1 (Grundlage des Hintergrundwissens) · Ldr. III 16 § 3 · Lnr. 71 § 9 · Begriff: Eigen (begriff) · Begriff: Lehen (begriff) · Begriff: Verfesteter (begriff) · Begriff: Lehen an Eigen (begriff) · Begriff: Reichsacht (begriff)  
Erwartet: lr-i-38 · Treffer: 1

> Das Eigen und Lehen eines Geächteten unterliegen bestimmten Regeln bezüglich ihrer Rückgabe und ihres Status.
> 
> Wer Jahr und Tag in der Acht des Reiches ist, wird rechtlos, und das Lehen fällt an den Herrn, während das Eigen an die königliche Gewalt geht [Ldr. I 38 § 2]. Wenn die Erben das Eigen nicht binnen Jahr und Tag mit ihrem Eid aus der königlichen Gewalt holen, verlieren sie es, es sei denn, echte Not hat sie daran gehindert, vor Gericht zu erscheinen, wobei die Not nachgewiesen werden muss [Ldr. I 38 § 2]. Das Eigen von Dienstleuten kann nicht in die königliche Gewalt kommen und auch nicht aus der Gewalt ihres Herrn, wenn sie sich an ihrem Recht verwirken [Ldr. I 38 § 2]. Den Geächteten des Reiches und Verfesteten braucht niemand zu antworten, wenn sie klagen, und wenn man gegen sie klagt, müssen sie innerhalb des Gerichts antworten, in dem sie verfestet sind [Ldr. III 16 § 3].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Jahr und Tag, königliche · 864 ms

## cq-50: Darf ein Mann sein Eigen ohne Erlaubnis des Richters weggeben?

Erkannte Konzepte: rolle:mann, rolle:richter, begriff:eigen  
Belege: Ldr. I 34 § 1 · Ldr. I 45 § 2 · Ldr. I 52 § 1 · Ldr. I 31 § 1 · Ldr. III 66 § 4 · Ldr. III 66 § 2 · Ldr. I 52 § 2 (querverweis von Ldr. I 34) · Begriff: Mann (begriff) · Begriff: Richter (begriff) · Begriff: Eigen (begriff) · Begriff: Veräußerer (Verkäufer) (begriff) · Begriff: Auflassung (begriff) · Begriff: Ehefrau (begriff)  
Erwartet: lr-i-34 · Treffer: 1

> Ein Mann darf sein Eigen ohne Erlaubnis des Richters weggeben, wenn bestimmte Bedingungen erfüllt sind. Ohne Erlaubnis des Richters darf ein Mann sein Eigen mit Zustimmung der Erben weggeben, sofern er eine halbe Hufe und eine Hofstätte, auf der man einen Wagen wenden kann, und von dem Behaltenen soll er dem Richter seine Rechte leisten [Ldr. I 34 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Erben, Hufe · 442 ms

## cq-51: Bis wann darf ein Mann seine fahrende Habe ohne Zustimmung der Erben verschenken?

Erkannte Konzepte: rolle:mann, rolle:erbe, begriff:fahrende-habe, begriff:erbe  
Belege: Ldr. I 52 § 1 · Ldr. I 52 § 2 · Wissen: Fahrende Habe und „Hand wahre Hand“ (wissen) · Ldr. II 36 § 1 (Grundlage des Hintergrundwissens) · Ldr. II 60 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 25 § 4 · Ldr. I 34 § 1 · Ldr. I 6 § 2 · Begriff: Mann (begriff) · Begriff: Erbe (begriff) · Begriff: Fahrende Habe (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Veräußerer (Verkäufer) (begriff) · Begriff: Verfügung über Gut (begriff)  
Erwartet: lr-i-52 · Treffer: 1

> Ein Mann darf seine fahrende Habe ohne Zustimmung der Erben vergeben, solange er bestimmte Bedingungen erfüllt. [Ldr. I 52 § 2]
> 
> Alle fahrende Habe darf ein Mann ohne Zustimmung der Erben vergeben, solange er mit Schwert und Schild gegürtet von einem Stein oder Stock einer Daumelle Höhe ohne fremde Hilfe auf ein Pferd steigen kann [Ldr. I 52 § 2]. Kann er das nicht mehr, darf er nichts mehr geben, auflassen oder verleihen, wodurch er es dem entzöge, der nach seinem Tod darauf wartet [Ldr. I 52 § 2].

Zitatprüfung: **ok** · Kernbegriffe: Pferd, Schwert · 532 ms

## cq-52: Wann muss man dem Richter Gewette zahlen?

Erkannte Konzepte: rolle:richter, begriff:gewette, begriff:zahlung  
Belege: Ldr. I 53 § 1 · Ldr. III 53 § 2 · Ldr. II 12 § 5 · Ldr. II 5 § 2 · Ldr. I 53 § 4 · Ldr. I 53 § 3 · Ldr. I 54 § 2 (querverweis von Ldr. I 53) · Begriff: Richter (begriff) · Begriff: Gewette (begriff) · Begriff: Zahlung (begriff) · Begriff: Gerichtspflicht (Dingpflicht) (begriff) · Begriff: Buße und Wergeld (begriff) · Begriff: Kläger (begriff) · Begriff: Urteilsschelte (begriff)  
Erwartet: lr-i-53, lr-ii-11, lr-ii-12, lr-ii-22, lr-ii-29, lr-ii-42, lr-ii-5, lr-ii-61, lr-iii-15, lr-iii-23, lr-iii-64 · Treffer: 0.2727272727272727

> Man muss dem Richter Gewette zahlen, wenn bestimmte Verhaltensweisen im Verfahren oder bei Schulden nicht korrekt gehandhabt werden. Dies ergibt sich aus verschiedenen Regelungen, die das Gewette als Bußzahlung für Verstöße im Verfahren definieren.
> 
> Wer dem Gerüfte nicht folgt, seine Klage nicht zu Ende führt, zum Ding nicht kommt, im Ding Unrecht sagt oder tut oder eine zuerkannte Schuld nicht zahlt, schuldet für jede dieser Sachen dem Richter Gewette [Ldr. I 53 § 1]. Bei jeder Schuld, für die der Verletzte Buße erhält, steht dem Richter sein Gewette zu [Ldr. I 53 § 1]. Auch bei ungebührlichem Verhalten im Ding, wofür weder der Kläger noch der Beklagte eine Buße erhält, schuldet man Gewette [Ldr. I 53 § 1].
> 
> Des Weiteren muss man dem Richter Gewette zahlen, wenn man das Urteil schilt und damit nicht durchdringt [Ldr. II 12 § 5]. Zudem schuldet man Gewette, wenn man Gewette und Buße nicht zur rechten Zeit gibt [Ldr. I 53 § 3].
> 
> Die Zahlung des Gewettes ist auch bei bestimmten Schuldverhältnissen geregelt: Eine vor Gericht zuerkannte Schuld soll man binnen vierzehn Nächten bezahlen, das Gewette binnen sechs Wochen, die Buße nach dem Gewette binnen vierzehn Nächten [Ldr. II 5 § 2].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Gerüfte, Ding · 1095 ms

## cq-53: Was passiert, wenn ein Zinsmann seinen Zins nicht rechtzeitig zahlt?

Erkannte Konzepte: rolle:zinsmann, begriff:zins  
Belege: Ldr. I 54 § 2 · Lnr. 60 § 2 · Wissen: Vorrede: Gott und Recht (wissen) · Wissen: Personalität und Territorialität des Rechts (wissen) · Ldr. I 54 § 3 · Ldr. II 59 § 1 · Ldr. I 54 § 1 · Lnr. 65 § 7 · Ldr. I 53 § 1 (querverweis von Ldr. I 54) · Begriff: Zinsmann (begriff) · Begriff: Zins (begriff) · Begriff: Zinsgut (begriff) · Begriff: Mühle (begriff) · Begriff: Münzrecht (begriff) · Begriff: Zoll (begriff) · Begriff: Lehnsherr (Herr) (begriff)  
Erwartet: lr-i-54 · Treffer: 1

> Wenn ein Zinsmann seinen Zins nicht rechtzeitig zahlt, verdoppelt sich der Zins täglich. Dies ergibt sich aus der Erklärung des Begriffs Zinsmann, der besagt, dass der Zins verdoppelt sich, wenn er nicht rechtzeitig gezahlt wird [Begriff: Zinsmann]. Die Regel besagt, dass der Zinsmann nicht verpflichtet ist, seinen Zins außerhalb seines Hauses zu zahlen [Ldr. I 54 § 2].

Zitatprüfung: **ok** · Kernbegriffe: doppelt · 518 ms

## cq-54: Wer wählt den Gografen?

Erkannte Konzepte: rolle:gograf  
Belege: Ldr. I 58 § 1 · Ldr. I 57 § 1 · Wissen: Gograf (wissen) · Ldr. I 2 § 4 (Grundlage des Hintergrundwissens) · Ldr. I 55 § 2 (Grundlage des Hintergrundwissens) · Ldr. III 64 § 10 · Ldr. I 71 § 1 · Ldr. I 56 § 1 · Ldr. I 58 § 2 (querverweis von Ldr. I 57) · Begriff: Gograf (begriff) · Begriff: Graf (begriff) · Begriff: Gogericht (begriff) · Begriff: Handhafte Tat (begriff) · Begriff: Landsasse (begriff)  
Erwartet: lr-i-55, lr-i-56 · Treffer: 1

> Die Wahl des Gografen erfolgt durch die Landleute.
> 
> Die Landleute wählen den Gografen für jede handhafte Tat oder für eine bestimmte Zeit [Ldr. I 56 § 1]. Bei einer handhaften Tat von Diebstahl oder Raub darf man einen Gografen wählen, mindestens aus drei Dörfern, wenn der belehnte Richter nicht zu erreichen ist [Ldr. I 55 § 2]. Die Landsassen, die kein Eigen im Land haben, sollen alle sechs Wochen das Ding ihres Gografen besuchen [Ldr. I 2 § 4].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Landleute, Wahl · 554 ms

## cq-55: Wer darf unter Königsbann Gericht halten?

Erkannte Konzepte: begriff:koenigsbann  
Belege: Ldr. I 59 § 2 · Ldr. I 59 § 1 · Wissen: Graf und Königsbann (wissen) · Wissen: König und Kaiser (wissen) · Ldr. III 52 § 3 (Grundlage des Hintergrundwissens) · Ldr. III 60 § 2 (Grundlage des Hintergrundwissens) · Ldr. III 64 § 5 · Begriff: Königsbann (begriff) · Begriff: Graf (begriff) · Begriff: Echtes Ding (begriff)  
Erwartet: lr-i-59 · Treffer: 1

> Unter Königsbann darf nur derjenige Gericht halten, der den Bann vom König empfangen hat. [Ldr. I 59 § 1]
> 
> Wer unter Königsbann Gericht hält, muss den Bann vom König empfangen haben, da wer ihn ohne zu haben, verwirkt seine Zunge [Ldr. I 59 § 1]. Der Graf hält im Namen des Königs Gericht, und er braucht für das echte Ding seinen Schultheißen [Wissen: Graf und Königsbann]. Zudem darf niemand Gericht halten, der den Bann nicht vom König empfangen hat [Ldr. I 59 § 1].

Zitatprüfung: **ok** · Kernbegriffe: König, Bann, Zunge · 554 ms

## cq-56: Darf ein Rechtloser heiraten und eheliche Kinder haben?

Erkannte Konzepte: rolle:rechtloser, begriff:ehelichkeit, begriff:ehe  
Belege: Ldr. II 23 § 1 · Ldr. I 51 § 1 · Wissen: Ehe und eheliche Geburt (wissen) · Wissen: Rechtlosigkeit und Ehrlosigkeit (wissen) · Ldr. I 36 § 1 (Grundlage des Hintergrundwissens) · Ldr. I 45 § 1 (Grundlage des Hintergrundwissens) · Ldr. I 38 § 3 · Ldr. III 27 § 1 · Begriff: Rechtloser (begriff) · Begriff: Eheliche Geburt (begriff) · Begriff: Ehe (begriff) · Begriff: Mann (begriff)  
Erwartet: lr-i-51 · Treffer: 1

> Ein Rechtloser darf eine Ehe eingehen und eheliche Kinder bekommen, wenn bestimmte Bedingungen erfüllt sind. Dies wird durch die Regel aus [Ldr. I 51 § 1] belegt, die besagt, dass mancher Mann rechtlos ist, der dennoch ehefähig ist, und der rechtlose Mann darf eine Ehefrau nehmen und Kinder mit ihr gewinnen, die ihm ebenbürtig sind.

Zitatprüfung: **ok** · Kernbegriffe: Ehefrau, ebenbürtig · 470 ms

## cq-57: Wann muss ein Vorsprecher Bürgen stellen?

Erkannte Konzepte: rolle:buerge, rolle:vorsprecher, begriff:burg  
Belege: Ldr. I 61 § 4 · Ldr. I 61 § 1 · Wissen: Vorsprecher (wissen) · Wissen: Soziale Stellung nach dem Sachsenspiegel (wissen) · Ldr. I 59 § 2 (Grundlage des Hintergrundwissens) · Ldr. II 63 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 61 § 5 · Ldr. I 61 § 3 · Lnr. 67 § 5 · Begriff: Bürge (begriff) · Begriff: Vorsprecher (begriff) · Begriff: Burg (begriff) · Begriff: Klage (begriff) · Begriff: Bürgschaft und Gelöbnis (begriff)  
Erwartet: lr-i-61 · Treffer: 1

> Ein Vorsprecher muss Bürgen stellen, wenn er im Land Sachsen nach Landrecht Vorsprecher sein möchte, sofern man ihn an seinem Recht nicht anfechten kann, mit bestimmten Bedingungen. Diese Bedingungen umfassen die Pflicht, zu stellen, wo er kein Erbe hat, für das Gewette des Richters und für die Buße, falls er sie verwirkt, andernfalls nicht. [Ldr. I 61 § 4]
> 
> [Ldr. I 61 § 4] – Vorsprecher (II); Bürgen des Klägers
> [Rechtssätze]
> - Bürgen muss er aber stellen, wo er kein Erbe hat, für das Gewette des Richters und für die Buße, falls er sie verwirkt, sonst nicht. [Ldr. I 61 § 4]
> 
> Des Weiteren muss ein Vorsprecher für ihn in allen Klagen sprechen, die man gegen ihn erheben will oder die er selbst zu klagen hat, solange er ihm nicht mit Recht abgenommen wird oder einer vom anderen zurücktritt. Dies gilt auch, wenn jemand zum Vorsprecher nimmt, der muss für ihn in allen Klagen sprechen, die man gegen ihn erheben will oder die er selbst zu klagen hat, solange er ihm nicht mit Recht abgenommen wird oder einer vom anderen zurücktritt. [Ldr. I 61 § 5]
> 
> [Ldr. I 61 § 5] – Vorsprecher (II); Bürgen des Klägers
> [Rechtssätze]
> - Wen jemand zum Vorsprecher nimmt, der muss für ihn in allen Klagen sprechen, die man gegen ihn erheben will oder die er selbst zu klagen hat, solange er ihm nicht mit Recht abgenommen wird oder einer vom anderen zurücktritt. [Ldr. I 61 § 5]
> 
> Zusätzlich gilt, dass ein stammelnder Mann, wenn er sich verspricht, seine Rede wiederholen, wenn er jemanden, dessen Vorsprecher er ist, versäumt, dieser es mit einem anderen Vorsprecher wiederholen darf. [Ldr. I 61 § 3]
> 
> [Ldr. I 61 § 3] – Vorsprecher (II); Bürgen des Klägers
> [Rechtssätze]
> - Ein stammelnder Mann darf, wenn er sich verspricht, seine Rede wiederholen; versäumt er jemanden, dessen Vorsprecher er ist, so darf dieser es mit einem anderen Vorsprecher wiederholen. [Ldr. I 61 § 3]

Zitatprüfung: **ok** · Kernbegriffe: Erbe · 1356 ms

## cq-58: Wann wird jemand verfestet?

Erkannte Konzepte: rolle:verfesteter  
Belege: Ldr. I 68 § 5 · Ldr. II 10 § 1 · Wissen: Verfestung, Reichsacht und Bann (wissen) · Ldr. I 38 § 1 (Grundlage des Hintergrundwissens) · Ldr. I 67 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 66 § 2 · Ldr. I 68 § 1 · Ldr. III 17 § 1 · Ldr. III 23 § 1 · Ldr. I 67 § 1 (querverweis von Ldr. I 68) · Ldr. I 66 § 1 (querverweis von Ldr. I 68) · Begriff: Verfesteter (begriff) · Begriff: Verfestung (begriff) · Begriff: Gebundene Tage (begriff) · Begriff: Rechtloser (begriff)  
Erwartet: lr-i-67 · Treffer: 1

> Jemand wird verfestet, wenn er wegen eines Ungerichts vom Richter in die Verfestung getan wird. Dies geschieht unter bestimmten Bedingungen, die durch die verschiedenen Rechtsgrundlagen beschrieben werden.
> 
> Die Verfestung kann durch verschiedene Umstände erfolgen, wie zum Beispiel durch die Nichterscheinung zum dritten Ding [Ldr. I 67 § 2]. Zudem kann die Verfestung durch eine Tat erfolgen, wenn eine handhafte Tat vorliegt [Begriff: Verfestung]. Die Verfestung kann auch wegen einer Tat erfolgen, die an Leib oder Hand geht [Ldr. I 68].
> 
> Des Weiteren kann die Verfestung durch eine dreimalige vergeblicher Ladung erfolgen [Begriff: Verfestung]. Auch die Verfestung kann durch die sofortige Verfestung bei einer handhaften Tat erfolgen [Begriff: Verfestung].
> 
> [Ldr. I 67 § 1] beschreibt, dass wenn jemand vor Gericht verklagt wird und dieser nicht anwesend ist, er zum nächsten Ding geladen wird. Wenn jedoch wegen eines Verbrechens verklagt wird, soll man ihn dreimal laden, jeweils mit einer Frist von vierzehn Nächten [Ldr. I 67 § 1]. Wenn man gegen einen freien schöffenbaren Mann wegen eines Verbrechens verklagt, soll man ihn dreimal laden, jeweils mit einer Frist von sechs Wochen, unter Königsbann und an echter Dingstätte [Ldr. I 67 § 1].
> 
> Die Verfestung kann auch durch die Tatsache erfolgen, dass jemand zum dritten Ding nicht erscheint [Ldr. I 67 § 2].
> 
> [Ldr. I 68 § 1] besagt, dass man jemanden verfestet, wenn dies wegen einer Tat geschieht, die an Leib oder Hand geht, und wegen keiner anderen Klage [Ldr. I 68 § 1].
> 
> Zusätzlich kann die Verfestung durch die Tatsache erfolgen, dass jemand zum dritten Ding nicht erscheint [Ldr. I 67 § 2].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Ding · 1464 ms

## cq-59: Was geschieht mit einem Verfesteten, der ungefangen vor Gericht erscheint?

Erkannte Konzepte: rolle:verfesteter  
Belege: Ldr. I 68 § 5 · Ldr. III 17 § 2 · Wissen: Verfestung, Reichsacht und Bann (wissen) · Ldr. I 38 § 1 (Grundlage des Hintergrundwissens) · Ldr. I 67 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 70 § 3 · Ldr. I 68 § 2 · Ldr. III 17 § 1 · Ldr. I 66 § 2 (querverweis von Ldr. I 68) · Begriff: Verfesteter (begriff) · Begriff: Verfestung (begriff) · Begriff: Richter (begriff) · Begriff: Bürgschaft und Gelöbnis (begriff)  
Erwartet: lr-i-68, lr-ii-4, lr-iii-17 · Treffer: 0.6666666666666666

> Ein Verfesteter, der ungefangen vor Gericht erscheint, erhält sein Recht, als wäre er nie verfestet worden. [Ldr. I 68 § 5]
> 
> Wird ein Verfesteter gefangen vor Gericht gebracht und der Tat und der Verfestung überführt, geht es ihm ans Leben [Ldr. I 68 § 5]. Löst sich ein Verfesteter aus der Verfestung und erscheint ungefangen vor Gericht, erhält er sein Recht, als wäre er nie verfestet worden [Ldr. I 68 § 5]. Dies wird auch dadurch belegt, dass wenn er die Tat und die Verfestung überführt wird, geht es ihm ans Leben [Ldr. I 68 § 5].

Zitatprüfung: **ok** · Kernbegriffe: Recht · 577 ms

## cq-60: Was muss der Bürge zahlen, wenn er den Verklagten nicht vor Gericht bringt?

Erkannte Konzepte: rolle:buerge, begriff:burg, begriff:zahlung  
Belege: Ldr. III 87 § 1 · Ldr. II 4 § 2 · Wissen: Besondere Lehen: Gericht, Eigen, Burg (wissen) · Lnr. 55 § 6 (Grundlage des Hintergrundwissens) · Lnr. 61 § 2 (Grundlage des Hintergrundwissens) · Ldr. II 5 § 1 · Ldr. I 65 § 3 · Ldr. III 85 § 4 · Ldr. III 13 § 1 · Begriff: Bürge (begriff) · Begriff: Burg (begriff) · Begriff: Zahlung (begriff) · Begriff: Kläger (begriff) · Begriff: Gerichtsstand (begriff) · Begriff: Zwei-Schwerter-Lehre (begriff)  
Erwartet: lr-i-65, lr-iii-9 · Treffer: 0.5

> Der Bürge muss sein Wergeld zahlen, wenn er den Verklagten nicht vor Gericht bringen kann. Dies ergibt sich aus der Regelung der Säumnis, Bürgen und Wergeldzahlung.
> 
> Wer für einen Mann wegen eines Verbrechens bürgt, ihn vor Gericht zu bringen, und ihn nicht vorführen kann, der muss sein Wergeld zahlen, das schadet dem Bürgen aber nicht an seinem Recht [Ldr. I 65 § 3].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Wergeld · 494 ms

## cq-61: Welche Gründe gelten als echte Not?

Erkannte Konzepte: begriff:echte-not, begriff:notzucht  
Belege: Ldr. II 7 § 1 · Lnr. 24 § 8 · Wissen: Grundherrschaft (wissen) · Wissen: Universität Jena: Gründung (wissen) · Lnr. 24 § 7 · Ldr. II 4 § 3 · Lnr. 24 § 9 · Lnr. 43 § 2 · Begriff: Echte Not (begriff) · Begriff: Notzucht (begriff) · Begriff: Ladung vor Gericht (begriff) · Begriff: Lehnsmann (Mann) (begriff)  
Erwartet: lr-ii-7 · Treffer: 1

> Echte Not umfasst Gefangenschaft, Krankheit, Gottesdienst außer Landes und Reichsdienst. Diese vier Punkte werden als echte Not genannt [Ldr. II 7 § 1]. Darüber hinaus können auch Landesnot geltend gemacht werden, wenn ein anderes Land angreift und man dazu mit Gerüfte gerufen wird [Lnr. 24 § 7].

Zitatprüfung: **ok** · Kernbegriffe: Krankheit, Reichsdienst · 460 ms

## cq-62: Welche Strafe bekommt ein Dieb?

Erkannte Konzepte: begriff:diebstahl, rolle:taeter  
Belege: Ldr. II 13 § 1 · Ldr. II 13 § 6 · Wissen: Urteil und Strafe: der Richter findet sie nicht (wissen) · Ldr. II 28 § 3 (Grundlage des Hintergrundwissens) · Ldr. II 39 § 1 (Grundlage des Hintergrundwissens) · Ldr. II 64 § 2 · Wissen: Strafen (wissen) · Ldr. III 35 § 1 · Ldr. II 31 § 2 · Ldr. II 14 § 1 (querverweis von Ldr. II 13) · Ldr. II 16 § 2 (querverweis von Ldr. II 13) · Begriff: Diebstahl (begriff) · Begriff: Täter (Verbrecher) (begriff) · Begriff: Leibes- und Lebensstrafe (begriff) · Begriff: Bauermeister (begriff) · Begriff: Rechtlosigkeit (begriff)  
Erwartet: lr-ii-13, lr-ii-28, lr-ii-39 · Treffer: 1

> Die Strafe für einen Dieb hängt von der Art des Diebstahls und der Situation ab.
> 
> Bei einem Diebstahl, der im Dorf bei Tag geschieht und weniger als drei Schillinge wert ist, darf der Bauermeister den Dieb am selben Tag an Haut und Haar richten oder ihn mit drei Schillingen ablösen lassen, wodurch der Täter ehrlos und rechtlos bleibt [Ldr. II 13 § 1]. Für einen Dieb soll man hängen [Ldr. II 13 § 1]. Wenn ein Diebesgut oder Raub verborgen wird oder den Tätern dabei geholfen wird, soll man, wenn er überführt wird, ebenso richten wie über jenen [Ldr. II 13 § 6]. Wer nachts Korn stiehlt, verdient den Galgen, während ein Diebstahl bei Tag mit dem Hals bestraft wird [Ldr. II 39 § 1].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: hängen · 799 ms

## cq-63: Was geschieht, wenn jemand einen anderen in Not erschlägt?

Erkannte Konzepte: begriff:notzucht  
Belege: Ldr. II 14 § 1 · Ldr. III 78 § 6 · Ldr. II 62 § 2 · Ldr. III 91 § 1 · Ldr. III 48 § 4 · Ldr. II 65 § 1 · Ldr. II 13 § 5 (querverweis von Ldr. II 14) · Begriff: Notzucht (begriff) · Begriff: Täter (Verbrecher) (begriff) · Begriff: Notwehr (begriff) · Begriff: Totschlag (begriff) · Begriff: Gewette (begriff) · Begriff: Buße und Wergeld (begriff)  
Erwartet: lr-ii-14 · Treffer: 1

> Wenn jemand einen anderen in Not erschlägt, kann er sich zu Recht erbieten, sodass ihm nicht der Hals abgeschnitten wird. Dies wird durch die Regel zur Notwehr geregelt. Die Notwehr beschreibt, dass ein Mann einen anderen in Not erschlägt und wagt es aus Angst um sein Leben nicht, bei ihm zu bleiben, um ihn vor Gericht zu bringen und über ihn richten zu lassen. In diesem Fall soll man ihm nicht den Hals absprechen, da er sich zu Recht erboten hat, bevor man gegen ihn klagte. [Ldr. II 14 § 1]

Zitatprüfung: **ok** · Kernbegriffe: – · 595 ms

## cq-64: Wohin zieht man ein gescholtenes Urteil?

Erkannte Konzepte: rolle:urteilsfinder  
Belege: Ldr. II 12 § 14 · Ldr. II 12 § 8 · Ldr. II 12 § 6 · Lnr. 69 § 9 · Ldr. II 12 § 11 · Lnr. 69 § 5 · Ldr. I 18 § 3 (querverweis von Ldr. II 12) · Ldr. I 29 § 1 (querverweis von Ldr. II 12) · Begriff: Urteilsfinder (begriff) · Begriff: Urteilsschelte (begriff) · Begriff: Sachse (begriff) · Begriff: Gerichtlicher Zweikampf (begriff) · Begriff: Reich (begriff)  
Erwartet: lehnrecht-69, lr-ii-12 · Treffer: 1

> Man zieht ein gescholtenes Urteil dorthin, wohin es von Rechts wegen gezogen werden soll. [Ldr. II 12 § 14]
> 
> Wenn ein Urteil gefunden wurde, darf derjenige, der es gefunden hat, davon nicht ohne den Willen dessen ablassen, zu dessen Nutzen es gefunden ist [Ldr. II 12 § 14]. Wer ein Urteil schelt, soll sagen: „Das Urteil, das der Mann gefunden hat, ist unrecht; das schelte ich und ziehe es dorthin, wohin ich es von Rechts wegen ziehen soll“ [Ldr. II 12 § 11]. Bei einem gescholtenen Urteil soll man nicht nach Zustimmung fragen [Ldr. II 12 § 14]. Zudem darf man ein gescholtenes Urteil nicht aus einer Grafschaft in eine Mark ziehen, auch wenn der Graf die Grafschaft vom Markgrafen hat, weil es in der Mark keinen Königsbann gibt und ihr Recht abweicht, weshalb es vor das Reich gezogen werden soll [Ldr. II 12 § 6].

Zitatprüfung: **ok** · Kernbegriffe: König · 812 ms

## cq-65: Wie viel ist für einen abgeschlagenen Finger zu zahlen?

Erkannte Konzepte: begriff:zahlung  
Belege: Ldr. II 16 § 6 · Ldr. III 40 § 4 · Wissen: Keine Statistik: wie viele Menschen gerädert wurden (wissen) · Ldr. II 13 § 5 (Grundlage des Hintergrundwissens) · Ldr. III 40 § 2 · Ldr. III 85 § 4 · Ldr. III 85 § 2 · Ldr. III 40 § 1 · Ldr. II 13 § 1 (querverweis von Ldr. II 16) · Ldr. I 68 § 2 (querverweis von Ldr. II 16) · Begriff: Zahlung (begriff) · Begriff: Täter (Verbrecher) (begriff) · Begriff: Körperverletzung (begriff) · Begriff: Buße und Wergeld (begriff) · Begriff: Schuldner (begriff) · Begriff: Münzrecht (begriff) · Begriff: Leibes- und Lebensstrafe (begriff)  
Erwartet: lr-ii-16 · Treffer: 1

> Für einen abgeschlagenen Finger ist der zehnten Teil des Wergeldes zu zahlen. Dies ergibt sich aus der Regelung der Verletzungen. Die Regel besagt, dass jeder Finger und jede Zehe eine besondere Buße hat, welche den zehnten Teil dessen, was vom Wergeld zukommt, entspricht [Ldr. II 16 § 6]. Die ursprüngliche Formulierung beschreibt dies als: „Jeder Finger und jede Zehe hat ihre besondere Buße, nach dem, was ihm vom Wergeld zusteht, den zehnten Teil“ [Ldr. II 16 § 6].

Zitatprüfung: **ok** · Kernbegriffe: zehnte · 657 ms

## cq-66: Wer haftet, wenn ein Hund oder Ochse jemanden verletzt?

Erkannte Konzepte: rolle:geschaedigter, begriff:tierschaden  
Belege: Ldr. II 40 § 1 · Ldr. II 40 § 5 · Ldr. II 40 § 4 · Ldr. III 49 § 1 · Ldr. II 62 § 1 · Ldr. II 62 § 2 · Ldr. II 38 § 1 (querverweis von Ldr. II 40) · Ldr. II 62 § 3 (querverweis von Ldr. II 40) · Begriff: Geschädigter (begriff) · Begriff: Tierschaden (begriff) · Begriff: Tierhalter (begriff) · Begriff: Schadensersatz (begriff) · Begriff: Buße und Wergeld (begriff)  
Erwartet: lr-ii-40, lr-ii-47, lr-ii-54, lr-ii-62, lr-iii-49 · Treffer: 0.6

> Der Tierhalter haftet, wenn ein Hund oder Ochse einen Menschen oder ein Tier verletzt. [Ldr. II 40 § 1]
> 
> Die Haftung des Tierhalters wird in verschiedenen Fällen geregelt, je nach Art des Schadens. Bei der Verletzung eines Menschen oder Tieres durch einen Hund, Eber, Ochse oder Vieh welcher Art auch immer muss der Herr den Schaden nach rechtem Wergeld oder nach dem Wert ersetzen, wenn er es wieder in seine Gewere nimmt, nachdem er davon erfahren hat [Ldr. II 40 § 1]. Wenn ein Hund aufs Feld geht und Schaden anrichtet, soll ihn der ersetzen, dem der Hund folgt, oder sein Herr, wenn jener nicht zahlen kann [Ldr. III 49 § 1]. Bei Schäden, die durch die Unachtsamkeit des Mannes entstehen, wie beispielsweise durch Brand oder Brunnen, die nicht kniehoch über der Erde eingefasst sind, muss der Mann den Schaden mit seinem Wergeld bezahlen [Ldr. II 38 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Herr · 847 ms

## cq-67: Was geschieht mit einem Münzmeister, der falsche Pfennige ausgibt?

Erkannte Konzepte: rolle:muenzmeister, begriff:muenze  
Belege: Ldr. II 26 § 2 · Ldr. II 26 § 3 · Ldr. II 26 § 1 · Ldr. II 26 § 6 · Ldr. II 26 § 5 · Ldr. II 26 § 4 · Ldr. II 13 § 3 (querverweis von Ldr. II 26) · Ldr. III 53 § 3 (querverweis von Ldr. II 26) · Ldr. II 13 § 1 (querverweis von Ldr. II 26) · Begriff: Münzmeister (begriff) · Begriff: Münzrecht (begriff) · Begriff: Leibes- und Lebensstrafe (begriff) · Begriff: Rechtloser (begriff)  
Erwartet: lr-ii-26 · Treffer: 1

> Der Münzmeister wird mit einer Strafe konfrontiert, wenn er falsche Pfennige ausgibt. Dies ergibt sich aus den Regelungen zum Münzrecht und Falschgeld.
> 
> Wenn der Münzmeister einen falschen Pfennig ausgibt, um damit zu kaufen, so geht es ihm an den Hals [Ldr. II 26 § 2]. Zudem kann der Münzmeister niemanden der Fälschung bezichtigen, wenn er seine Pfennige fälscht und sie nicht nach ihrem Recht hält [Ldr. II 26 § 3]. Der Münzmeister muss die Pfennige von gleichem Gewicht, gleich schwer und gleich weiß machen [Ldr. II 26 § 3].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Hals · 661 ms

## cq-68: Wer ist vom Zoll befreit?

Erkannte Konzepte: begriff:zoll  
Belege: Ldr. II 27 § 2 · Ldr. II 27 § 1 · Wissen: Stapelrecht und Zoll (wissen) · Lnr. 11 § 3 · Ldr. II 27 § 3 · Lnr. 60 § 2 · Ldr. III 60 § 2 · Ldr. II 28 § 2 (querverweis von Ldr. II 27) · Ldr. II 28 § 1 (querverweis von Ldr. II 27) · Begriff: Zoll (begriff) · Begriff: Priester (Pfaffe) (begriff) · Begriff: Geleit (begriff) · Begriff: Schadensersatz (begriff) · Begriff: Markt (begriff)  
Erwartet: lr-ii-27 · Treffer: 1

> Priester, Ritter und ihr Gesinde sind vom Zoll befreit. [Ldr. II 27 § 2]
> 
> Priester, Ritter und ihr Gesinde sollen zollfrei sein [Ldr. II 27 § 2]. Jeder ist zollfrei, ob er fährt, reitet oder geht, wenn er weder Schiff noch Brücke braucht [Ldr. II 27 § 2]. Diese Befreiung gilt auch für Personen, die kein Schiff und keine Brücke benötigen [Ldr. II 27 § 2].

Zitatprüfung: **ok** · Kernbegriffe: Priester, Ritter · 544 ms

## cq-69: Wie bekomme ich mein gestohlenes Gut von einem Käufer zurück?

Erkannte Konzepte: rolle:erwerber, begriff:kauf  
Belege: Ldr. III 4 § 1 · Ldr. III 4 § 2 · Lnr. 65 § 15 · Ldr. I 15 § 1 · Lnr. 22 § 2 · Ldr. I 9 § 5 · Begriff: Erwerber (Käufer) (begriff) · Begriff: Kauf und Verkauf (begriff) · Begriff: Zeugenbeweis (Gerichtszeugnis) (begriff) · Begriff: Fahrende Habe (begriff) · Begriff: Gewähr (Gewährschaft) (begriff)  
Erwartet: lr-ii-36 · Treffer: 0

> Die Rückforderung gestohlenes Gutes von einem Käufer ist möglich, wenn der Käufer den Kauf bekennt und die Gewähr leugnet.
> 
> Wer einen Kauf bekennt, soll von Rechts wegen Gewährsmann sein für das, was er verkauft hat; denn wer den Kauf bekennt und die Gewähr leugnet, ist entweder Dieb oder Diebesgenosse, es sei denn, er hat sich mit Zeugen abgesichert, als er es verkaufte [Ldr. III 4 § 2]. Eine Ausnahme besteht, wenn der Käufer den Verkauf mit Zeugen ausgenommen hat [Ldr. III 4 § 2].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Gewährsmann · 593 ms

## cq-70: Was bekommt ein Knecht, den der Herr vertreibt?

Erkannte Konzepte: rolle:lehnsherr, rolle:dienstherr  
Belege: Ldr. II 32 § 2 · Ldr. III 6 § 1 · Wissen: Knechte, Mägde und Gesinde (wissen) · Ldr. I 22 § 2 (Grundlage des Hintergrundwissens) · Ldr. II 32 § 3 · Ldr. III 6 § 3 · Ldr. II 34 § 1 · Begriff: Lehnsherr (Herr) (begriff) · Begriff: Dienstherr (begriff) · Begriff: Gesinde (begriff) · Begriff: Dienst und Lohn (begriff) · Begriff: Fahrende Habe (begriff)  
Erwartet: lr-ii-32 · Treffer: 1

> Ein Knecht, den der Herr vertreibt, erhält den vollen Lohn. [Ldr. II 32 § 2]
> 
> Wenn der Herr den Knecht vertreibt, soll er ihm vollen Lohn geben [Ldr. II 32 § 2]. Dies wird durch die Übersetzung des Originaltextes belegt, der besagt: „Vertreibt aber der Herr den Knecht, so soll er ihm vollen Lohn geben“ [Ldr. II 32 § 2]. Das Wissen über Dienst und Lohn ergänzt dies, indem es feststellt: „Wird der Knecht vertrieben, gilt voller Lohn; läuft er weg, muss er den versprochenen Lohn zahlen“ [Wissen: Knechte, Mägde und Gesinde].

Zitatprüfung: **ok** · Kernbegriffe: Lohn · 670 ms

## cq-71: Was muss man mit gefundenen Sachen tun?

Erkannte Konzepte: begriff:nachbarrecht  
Belege: Ldr. II 37 § 1 · Ldr. II 12 § 14 · Ldr. II 31 § 2 · Ldr. II 12 § 9 · Ldr. III 47 § 2 · Ldr. I 18 § 3 · Ldr. II 29 § 1 (querverweis von Ldr. II 37) · Begriff: Nachbarrecht (begriff) · Begriff: Fund (begriff) · Begriff: Geschädigter (begriff) · Begriff: Zeugenbeweis (Gerichtszeugnis) (begriff) · Begriff: Urteilsfinder (begriff) · Begriff: Urteilsschelte (begriff)  
Erwartet: lr-ii-29, lr-ii-37 · Treffer: 1

> Man muss mit gefundenen Sachen aufbieten und sechs Wochen unverbraucht aufbewahren. Dies ergibt sich aus den Regelungen zum Fund und zur Abgabe von Diebes- oder Raubgut.
> 
> Wenn jemand etwas findet oder Dieben oder Räubern abjagt, soll er dies vor seinen Nachbarn und in der Kirche aufbieten [Ldr. II 37 § 1]. Wenn es sich um ein Pferd oder Vieh handelt, muss derjenige, dem es gehört, binnen sechs Wochen sein Recht daran nachweisen und die Kosten ersetzen [Ldr. II 37 § 1]. Bei angeschwemmten Sachen soll derjenige, der sie zu jemandem treibt, sie zurückgeben, sofern dieser sein Recht nachweist und ihm die Kosten nach Schätzung guter Leute ersetzt [Ldr. II 29 § 1]. Zudem soll derjenige, der die Sachen findet, sie aufbieten und sechs Wochen unverbraucht aufbewahren [Begriff: Fund].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: aufbieten · 872 ms

## cq-72: Was muss der Dorfhirte ersetzen?

Erkannte Konzepte: rolle:hirte  
Belege: Ldr. II 54 § 4 · Ldr. II 54 § 6 · Ldr. II 54 § 5 · Ldr. II 54 § 3 · Ldr. II 54 § 2 · Ldr. II 54 § 1 · Ldr. II 48 § 1 (querverweis von Ldr. II 54) · Ldr. II 47 § 1 (querverweis von Ldr. II 54) · Ldr. II 48 § 4 (querverweis von Ldr. II 54) · Begriff: Hirte (begriff) · Begriff: Weide und Viehtrieb (begriff) · Begriff: Schadensersatz (begriff) · Begriff: Gerüfte (begriff) · Begriff: Eid (begriff) · Begriff: Zeugenbeweis (Gerichtszeugnis) (begriff)  
Erwartet: lr-ii-48, lr-ii-54 · Treffer: 1

> Der Dorfhirte muss verschiedene Schäden und Verluste ersetzen, je nach Situation.
> 
> Wenn jemand vor den Hirten etwas treibt und der Hirte es nicht zurück ins Dorf bringt, muss er es ersetzen [Ldr. II 54 § 4]. Wenn ihm die Wölfe oder Räuber etwas nehmen, wenn er nicht gefangen wird und die Tiere nicht mit dem Gerüfte beschreit werden, so dass er dafür Zeugen haben kann, muss er es ersetzen [Ldr. II 54 § 4]. Wenn jemand den Lohn von der Hufe und nicht vom Vieh verspricht, darf niemand den Lohn vorenthalten, damit das Dorf nicht ohne Hirten bleibt [Ldr. II 54 § 3]. Wenn ein Tier vor dem Hirten das andere verletzt, zertreten oder gebissen wird und der Hirte deswegen beschuldigt wird, muss er das Tier benennen, das den Schaden angerichtet hat, und darauf schwören [Ldr. II 54 § 5]. Wenn das verwundete Tier stirbt, muss derjenige, dem es gehört, es nach seinem festgesetzten Wert ersetzen [Ldr. II 54 § 5]. Was der Hirte in seiner Hut verliert, das soll er ersetzen [Ldr. II 48 § 1].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Vieh · 1005 ms

## cq-73: Kann die Minderheit im Dorf einem Beschluss widersprechen?

Erkannte Konzepte: –  
Belege: Ldr. II 55 § 1 · Wissen: Dorfgemeinde (wissen) · Wissen: Ostsiedlung und neue Dörfer (wissen) · Ldr. III 79 § 2 (Grundlage des Hintergrundwissens) · Lnr. 80 § 1 · Ldr. III 82 § 2 · Ldr. I 52 § 4 · Begriff: Bauer (begriff) · Begriff: Bauermeister (begriff) · Begriff: Dorfgemeinde (begriff) · Begriff: Dorfrecht und Siedlung (begriff) · Begriff: Gerichtsstand (begriff) · Begriff: Lehnsmann (Mann) (begriff)  
Erwartet: lr-ii-55 · Treffer: 1

> Die Minderheit im Dorf kann einem Beschluss des Bauermeisters nicht widersprechen, wenn dieser mit Zustimmung der Mehrheit der Bauern angeordnet wird. Dies ergibt sich aus der Regel, dass was der Bauermeister zum Nutzen des Dorfes mit Zustimmung der Mehrheit der Bauern anordnet, dem kann der kleinere Teil nicht widersprechen [Ldr. II 55 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Mehrheit · 500 ms

## cq-74: Wie weit müssen Ofen und Schweinestall vom Zaun entfernt sein?

Erkannte Konzepte: begriff:nachbarrecht  
Belege: Ldr. II 51 § 1 · Ldr. II 51 § 2 · Ldr. II 50 § 1 · Ldr. II 52 § 1 · Ldr. II 52 § 2 · Ldr. II 49 § 2 · Ldr. II 49 § 1 (querverweis von Ldr. II 51) · Begriff: Nachbarrecht (begriff) · Begriff: Fahrlässigkeit (Warlose) (begriff)  
Erwartet: lr-ii-49, lr-ii-50, lr-ii-51 · Treffer: 1

> Ofen, Aborte und Schweinekoben müssen drei Fuß vom Zaun entfernt stehen. Dies ergibt sich aus der Regelung des Abstands von Ofen, Aborte und Schweinekoben. Die Übersetzung besagt, dass Öfen, Aborte und Schweinekoben drei Fuß vom Zaun entfernt stehen sollen [Ldr. II 51 § 1].

Zitatprüfung: **ok** · Kernbegriffe: drei Fuß · 364 ms

## cq-75: Wann hat man an einem Gut rechte Gewere?

Erkannte Konzepte: begriff:gewere, rolle:gewaehrsmann, begriff:rechte-gewere  
Belege: Ldr. II 44 § 1 · Ldr. II 44 § 2 · Ldr. II 42 § 2 · Ldr. II 24 § 2 · Lnr. 37 § 3 · Ldr. I 15 § 1 · Ldr. II 42 § 4 (querverweis von Ldr. II 44) · Begriff: Gewere (begriff) · Begriff: Gewährsmann (begriff) · Begriff: Rechte Gewere (begriff) · Begriff: Klage (begriff) · Begriff: Gewähr (Gewährschaft) (begriff)  
Erwartet: lr-ii-44 · Treffer: 1

> Man hat an einem Gut rechte Gewere, wenn dieses Jahr und Tag ohne rechten Widerspruch in der Gewere ist. Dies wird durch die Aussage bestätigt, dass jeder, der ein Gut Jahr und Tag ohne rechten Widerspruch in seiner Gewere hat, daran eine rechte Gewere hat [Ldr. II 44 § 1]. Eine Ausnahme besteht, wenn man gegen jemanden wegen eines Gutes nach Recht klagt, da man dann niemals eine rechte Gewere gewinnt, wie lange man es auch mit Gewalt darüber hinaus hält, solange man die rechte Klage bezeugen kann [Ldr. II 44 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Jahr, Tag · 605 ms

## cq-76: Wer muss den Damm gegen die Flut befestigen?

Erkannte Konzepte: begriff:deich, begriff:burg, begriff:befestigung  
Belege: Ldr. II 56 § 1 · Ldr. II 56 § 2 · Ldr. III 66 § 3 · Ldr. III 66 § 2 · Ldr. III 66 § 4 · Lnr. 72 § 7 · Ldr. II 55 § 1 (querverweis von Ldr. II 56) · Begriff: Deich- und Wasserrecht (begriff) · Begriff: Burg (begriff) · Begriff: Befestigung (begriff) · Begriff: Bauer (begriff) · Begriff: Dorfgemeinde (begriff) · Begriff: Gerüfte (begriff)  
Erwartet: lr-ii-56 · Treffer: 1

> Jedes Dorf, das am Wasser liegt und einen Damm besitzt, ist verpflichtet, seinen Teil des Damms gegen die Flut zu befestigen. Dies ergibt sich aus der Regelung der Deichpflicht und Anlandung [Ldr. II 56 § 1]. Wenn die Flut den Damm bricht und die herbei gerufen werden, so hat jeder, der nicht hilft, den Damm zu bessern, sein Erbe verwirkt, das er innerhalb des Damms hat [Ldr. II 56 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Dorf · 551 ms

## cq-77: Wer weicht auf der Straße wem aus?

Erkannte Konzepte: –  
Belege: Wissen: Mühle, Straße und Wasser (wissen) · Ldr. II 59 § 3 · Ldr. II 28 § 3 (Grundlage des Hintergrundwissens) · Ldr. II 56 § 1 (Grundlage des Hintergrundwissens) · Ldr. III 48 § 4 · Lnr. 67 § 1 · Ldr. II 36 § 8 · Ldr. I 24 § 4 · Begriff: Straße und Vorfahrt (begriff) · Begriff: Reisender (begriff) · Begriff: Täter (Verbrecher) (begriff) · Begriff: Diebstahl (begriff) · Begriff: Leibes- und Lebensstrafe (begriff) · Begriff: Bauer (begriff)  
Erwartet: lr-ii-59 · Treffer: 1

> Auf der Straße weicht je nach Rolle des Verkehrsteilnehmers einander aus.
> 
> Die Regeln für das Ausweichen auf der Straße sind in [Ldr. II 59 § 3] festgelegt. Der leere Wagen weiche dem beladenen und der weniger beladene dem schwereren, während der Reiter dem Wagen und der Fußgänger dem Reiter weicht. Zudem soll der Wagen stillstehen, wenn sich ein Reiter oder Fußgänger auf einem engen Weg oder auf einer Brücke befindet und jagt wird.

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Wagen, Reiter · 624 ms

## cq-78: Darf eine Frau Vorsprecherin vor Gericht sein?

Erkannte Konzepte: rolle:frau  
Belege: Ldr. II 63 § 1 · Ldr. I 46 § 1 · Wissen: Vorsprecher (wissen) · Ldr. I 59 § 2 (Grundlage des Hintergrundwissens) · Lnr. 67 § 5 (Grundlage des Hintergrundwissens) · Ldr. I 41 § 1 · Ldr. I 47 § 2 · Begriff: Frau (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Klage (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Graf (begriff)  
Erwartet: lr-ii-63 · Treffer: 1

> Eine Frau darf keine Vorsprecherin vor Gericht sein, da ihr diese Funktion untersagt ist. Dies ergibt sich aus der Regel, dass keine Frau Vorsprecherin sein darf oder ohne Vormund klagen kann, was Calefurnia als ihr Wille ohne Vorsprecher nicht vorankommen durfte, als sie sich vor dem Reich im Zorn unziemlich benahm [Ldr. II 63 § 1]. Zudem müssen Jungfrauen und Frauen in jeder Klage einen Vormünder haben, weil man sie dessen, was sie vor Gericht sagen oder tun, nicht überführen kann [Ldr. I 46 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Calefurnia · 640 ms

## cq-79: Kann ein Kind wegen einer Tat sein Leben verwirken?

Erkannte Konzepte: –  
Belege: Ldr. II 31 § 3 · Ldr. II 65 § 1 · Ldr. III 84 § 2 · Ldr. III 20 § 3 · Ldr. III 56 § 2 · Ldr. III 84 § 3 · Ldr. II 13 § 6 (querverweis von Ldr. II 31) · Ldr. II 38 § 1 (querverweis von Ldr. II 65) · Begriff: Leibes- und Lebensstrafe (begriff) · Begriff: Gewere (begriff) · Begriff: Kind / Minderjähriger (begriff) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Vormund (begriff) · Begriff: Buße und Wergeld (begriff) · Begriff: Schadensersatz (begriff)  
Erwartet: lr-ii-65 · Treffer: 1

> Ein Kind kann in seiner Unmündigkeit nichts tun, womit es sein Leben verwirkt. Diese Regel wird in [Ldr. II 65 § 1] dargelegt. Die Rechtssätze besagen, dass ein Kind in seiner Unmündigkeit nichts tun kann, womit es sein Leben verwirkt.

Zitatprüfung: **ok** · Kernbegriffe: – · 444 ms

## cq-80: Welche Orte und Personen stehen unter dem alten Frieden?

Erkannte Konzepte: begriff:friedensbruch  
Belege: Ldr. II 66 § 1 · Ldr. II 66 § 2 · Wissen: Personalität und Territorialität des Rechts (wissen) · Wissen: Friedrich II. und Heinrich (VII.) (wissen) · Ldr. I 18 § 3 (Grundlage des Hintergrundwissens) · Ldr. I 29 § 1 (Grundlage des Hintergrundwissens) · Begriff: Friedensbruch (begriff) · Begriff: Geistliche (Bischöfe, Äbte, Äbtissinnen) (begriff) · Begriff: Alter Friede (begriff) · Begriff: Straße und Vorfahrt (begriff) · Begriff: Mühle (begriff)  
Erwartet: lr-ii-66 · Treffer: 1

> Unter dem alten Frieden stehen bestimmte Personen, Orte und Zeitpunkte unter Schutz.
> 
> Die geschützten Personen und Orte sind Priester und Geistliche, Jungfrauen, Frauen und Juden, die alle Tage und alle Zeit Frieden an Gut und Leib haben [Ldr. II 66 § 1]. Zudem haben Kirchen und Kirchhöfe, jedes Dorf innerhalb von Graben und Zaun, Pflüge, Mühlen und des Königs Straße beständigen Frieden [Ldr. II 66 § 1]. Diese Schutzbestimmungen gelten auch für Heilige Tage und gebundene Tage, die allen Leuten als Friedenstage gesetzt sind, sowie für die vier Tage in jeder Woche: Donnerstag und Freitag, Samstag und Sonntag [Ldr. II 66 § 2].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Kirchen, Juden · 724 ms

## cq-81: Wann wird eine Burg verfestet?

Erkannte Konzepte: rolle:buerge, rolle:verfesteter, begriff:burg  
Belege: Ldr. II 72 § 1 · Ldr. II 72 § 2 · Wissen: Verfestung, Reichsacht und Bann (wissen) · Ldr. I 38 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 67 § 2 (Grundlage des Hintergrundwissens) · Ldr. III 17 § 2 · Ldr. III 66 § 4 · Ldr. I 68 § 5 · Begriff: Bürge (begriff) · Begriff: Verfesteter (begriff) · Begriff: Burg (begriff) · Begriff: Burgherr (begriff)  
Erwartet: lr-ii-72 · Treffer: 1

> Eine Burg wird verfestet, wenn bestimmte Bedingungen hinsichtlich der Verfolgung von Friedensbrechern oder der Verurteilung wegen Raubes erfüllt sind.
> 
> Wenn der Friedensbrecher gegen das Recht auf einer Burg festgehalten wird, wenn der Richter mit dem Gerüfte davor gerufen wird und man ihn nach Recht herausverlangt, sodass man ihn auf der Burg hören kann, und man ihn nicht zu Recht herausgibt, so verfestigt man die Burg und alle, die darauf sind [Ldr. II 72 § 1]. Wenn jedoch sechs Boten des Richters und der Kläger hinaufgelassen werden, die den Friedensbrecher und den Raub suchen, soll man sie nicht verfestigen [Ldr. II 72 § 1]. Wenn die Burg wegen des Raubes beschuldigt wird, dass dieser von dort aus und dort hinauf geschehen sei, kann der Burgherr oder einer seiner Burgmannen die Burg mit Eid auf die Heiligen davon reinigen [Ldr. II 72 § 2]. Wenn jedoch man die Burg mit Kampf überführen will, darf der Herr oder einer seiner Burgmannen gegen seinen Standesgenossen eintreten, sonst verfestigt man sie und richtet darüber [Ldr. II 72 § 2]. Auch wenn eine Burg wegen eines Verbrechens durch Urteil gebrochen wurde, darf sie ohne Erlaubnis des Richters wieder aufgebaut werden, wenn sie gewaltsam gebrochen wurde oder wenn der Herr sie aus Mutwillen oder Armut verfallen lässt [Ldr. III 66 § 4].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Friedensbrecher · 1126 ms

## cq-82: In welchen Wäldern ist das Jagen verboten?

Erkannte Konzepte: –  
Belege: Ldr. II 61 § 5 · Ldr. II 61 § 1 · Ldr. II 61 § 4 · Ldr. II 61 § 2 · Ldr. II 28 § 2 · Wissen: Mühle, Straße und Wasser (wissen) · Ldr. II 62 § 3 (querverweis von Ldr. II 61) · Ldr. II 28 § 1 (querverweis von Ldr. II 61) · Ldr. II 62 § 2 (querverweis von Ldr. II 61) · Begriff: Jagd und Bannforst (begriff) · Begriff: Ackerbau auf fremdem Land (begriff) · Begriff: Wald-, Wasser- und Weidenutzung (begriff)  
Erwartet: lr-ii-61 · Treffer: 1

> Das Jagen ist in den drei Bannforsten verboten, mit Ausnahmen für bestimmte Tiere.
> 
> Die Regelung des Jagens wird durch den Abschnitt [Ldr. II 61 § 2] beschrieben, der festlegt, dass es drei Stätten in Sachsen gibt, an denen den wilden Tieren unter Königsbann Frieden gewirkt ist, mit Ausnahme von Bären, Wölfen und Füchsen. Diese Orte sind die Bannforste, nämlich die Heide bei Coyne, der Harz und die Magetheide [Ldr. II 61 § 2 – Wild, Bannforst und Jagd]. Darüber hinaus wird im Hintergrundwissen erwähnt, dass Jagen außerhalb der drei Bannforste erlaubt ist [Wissen: Mühle, Straße und Wasser].

Zitatprüfung: **verworfen** – ungültig: Ldr. II 61 § 2 – Wild, Bannforst und Jagd (Format nicht erkannt) · Kernbegriffe: Harz · 697 ms

## cq-83: Wie wird eine schwangere Frau bestraft?

Erkannte Konzepte: rolle:frau, rolle:schwangere  
Belege: Ldr. III 3 § 1 · Ldr. III 38 § 2 · Ldr. III 38 § 5 · Ldr. III 38 § 1 · Ldr. III 38 § 3 · Ldr. III 38 § 4 · Ldr. II 65 § 2 (querverweis von Ldr. III 3) · Ldr. I 4 § 1 (querverweis von Ldr. III 3) · Ldr. I 20 § 7 (querverweis von Ldr. III 38) · Begriff: Frau (begriff) · Begriff: Schwangere (begriff) · Begriff: Leibes- und Lebensstrafe (begriff) · Begriff: Unzurechnungsfähiger (begriff) · Begriff: Vormund (begriff)  
Erwartet: lr-iii-3 · Treffer: 1

> Eine schwangere Frau wird nicht höher gerichtet als an Haut und Haar. Dies ergibt sich aus der Regel, dass über eine Frau, die ein lebendes Kind trägt, nicht höher gerichtet werden soll als an Haut und Haar [Ldr. III 3 § 1]. Die Begründung dafür ist, dass über wirkliche Toren und sinnlose Menschen auch nicht gerichtet werden soll, und wenn diese Schaden anrichten, soll ihr Vormund diesen ersetzen [Ldr. III 3 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Haut, Haar · 611 ms

## cq-84: Was gilt, wenn ein Jude gestohlene Sachen gekauft hat?

Erkannte Konzepte: rolle:jude  
Belege: Ldr. III 7 § 4 · Ldr. III 7 § 2 · Wissen: Juden im Sachsenspiegel (wissen) · Ldr. II 66 § 1 (Grundlage des Hintergrundwissens) · Ldr. III 2 § 1 (Grundlage des Hintergrundwissens) · Ldr. III 7 § 3 · Ldr. II 36 § 1 · Ldr. III 7 § 1 · Begriff: Jude (begriff) · Begriff: Recht der Juden (begriff) · Begriff: Diebstahl (begriff) · Begriff: Zeugenbeweis (Gerichtszeugnis) (begriff) · Begriff: Eid (begriff) · Begriff: Kauf und Verkauf (begriff) · Begriff: Leibes- und Lebensstrafe (begriff)  
Erwartet: lr-iii-7 · Treffer: 1

> Wenn ein Jude gestohlene Sachen gekauft hat, kann er diese unter bestimmten Bedingungen behalten. Das Recht der Juden umfasst die Haftung und das Recht, gutgläubig offen gekaufte oder beliehene Sachen nur gegen Erstattung herauszugeben [Begriff: Recht der Juden]. Wer Diebes- oder Raubgut öffentlich gekauft, unverhohlen gehalten und dafür Zeugen hat, kann nicht der handhaften Tat beschuldigt werden, es sei denn, er hat sein Recht zuvor verloren [Ldr. II 36 § 1]. Mit Erlaubnis des Richters darf der Bestohlene sein Gut nach Recht anfassen [Ldr. II 36 § 1].

Zitatprüfung: **ok** · Kernbegriffe: – · 633 ms

## cq-85: Muss der Verwahrer gestohlenes Gut ersetzen?

Erkannte Konzepte: begriff:verwahrung  
Belege: Ldr. III 5 § 3 · Ldr. III 5 § 1 · Ldr. III 5 § 4 · Ldr. III 5 § 2 · Ldr. III 5 § 5 · Ldr. III 15 § 3 · Ldr. II 60 § 2 (querverweis von Ldr. III 5) · Ldr. III 22 § 1 (querverweis von Ldr. III 5) · Ldr. II 60 § 1 (querverweis von Ldr. III 5) · Begriff: Verwahrung (begriff) · Begriff: Verwahrer und Entleiher (begriff) · Begriff: Eid (begriff) · Begriff: Leihe und Verpfändung von Fahrnis (begriff) · Begriff: Zeugenbeweis (Gerichtszeugnis) (begriff) · Begriff: Diebstahl (begriff) · Begriff: Verleiher und Verpfänder (begriff)  
Erwartet: lr-iii-5 · Treffer: 1

> Der Verwahrer muss gestohlenes Gut nicht ersetzen, wenn er seinen Eid darauf leistet, dass es ohne seine Schuld geschehen ist. Dies ergibt sich aus der Regel [Ldr. III 5 § 3] – Verwahrung, Leihe und Pfand, welche besagt, dass wer einem anderen sein Gut zur Verwahrung gibt und wird es ihm gestohlen, verbrannt oder geraubt, oder stirbt es, wenn es Vieh ist, so bleibt jener ohne Wandel, wenn er seinen Eid darauf leistet, dass es ohne seine Schuld geschehen ist.

Zitatprüfung: **ok** · Kernbegriffe: Schuld · 560 ms

## cq-86: Woher kommt nach Eike von Repgow die Unfreiheit?

Erkannte Konzepte: rolle:eigenmann, begriff:unfreiheit  
Belege: Wissen: Eike von Repgow (wissen) · Ldr. III 42 § 6 · Wissen: Unfreiheit und Eigenleute (wissen) · Ldr. III 42 § 1 · Ldr. III 42 § 4 · Ldr. III 42 § 5 · Ldr. III 32 § 2 (querverweis von Ldr. III 42) · Ldr. III 32 § 4 (gleiche Rolle) · Ldr. I 16 § 1 (gleiche Rolle) · Begriff: Eigenmann (Unfreier) (begriff) · Begriff: Unfreiheit (Eigenschaft) (begriff) · Begriff: Freilassung (begriff)  
Erwartet: lr-iii-42 · Treffer: 1

> Nach Eike von Repgow entspringt die Unfreiheit Zwang, Gefangenschaft und unrechter Gewalt, die man von alters her zu unrechter Gewohnheit gemacht hat und nun für Recht halten will. Diese Eigenschaft hat ihren Ursprung in Zwang, Gefangenschaft und unrechter Gewalt, die man von alters her zu unrechter Gewohnheit gemacht hat und nun für Recht halten will [Ldr. III 42 § 6]. Eike äußerte die Kritik, dass Unfreiheit aus Zwang, Gefangenschaft und unrechter Gewalt komme, die man aus Gewohnheit für Recht halte [Wissen: Unfreiheit und Eigenleute].

Zitatprüfung: **ok** · Kernbegriffe: Zwang, Gewalt · 598 ms

## cq-87: Wie viel Wergeld hat ein Schöffenbarfreier?

Erkannte Konzepte: rolle:schoeffenbarfreier, begriff:busse-wergeld  
Belege: Ldr. III 45 § 1 · Ldr. I 51 § 4 · Wissen: Schöffenbarfreie (wissen) · Wissen: Richter und Schöffen (wissen) · Ldr. II 12 § 2 (Grundlage des Hintergrundwissens) · Ldr. III 26 § 2 (Grundlage des Hintergrundwissens) · Ldr. I 2 § 2 · Ldr. III 45 § 11 · Begriff: Schöffenbarfreier (begriff) · Begriff: Buße und Wergeld (begriff) · Begriff: Fürst (begriff) · Begriff: Hantgemal (begriff) · Begriff: Gerichtlicher Zweikampf (begriff) · Begriff: Urteilsschelte (begriff)  
Erwartet: lr-iii-45 · Treffer: 1

> Ein Schöffenbarfreier erhält als Wergeld achtzehn Pfund. [Wissen: Schöffenbarfreie]
> 
> Die Information über das Wergeld des Schöffenbarfreien findet sich in der Erklärung des Hintergrundwissens [Wissen: Schöffenbarfreie], wo angegeben wird, dass ihr Wergeld achtzehn Pfund beträgt. Diese Information wird durch die Übersetzung des Textes [Ldr. III 45 § 1] bestätigt, welche besagt, dass den schöffenbaren Freien achtzehn Pfund als Wergeld gegeben werden.

Zitatprüfung: **ok** · Kernbegriffe: achtzehn Pfund · 630 ms

## cq-88: Welche Buße bekommt ein Spielmann?

Erkannte Konzepte: begriff:busse-wergeld, rolle:spielmann  
Belege: Ldr. III 45 § 9 · Ldr. III 45 § 1 · Ldr. III 45 § 4 · Ldr. III 45 § 2 · Ldr. III 45 § 8 · Ldr. I 50 § 2 · Ldr. II 16 § 8 (querverweis von Ldr. III 45) · Ldr. I 38 § 3 (querverweis von Ldr. III 45) · Begriff: Buße und Wergeld (begriff) · Begriff: Spielmann (begriff) · Begriff: Rechtloser (begriff) · Begriff: Scheinbuße (begriff)  
Erwartet: lr-iii-45 · Treffer: 1

> Ein Spielmann erhält als Buße den Schatten eines Mannes. Dies ergibt sich aus der Erklärung des Begriffs Scheinbuße, welche den Spielmann als Fahrender Unterhalter definiert und ihm nur Scheinbuße zuschreibt [Begriff: Scheinbuße].

Zitatprüfung: **ok** · Kernbegriffe: Schatten · 465 ms

## cq-89: Wer ist Richter über den Kaiser?

Erkannte Konzepte: rolle:richter, rolle:kaiser  
Belege: Ldr. III 52 § 3 · Ldr. III 52 § 2 · Wissen: König und Kaiser (wissen) · Ldr. III 26 § 1 (Grundlage des Hintergrundwissens) · Ldr. III 57 § 1 (Grundlage des Hintergrundwissens) · Ldr. I 1 § 1 · Ldr. III 60 § 1 · Ldr. III 60 § 2 · Ldr. III 53 § 2 (querverweis von Ldr. III 52) · Begriff: Richter (begriff) · Begriff: Kaiser (begriff) · Begriff: Gerichtsleihe (begriff) · Begriff: Echtes Ding (begriff)  
Erwartet: lr-iii-52 · Treffer: 1

> Der Pfalzgraf ist Richter über den Kaiser.
> 
> Der Pfalzgraf ist Richter über den Kaiser [Ldr. III 52 § 3]. Dies ergibt sich aus der Aussage, dass der Pfalzgraf über den Kaiser ist [Ldr. III 52 § 3].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Pfalzgraf · 435 ms

## cq-90: Was geschieht mit einem Schuldner, der nicht zahlen kann?

Erkannte Konzepte: rolle:schuldner, begriff:zahlung  
Belege: Ldr. III 39 § 1 · Ldr. III 39 § 2 · Ldr. III 40 § 4 · Ldr. III 85 § 2 · Ldr. III 40 § 2 · Ldr. III 40 § 3 · Ldr. I 70 § 3 (querverweis von Ldr. III 39) · Ldr. I 70 § 2 (querverweis von Ldr. III 39) · Begriff: Schuldner (begriff) · Begriff: Zahlung (begriff) · Begriff: Gläubiger (begriff) · Begriff: Schuldknechtschaft (begriff) · Begriff: Nachlassschulden (Erbenhaftung) (begriff)  
Erwartet: lr-iii-39 · Treffer: 1

> Ein Schuldner, der nicht zahlen kann, kann in Schuldknechtschaft überantwortet werden.
> 
> Wenn jemand vor Gericht eine Schuld von einem, der nicht zahlen und keine Bürgen stellen kann, soll ihm der Richter den Mann für das Geld überantworten [Ldr. III 39 § 1]. Der Gläubiger soll den überantworteten Schuldner wie sein Gesinde mit Speise und Arbeit halten [Ldr. III 39 § 1]. Wenn der Schuldner mit einer Fessel gebunden werden soll, darf dies geschehen, aber er soll nicht gequält werden [Ldr. III 39 § 1]. Wenn der Schuldner geht oder entflieht, bleibt er damit nicht vom Geld frei, solange er ihn nicht bezahlt hat und es nicht beweisen kann, bleibt er immer sein Pfand für das Geld [Ldr. III 39 § 2].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Gläubiger · 730 ms

## cq-91: Was kostet ein getötetes Huhn?

Erkannte Konzepte: –  
Belege: Ldr. III 51 § 1 · Ldr. II 48 § 5 · Ldr. III 48 § 2 · Ldr. III 48 § 1 · Wissen: Wergeld, Buße und Gewette (wissen) · Wissen: Münze und Markt (wissen) · Ldr. III 48 § 3 (querverweis von Ldr. III 51) · Ldr. II 54 § 5 (querverweis von Ldr. II 48) · Begriff: Täter (Verbrecher) (begriff) · Begriff: Wergeld der Tiere (begriff) · Begriff: Zehnt (begriff) · Begriff: Buße und Wergeld (begriff)  
Erwartet: lr-iii-48, lr-iii-51 · Treffer: 1

> Ein getötetes Huhn kostet ein halber Pfennig. [Ldr. III 51 § 1]
> 
> Die Kosten für das Huhn sind in der Überschrift [Ldr. III 51 § 1] genannt. Dort wird angegeben, dass das Huhn mit einem halben Pfennig bezahlt wird [Ldr. III 51 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Pfennig · 440 ms

## cq-92: Wer wählt den König?

Erkannte Konzepte: rolle:koenig  
Belege: Ldr. III 52 § 2 · Ldr. III 54 § 2 · Ldr. III 59 § 2 · Ldr. III 59 § 1 · Ldr. I 58 § 1 · Lnr. 4 § 2 · Ldr. III 57 § 2 (querverweis von Ldr. III 52) · Begriff: König (begriff) · Begriff: Königswahl (begriff) · Begriff: Gerichtsstand (begriff) · Begriff: Kaiser (begriff) · Begriff: Fürst (begriff) · Begriff: Gerichtsleihe (begriff) · Begriff: Lehen (begriff) · Begriff: Eid (begriff)  
Erwartet: lr-iii-52, lr-iii-57 · Treffer: 1

> Die Wahl des Königs erfolgt durch die Deutschen unter bestimmten Bedingungen.
> 
> Wenn die Deutschen einen König wählen, ist dies die Königswahl [Begriff: Königswahl]. Bei der Wahl des Kaisers ist eine bestimmte Reihenfolge der Bischöfe festgelegt [Ldr. III 57 § 2]. Zudem sind sechs Fürsten verpflichtet, mit dem König nach der Weihe nach Rom zu fahren, um dem Papst die rechtmäßige Wahl des Königs bekannt zu machen [Lnr. 4 § 2].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: – · 591 ms

## cq-93: Wer darf nicht zum König gewählt werden?

Erkannte Konzepte: rolle:koenig  
Belege: Ldr. III 54 § 4 · Ldr. III 54 § 2 · Lnr. 69 § 8 · Lnr. 4 § 2 · Ldr. III 54 § 3 · Ldr. I 71 § 1 · Begriff: König (begriff) · Begriff: Königswahl (begriff) · Begriff: Leibes- und Lebensstrafe (begriff) · Begriff: Eid (begriff) · Begriff: Reich (begriff) · Begriff: Lehnsmann (Mann) (begriff) · Begriff: Urteilsschelte (begriff)  
Erwartet: lr-iii-54 · Treffer: 1

> Nicht zum König gewählt werden dürfen Personen, die bestimmte körperliche oder rechtliche Zustände aufweisen.
> 
> Einen Lahmen, einen Aussätzigen und einen, der mit Recht im Bann des Papstes ist, darf man nicht zum König wählen [Ldr. III 54 § 3]. Zudem soll der König frei und ehelich geboren sein, damit er auch sein Recht behalten hat [Ldr. III 54 § 3].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Lahme, Aussätzige · 492 ms

## cq-94: Aus welchen Gründen darf der Papst den Kaiser bannen?

Erkannte Konzepte: rolle:papst, rolle:kaiser, begriff:koenigsbann, begriff:kirchenbann  
Belege: Ldr. III 57 § 1 · Ldr. III 63 § 1 · Wissen: Grundherrschaft (wissen) · Wissen: Universität Jena: Gründung (wissen) · Ldr. I 1 § 1 · Ldr. III 63 § 2 · Ldr. III 52 § 1 · Ldr. III 52 § 2 (querverweis von Ldr. III 57) · Begriff: Papst (begriff) · Begriff: Kaiser (begriff) · Begriff: Königsbann (begriff) · Begriff: Kirchenbann (begriff) · Begriff: Richter (begriff)  
Erwartet: lr-iii-57 · Treffer: 1

> Der Papst darf den Kaiser nur unter bestimmten Bedingungen bannen.
> 
> Der Kaiser darf weder der Papst noch sonst jemand bannen, nachdem er geweiht ist, außer aus drei Gründen: wenn er am Glauben zweifelt, seine Ehefrau verstößt oder ein Gotteshaus zerstört [Ldr. III 57 § 1]. Diese drei Punkte stellen die einzigen Ausnahmen dar, unter denen ein Bann erlaubt ist [Ldr. III 57 § 1].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Glaube, Ehefrau, Gotteshaus · 523 ms

## cq-95: Darf man ohne Erlaubnis eine Burg bauen?

Erkannte Konzepte: rolle:buerge, begriff:burg  
Belege: Ldr. III 66 § 4 · Ldr. III 66 § 2 · Ldr. III 66 § 3 · Ldr. III 66 § 1 · Lnr. 72 § 5 · Ldr. III 67 § 1 · Ldr. II 72 § 3 (querverweis von Ldr. III 66) · Begriff: Bürge (begriff) · Begriff: Burg (begriff) · Begriff: Richter (begriff) · Begriff: Befestigung (begriff) · Begriff: Burgherr (begriff)  
Erwartet: lehnrecht-72, lr-iii-66 · Treffer: 1

> Man darf ohne Erlaubnis eine Burg nicht bauen, wenn es sich um den Bau einer Burg handelt, die wegen eines Verbrechens durch Urteil gebrochen wurde, da man keine Burg ohne Erlaubnis des Richters wieder aufbauen darf [Ldr. III 66 § 4]. Eine Ausnahme besteht, wenn eine Burg gewaltsam gebrochen wird oder der Herr sie aus Mutwillen oder Armut verfallen lässt, dann darf man sie ohne Erlaubnis des Richters wieder aufbauen [Ldr. III 66 § 4].

Zitatprüfung: **ok** · Kernbegriffe: Richter · 568 ms

## cq-96: Welche Pfalzen gibt es in Sachsen?

Erkannte Konzepte: rolle:sachse, begriff:hoftag, begriff:reichsgliederung  
Belege: Ldr. III 62 § 1 · Ldr. III 62 § 2 · Wissen: Entstehung des Sachsenspiegels (wissen) · Ldr. III 62 § 3 · Ldr. I 18 § 1 · Wissen: Pfalzen, Fahnenlehen und Bistümer in Sachsen (wissen) · Ldr. I 18 § 3 · Ldr. III 64 § 2 (querverweis von Ldr. III 62) · Ldr. III 53 § 1 (querverweis von Ldr. III 62) · Begriff: Sachse (begriff) · Begriff: Hoftag und Reichsdienst (begriff) · Begriff: Pfalzen, Fahnenlehen und Bistümer in Sachsen (begriff) · Begriff: König (begriff) · Begriff: Gerichtsleihe (begriff)  
Erwartet: lr-iii-62 · Treffer: 1

> Es gibt fünf Orte, die als Pfalzen in Sachsen genannt werden. [Ldr. III 62 § 1]
> 
> Die fünf Orte, die man Pfalzen nennt, liegen im Land Sachsen, wo der König echte Hoftage halten soll [Ldr. III 62 § 1]. Diese Orte sind Grone, Werla, Wallhausen, Allstedt und Merseburg [Ldr. III 62 § 1]. Eike zählt für Sachsen fünf Königspfalzen auf: Grone, Werla (nach Goslar verlegt), Wallhausen, Allstedt und Merseburg [Wissen: Pfalzen, Fahnenlehen und Bistümer in Sachsen].

Zitatprüfung: **ok** · Kernbegriffe: Grone, Merseburg · 550 ms

## cq-97: Darf man dem König oder Richter Widerstand leisten?

Erkannte Konzepte: rolle:richter, rolle:koenig, begriff:widerstand  
Belege: Ldr. III 78 § 1 · Ldr. III 78 § 2 · Wissen: Erniedrigung und Widerstand im Gesindedienst (wissen) · Lnr. 3 § 1 (Grundlage des Hintergrundwissens) · Lnr. 76 § 2 (Grundlage des Hintergrundwissens) · Wissen: Treue und Widerstandsrecht (wissen) · Ldr. I 58 § 2 · Ldr. III 26 § 1 · Ldr. II 12 § 4 · Ldr. II 71 § 1 (querverweis von Ldr. III 78) · Begriff: Richter (begriff) · Begriff: König (begriff) · Begriff: Widerstandsrecht (begriff) · Begriff: Treue (begriff) · Begriff: Leibes- und Lebensstrafe (begriff)  
Erwartet: lr-iii-78 · Treffer: 1

> Man darf dem König oder Richter Widerstand leisten, wenn sie Unrecht tun, ohne die Treue zu brechen. Dies wird durch die Regel aus [Ldr. III 78 § 2] belegt, welche besagt, dass der Mann auch seinem König und seinem Richter im Unrecht widerstehen und helfen, sich auf jede Weise zu wehren, auch wenn er sein Verwandter oder Herr ist, und handelt damit nicht gegen seine Treue.

Zitatprüfung: **ok** · Kernbegriffe: Unrecht, Treue · 471 ms

## cq-98: Was behält eine geschiedene Frau?

Erkannte Konzepte: rolle:frau  
Belege: Ldr. III 74 § 1 · Lnr. 75 § 3 · Ldr. I 20 § 7 · Ldr. I 27 § 1 · Lnr. 56 § 5 · Ldr. I 21 § 2 · Ldr. III 27 § 1 (querverweis von Ldr. III 74) · Begriff: Frau (begriff) · Begriff: Ehefrau (begriff) · Begriff: Scheidung (begriff) · Begriff: Leibzucht (begriff) · Begriff: Gebäude (begriff)  
Erwartet: lr-iii-74 · Treffer: 1

> Eine geschiedene Frau behält bestimmte Rechte an ihrem Besitz und ihrer persönlichen Stellung.
> 
> Wird eine Frau von ihrem Mann mit Recht geschieden, behält sie ihre Leibzucht, die er ihr an seinem Eigen gab, und ihr Gebäude, das darauf steht [Ldr. III 74 § 1]. Sie darf jedoch weder ihr Gebäude abbrechen noch wegführen, da andernfalls verbleiben ihr weder Gebäude noch Morgengabe [Ldr. III 74 § 1]. Zudem behält sie ihre Gerade und ihr Musteil [Ldr. III 74 § 1]. Man soll ihr auch zurücklassen und geben, was sie ihrem Mann zubrachte, oder so viel vom Gut ihres Mannes, wie ihr versprochen wurde, als sie zusammenkamen [Ldr. III 74 § 1].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Leibzucht · 682 ms

## cq-99: Muss ein Wende auf Deutsch antworten?

Erkannte Konzepte: rolle:wende  
Belege: Ldr. III 73 § 2 · Ldr. III 71 § 2 · Wissen: Wenden (wissen) · Wissen: Deutschenspiegel und Schwabenspiegel (wissen) · Ldr. III 70 § 2 (Grundlage des Hintergrundwissens) · Ldr. III 71 § 1 · Ldr. III 73 § 3 · Ldr. III 70 § 1 · Begriff: Wende (begriff) · Begriff: Dienstmann (Ministeriale) (begriff) · Begriff: Unfreiheit (Eigenschaft) (begriff) · Begriff: Recht der Geburt (Stand) (begriff)  
Erwartet: lr-iii-71 · Treffer: 1

> Ein Wende muss auf Deutsch antworten, wenn er auf Deutsch geklagt oder geantwortet oder vor Gericht Urteile gefunden hat, außer vor dem Reich. Dies ergibt sich aus der Regel, dass er auf Deutsch antwortet, außer vor dem Reich, wenn er auf Deutsch geklagt oder geantwortet oder vor Gericht Urteile gefunden hat [Ldr. III 71 § 2].

Zitatprüfung: **ok** · Kernbegriffe: – · 461 ms

## cq-100: Verliert ein Mörder sein Erbe am Opfer?

Erkannte Konzepte: rolle:erbe, begriff:erbe, begriff:totschlag, rolle:taeter  
Belege: Ldr. II 13 § 4 · Ldr. II 31 § 1 · Ldr. I 6 § 1 · Ldr. II 31 § 2 · Ldr. I 6 § 4 · Ldr. I 6 § 2 · Ldr. II 14 § 2 (querverweis von Ldr. II 13) · Ldr. II 16 § 2 (querverweis von Ldr. II 13) · Ldr. I 38 § 2 (querverweis von Ldr. II 13) · Begriff: Erbe (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Totschlag (begriff) · Begriff: Täter (Verbrecher) (begriff) · Begriff: Leibes- und Lebensstrafe (begriff) · Begriff: Raub (begriff)  
Erwartet: lr-iii-84 · Treffer: 0

> Ein Mörder verliert sein Erbe am Opfer, wenn er durch eine bestimmte Tat das Opfer tötet. Dies ergibt sich aus der Regel, dass bei dem Tod eines Mannes alles Erbe heißt [Ldr. I 6 § 1].

Zitatprüfung: **ok** · Kernbegriffe: – · 458 ms

## cq-101: Darf der Richter dem Land neue Abgaben auferlegen?

Erkannte Konzepte: rolle:richter, begriff:zins, begriff:landesbewilligung  
Belege: Ldr. III 91 § 3 · Ldr. III 79 § 1 · Wissen: Zins und Abgabetermine (wissen) · Ldr. I 54 § 2 (Grundlage des Hintergrundwissens) · Ldr. II 48 § 6 (Grundlage des Hintergrundwissens) · Ldr. III 77 § 1 · Ldr. I 28 § 1 · Wissen: Ostsiedlung und neue Dörfer (wissen) · Ldr. II 55 § 1 (querverweis von Ldr. III 79) · Begriff: Richter (begriff) · Begriff: Zins (begriff) · Begriff: Bewilligung des Landes (begriff) · Begriff: Dorfherr (begriff) · Begriff: Bauer (begriff)  
Erwartet: lr-iii-91 · Treffer: 1

> Der Richter darf neue Abgaben dem Land nicht auferlegen, wenn das Land dies nicht bewilligt. Dies ergibt sich aus der Regel, dass der Richter keine Abgabe, keine Herberge, keine Bede, keinen Dienst und kein Recht auf das Land legen darf, wenn das Land es nicht bewilligt [Ldr. III 91 § 3].

Zitatprüfung: **ok** · Kernbegriffe: – · 435 ms

## cq-102: Wer hat kein Lehnrecht?

Erkannte Konzepte: begriff:lehnrecht  
Belege: Ldr. I 56 § 1 · Ldr. III 59 § 1 · Ldr. I 4 § 1 · Lnr. 71 § 1 · Ldr. I 25 § 2 · Ldr. I 3 § 3 · Ldr. I 55 § 1 (querverweis von Ldr. I 56) · Begriff: Lehnrecht (begriff) · Begriff: Landsasse (begriff) · Begriff: Gogericht (begriff) · Begriff: Lehnsherr (Herr) (begriff) · Begriff: Geistliche (Bischöfe, Äbte, Äbtissinnen) (begriff) · Begriff: Belehnung (begriff)  
Erwartet: lehnrecht-2 · Treffer: 0

> Personen, die kein Lehnrecht haben, sind bestimmte Gebrechliche und bestimmte Personen, die bestimmte Bedingungen nicht erfüllen.
> 
> Auf Altvile, Zwerge und Krüppelkinder vererbt sich weder Lehen noch Erbe [Ldr. I 4 § 1]. Ein stumm, ohne Hände, ohne Füße oder blind geborenes Kind ist nach Landrecht erbfähig, nicht aber nach Lehnrecht [Ldr. I 4 § 1]. Auf einen Aussätzigen vererbt sich weder Lehen noch Erbe [Ldr. I 4 § 1]. Ein Kind, das unmündig ins Kloster gegeben wird, behält Lehnrecht und Landrecht [Ldr. I 25 § 2].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: – · 682 ms

## cq-103: Wie lange muss ein Lehnsmann dem Reich auf eigene Kosten dienen?

Erkannte Konzepte: begriff:reich, rolle:lehnsmann  
Belege: Lnr. 4 § 1 · Lnr. 4 § 5 · Wissen: Unfreiheit und Eigenleute (wissen) · Ldr. I 16 § 1 (Grundlage des Hintergrundwissens) · Ldr. III 32 § 4 (Grundlage des Hintergrundwissens) · Lnr. 4 § 4 · Wissen: Reichsdienst und Romfahrt (wissen) · Lnr. 11 § 4 · Ldr. III 64 § 7 (querverweis von Lnr. 4) · Begriff: Reich (begriff) · Begriff: Lehnsmann (Mann) (begriff) · Begriff: Reichsdienst und Heerfahrt (begriff) · Begriff: Lehnsherr (Herr) (begriff) · Begriff: Schadensersatz (begriff)  
Erwartet: lehnrecht-4 · Treffer: 1

> Ein Lehnsmann muss dem Reich auf eigene Kosten sechs Wochen dienen. Dies ergibt sich aus den Regelungen zum Reichsdienst und zur Romfahrt. Die Übersetzung von [Lnr. 4 § 1] besagt, dass der Mann, der dem Herrn mit Urteilen sechs Wochen vor dem Tag, an dem er ausziehen soll, geboten und angekündigt wird, dass es zwei Männer des Herrn hören soll, pflichtgemäß innerhalb deutscher Zunge leisten soll, die dem römischen Reich untertan ist. Zudem wird angegeben, dass sechs Wochen der Mann seinem Herrn auf eigene Kosten dienen soll.

Zitatprüfung: **ok** · Kernbegriffe: sechs Wochen · 581 ms

## cq-104: Was ist ein Gedinge im Lehnrecht?

Erkannte Konzepte: begriff:lehnrecht, begriff:gedinge  
Belege: Lnr. 71 § 4 · Lnr. 57 § 1 · Wissen: Gedinge und Anwartschaft (wissen) · Lnr. 5 § 1 (Grundlage des Hintergrundwissens) · Lnr. 11 § 4 (Grundlage des Hintergrundwissens) · Lnr. 71 § 1 · Lnr. 71 § 8 · Lnr. 57 § 3 · Ldr. III 52 § 2 (querverweis von Lnr. 71) · Begriff: Lehnrecht (begriff) · Begriff: Gedinge (Anwartschaftslehen) (begriff) · Begriff: Gerichtsleihe (begriff) · Begriff: Gesamthandslehen (begriff) · Begriff: Lehnsmann (Mann) (begriff)  
Erwartet: lehnrecht-5, lehnrecht-10 · Treffer: 0.5

> Ein Gedinge ist eine Belehnung auf ein Gut, die für den Fall vorgesehen ist, dass der jetzige Inhaber ohne Lehnserben stirbt. [Wissen: Gedinge und Anwartschaft]
> 
> Das Gedinge ist die Belehnung auf den künftigen Fall, dass der jetzige Inhaber ohne Lehnserben stirbt [Wissen: Gedinge und Anwartschaft]. Es gibt das benannte Gedinge an einem bestimmten Gut und die unbestimmte Anwartschaft auf das nächste frei werdende Lehen [Wissen: Gedinge und Anwartschaft]. Eine Belehnung mit einem Gut, das noch ein anderer in Gewere hat, ist ein Gedinge [Begriff: Gedinge (Anwartschaftslehen)].
> 
> Der Herr kann zwei Männern ein Gut so verleihen, dass der eine die Gewere daran hat und der andere das Gedinge, falls der, der es in Gewere hat, ohne Lehnserben stirbt [Lnr. 5 § 1]. Am Gedinge gibt es keine Folge [Lnr. 5 § 1]. Wenn derjenige, der das Gut in Gewere hat, das Gut auf lässt, ist das Gedinge gebrochen, es sei denn, der Auflassende empfängt es wieder und stirbt daran [Lnr. 5 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Gewere · 907 ms

## cq-105: Was muss ein Lehnsmann seinem Herrn schwören?

Erkannte Konzepte: rolle:lehnsherr, rolle:dienstherr, rolle:lehnsmann  
Belege: Lnr. 3 § 1 · Lnr. 71 § 9 · Lnr. 71 § 16 · Lnr. 66 § 2 · Ldr. II 18 § 2 · Ldr. I 6 § 3 · Begriff: Lehnsherr (Herr) (begriff) · Begriff: Dienstherr (begriff) · Begriff: Lehnsmann (Mann) (begriff) · Begriff: Huldigung und Mannschaft (begriff) · Begriff: Treue (begriff) · Begriff: Eid (begriff)  
Erwartet: lehnrecht-3 · Treffer: 1

> Ein Lehnsmann muss seinem Herrn Huld und Treue schwören. [Lnr. 3 § 1]
> 
> Der Mann soll pflichtgemäß seinem Herrn huldigen und schwören, dass er ihm so treu und hold sei, wie von Rechts wegen ein Mann seinem Herrn sein soll, solange er sein Mann sein und sein Gut haben will [Lnr. 3 § 1]. Er soll seinen Herrn auch, wo er bei ihm ist, mit Worten und Taten ehren, vor ihm aufstehen und ihn vorangehen lassen [Lnr. 3 § 1]. Zudem muss der Mann schwören, dass er nicht wusste, dass es Burglehen des Herrn war, als er es empfing [Lnr. 71 § 9].

Zitatprüfung: **ok** · Kernbegriffe: Treue · 629 ms

## cq-106: Innerhalb welcher Frist muss ein Sohn sein Lehen beim Herrn muten?

Erkannte Konzepte: begriff:lehen, rolle:sohn, rolle:lehnsherr, rolle:dienstherr  
Belege: Lnr. 18 § 1 · Lnr. 71 § 10 · Lnr. 25 § 3 · Lnr. 25 § 4 · Lnr. 13 § 2 · Lnr. 22 § 5 · Ldr. III 58 § 1 (querverweis von Lnr. 71) · Begriff: Lehen (begriff) · Begriff: Sohn (begriff) · Begriff: Lehnsherr (Herr) (begriff) · Begriff: Dienstherr (begriff) · Begriff: Lehnsmann (Mann) (begriff)  
Erwartet: lehnrecht-22 · Treffer: 1

> Die Frist, innerhalb derer ein Sohn sein Lehen beim Herrn muten muss, hängt von der Situation ab.
> 
> Wenn der Herr stirbt und einen Sohn hat, soll der Mann sein Gut nicht binnen der Jahresfrist des Junkers beim oberen Herrn muten [Lnr. 25 § 3]. Versäumt das Kind seine Jahresfrist, so hat der Mann danach seine Jahresfrist, um seinem Gut zu folgen [Lnr. 25 § 3]. Es gibt so viele Schilde vom König abwärts, so viele Jahresfristen gibt es, seinem Gut zu folgen, jedem binnen sechs Wochen und einem Jahr [Lnr. 25 § 3].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: – · 575 ms

## cq-107: Wann darf der Herr die Mannschaft ablehnen?

Erkannte Konzepte: rolle:lehnsherr, rolle:dienstherr, begriff:huldigung  
Belege: Lnr. 23 § 1 · Lnr. 77 § 1 · Wissen: Mannschaft und Belehnung (wissen) · Lnr. 3 § 1 (Grundlage des Hintergrundwissens) · Lnr. 22 § 1 (Grundlage des Hintergrundwissens) · Lnr. 64 § 2 · Lnr. 55 § 6 · Begriff: Lehnsherr (Herr) (begriff) · Begriff: Dienstherr (begriff) · Begriff: Huldigung und Mannschaft (begriff) · Begriff: Lehnsmann (Mann) (begriff) · Begriff: Mutung (Sinnen) (begriff) · Begriff: Belehnung (begriff)  
Erwartet: lehnrecht-23 · Treffer: 1

> Der Herr darf die Mannschaft nur unter bestimmten Voraussetzungen ablehnen.
> 
> Der Herr soll niemandes Mannschaft ablehnen außer der dessen, der des Heerschilds entbehrt, oder der in des Reiches Acht ist, oder der in demselben Gericht verfestet ist, oder den derselbe Herr vor dem Landrichter wegen Raubes oder eines anderen Verbrechens verklagt hat und gegen den ein Verfahren mit Urteilen angesetzt ist [Lnr. 23 § 1]. Die Ausnahme besteht für Heerschildlose, Reichsächter, Verfestete und von ihm wegen Ungerichts Beklagte [Lnr. 23 § 1].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Heerschild, Acht · 574 ms

## cq-108: Was passiert mit dem Lehen, wenn der Herr dem Mann die Treue aufsagt?

Erkannte Konzepte: rolle:mann, begriff:lehen, rolle:lehnsherr, rolle:dienstherr, begriff:treue, rolle:lehnsmann, begriff:satzung  
Belege: Lnr. 55 § 6 · Lnr. 13 § 3 · Wissen: Treue und Widerstandsrecht (wissen) · Ldr. III 78 § 2 (Grundlage des Hintergrundwissens) · Lnr. 3 § 1 (Grundlage des Hintergrundwissens) · Lnr. 20 § 4 · Lnr. 55 § 1 · Begriff: Mann (begriff) · Begriff: Lehen (begriff) · Begriff: Lehnsherr (Herr) (begriff) · Begriff: Dienstherr (begriff) · Begriff: Treue (begriff)  
Erwartet: lehnrecht-76 · Treffer: 0

> Wenn der Herr dem Mann die Treue aufsagt, kann er das Lehen einlösen oder lassen, und der Mann kann seine Treue brechen, es sei denn, er kann bezeugen, dass er es im Lehngericht gelobt hat. [Lnr. 55 § 1]
> 
> Dies ergibt sich aus den folgenden Belegen:
> 
> [Lnr. 55 § 1] – Lehen auf Treue, Satzung und rechtes Lehen: Wird einem Mann Gut auf seine Treue hin verliehen, dass er es auflasse, wenn sein Herr es zu bestimmter Zeit einlöse, so kann der Herr dieses Gut einlösen, wenn er will, und es auch lassen. Stirbt der Mann ohne Lehenserben, so wird das Gut dem Herrn frei, und der Herr ist nicht verpflichtet, jenes Erben den Lösungspreis zu geben. Will der, dem das Gut so auf Treue verliehen wird, seine Treue brechen und leugnen, dass er es auflassen solle, so kann er dafür wohl seinen Unschuldseid leisten, es sei denn, man kann ihm bezeugen, dass er es im Lehngericht gelobt hat.
> 
> [Lnr. 55 § 6] – Lehen auf Treue, Satzung und rechtes Lehen: Gut kann der Herr einem Mann ohne Mannschaft verpfänden. Das steht auf der Treue des Herrn, ob er es dem Mann beständig lässt; will er es aber mit seinem Unschuldseid brechen, so kann er das wohl, es sei denn, der Mann kann ihm bezeugen, dass er es ihm vor Gericht verpfändet hat.
> 
> 
> 
> [Lnr. 55 § 1] – Lehen auf Treue, Satzung und rechtes Lehen: Will der, dem das Gut so auf Treue verliehen wird, seine Treue brechen und leugnen, dass er es auflassen solle, so kann er dafür wohl seinen Unschuldseid leisten, es sei denn, man kann ihm bezeugen, dass er es im Lehngericht gelobt hat. Ausnahme: wenn es im Lehngericht bezeugt ist.

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: – · 1416 ms

## cq-109: Muss ein Burgmann Heerfahrt leisten?

Erkannte Konzepte: rolle:burgherr, begriff:reichsdienst, rolle:burgmann  
Belege: Lnr. 71 § 18 · Lnr. 71 § 16 · Lnr. 71 § 9 · Lnr. 72 § 4 · Lnr. 71 § 14 · Lnr. 4 § 3 · Ldr. III 52 § 2 (querverweis von Lnr. 71) · Begriff: Burgherr (begriff) · Begriff: Reichsdienst und Heerfahrt (begriff) · Begriff: Burgmann (begriff) · Begriff: Lehnsherr (Herr) (begriff) · Begriff: Burglehen (begriff) · Begriff: Burgrecht (Burggericht) (begriff)  
Erwartet: lehnrecht-71 · Treffer: 1

> Ein Burgmann ist nicht verpflichtet, eine Heerfahrt zu leisten. Dies ergibt sich aus der Regel, dass vom Burglehen keine Pflicht zur Hof- oder Heerfahrt besteht, sondern die Verpflichtung zur Wohnung und Verteidigung der Burg besteht, wenn es nötig ist, sowie das Recht auf Urteil nach Burgrecht [Lnr. 71 § 18].

Zitatprüfung: **ok** · Kernbegriffe: Burg · 528 ms

## cq-110: Was ist ein Fluchtsal?

Erkannte Konzepte: begriff:fluchtsal  
Belege: Lnr. 58 § 2 · Lnr. 58 § 1 · Lnr. 7 § 1 · Wissen: Gedinge und Anwartschaft (wissen) · Ldr. III 78 § 9 · Ldr. III 84 § 2 · Lnr. 26 § 5 (querverweis von Lnr. 58) · Begriff: Fluchtsal (begriff) · Begriff: Lehnsmann (Mann) (begriff) · Begriff: Lehnsherr (Herr) (begriff) · Begriff: Gewette (begriff) · Begriff: Treue (begriff)  
Erwartet: lehnrecht-58 · Treffer: 1

> Ein Fluchtsal bezeichnet die Verleihung eines Lehens mit der Absicht, das Gut dem Herrn zu entziehen und es später zurückzuhalten. Die Definition ergibt sich aus der Erklärung des Begriffs Fluchtsal.
> 
> Die Verleihung eines Lehens in Krankheit, Lebensgefahr oder vor Auszug dient dazu, das Gut dem Herrn zu entziehen und es später zurückzuhalten [Begriff: Fluchtsal]. Diese Verleihung wird als Fluchtsal bezeichnet [Lnr. 58 § 2]. Der Begriff Fluchtsal ist die Verleihung eines Lehens in Krankheit, Lebensgefahr oder vor Auszug, um das Gut dem Herrn zu entziehen und später zurückzuerhalten [Begriff: Fluchtsal].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Krankheit · 696 ms

## cq-111: Darf der Lehnsherr im Haus oder in einer Burg Lehngericht halten?

Erkannte Konzepte: rolle:lehnsherr, rolle:buerge, begriff:gebaeude, begriff:burg  
Belege: Lnr. 65 § 17 · Lnr. 50 § 3 · Lnr. 68 § 10 · Wissen: Lehnsgericht (wissen) · Lnr. 71 § 19 · Lnr. 72 § 1 · Lnr. 66 § 5 (querverweis von Lnr. 65) · Lnr. 67 § 3 (querverweis von Lnr. 65) · Lnr. 25 § 4 (querverweis von Lnr. 50) · Begriff: Lehnsherr (Herr) (begriff) · Begriff: Bürge (begriff) · Begriff: Gebäude (begriff) · Begriff: Burg (begriff) · Begriff: Lehnsgericht (begriff) · Begriff: Lehnsmann (Mann) (begriff) · Begriff: Mutung (Sinnen) (begriff)  
Erwartet: lehnrecht-65 · Treffer: 1

> Der Lehnsherr darf kein Lehngericht in geschlossenen Höfen, unter Dach und in Burgen halten. Dies ergibt sich aus der Regel, dass in geschlossenen Höfen, unter Dach und in Burgen darf der Herr kein Lehngericht halten [Lnr. 65 § 17].

Zitatprüfung: **ok** · Kernbegriffe: Dach · 423 ms

## cq-112: Ab welchem Alter ist ein Kind im Lehnrecht mündig?

Erkannte Konzepte: begriff:lehnrecht, begriff:muendigkeit  
Belege: Ldr. I 42 § 1 · Ldr. I 25 § 2 · Wissen: Erbfähigkeit und Alter: keine Grenze von 14 Jahren (wissen) · Wissen: Mündigkeit: Jahre und Tage (wissen) · Ldr. I 33 § 1 (Grundlage des Hintergrundwissens) · Lnr. 26 § 1 (Grundlage des Hintergrundwissens) · Begriff: Lehnrecht (begriff) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Mann (begriff) · Begriff: Vormundschaft (begriff)  
Erwartet: lehnrecht-26 · Treffer: 1

> Ein Kind ist im Lehnrecht nach dreizehn Jahren und sechs Wochen von seiner Geburt an als Jahresfrist mündig. [Lnr. 26 § 1]
> 
> Die Jahresfrist der Kinder ist dreizehn Jahre und sechs Wochen von ihrer Geburt an [Lnr. 26 § 1]. Die Jahre des Kindes soll man nicht von der Zeit an rechnen, da die Mutter es empfing, sondern von der Zeit, da sie es gebar und es lebend zur Welt kam [Lnr. 26 § 1]. Das Rechtssätze [Lnr. 26 § 1] besagt, dass sie danach, wenn jemand sie wegen ihres Lehens belangen will, solange sie nicht zu ihren Tagen gekommen sind – das ist einundzwanzig Jahre –, einen Vormund aus den Mannen ihres Herrn, der sie im Lehnrecht vertritt, und ihm sollen sie die Gewere mit Fingern und Zungen zum Behalten und Verlieren geloben [Lnr. 26 § 1].

Zitatprüfung: **ok** · Kernbegriffe: dreizehn Jahre, sechs Wochen · 765 ms

## cq-113: Wie viel Gewette zahlt ein Lehnsmann seinem Herrn?

Erkannte Konzepte: rolle:lehnsherr, begriff:gewette, rolle:dienstherr, rolle:lehnsmann  
Belege: Ldr. II 42 § 4 · Lnr. 68 § 1 · Wissen: Keine Statistik: wie viele Menschen gerädert wurden (wissen) · Ldr. II 13 § 8 (Grundlage des Hintergrundwissens) · Lnr. 55 § 2 · Lnr. 65 § 1 · Lnr. 65 § 6 · Lnr. 68 § 8 · Ldr. II 44 § 3 (querverweis von Ldr. II 42) · Begriff: Lehnsherr (Herr) (begriff) · Begriff: Gewette (begriff) · Begriff: Dienstherr (begriff) · Begriff: Lehnsmann (Mann) (begriff) · Begriff: Lehen (begriff) · Begriff: Ladung vor Gericht (begriff) · Begriff: Buße und Wergeld (begriff)  
Erwartet: lehnrecht-68 · Treffer: 1

> Ein Lehnsmann zahlt seinem Herrn ein Gewette für jede Schuld, die eines Gewettes wert ist. [Lnr. 68 § 1]
> 
> Der Mann wettet seinem Herrn für jede Schuld, die eines Gewettes wert ist, es sei denn, er entschuldigt sich auf die Heiligen [Rechtssätze]. Die Regel besagt, dass der Mann für jede Schuld, die eines Gewettes wert ist, ein Gewette wettet [Lnr. 65 § 1].

Zitatprüfung: **ok** · Kernbegriffe: – · 509 ms

## cq-114: Können Brüder ein Lehen gemeinsam empfangen?

Erkannte Konzepte: begriff:lehen, rolle:erwerber, rolle:bruder, begriff:gesamthand  
Belege: Lnr. 71 § 4 · Ldr. I 12 § 1 · Lnr. 32 § 1 · Lnr. 32 § 3 · Lnr. 32 § 2 · Lnr. 8 § 1 · Ldr. III 52 § 2 (querverweis von Lnr. 71) · Ldr. III 58 § 1 (querverweis von Lnr. 71) · Begriff: Lehen (begriff) · Begriff: Erwerber (Käufer) (begriff) · Begriff: Bruder (begriff) · Begriff: Gesamthandslehen (begriff) · Begriff: Gerichtsleihe (begriff) · Begriff: Gedinge (Anwartschaftslehen) (begriff)  
Erwartet: lehnrecht-32 · Treffer: 1

> Brüder können ein Lehen gemeinsam empfangen, wenn sie gleiche Gewere daran haben. Dies wird durch die Regel [Lnr. 32 § 1] belegt, die besagt: „Man kann vielen Brüdern ein Gut verleihen, wenn sie es zur gesamten Hand empfangen und gleiche Gewere daran haben.“

Zitatprüfung: **ok** · Kernbegriffe: – · 435 ms
