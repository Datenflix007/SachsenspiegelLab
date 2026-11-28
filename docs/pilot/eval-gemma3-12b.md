# Evaluation: Antworten mit gemma3:12b (Ollama, Stellvertreter)

```json
{
  "modell": "gemma3:12b",
  "embedding": "Xenova/multilingual-e5-small",
  "fragen": 44,
  "retrieval": {
    "recallMittel": 0.974,
    "ersterTrefferAufRang1": 36,
    "ohneTreffer": [
      "cq-41"
    ]
  },
  "antworten": {
    "zitateOk": 24,
    "verworfen": [
      "cq-33",
      "cq-36"
    ],
    "teilweiseUnbelegt": [
      "cq-02",
      "cq-03",
      "cq-04",
      "cq-05",
      "cq-09",
      "cq-10",
      "cq-11",
      "cq-12",
      "cq-13",
      "cq-14",
      "cq-15",
      "cq-18",
      "cq-19",
      "cq-21",
      "cq-25",
      "cq-26",
      "cq-37",
      "cq-44"
    ],
    "erwarteterArtikelZitiert": "35/39",
    "ablehnungKorrekt": "42/44",
    "kernStichworte": "49/58",
    "mittlereDauerMs": 5305
  }
}
```

## cq-01: Wer ist Vormund einer Witwe?

Erkannte Konzepte: rolle:witwe, rolle:vormund  
Belege: Ldr. I 23 § 2 · Ldr. I 41 § 1 · Ldr. I 44 § 1 · Ldr. I 45 § 1 · Ldr. I 45 § 2 · Begriff: Witwe (begriff) · Begriff: Vormund (begriff) · Begriff: Rechter (natürlicher) Vormund (begriff) · Begriff: Kind / Minderjähriger (begriff)  
Erwartet: lr-i-23, lr-i-45 · Treffer: 1

> Eine Witwe kann gegen ihren Vormund klagen, wenn er sie aus ihrem Eigen, Lehen oder ihrer Leibzucht verdrängt [Ldr. I 41 § 1]. Wenn der Vormund zugleich Erbe ist, braucht er niemandem über das Gut der Witwe Rechenschaft zu geben noch Bürgen zu stellen [Ldr. I 23 § 2]. Ist der Mann nicht ebenbürtig, ist er Vormund der Frau [Ldr. I 45 § 1]. Nach dem Tod des Mannes muss der nächste ebenbürtige Schwertmage der Frau ihr Vormund sein, nicht der Schwertmage des Mannes [Ldr. I 45 § 2].
> 
> Erläuterung:
> Eine Witwe [Begriff: Witwe] ist eine Frau, deren Ehemann gestorben ist. Sie kann einen Vormund [Begriff: Vormund] verklagen, wenn dieser sie aus ihrem Eigentum, Lehen oder Leibzucht verdrängt. Wenn der Vormund auch der Erbe ist, muss er keine Rechenschaft ablegen. Ist der Ehemann nicht ebenbürtig, ist er ihr Vormund. Nach dem Tod des Mannes wird der nächste ebenbürtige Schwertmage ihr Vormund.
> 
> Einordnung:
> Der Sachsenspiegel unterscheidet zwischen verschiedenen Vormündern, je nach den Umständen [Begriff: Rechter (natürlicher) Vormund].

Zitatprüfung: **ok** · Kernbegriffe: Schwertmage, ebenbürtig · 17635 ms

## cq-02: Wer ist Vormund einer Ehefrau?

Erkannte Konzepte: rolle:ehefrau, rolle:vormund  
Belege: Ldr. I 45 § 1 · Ldr. I 42 § 2 · Ldr. I 41 § 1 · Ldr. I 23 § 2 · Ldr. I 45 § 2 · Begriff: Ehefrau (begriff) · Begriff: Vormund (begriff) · Begriff: Ehemann (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Ebenbürtigkeit (begriff)  
Erwartet: lr-i-42, lr-i-45 · Treffer: 1

> Eine Ehefrau ist unter der Vormundschaft ihres Ehemanns. [Begriff: Ehefrau] Der Ehemann ist ihr Vormund, weil er mit ihr in der Gewere sitzt. [Ldr. I 45 § 2]
> 
> Erläuterung:
> Nach dem Sachsenspiegel ist eine [Begriff: Ehefrau] unter der [Begriff: Vormundschaft] ihres [Begriff: Ehemanns] gestellt. Das bedeutet, der Ehemann vertritt die Ehefrau vor Gericht und verwaltet ihr Gut. [Begriff: Vormund] Der Grund dafür ist, dass der Ehemann mit ihr in der [Begriff: Gewere] sitzt. [Ldr. I 45 § 2]
> 
> Einordnung:
> Die [Begriff: Vormundschaft] des Ehemanns über die Ehefrau ist eine wichtige Regelung im Sachsenspiegel. [Ldr. I 45 § 2]

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Mann · 5727 ms

## cq-03: Was darf eine Ehefrau ohne Zustimmung ihres Mannes nicht tun?

Erkannte Konzepte: rolle:mann, rolle:ehefrau  
Belege: Ldr. I 21 § 1 · Ldr. I 25 § 4 · Ldr. I 20 § 1 · Ldr. I 45 § 2 · Ldr. I 31 § 1 · Ldr. I 31 § 2 · Ldr. I 20 § 4 (querverweis von Ldr. I 21) · Begriff: Mann (begriff) · Begriff: Ehefrau (begriff) · Begriff: Frau (begriff) · Begriff: Leibzucht (begriff) · Begriff: Eigen (begriff)  
Erwartet: lr-i-31, lr-i-45 · Treffer: 1

> Eine Ehefrau darf ohne Erlaubnis ihres Mannes nichts von ihrem Gut weggeben, kein Eigen verkaufen und keine Leibzucht auflassen, weil er mit ihr in der Gewere sitzt. [Ldr. I 45 § 2]
> 
> Erläuterung:
> Eine [Ehefrau] [Begriff: Ehefrau] steht unter der [Begriff: Vormundschaft] ihres [Begriff: Mannes] [Begriff: Mann]. Das bedeutet, dass der Mann die Verfügungsgewalt über ihr Gut hat. Eine [Ehefrau] kann weder ihr [Begriff: Gut] weggeben, noch [Begriff: Eigen] verkaufen, noch eine [Begriff: Leibzucht] [Begriff: Leibzucht] auflassen, ohne die Zustimmung ihres Mannes. Die [Begriff: Gewere] [Begriff: Gewere] beschreibt die Herrschafts- und Verfügungsmacht des Mannes über das Frauengut.
> 
> Einordnung:
> Der Sachsenspiegel sieht vor, dass der Mann die Vormundschaft über seine Frau innehat und somit die Verfügungsgewalt über ihr Gut besitzt. [Ldr. I 45 § 2]

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: verkaufen, Leibzucht · 6665 ms

## cq-04: Darf eine unverheiratete Frau ihr Eigen ohne Erlaubnis ihres Vormunds verkaufen?

Erkannte Konzepte: rolle:frau, rolle:unverheiratete-frau, rolle:vormund, begriff:eigen, begriff:verfuegung, rolle:veraeusserer  
Belege: Ldr. I 45 § 2 · Ldr. I 44 § 1 · Ldr. I 45 § 1 · Ldr. I 9 § 1 · Ldr. I 9 § 2 · Ldr. I 9 § 4 · Begriff: Frau (begriff) · Begriff: Unverheiratete Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Eigen (begriff)  
Erwartet: lr-i-45 · Treffer: 1

> Eine unverheiratete Frau kann ihr Eigen ohne Erlaubnis ihres Vormunds verkaufen, es sei denn, der Vormund ist Erbe daran. Ist der Vormund Erbe am Eigen, braucht die unverheiratete Frau für den Verkauf seine Erlaubnis.
> 
> Erläuterung:
> Nach [Ldr. I 45 § 1] kann eine unverheiratete Frau [Begriff: Eigen] verkaufen, ohne die Erlaubnis ihres [Begriff: Vormunds] zu benötigen. Eine Ausnahme von dieser Regel besteht, wenn der [Begriff: Vormund] Erbe an dem [Begriff: Eigen] ist, dann benötigt die unverheiratete Frau dessen Erlaubnis [Ldr. I 45 § 1]. Eine [Begriff: Unverheiratete Frau] ist entweder eine [Begriff: Jungfrau] oder eine [Begriff: Witwe] [Begriff: Frau].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Erbe · 5707 ms

## cq-05: Wann braucht eine unverheiratete Frau doch die Erlaubnis ihres Vormunds, um ihr Eigen zu verkaufen?

Erkannte Konzepte: rolle:frau, rolle:unverheiratete-frau, rolle:vormund, begriff:eigen, begriff:verfuegung, rolle:veraeusserer  
Belege: Ldr. I 45 § 2 · Ldr. I 44 § 1 · Ldr. I 9 § 1 · Ldr. I 45 § 1 · Ldr. I 9 § 2 · Ldr. I 9 § 4 · Begriff: Frau (begriff) · Begriff: Unverheiratete Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Eigen (begriff)  
Erwartet: lr-i-45 · Treffer: 1

> Eine unverheiratete Frau verkauft ihr Eigen ohne Erlaubnis ihres Vormunds, es sei denn, er ist Erbe daran. [Ldr. I 45 § 2] Wenn der Vormund Erbe am Eigen ist, braucht die unverheiratete Frau für den Verkauf seine Erlaubnis. [Ldr. I 45 § 2]
> 
> Erläuterung:
> Eine [Begriff: Unverheiratete Frau] kann grundsätzlich ihr [Begriff: Eigen] verkaufen, ohne die Erlaubnis ihres [Begriff: Vormunds] einzuholen. Eine Ausnahme besteht, wenn der Vormund selbst Erbe an dem Eigen ist. In diesem Fall benötigt die unverheiratete Frau die Erlaubnis ihres Vormunds für den Verkauf. [Begriff: Unverheiratete Frau] umfasst sowohl [Begriff: Jungfrauen] als auch [Begriff: Witwen].
> 
> Einordnung:
> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Erbe · 6123 ms

## cq-06: Was kann eine Jungfrau oder Witwe tun, wenn ihr Vormund sie aus ihrem Gut verdrängt?

Erkannte Konzepte: rolle:maget, rolle:witwe, rolle:vormund  
Belege: Ldr. I 41 § 1 · Ldr. I 44 § 1 · Ldr. I 45 § 2 · Ldr. I 46 § 1 · Ldr. I 45 § 1 · Ldr. I 23 § 2 · Begriff: Jungfrau (Maget) (begriff) · Begriff: Witwe (begriff) · Begriff: Vormund (begriff) · Begriff: Klage (begriff) · Begriff: Eigen (begriff)  
Erwartet: lr-i-41 · Treffer: 1

> Eine Jungfrau oder Witwe kann gegen ihren Vormund klagen, wenn er sie aus ihrem Eigen, Lehen oder ihrer Leibzucht verdrängt [Ldr. I 41 § 1]. Wenn der Vormund nach Ladung zu drei Gerichtstagen nicht erscheint, wird ihm jede Vormundschaft abgesprochen, und der Richter wird Vormund der Frau [Ldr. I 41 § 1]. Der Richter setzt die Frau dann von Gerichts wegen wieder in das Gut ein, aus dem sie verdrängt worden war [Ldr. I 41 § 1].
> 
> Erläuterung:
> Eine [Begriff: Jungfrau (Maget)] ist eine unverheiratete Frau [Begriff: Jungfrau (Maget)], eine [Begriff: Witwe] ist eine Frau, deren Ehemann gestorben ist [Begriff: Witwe]. Wenn ein Vormund eine Jungfrau oder Witwe aus ihrem [Begriff: Eigen] verdrängt, kann diese eine [Begriff: Klage] erheben [Ldr. I 41 § 1]. Ein Vormund ist eine Person, die eine andere vor Gericht vertritt [Begriff: Vormund]. Wenn der Vormund nicht zur Verhandlung erscheint, wird er abgesetzt und der Richter übernimmt die Vormundschaft [Ldr. I 41 § 1].
> 
> Einordnung:
> Der Sachsenspiegel sieht vor, dass eine Frau, die durch ihren Vormund ungerecht behandelt wird, rechtliche Schritte einleiten kann [Ldr. I 41 § 1].

Zitatprüfung: **ok** · Kernbegriffe: klagen · 8443 ms

## cq-07: Was geschieht mit einem Vormund, der nach dreimaliger Ladung nicht vor Gericht erscheint?

Erkannte Konzepte: rolle:vormund, begriff:ladung  
Belege: Ldr. I 41 § 1 · Ldr. I 67 § 2 · Ldr. I 63 § 5 · Ldr. I 44 § 1 · Ldr. I 42 § 1 · Ldr. I 46 § 1 · Begriff: Vormund (begriff) · Begriff: Ladung vor Gericht (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Klage (begriff) · Begriff: Eigen (begriff) · Begriff: Lehen (begriff) · Begriff: Leibzucht (begriff) · Begriff: Witwe (begriff)  
Erwartet: lr-i-41 · Treffer: 1

> Ein Vormund, der nach Ladung zu drei Gerichtstagen nicht erscheint, wird verfestet. [Ldr. I 67 § 2]
> 
> Erläuterung:
> Wenn ein Vormund nach einer Ladung zu drei Gerichtstagen nicht erscheint, wird er „verfestet“. [Ldr. I 67 § 2] Eine [Ladung vor Gericht] ist eine Aufforderung, zu einem Gerichtstermin zu erscheinen [Begriff: Ladung vor Gericht]. Die Ladung erfolgt, um den Beklagten vor Gericht zu bringen, damit er sich zur [Klage] äußern kann [Begriff: Klage].

Zitatprüfung: **ok** · Kernbegriffe: – · 4427 ms

## cq-08: Wann wird der Richter selbst Vormund einer Frau?

Erkannte Konzepte: rolle:frau, rolle:vormund, rolle:richter  
Belege: Ldr. I 41 § 1 · Ldr. I 43 § 1 · Ldr. I 47 § 2 · Ldr. I 44 § 1 · Ldr. I 47 § 1 · Ldr. I 23 § 2 · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Richter (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Klage (begriff) · Begriff: Eigen (begriff) · Begriff: Lehen (begriff)  
Erwartet: lr-i-41 · Treffer: 1

> Der Richter wird in verschiedenen Situationen Vormund einer Frau. Wenn eine Jungfrau oder Witwe ihren Vormund verklagt und dieser nicht zu Gericht erscheint, wird der Richter Vormund der Frau [Ldr. I 41 § 1]. Ebenso kann der Richter bei einer Notklage, die nicht zum Kampf führt, oder bei jeder handhaften Tat Vormund der Frau sein, wenn sie ihren rechten Vormund nicht zur Hand haben [Ldr. I 43 § 1].
> 
> Erläuterung:
> Eine [Frau] ist eine weibliche Rechtsgenossin, die nach dem Sachsenspiegel an einen [Vormund] gebunden ist [Begriff: Frau]. Ein [Vormund] ist eine Person, die eine andere, beispielsweise eine Frau oder ein Kind, vor Gericht vertritt und deren Gut verwaltet [Begriff: Vormund]. Wenn eine [Klage] erhoben wird, also ein Anspruch oder Vorwurf vor Gericht vorgebracht wird [Begriff: Klage], kann der [Richter] als Vorsitzender des Gerichts einen Vormund bestellen [Begriff: Richter]. Eine [Jungfrau (Maget)] ist eine unverheiratete Frau [Begriff: Jungfrau (Maget)]. Eine [Witwe] ist eine Frau, deren Mann verstorben ist. Eine [Notklage] ist eine Klage, die nicht zu einem Kampf führt. Eine [handhafte Tat] ist eine Tat, die eine Handlung erfordert.
> 
> Einordnung:
> Der Richter übernimmt die Vormundschaft, wenn der bisherige Vormund seine Pflichten verletzt oder nicht zur Verfügung steht [Ldr. I 41 § 1, Ldr. I 43 § 1].

Zitatprüfung: **ok** · Kernbegriffe: – · 9267 ms

## cq-09: Wann darf oder muss der Richter einer Frau einen Vormund geben?

Erkannte Konzepte: rolle:frau, rolle:vormund, rolle:richter  
Belege: Ldr. I 43 § 1 · Ldr. I 44 § 1 · Ldr. I 41 § 1 · Ldr. I 47 § 2 · Ldr. I 47 § 1 · Ldr. I 46 § 1 · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Richter (begriff) · Begriff: Notklage (begriff) · Begriff: Handhafte Tat (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Schwertmage (begriff) · Begriff: Gerichtlicher Zweikampf (begriff)  
Erwartet: lr-i-43, lr-i-44 · Treffer: 1

> Der Richter muss einer Frau einen Vormund geben, wenn sie in jeder Klage Vormünder haben müssen, weil man sie dessen, was sie vor Gericht sagen oder tun, nicht überführen kann. [Ldr. I 46 § 1]
> 
> Erläuterung:
> Gemäß [Ldr. I 46 § 1] müssen [Begriff: Frauen] in jeder [Begriff: Klage] Vormünder haben. Dies gilt sowohl für [Begriff: Jungfrauen] als auch für [Begriff: Frauen]. Der Grund dafür ist, dass man sie dessen, was sie vor Gericht sagen oder tun, nicht überführen kann. [Begriff: Frauen] sind also nach dem [Begriff: Sachsenspiegel] an einen [Begriff: Vormund] gebunden.
> 
> Einordnung:
> [Begriff: Frauen] benötigen in jeder [Begriff: Klage] einen [Begriff: Vormund], da sie nicht selbst vor Gericht handeln können. [Ldr. I 46 § 1]

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: – · 6027 ms

## cq-10: Wer kann Vormund einer Frau sein, wenn die Klage zum Zweikampf führt?

Erkannte Konzepte: rolle:frau, rolle:vormund, begriff:klage, rolle:klaeger  
Belege: Ldr. I 43 § 1 · Ldr. I 42 § 2 · Ldr. I 42 § 1 · Ldr. I 41 § 1 · Ldr. I 46 § 1 · Ldr. I 44 § 1 · Ldr. I 47 § 1 (querverweis von Ldr. I 43) · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Klage (begriff) · Begriff: Kläger (begriff)  
Erwartet: lr-i-43 · Treffer: 1

> Wenn eine Klage zum Zweikampf führt, darf jeder ebenbürtige Schwertmage der Frau ihr Vormund sein. [Ldr. I 43 § 1]
> 
> Erläuterung: Bei einer Klage, die zum Kampf führt, kann jeder Schwertmage, der der Frau ebenbürtig ist, ihr Vormund sein. Ein [Begriff: Schwertmage] ist eine Person, die im Kampf geschult ist. Die [Begriff: Klage] ist das Vorbringen eines Anspruchs oder Vorwurfs vor Gericht.
> 
> Einordnung: Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Schwertmage · 4314 ms

## cq-11: Müssen Frauen vor Gericht einen Vormund haben?

Erkannte Konzepte: rolle:frau, rolle:vormund  
Belege: Ldr. I 46 § 1 · Ldr. I 47 § 1 · Ldr. I 41 § 1 · Ldr. I 43 § 1 · Ldr. I 44 § 1 · Ldr. I 47 § 2 · Ldr. I 45 § 2 (gleiche Rolle) · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Klage (begriff)  
Erwartet: lr-i-46 · Treffer: 1

> Ja, Frauen müssen in jeder Klage einen Vormund haben. Dies liegt daran, dass man sie dessen, was sie vor Gericht sagen oder tun, nicht überführen kann.
> 
> Erläuterung:
> Gemäß [Ldr. I 46 § 1] müssen sowohl Jungfrauen als auch Frauen in jeder [Begriff: Klage] einen [Begriff: Vormund] haben. Der [Begriff: Vormund] vertritt die Frau vor Gericht, da sie selbst nicht als glaubwürdig angesehen wird. [Begriff: Frauen] sind [Begriff: weibliche Rechtsgenossin]; sie sind vor Gericht an einen [Begriff: Vormund] gebunden [Begriff: Frau].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: jeder Klage · 4536 ms

## cq-12: Wer leistet den Eid, wenn eine Frau vor Gericht schwören muss?

Erkannte Konzepte: rolle:frau, begriff:eid  
Belege: Ldr. I 47 § 1 · Ldr. I 6 § 3 · Ldr. I 13 § 1 · Ldr. I 20 § 9 · Ldr. I 20 § 6 · Ldr. I 47 § 2 · Ldr. I 43 § 1 (querverweis von Ldr. I 47) · Ldr. I 7 § 1 (querverweis von Ldr. I 6) · Begriff: Frau (begriff) · Begriff: Eid (begriff) · Begriff: Vormund (begriff) · Begriff: Rechter (natürlicher) Vormund (begriff) · Begriff: Gewähr (Gewährschaft) (begriff)  
Erwartet: lr-i-47 · Treffer: 1

> Wenn eine Frau vor Gericht schwören muss, leistet sie den Eid selbst und nicht ihr Vormund. Der rechte Vormund soll für sie Gewähr geloben, empfangen und leisten.
> 
> Erläuterung:
> Gemäß [Ldr. I 47 § 1] muss eine Frau, wenn sie einen Eid leisten muss, diesen selbst ablegen. Der [Begriff: Vormund] leistet den Eid also nicht an ihrer Stelle. Der [Begriff: Rechter (natürlicher) Vormund] ist für die Frau verantwortlich und muss die [Begriff: Gewähr (Gewährschaft)] geloben, empfangen und leisten.
> 
> Einordnung:
> Der Sachsenspiegel regelt, dass Frauen selbst für ihre Eide verantwortlich sind, während ihr [Begriff: Rechter (natürlicher) Vormund] für die Rechtmäßigkeit ihrer Handlungen einsteht.

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: selbst · 5351 ms

## cq-13: Wie lange dauert die Vormundschaft eines vom Gericht bestellten Vormunds?

Erkannte Konzepte: rolle:vormund, rolle:gerichtlicher-vormund, begriff:vormundschaft  
Belege: Ldr. I 47 § 2 · Ldr. I 44 § 1 · Ldr. I 47 § 1 · Ldr. I 43 § 1 · Ldr. I 41 § 1 · Ldr. I 23 § 2 · Begriff: Vormund (begriff) · Begriff: Vom Gericht bestellter Vormund (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Frau (begriff) · Begriff: Gewähr (Gewährschaft) (begriff) · Begriff: Richter (begriff)  
Erwartet: lr-i-47 · Treffer: 1

> Die Vormundschaft des vom Gericht bestellten Vormunds dauert nicht länger als die Gerichtssitzung. Zu jedem Gerichtstag darf der Richter einen eigenen Vormund bestellen.
> 
> Erläuterung:
> Nach [Ldr. I 47 § 2] dauert die Vormundschaft des vom Gericht bestellten Vormunds nicht länger als die Gerichtssitzung. Der Richter kann zu jedem Gerichtstag einen neuen Vormund bestellen [Ldr. I 47 § 2]. Ein [Begriff: Richter] kann also Vormünder bestellen [Begriff: Richter].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Gericht · 4217 ms

## cq-14: Wer muss für eine Frau die Gewähr geloben und leisten?

Erkannte Konzepte: rolle:frau, begriff:gewaehrschaft  
Belege: Ldr. I 47 § 1 · Ldr. I 47 § 2 · Ldr. II 15 § 1 · Ldr. I 9 § 1 · Ldr. I 21 § 1 · Ldr. I 9 § 5 · Ldr. I 43 § 1 (querverweis von Ldr. I 47) · Begriff: Frau (begriff) · Begriff: Gewähr (Gewährschaft) (begriff) · Begriff: Eid (begriff) · Begriff: Vormund (begriff) · Begriff: Rechter (natürlicher) Vormund (begriff) · Begriff: Vom Gericht bestellter Vormund (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Richter (begriff)  
Erwartet: lr-i-47 · Treffer: 1

> Die Frau muss den Eid selbst leisten und nicht ihr Vormund. Der rechte Vormund soll für die Frau Gewähr geloben, empfangen und leisten. [Ldr. I 47 § 1]
> 
> Erläuterung:
> Wenn eine Frau einen Eid ablegen muss, ist sie selbst dafür verantwortlich, diesen zu leisten. Der [Begriff: rechte Vormund], also der natürliche Vormund, übernimmt die Verantwortung, die Gewähr zu geloben, zu empfangen und zu leisten. Ein [Begriff: rechter Vormund] kann beispielsweise der Ehemann oder ein ebenbürtiger [Begriff: Schwertmage] sein. [Ldr. I 47 § 1] beschreibt die Pflichten des Vormunds im Zusammenhang mit dem Eid der Frau.

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Vormund · 5076 ms

## cq-15: Ab welchem Alter ist ein Mann mündig?

Erkannte Konzepte: rolle:mann, begriff:muendigkeit  
Belege: Ldr. I 42 § 1 · Ldr. I 25 § 2 · Ldr. I 23 § 1 · Ldr. I 42 § 2 · Ldr. I 2 § 1 · Ldr. I 23 § 2 · Begriff: Mann (begriff) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Klage (begriff) · Begriff: Buße und Wergeld (begriff)  
Erwartet: lr-i-42 · Treffer: 1

> Ein Mann ist mit über einundzwanzig Jahren zu seinen Tagen gekommen. Mit über sechzig Jahren ist er über seine Tage hinaus. Ist das Alter unbekannt, gilt ein Mann als mündig, wenn er Haare am Bart, an der Scham und unter jedem Arm hat.
> 
> Erläuterung:
> Ein [Begriff: Mann] [Ldr. I 42 § 1] wird mit über einundzwanzig Jahren als zu seinen Tagen gekommen betrachtet. Wenn das Alter eines Mannes unbekannt ist, wird er als mündig angesehen, wenn er bestimmte körperliche Merkmale aufweist, nämlich Haare am Bart, an der Scham und unter jedem Arm [Ldr. I 42 § 1]. Ein [Begriff: Mann], der zu seinen Tagen gekommen ist, kann sich selbst vertreten und benötigt keinen [Begriff: Vormund] [Ldr. I 42 § 1].
> 
> Einordnung:
> Ein [Begriff: Mann], der zu seinen Tagen gekommen ist, muss dreimal im Jahr das [Begriff: Gericht] besuchen [Ldr. I 2 § 1].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: einundzwanzig · 6179 ms

## cq-16: Verliert ein alter Mann Buße oder Wergeld, wenn er einen Vormund nimmt?

Erkannte Konzepte: rolle:mann, rolle:vormund, begriff:muendigkeit, begriff:busse-wergeld  
Belege: Ldr. I 42 § 1 · Ldr. I 23 § 2 · Ldr. I 42 § 2 · Ldr. I 41 § 1 · Begriff: Mann (begriff) · Begriff: Vormund (begriff) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Buße und Wergeld (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Klage (begriff)  
Erwartet: lr-i-42 · Treffer: 1

> Ein Mann verliert weder seine Buße noch sein Wergeld, wenn er einen Vormund nimmt. [Ldr. I 42 § 1]
> 
> Erläuterung: Ein Mann, der über sechzig Jahre alt ist, darf einen Vormund haben, wenn er will, ohne dass dies seine Buße oder sein Wergeld mindert. [Ldr. I 42 § 1] Ein [Begriff: Vormund] ist eine Person, die eine andere Person, beispielsweise eine Frau oder ein Kind, vor Gericht vertritt und deren Gut verwaltet. [Begriff: Vormund] Ein [Begriff: Mann] ist ein männlicher Rechtsgenosse. [Begriff: Mann]
> 
> Einordnung: Der Sachsenspiegel regelt, dass ein Mann auch im höheren Alter einen Vormund haben darf. [Ldr. I 42 § 1]

Zitatprüfung: **ok** · Kernbegriffe: sechzig · 5462 ms

## cq-17: Woran erkennt man, ob jemand mündig ist, wenn sein Alter unbekannt ist?

Erkannte Konzepte: begriff:muendigkeit  
Belege: Ldr. I 42 § 1 · Ldr. I 23 § 1 · Ldr. I 25 § 2 · Ldr. I 23 § 2 · Ldr. I 42 § 2 · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Mann (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Klage (begriff) · Begriff: Buße und Wergeld (begriff) · Begriff: Schwertmage (begriff)  
Erwartet: lr-i-42 · Treffer: 1

> Wenn das Alter einer Person unbekannt ist, gilt sie als mündig, wenn sie Haare am Bart, an der Scham und unter jedem Arm hat. [Ldr. I 42 § 1]
> 
> Erläuterung:
> Die Mündigkeit [Begriff: Mündigkeit (zu seinen Tagen kommen)] ist ein Zustand, in dem ein Mann [Begriff: Mann] selbst vor Gericht handeln kann. Wenn das Alter einer Person nicht bekannt ist, wird anhand bestimmter körperlicher Merkmale festgestellt, ob sie mündig ist. Diese Merkmale sind das Vorhandensein von Haaren an bestimmten Körperstellen.
> 
> Einordnung:
> Die Feststellung der Mündigkeit ist wichtig, da sie bestimmt, ob eine Person einen [Begriff: Vormundschaft] benötigt oder nicht. [Ldr. I 42 § 1]

Zitatprüfung: **ok** · Kernbegriffe: Haare · 5120 ms

## cq-18: Wer hat die Gewere am Gut der Ehefrau?

Erkannte Konzepte: rolle:ehefrau, begriff:gewere  
Belege: Ldr. I 31 § 1 · Ldr. I 45 § 2 · Ldr. I 20 § 4 · Ldr. I 31 § 2 · Ldr. I 20 § 6 · Ldr. I 20 § 7 · Ldr. I 45 § 1 (querverweis von Ldr. I 31) · Begriff: Ehefrau (begriff) · Begriff: Gewere (begriff) · Begriff: Ehemann (begriff) · Begriff: Fahrende Habe (begriff) · Begriff: Gerade (begriff)  
Erwartet: lr-i-31 · Treffer: 1

> Der Mann hat die Gewere am Gut der Ehefrau. [Ldr. I 45 § 2] besagt, dass eine Ehefrau ohne Erlaubnis ihres Mannes nichts von ihrem Gut weggeben kann, weil er mit ihr in der Gewere sitzt. Auch [Ldr. I 31 § 2] besagt, dass der Mann das ganze Gut der Frau zu rechter Vormundschaft in seine Gewere nimmt.
> 
> Erläuterung:
> Die Gewere [Begriff: Gewere] bezeichnet die rechtlich geschützte tatsächliche Herrschaft über ein Gut [Begriff: Gut]. Nach dem Sachsenspiegel [Begriff: Ehemann] ist der Mann der [Begriff: Ehefrau] ebenbürtig und hat die Gewere an ihrem Gut. Das bedeutet, er hat die Verfügungsgewalt über ihr Gut, solange sie verheiratet sind. Die Frau kann ohne seinen Willen keine Entscheidungen über ihr Gut treffen [Ldr. I 45 § 2].
> 
> Einordnung:
> Die Gewere des Mannes über das Frauengut ist ein zentraler Aspekt des ehelichen Güterrechts im Sachsenspiegel [Ldr. I 31 § 2].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Mann, Vormundschaft · 6781 ms

## cq-19: Was vererbt eine Frau, die vor ihrem Mann stirbt?

Erkannte Konzepte: rolle:mann, rolle:frau, rolle:ehemann, rolle:ehefrau  
Belege: Ldr. I 31 § 1 · Ldr. I 27 § 1 · Ldr. I 20 § 7 · Ldr. I 11 § 1 · Ldr. I 31 § 2 · Ldr. I 45 § 1 · Ldr. I 45 § 2 (querverweis von Ldr. I 31) · Begriff: Mann (begriff) · Begriff: Frau (begriff) · Begriff: Ehemann (begriff) · Begriff: Ehefrau (begriff) · Begriff: Gewere (begriff)  
Erwartet: lr-i-20, lr-i-31 · Treffer: 1

> Eine Frau, die vor ihrem Mann stirbt, vererbt ihre Gerade an ihre nächste Nichte, die ihr von weiblicher Seite verwandt ist, und das Erbe an den nächsten Verwandten, sei es Frau oder Mann. [Ldr. I 27 § 1] Außerdem vererbt sie keine fahrende Habe, sondern nur Gerade und Eigen, wenn sie solches hat, an ihre Nächsten. [Ldr. I 31 § 1]
> 
> Erläuterung:
> Wenn eine Frau vor ihrem Mann stirbt, gibt sie ihre „Gerade“ an ihre nächste weibliche Verwandte weiter und ihr „Erbe“ an einen Verwandten, unabhängig vom Geschlecht. [Ldr. I 27 § 1] Zusätzlich vererbt sie nicht ihre „fahrende Habe“, sondern nur „Gerade“ und „Eigen“, falls vorhanden, an ihre nächsten Verwandten. [Ldr. I 31 § 1] [Begriff: Gerade] bezeichnet einen Teil des Erbes, der an weibliche Verwandte geht, während [Begriff: Erbe] an Verwandte aller Geschlechter verteilt wird. [Begriff: Eigen] bezeichnet das Vermögen, das eine Frau vor der Heirat hatte.
> 
> Einordnung:
> Die Erbfolge einer Frau wird durch ihre Verwandtschaft und den Besitz von „Gerade“ und „Eigen“ bestimmt. [Ldr. I 27 § 1] [Ldr. I 31 § 1]

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Gerade · 8059 ms

## cq-20: In welches Recht fällt eine Witwe nach dem Tod ihres Mannes zurück?

Erkannte Konzepte: rolle:mann, rolle:witwe  
Belege: Ldr. I 45 § 1 · Ldr. I 20 § 3 · Ldr. I 20 § 2 · Ldr. I 27 § 1 · Ldr. I 25 § 4 · Ldr. I 20 § 7 · Ldr. I 31 § 2 (querverweis von Ldr. I 45) · Ldr. I 43 § 1 (querverweis von Ldr. I 45) · Begriff: Mann (begriff) · Begriff: Witwe (begriff) · Begriff: Ehemann (begriff) · Begriff: Ehefrau (begriff)  
Erwartet: lr-i-45 · Treffer: 1

> Eine Witwe fällt nach dem Tod ihres Mannes in das Recht ihrer Geburt zurück. [Ldr. I 45 § 1] besagt, dass die Frau, sobald ihr Mann stirbt, von seinem Recht frei ist und das Recht ihrer Geburt behält.
> 
> Erläuterung:
> Nach dem Tod des Ehemanns tritt die [Begriff: Witwe] in das Recht ihrer Geburt ein. Das bedeutet, sie erhält die Rechte und den Status, die sie vor der Heirat besessen hat. Der [Begriff: Ehemann] war ihr Vormund, aber nach seinem Tod ist sie von dieser Vormundschaft befreit. [Ldr. I 45 § 1] stellt außerdem fest, dass der nächste ebenbürtige [Schwertmage] der Frau ihr Vormund sein muss, nicht der ihres Mannes.

Zitatprüfung: **ok** · Kernbegriffe: Geburt · 5388 ms

## cq-21: Welche Gerichte müssen die Pfleghaften besuchen?

Erkannte Konzepte: rolle:pfleghafter  
Belege: Ldr. I 2 § 3 · Ldr. I 2 § 1 · Ldr. I 2 § 2 · Ldr. I 2 § 4 · Ldr. III 45 § 4 · Lnr. 79 § 1 · Begriff: Pfleghafter (begriff) · Begriff: Gerichtspflicht (Dingpflicht) (begriff) · Begriff: Eigen (begriff) · Begriff: Fronbote (begriff) · Begriff: Christ (jeder christliche Mann) (begriff) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Schöffenbarfreier (begriff) · Begriff: Stände der Freien (begriff)  
Erwartet: lr-i-2 · Treffer: 1

> Die Pfleghaften müssen das Sendgericht des Bischofs sowie das Ding des Grafen besuchen.
> 
> Erläuterung:
> Die Pfleghaften sind eine der drei Gruppen der freien Personen [Begriff: Stände der Freien]. Sie besuchen das Sendgericht der Dompropste [Ldr. I 2 § 2] und sind verpflichtet, das Ding des Grafen alle achtzehn Wochen unter Königsbann zu besuchen [Ldr. I 2 § 3]. Ein [Begriff: Pfleghafter] ist ein freier Mann mit Eigen, der zu Abgaben verpflichtet ist [Begriff: Pfleghafter].
> 
> Einordnung:
> Die Gerichtspflicht der Pfleghaften ist eine Verpflichtung, die sie als freie Personen haben [Begriff: Gerichtspflicht (Dingpflicht)].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: – · 5028 ms

## cq-22: Was muss der Bauermeister im Gericht anzeigen?

Erkannte Konzepte: rolle:bauermeister, begriff:ruege  
Belege: Ldr. I 2 § 4 · Ldr. I 13 § 2 · Ldr. I 2 § 1 · Ldr. I 2 § 2 · Ldr. I 2 § 3 · Ldr. III 86 § 1 · Begriff: Bauermeister (begriff) · Begriff: Rüge (Anzeige von Vergehen) (begriff) · Begriff: Landsasse (begriff) · Begriff: Gerichtspflicht (Dingpflicht) (begriff) · Begriff: Ungericht (Straftat) (begriff) · Begriff: Kind / Minderjähriger (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Eid (begriff)  
Erwartet: lr-i-2 · Treffer: 1

> Der Bauermeister muss im Gografending und in jedem Vogtding das Gerüfte, blutende Wunden, gezückte Schwerter zum Schaden eines anderen, das Ausbleiben dingpflichtiger Personen und jedes Ungericht an Leib oder Hand anzeigen. [Ldr. I 2 § 4]
> 
> Erläuterung: Der Bauermeister [Begriff: Bauermeister] ist verpflichtet, bestimmte Vorfälle im Gericht anzuzeigen. Dazu gehören Verletzungen, die durch Waffen verursacht wurden, das Fehlen von Personen, die zur Gerichtspflicht [Begriff: Gerichtspflicht (Dingpflicht)] verpflichtet sind, und [Begriff: Ungericht (Straftat)]. Diese Anzeige, auch [Begriff: Rüge (Anzeige von Vergehen)] genannt, muss sowohl im Gografending als auch in jedem Vogtding erfolgen.
> 
> Einordnung: Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ok** · Kernbegriffe: Wunde · 5306 ms

## cq-23: Wer hat den ersten Heerschild?

Erkannte Konzepte: begriff:heerschild  
Belege: Ldr. I 3 § 2 · Ldr. I 25 § 4 · Ldr. I 27 § 2 · Ldr. I 25 § 3 · Ldr. I 3 § 1 · Begriff: Heerschild (begriff) · Begriff: König (begriff) · Begriff: Geistliche (Bischöfe, Äbte, Äbtissinnen) (begriff) · Begriff: Laienfürst (begriff) · Begriff: Freier Herr (begriff) · Begriff: Schöffenbarfreier (begriff) · Begriff: Ehefrau (begriff) · Begriff: Ehemann (begriff)  
Erwartet: lr-i-3 · Treffer: 1

> Der König hat den ersten Heerschild.
> 
> Erläuterung:
> Der König hat laut [Ldr. I 3 § 2] den ersten Heerschild. Der Heerschild ist eine Rangstufe in der lehnrechtlichen Ordnung [Begriff: Heerschild].
> 
> Einordnung:
> Der König steht an der Spitze der lehnrechtlichen Ordnung [Begriff: König].

Zitatprüfung: **ok** · Kernbegriffe: König · 3104 ms

## cq-24: Wem hat Gott das weltliche Schwert gegeben?

Erkannte Konzepte: –  
Belege: Ldr. I 1 § 1 · Ldr. III 63 § 1 · Ldr. III 44 § 1 · Lnr. 67 § 1 · Ldr. I 2 § 4 · Begriff: Papst (begriff) · Begriff: Zwei-Schwerter-Lehre (begriff) · Begriff: Kaiser (begriff) · Begriff: Geistliche (Bischöfe, Äbte, Äbtissinnen) (begriff)  
Erwartet: lr-i-1 · Treffer: 1

> Gott hat dem Kaiser das weltliche Schwert gegeben. [Ldr. I 1 § 1]
> 
> Erläuterung:
> Die Zwei-Schwerter-Lehre besagt, dass Gott zwei Schwerter auf Erden hinterlassen hat, um die Christenheit zu schützen. Dem Papst ist das geistliche Schwert gegeben, dem Kaiser das weltliche Schwert. [Ldr. I 1 § 1] Der Kaiser ist also der weltliche Herrscher. [Begriff: Kaiser]
> 
> Einordnung:
> Die Zwei-Schwerter-Lehre beschreibt die Verteilung der Gewalt zwischen dem Papst und dem Kaiser. [Begriff: Zwei-Schwerter-Lehre]

Zitatprüfung: **ok** · Kernbegriffe: Kaiser · 4294 ms

## cq-25: Wer erbt zuerst, wenn mehrere Verwandte vorhanden sind?

Erkannte Konzepte: –  
Belege: Ldr. I 9 § 2 · Ldr. I 27 § 1 · Ldr. I 27 § 2 · Ldr. I 17 § 1 · Ldr. III 76 § 1 · Ldr. I 4 § 1 · Begriff: Veräußerer (Verkäufer) (begriff) · Begriff: Erbe (begriff) · Begriff: Auflassung (begriff) · Begriff: Lehen (begriff)  
Erwartet: lr-i-3 · Treffer: 1

> Wenn ein Mann ohne Kind stirbt, nimmt sein Vater zuerst sein Erbe, und wenn der Vater nicht mehr lebt, nimmt die Mutter das Erbe mit besserem Recht als der Bruder des Verstorbenen. Das Erbe von Vater und Mutter, Schwester und Bruder nimmt der Sohn und nicht die Tochter, es sei denn, es ist kein Sohn da, dann nimmt es die Tochter. Kinder des Sohnes und der Tochter nehmen das Erbe vor Vater und Mutter, Bruder und Schwester des Verstorbenen, solange ein ebenbürtiger Sohn da ist. Wer einem anderen nicht ebenbürtig ist, kann dessen Erbe nicht nehmen.
> 
> Erläuterung:
> Wenn ein Mann stirbt, der keine Kinder hinterlässt, gibt es eine bestimmte Rangfolge, wer sein Erbe erhält. Zuerst hat der Vater Anspruch auf das Erbe. Wenn der Vater bereits verstorben ist, erbt die Mutter das Erbe, wobei sie einen besseren Anspruch als der Bruder des Verstorbenen hat. Söhne haben einen Vorrang vor Töchtern bei der Erbfolge, aber wenn keine Söhne vorhanden sind, erben die Töchter. Kinder des Sohnes oder der Tochter erben vor Vater und Mutter, solange ein ebenbürtiger Sohn vorhanden ist. Nur Personen, die ebenbürtig sind, können das Erbe übernehmen. [Ldr. I 17 § 1]
> 
> Einordnung:
> Die Erbfolge richtet sich nach der Verwandtschaft und dem Geschlecht, wobei die Rangfolge der Verwandten und die Geschlechterhierarchie eine wichtige Rolle spielen. [Ldr. I 17 § 1]

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Erbe · 7337 ms

## cq-26: Welche Regeln gelten für Frauen (einschließlich Ehefrauen, Witwen und Jungfrauen)?

Erkannte Konzepte: rolle:frau, rolle:ehefrau, rolle:maget, rolle:witwe  
Belege: Ldr. I 45 § 2 · Ldr. I 45 § 1 · Ldr. I 41 § 1 · Ldr. I 44 § 1 · Ldr. I 46 § 1 · Ldr. I 20 § 4 · Begriff: Frau (begriff) · Begriff: Ehefrau (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Witwe (begriff) · Begriff: Verfügung über Gut (begriff) · Begriff: Gewere (begriff) · Begriff: Eigen (begriff)  
Erwartet: lr-i-5, lr-i-11, lr-i-17, lr-i-20, lr-i-21, lr-i-22, lr-i-24, lr-i-25, lr-i-27, lr-i-31, lr-i-41, lr-i-45, lr-i-46, lr-i-47 · Treffer: 0.2857142857142857

> Frauen, einschließlich Ehefrauen, Witwen und Jungfrauen, benötigen in jeder Klage einen Vormund, da man sie dessen, was sie vor Gericht sagen oder tun, nicht überführen kann [Ldr. I 45 § 2, Ldr. I 46 § 1]. Eine Ehefrau kann ohne Erlaubnis ihres Mannes nichts von ihrem Gut weggeben, kein Eigen verkaufen und keine Leibzucht auflassen, da er mit ihr in der Gewere sitzt [Ldr. I 45 § 2].
> 
> Erläuterung:
> Eine [Frau] [Begriff: Frau] benötigt einen Vormund, um vor Gericht klagen zu können [Ldr. I 46 § 1]. Eine [Ehefrau] [Begriff: Ehefrau] ist während der Ehe unter der Vormundschaft ihres Mannes und kann ohne dessen Erlaubnis keine Verfügung über ihr [Eigen] [Begriff: Eigen] treffen [Ldr. I 45 § 2]. Eine [Witwe] [Begriff: Witwe] fällt nach dem Tod ihres Mannes in das Recht ihrer Geburt zurück und benötigt dann einen Vormund, der ihr nächster ebenbürtiger [Schwertmage] [Begriff: Schwertmage] sein muss [Ldr. I 45 § 1]. Eine [Jungfrau] [Begriff: Jungfrau] verkauft ihr Eigen ohne Erlaubnis ihres Vormunds, es sei denn, er ist Erbe daran [Ldr. I 45 § 2].
> 
> Einordnung:
> Die Regeln für Frauen sind eng miteinander verbunden, da sie alle unter die Vormundschaft fallen, wobei sich die Vormundschaft nach dem Familienstand der Frau ändert [Ldr. I 45 § 1].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Vormund · 7018 ms

## cq-27: Welche Artikel verweisen auf Ldr. I 45?

Erkannte Konzepte: –  
Belege: Wissen: Aufbau: Landrecht und Lehnrecht (wissen) · Wissen: Kirchliche Kritik (wissen) · Ldr. III 44 § 3 · Ldr. II 46 § 1 · Lnr. 40 § 1 · Ldr. I 25 § 4  
Erwartet: lr-i-23, lr-i-31, lr-i-41, lr-i-42 · Treffer: 0

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ablehnung** · Kernbegriffe: – · 1099 ms

## cq-28: Darf eine Witwe wieder heiraten?

Erkannte Konzepte: rolle:witwe  
Belege: Ldr. I 41 § 1 · Ldr. I 31 § 2 · Ldr. I 20 § 2 · Ldr. I 45 § 1 · Ldr. I 20 § 3 · Begriff: Witwe (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Vormund (begriff) · Begriff: Klage (begriff) · Begriff: Eigen (begriff) · Begriff: Lehen (begriff) · Begriff: Leibzucht (begriff) · Begriff: Balemünden (Absetzung des Vormunds) (begriff)  
Erwartet: (keine Aussage) · Treffer: –

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ablehnung** · Kernbegriffe: – · 1441 ms

## cq-29: Welche Strafe steht auf Diebstahl?

Erkannte Konzepte: –  
Belege: Ldr. II 13 § 1 · Ldr. I 6 § 2 · Ldr. I 39 § 1 · Ldr. II 13 § 6 · Ldr. II 13 § 3 · Ldr. III 22 § 2 · Ldr. I 7 § 1 (querverweis von Ldr. I 6) · Ldr. I 4 § 1 (querverweis von Ldr. I 6) · Begriff: Erbe (begriff) · Begriff: Nachlassschulden (Erbenhaftung) (begriff) · Begriff: Fahrende Habe (begriff) · Begriff: Bürgschaft und Gelöbnis (begriff) · Begriff: Zeugenbeweis (Gerichtszeugnis) (begriff)  
Erwartet: lr-ii-13 · Treffer: 1

> Der Dieb soll gehängt werden. Wenn aber im Dorf bei Tag ein Diebstahl geschieht, der weniger als drei Schillinge wert ist, so darf der Bürgermeister ihn am selben Tag richten, an Haut und Haar, oder mit drei Schillingen ablösen lassen. [Ldr. II 13 § 1]
> 
> Erläuterung:
> Der Dieb wird mit dem Tod bestraft. Bei Diebstählen geringeren Wertes kann der Bürgermeister eine andere Strafe verhängen oder eine Ablösesumme von drei Schillingen akzeptieren. [Ldr. II 13 § 1] Dabei wird der Täter nicht ehrlos und rechtlos. [Ldr. II 13 § 1]

Zitatprüfung: **ok** · Kernbegriffe: hängen · 4311 ms

## cq-30: Was darf ein Mann seiner Frau als Morgengabe geben?

Erkannte Konzepte: rolle:mann, rolle:frau, rolle:ehemann, rolle:ehefrau, begriff:morgengabe  
Belege: Ldr. I 20 § 8 · Ldr. I 20 § 1 · Ldr. I 20 § 9 · Ldr. I 20 § 4 · Ldr. I 20 § 6 · Ldr. I 24 § 1 · Ldr. I 21 § 1 (querverweis von Ldr. I 20) · Ldr. I 22 § 4 (querverweis von Ldr. I 20) · Ldr. I 24 § 4 (querverweis von Ldr. I 20) · Begriff: Mann (begriff) · Begriff: Frau (begriff) · Begriff: Ehemann (begriff) · Begriff: Ehefrau (begriff) · Begriff: Morgengabe (begriff) · Begriff: Mann von ritterlicher Art (begriff)  
Erwartet: lr-i-20 · Treffer: 1

> Ein Mann von ritterlicher Art darf seiner Frau am Morgen, wenn er mit ihr vor dem Essen zu Tisch geht, ohne Erlaubnis der Erben einen Knecht oder eine Magd, die noch unmündig sind, sowie Zäune, Gebäude und Weidevieh als Morgengabe geben. [Ldr. I 20 § 1] Wer nicht von ritterlicher Art ist, kann seiner Frau als Morgengabe nur das beste Pferd oder Stück Vieh geben, das er hat. [Ldr. I 20 § 8]
> 
> Erläuterung: Ein [Begriff: Mann von ritterlicher Art] darf seiner [Begriff: Ehefrau] umfangreichere Güter als [Begriff: Morgengabe] geben als ein Mann, der nicht von ritterlicher Art ist. Ein Mann von ritterlicher Art darf seiner Frau einen Knecht oder eine Magd geben, die noch unmündig sind, sowie Zäune, Gebäude und Weidevieh. Ein Mann, der nicht von ritterlicher Art ist, darf seiner Frau nur das beste Pferd oder Stück Vieh geben. [Begriff: Frauen] sind im Sachsenspiegel an einen [Begriff: Ehemann] gebunden.
> 
> Einordnung: Ein [Begriff: Mann] ist im Sachsenspiegel oft der Normalfall des handelnden Rechtssubjekts. [Ldr. I 20 § 1]

Zitatprüfung: **ok** · Kernbegriffe: Morgengabe · 7254 ms

## cq-31: Wie lange dauert der Mutterschutz?

Erkannte Konzepte: –  
Belege: Ldr. I 47 § 2 · Ldr. III 75 § 3 · Ldr. I 20 § 2 · Lnr. 68 § 13 · Ldr. I 42 § 2 · Ldr. I 42 § 1 · Ldr. I 43 § 1 (querverweis von Ldr. I 47) · Begriff: Vom Gericht bestellter Vormund (begriff) · Begriff: Frau (begriff) · Begriff: Gewähr (Gewährschaft) (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Richter (begriff)  
Erwartet: (keine Aussage) · Treffer: –

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.
> 
> Erläuterung: Es gibt keine Belege, die sich mit dem Thema Mutterschutz befassen. Daher kann die Frage nicht anhand der vorliegenden Informationen beantwortet werden.

Zitatprüfung: **ablehnung** · Kernbegriffe: – · 2221 ms

## cq-32: Was regelt der Sachsenspiegel zum Buchdruck?

Erkannte Konzepte: –  
Belege: Ldr. I 18 § 3 · Ldr. I 18 § 1 · Ldr. I 18 § 2 · Ldr. I 30 § 1 · Ldr. I 61 § 4 · Ldr. II 66 § 1 · Ldr. I 17 § 1 (querverweis von Ldr. I 18) · Ldr. I 19 § 2 (querverweis von Ldr. I 18) · Begriff: Sachse (begriff) · Begriff: Urteilsschelte (begriff) · Begriff: Gerichtlicher Zweikampf (begriff)  
Erwartet: (keine Aussage) · Treffer: –

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ablehnung** · Kernbegriffe: – · 1433 ms

## cq-33: Was darf ein Mann von ritterlicher Art seiner Frau als Morgengabe geben?

Erkannte Konzepte: rolle:mann, rolle:frau, rolle:ehemann, rolle:ehefrau, rolle:ritterbuertiger, begriff:morgengabe  
Belege: Ldr. I 20 § 1 · Ldr. I 20 § 8 · Ldr. I 20 § 4 · Ldr. I 20 § 9 · Ldr. I 20 § 6 · Ldr. I 20 § 7 · Ldr. I 21 § 1 (querverweis von Ldr. I 20) · Ldr. I 22 § 4 (querverweis von Ldr. I 20) · Ldr. I 24 § 1 (querverweis von Ldr. I 20) · Begriff: Mann (begriff) · Begriff: Frau (begriff) · Begriff: Ehemann (begriff) · Begriff: Ehefrau (begriff) · Begriff: Mann von ritterlicher Art (begriff)  
Erwartet: lr-i-20 · Treffer: 1

> Ein Mann von ritterlicher Art darf seiner Frau als Morgengabe einen Knecht oder eine Magd, die noch unmündig sind, sowie Zäune, Gebäude und Weidevieh geben. Wer nicht von ritterlicher Art ist, kann seiner Frau nur das beste Pferd oder Stück Vieh geben, das er hat.
> 
> Erläuterung: Ein [Begriff: Mann von ritterlicher Art] darf seiner [Begriff: Ehefrau] als Morgengabe mehr geben als ein Mann, der nicht von ritterlicher Art ist. Ein Mann von ritterlicher Art darf seiner Frau einen Knecht oder eine Magd geben, die noch unmündig sind, sowie Zäune, Gebäude und Weidevieh [Ldr. I 20 § 1]. Ein Mann, der nicht von ritterlicher Art ist, darf seiner Frau nur das beste Pferd oder Stück Vieh geben, das er hat [Ldr. I 20 § 2].
> 
> Einordnung: Der Sachsenspiegel unterscheidet zwischen Männern von ritterlicher Art und anderen Männern hinsichtlich der Morgengabe, die sie ihren Frauen geben dürfen [Ldr. I 20 § 1].

Zitatprüfung: **verworfen** – ungültig: Ldr. I 20 § 2 (nicht im Belegpaket) · Kernbegriffe: Knecht, Magd, Zäune, Vieh · 5072 ms

## cq-34: Wer erbt, wenn ein Mann ohne Kinder stirbt und sein Vater schon tot ist?

Erkannte Konzepte: rolle:mann, rolle:vater  
Belege: Ldr. I 17 § 1 · Ldr. I 11 § 1 · Ldr. I 13 § 1 · Ldr. I 10 § 1 · Ldr. I 5 § 1 · Ldr. III 10 § 1 · Begriff: Mann (begriff) · Begriff: Vater (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Mutter (begriff) · Begriff: Sohn (begriff)  
Erwartet: lr-i-17 · Treffer: 1

> Wenn ein Mann ohne Kinder stirbt und sein Vater bereits verstorben ist, erbt die Mutter das Erbe mit besserem Recht als der Bruder des Verstorbenen. [Ldr. I 17 § 1]
> 
> Erläuterung:
> Nach [Ldr. I 17 § 1] nimmt, wenn ein Mann ohne Kind stirbt, zuerst sein Vater sein Erbe. Wenn der Vater jedoch nicht mehr lebt, nimmt die Mutter das Erbe mit besserem Recht als der Bruder des Verstorbenen. [Begriff: Mutter] bezeichnet die Mutter, die im Erbrecht nach Ldr. I 17 vom kinderlos verstorbenen Sohn erbt, wenn kein Vater mehr lebt, mit besserem Recht als dessen Bruder. [Begriff: Erbe (Nachlass)] bezeichnet die Erbschaft, den Nachlass oder den Erbteil.

Zitatprüfung: **ok** · Kernbegriffe: Mutter, Bruder · 4142 ms

## cq-35: Welche Rechte behielten die Sachsen gegen den Willen Karls?

Erkannte Konzepte: rolle:sachse  
Belege: Ldr. I 18 § 1 · Ldr. I 18 § 3 · Ldr. I 18 § 2 · Ldr. I 29 § 1 · Ldr. Vorr. § 3 · Ldr. III 53 § 1 · Ldr. I 17 § 1 (querverweis von Ldr. I 18) · Begriff: Sachse (begriff) · Begriff: Urteilsschelte (begriff) · Begriff: Gerichtlicher Zweikampf (begriff) · Begriff: Unschuldseid (begriff)  
Erwartet: lr-i-18 · Treffer: 1

> Die Sachsen behielten drei Rechte gegen Karls Willen. Das erste ist das schwäbische Recht, das wegen der Frauen besteht. Außerdem behielten die Sachsen ihr ganzes altes Recht, soweit es nicht gegen das christliche Gesetz und den rechten Glauben war. [Ldr. I 18 § 1] [Ldr. I 18 § 3]
> 
> Erläuterung:
> Die Sachsen behielten drei bestimmte Rechte, die sich von Karls Willen unterschieden. Das schwäbische Recht betraf die Rechte der Frauen. Zusätzlich behielten die Sachsen ihr altes Recht, solange dieses nicht im Widerspruch zum christlichen Glauben stand. [Ldr. I 18 § 1] [Ldr. I 18 § 3]
> 
> Einordnung:
> Die Belege zeigen, dass die Sachsen bestimmte Rechte bewahren wollten, die von Karls Vorstellungen abwichen. [Ldr. I 18 § 1] [Ldr. I 18 § 3]

Zitatprüfung: **ok** · Kernbegriffe: – · 4780 ms

## cq-36: Können Schwaben von der weiblichen Seite erben?

Erkannte Konzepte: rolle:erbe, begriff:erbe, rolle:schwabe  
Belege: Ldr. I 17 § 2 · Ldr. I 27 § 1 · Ldr. I 19 § 1 · Ldr. I 29 § 1 · Ldr. I 19 § 2 · Ldr. I 17 § 1 · Ldr. I 3 § 2 (querverweis von Ldr. I 17) · Begriff: Erbe (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Schwabe (begriff) · Begriff: Frau (begriff)  
Erwartet: lr-i-17 · Treffer: 1

> Schwaben können von der weiblichen Seite kein Erbe nehmen. Dies liegt daran, dass die Frauen in ihrem Geschlecht wegen der Missetat ihrer Vorfahren erblos gemacht wurden.
> 
> Erläuterung:
> Der Sachsenspiegel unterscheidet zwischen verschiedenen Rechtsgemeinschaften, darunter den Schwaben [Ldr. I 17 § 2]. Schwaben haben besondere Regeln bezüglich der Erbfolge, die sich von der der Sachsen unterscheidet. Die Frauen des schwäbischen Geschlechts sind aufgrund der Taten ihrer Vorfahren von der Erbfolge ausgeschlossen [Ldr. I 17 § 2].
> 
> Einordnung:
> Die Schwaben haben andere Erbfolgeregeln als andere Rechtsgemeinschaften, wie die Sachsen [Ldr. I 19 § 5].

Zitatprüfung: **verworfen** – ungültig: Ldr. I 19 § 5 (nicht im Belegpaket) · Kernbegriffe: Missetat · 3997 ms

## cq-37: Was muss ein Vater seinen Kindern nach dem Tod der Mutter herausgeben?

Erkannte Konzepte: rolle:vater, rolle:mutter  
Belege: Ldr. I 11 § 1 · Ldr. I 25 § 5 · Ldr. I 17 § 1 · Ldr. I 13 § 1 · Ldr. I 10 § 1 · Ldr. I 20 § 5 · Begriff: Vater (begriff) · Begriff: Mutter (begriff) · Begriff: Kind / Minderjähriger (begriff) · Begriff: Vormundschaft (begriff)  
Erwartet: lr-i-11 · Treffer: 1

> Ein Vater muss seinen Kindern nach dem Tod ihrer Mutter das ganze Gut ihrer Mutter zurückgeben, es sei denn, es ist ihm durch Unglück und ohne seine Schuld verloren gegangen. Dasselbe muss die Frau den Kindern ihres Mannes tun, wenn deren Vater stirbt, und ebenso jeder, der Vormund von Kindern ist.
> 
> Erläuterung:
> Wenn ein Vater oder eine Frau [Begriff: Vormundschaft] für die Kinder nach dem Tod der Mutter oder des Vaters innehat, muss er/sie den Kindern das ganze Gut zurückgeben, das der/die Verstorbene besaß. Eine Ausnahme besteht, wenn das Gut durch Unglück und ohne Verschulden des Vormunds verloren gegangen ist. Ein [Begriff: Vormund] kann also ein Vater, eine Frau oder eine andere Person sein, die die Kinder rechtlich vertritt und ihr Gut verwaltet. [Begriff: Kinder] sind Personen, die noch nicht volljährig sind [Begriff: Kind / Minderjähriger].
> 
> Einordnung:
> Der Sachsenspiegel regelt die Erbfolge und die Pflichten von [Begriff: Vormund]en gegenüber den Kindern. [Ldr. I 11 § 1]

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Gut, Mutter · 5460 ms

## cq-38: Muss ein Bruder den Schaden mittragen, wenn sein Bruder das gemeinsame Gut verspielt?

Erkannte Konzepte: rolle:bruder, begriff:gemeinschaftsgut  
Belege: Ldr. I 12 § 1 · Lnr. 32 § 2 · Lnr. 32 § 3 · Ldr. I 14 § 1 · Ldr. I 14 § 2 · Lnr. 8 § 1 · Ldr. I 13 § 1 (querverweis von Ldr. I 12) · Begriff: Bruder (begriff) · Begriff: Gemeinsames Gut (begriff) · Begriff: Ehemann (begriff)  
Erwartet: lr-i-12 · Treffer: 1

> Ein Bruder muss den Schaden nicht mittragen, wenn der andere Bruder das gemeinsame Gut verspielt. [Ldr. I 12 § 1] besagt, dass derjenige, der sein Gut verspielt, verhurt oder verschwendet, den Schaden allein trägt.
> 
> Erläuterung:
> Wenn ein Mann sein Gut ohne Zustimmung der Mitberechtigten, also beispielsweise seines Bruders, verspielt, so ist er für den daraus resultierenden Schaden allein verantwortlich. [Ldr. I 12 § 1] regelt die Haftung bei gemeinschaftlichem Gut, wobei eigenmächtige Verluste vom Verursacher getragen werden müssen. [Begriff: Bruder] und [Begriff: Gemeinsames Gut] erklären, dass Brüder gemeinsames Gut haben und bei Verlusten der Verursacher den Schaden alleine trägt.

Zitatprüfung: **ok** · Kernbegriffe: allein · 4005 ms

## cq-39: Was muss die Witwe als Heergewäte herausgeben?

Erkannte Konzepte: rolle:witwe, begriff:heergewaete  
Belege: Ldr. I 22 § 4 · Ldr. I 23 § 1 · Ldr. I 24 § 1 · Ldr. I 22 § 5 · Ldr. I 22 § 1 · Ldr. I 27 § 2 · Ldr. I 20 § 3 (querverweis von Ldr. I 22) · Begriff: Witwe (begriff) · Begriff: Heergewäte (begriff) · Begriff: Unschuldseid (begriff) · Begriff: Schwertmage (begriff) · Begriff: Sohn (begriff) · Begriff: Vormundschaft (begriff)  
Erwartet: lr-i-22 · Treffer: 1

> Die Witwe muss als Heergewäte das Schwert ihres Mannes, das beste Ross gesattelt oder Pferd, den besten Harnisch und einen Heerpfühl (Bett, Kissen, Leintuch, Tischtuch, zwei Becken, Handtuch) herausgeben [Ldr. I 22 § 4]. Zusätzlich nimmt sie nach dem Heergewäte ihre Morgengabe, zu der Feldpferde, Rinder, Ziegen, Schweine, Zäune und Bauholz gehören [Ldr. I 24 § 1].
> 
> Erläuterung:
> Das Heergewäte umfasst die Kriegsausrüstung des Mannes [Begriff: Heergewäte]. Die Witwe ist verpflichtet, diese an die Erben herauszugeben [Ldr. I 22 § 4]. Die Morgengabe ist ein Vermögen, das die Frau bei der Ehescheidung oder dem Tod ihres Mannes erhält [Ldr. I 24 § 1]. Die Witwe ist eine Frau, deren Ehemann gestorben ist [Begriff: Witwe].
> 
> Einordnung:
> Die Witwe hat nach dem Heergewäte Anspruch auf ihre Morgengabe [Ldr. I 24 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Schwert, Pferd, Harnisch · 5520 ms

## cq-40: Behält eine geschiedene Frau ihre Leibzucht?

Erkannte Konzepte: rolle:frau, begriff:leibzucht  
Belege: Ldr. I 21 § 2 · Ldr. I 21 § 1 · Ldr. I 45 § 2 · Ldr. I 41 § 1 · Ldr. I 44 § 1 · Ldr. III 74 § 1 · Begriff: Frau (begriff) · Begriff: Leibzucht (begriff) · Begriff: Erbe (begriff) · Begriff: Gewere (begriff) · Begriff: Ehefrau (begriff) · Begriff: Eigen (begriff)  
Erwartet: lr-i-21 · Treffer: 1

> Eine geschiedene Frau behält ihre Leibzucht, die ihr der Mann an seinem Eigen gegeben hat. [Ldr. III 74 § 1]
> 
> Erläuterung:
> Wenn ein Mann seine Frau rechtskräftig scheidet, behält sie die Leibzucht, die er ihr als Morgengabe an seinem Eigen gegeben hat. [Ldr. III 74 § 1] Die Leibzucht ist ein [Begriff: Leibzucht], also ein lebenslanges Nutzungsrecht an Gut, das einer Frau zur Versorgung zugewiesen ist. [Begriff: Leibzucht] Eine [Begriff: Ehefrau] steht unter der Vormundschaft ihres Mannes, der ihr Gut in seiner [Begriff: Gewere] hat. [Begriff: Ehefrau]
> 
> Einordnung:
> Die Leibzucht ist ein Recht, das eine Frau auch nach einer Scheidung behält. [Ldr. III 74 § 1]

Zitatprüfung: **ok** · Kernbegriffe: Leibzucht, behält · 4490 ms

## cq-41: Was geschieht mit einem Nachlass, für den es keinen Erben gibt?

Erkannte Konzepte: rolle:erbe, begriff:erbe  
Belege: Ldr. I 6 § 1 · Ldr. I 6 § 4 · Ldr. I 6 § 2 · Ldr. I 5 § 3 · Ldr. I 17 § 1 · Begriff: Erbe (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Nachlassschulden (Erbenhaftung) (begriff) · Begriff: Zeugenbeweis (Gerichtszeugnis) (begriff) · Begriff: Fahrende Habe (begriff) · Begriff: Bürgschaft und Gelöbnis (begriff)  
Erwartet: lr-i-28 · Treffer: 0

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.
> 
> Erläuterung: Die Belege beschreiben, wer einen Nachlass erhält, wenn ein Mann stirbt. Es wird auf die Verwandtschaftsverhältnisse und die Existenz von Kindern, Vätern, Müttern, Brüdern, Schwestern und Priestern eingegangen. Es gibt keine Regelung, was mit einem Nachlass geschieht, wenn es keinen Erben gibt.
> 
> Einordnung: Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ablehnung** · Kernbegriffe: – · 3137 ms

## cq-42: Verliert ein Mann sein Lehen, wenn er ins Kloster geht?

Erkannte Konzepte: rolle:mann, begriff:lehen  
Belege: Ldr. I 25 § 3 · Ldr. I 25 § 4 · Ldr. I 25 § 5 · Ldr. I 25 § 2 · Ldr. I 4 § 1 · Ldr. I 9 § 3 · Ldr. I 5 § 2 (querverweis von Ldr. I 25) · Begriff: Mann (begriff) · Begriff: Lehen (begriff) · Begriff: Mönch (begriff) · Begriff: Lehnrecht (begriff) · Begriff: Heerschild (begriff) · Begriff: Zeugenbeweis (Gerichtszeugnis) (begriff)  
Erwartet: lr-i-25 · Treffer: 1

> Ein Mann verliert sein Lehen, wenn er als mündiger Mann ins Kloster eintritt und den Heerschild aufgegeben hat. [Ldr. I 25 § 3]
> 
> Erläuterung: Der [Begriff: Heerschild] ist ein Zeichen der Zugehörigkeit zu einer lehnrechtlichen Ordnung. Wenn ein [Begriff: Mann] ins Kloster eintritt, gibt er den Heerschild auf, was bedeutet, dass er sich des [Begriff: Lehnrechts] entäußert und seine Lehen frei werden. Dies gilt auch, wenn er innerhalb eines Jahres wieder austritt.
> 
> Einordnung: Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ok** · Kernbegriffe: Lehen, Heerschild · 3585 ms

## cq-43: Muss der Vormund dem Erben des Kindes Rechenschaft ablegen?

Erkannte Konzepte: rolle:vormund, rolle:erbe, begriff:erbe  
Belege: Ldr. I 23 § 2 · Ldr. I 45 § 2 · Ldr. I 11 § 1 · Ldr. I 23 § 1 · Ldr. I 42 § 2 · Begriff: Vormund (begriff) · Begriff: Erbe (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Rechter (natürlicher) Vormund (begriff) · Begriff: Kind / Minderjähriger (begriff) · Begriff: Vormundschaft (begriff)  
Erwartet: lr-i-23 · Treffer: 1

> Der Vormund muss dem Erben des Kindes Jahr für Jahr Rechenschaft über das Gut des Kindes geben und Sicherheit leisten, dass er es nicht pflichtwidrig verbraucht. Diese Pflicht entfällt jedoch, wenn der Vormund selbst Erbe ist. [Ldr. I 23 § 2]
> 
> Erläuterung:
> Der rechte [Begriff: Vormund] ist für die Verwaltung des Guts eines Kindes verantwortlich, bis dieses [Begriff: Kind / Minderjähriger] mündig ist. Dem [Begriff: Erbe] des Kindes muss der Vormund jährlich Rechenschaft ablegen, um sicherzustellen, dass das Gut nicht missbraucht wird. Wenn der Vormund gleichzeitig der [Begriff: Erbe] ist, muss er jedoch niemandem Rechenschaft ablegen und keine Bürgen stellen. [Ldr. I 23 § 2]

Zitatprüfung: **ok** · Kernbegriffe: Jahr, Erbe · 4383 ms

## cq-44: Was gehört zur Gerade einer Frau?

Erkannte Konzepte: rolle:frau, begriff:gerade  
Belege: Ldr. I 24 § 3 · Ldr. I 27 § 1 · Ldr. I 20 § 7 · Ldr. I 5 § 3 · Ldr. I 31 § 1 · Ldr. I 20 § 4 · Begriff: Frau (begriff) · Begriff: Gerade (begriff) · Begriff: Witwe (begriff) · Begriff: Erbe (begriff) · Begriff: Erbe (Nachlass) (begriff)  
Erwartet: lr-i-24 · Treffer: 1

> Zur Gerade einer Frau gehören Schafe, Gänse, Kisten mit aufklappbarem Deckel, Garn, Betten, Kissen, Tücher, Becken, Leuchter, Leinen, Frauenkleider, Ringe, Armgold, Kopfschmuck, Psalter und Andachtsbücher, Sessel, Truhen, Teppiche, Wandbehänge und Kopfputz. Dazu gehören noch manches Kleinod, wie Bürsten, Scheren und Spiegel.
> 
> Erläuterung: Die Gerade [Begriff: Gerade] ist ein bewegliches Sondergut, das einer [Begriff: Frau] zusteht [Ldr. I 24 § 3]. Dazu gehören verschiedene Gegenstände, die im Haushalt verwendet werden, wie Kleidung, Schmuck, Möbel und Gebrauchsgegenstände. Ungeschnittenes Tuch und unverarbeitetes Gold und Silber gehören nicht dazu [Ldr. I 24 § 3].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Schafe, Gänse, Kleider · 4486 ms
