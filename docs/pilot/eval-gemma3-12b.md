# Evaluation: Antworten mit gemma3:12b (Ollama, Stellvertreter)

```json
{
  "modell": "gemma3:12b",
  "embedding": "Xenova/multilingual-e5-small",
  "fragen": 32,
  "retrieval": {
    "recallMittel": 1,
    "ersterTrefferAufRang1": 24,
    "ohneTreffer": []
  },
  "antworten": {
    "zitateOk": 18,
    "verworfen": [
      "cq-22",
      "cq-30"
    ],
    "teilweiseUnbelegt": [
      "cq-04",
      "cq-07",
      "cq-08",
      "cq-10",
      "cq-11",
      "cq-12",
      "cq-13",
      "cq-15",
      "cq-18",
      "cq-21",
      "cq-25",
      "cq-26"
    ],
    "erwarteterArtikelZitiert": "25/27",
    "ablehnungKorrekt": "32/32",
    "kernStichworte": "28/32",
    "mittlereDauerMs": 5244
  }
}
```

## cq-01: Wer ist Vormund einer Witwe?

Erkannte Konzepte: rolle:witwe, rolle:vormund  
Belege: Ldr. I 41 § 1 · Ldr. I 44 § 1 · Ldr. I 45 § 1 · Ldr. I 45 § 2 · Ldr. I 43 § 1 · Ldr. I 46 § 1 · Ldr. I 47 § 1 (gleiche Rolle) · Begriff: Witwe (begriff) · Begriff: Vormund (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Klage (begriff)  
Erwartet: lr-i-45 · Treffer: 1

> Eine Witwe kann nach Landrecht gegen ihren Vormund klagen, und nach dem Tod ihres Mannes muss der nächste ebenbürtige Schwertmage ihr Vormund sein, nicht der Schwertmage ihres Mannes. [Ldr. I 45 § 1]
> 
> Erläuterung: Eine [Begriff: Witwe] ist eine Frau, deren Ehemann gestorben ist [Begriff: Witwe]. Nach dem Tod des Mannes fällt sie in das Recht ihrer Geburt zurück [Ldr. I 45 § 1]. Der [Begriff: Vormund] ist eine Person, die eine andere, beispielsweise eine Frau, vor Gericht vertritt [Begriff: Vormund]. Nach dem Tod des Mannes muss der nächste ebenbürtige [Schwertmage] der Frau ihr Vormund sein [Ldr. I 45 § 1]. Ein [Schwertmage] ist eine Person, die im Kampf ebenbürtig ist [Ldr. I 45 § 1].
> 
> Einordnung: Der Vormund der Witwe ist nicht der Schwertmage ihres verstorbenen Mannes, sondern ein anderer, ebenbürtiger Schwertmage [Ldr. I 45 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Schwertmage, ebenbürtig · 7061 ms

## cq-02: Wer ist Vormund einer Ehefrau?

Erkannte Konzepte: rolle:ehefrau, rolle:vormund  
Belege: Ldr. I 45 § 1 · Ldr. I 42 § 2 · Ldr. I 41 § 1 · Ldr. I 45 § 2 · Ldr. I 47 § 1 · Ldr. I 44 § 1 · Begriff: Ehefrau (begriff) · Begriff: Vormund (begriff) · Begriff: Ehemann (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Ebenbürtigkeit (begriff) · Begriff: Recht der Geburt (Stand) (begriff) · Begriff: Witwe (begriff)  
Erwartet: lr-i-42, lr-i-45 · Treffer: 1

> Eine Ehefrau ist gemäß [Ldr. I 45 § 1] unter der Vormundschaft ihres Ehemanns.
> 
> Erläuterung:
> Der [Begriff: Ehemann] ist Vormund der [Begriff: Ehefrau]. Dies bedeutet, dass der Ehemann die Frau vor Gericht vertritt und ihr Gut verwaltet [Begriff: Vormundschaft]. Die Ehefrau wird mit der Ehe Standesgenossin ihres Mannes und tritt in sein Recht ein [Ldr. I 45 § 1].
> 
> Einordnung:
> Die Vormundschaft des Ehemanns über die Ehefrau wird in [Ldr. I 45 § 1] bestätigt.

Zitatprüfung: **ok** · Kernbegriffe: Mann · 4635 ms

## cq-03: Was darf eine Ehefrau ohne Zustimmung ihres Mannes nicht tun?

Erkannte Konzepte: rolle:mann, rolle:ehefrau  
Belege: Ldr. I 45 § 2 · Ldr. I 31 § 1 · Ldr. I 31 § 2 · Ldr. I 45 § 1 · Lnr. 31 § 1 · Ldr. I 25 § 4 · Ldr. I 43 § 1 (querverweis von Ldr. I 45) · Begriff: Mann (begriff) · Begriff: Ehefrau (begriff) · Begriff: Verfügung über Gut (begriff) · Begriff: Gewere (begriff) · Begriff: Eigen (begriff)  
Erwartet: lr-i-31, lr-i-45 · Treffer: 1

> Eine Ehefrau darf ohne Erlaubnis ihres Mannes nichts von ihrem Gut weggeben, kein Eigen verkaufen und keine Leibzucht auflassen, da sie mit ihm in der Gewere sitzt. [Ldr. I 45 § 2]
> 
> Erläuterung:
> Eine [Begriff: Ehefrau] kann ohne die Zustimmung ihres [Begriff: Mannes] keine [Begriff: Verfügung über Gut] vornehmen. Das bedeutet, sie kann weder ihr [Begriff: Eigen] verkaufen noch eine Leibzucht auflassen. Der Grund dafür ist, dass der Mann mit ihr in der [Begriff: Gewere] sitzt, was bedeutet, dass er die rechtliche Herrschaft über ihr Gut hat. [Ldr. I 45 § 2] Eine [Begriff: Ehefrau] ist unter der Vormundschaft ihres Mannes, der ihr Gut in seiner [Begriff: Gewere] hat. [Begriff: Ehefrau]
> 
> Einordnung:
> Ein Mann darf seinen Heerschild auch ohne Zustimmung seiner Frau niederlegen. [Ldr. I 25 § 4]

Zitatprüfung: **ok** · Kernbegriffe: verkaufen, Leibzucht · 6272 ms

## cq-04: Darf eine unverheiratete Frau ihr Eigen ohne Erlaubnis ihres Vormunds verkaufen?

Erkannte Konzepte: rolle:frau, rolle:unverheiratete-frau, rolle:vormund, begriff:eigen, begriff:verfuegung, rolle:veraeusserer  
Belege: Ldr. I 45 § 2 · Ldr. I 44 § 1 · Ldr. I 45 § 1 · Ldr. I 9 § 1 · Ldr. I 9 § 2 · Ldr. I 9 § 4 · Begriff: Frau (begriff) · Begriff: Unverheiratete Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Eigen (begriff)  
Erwartet: lr-i-45 · Treffer: 1

> Eine unverheiratete Frau kann ihr Eigen ohne Erlaubnis ihres Vormunds verkaufen, es sei denn, der Vormund ist Erbe daran. Ist der Vormund Erbe am Eigen, braucht die unverheiratete Frau für den Verkauf seine Erlaubnis.
> 
> Erläuterung:
> Nach [Ldr. I 45 § 1] kann eine unverheiratete Frau [Begriff: Eigen] verkaufen, ohne die Erlaubnis ihres [Begriff: Vormunds] zu benötigen. Eine Ausnahme besteht, wenn der [Begriff: Vormund] Erbe an dem [Begriff: Eigen] ist, dann benötigt die unverheiratete Frau seine Erlaubnis [Ldr. I 45 § 1]. Eine [Begriff: Unverheiratete Frau] ist demnach eine [Begriff: Frau], die weder verheiratet ist ([Begriff: Frau]) noch einen Ehemann hat ([Begriff: Unverheiratete Frau]).

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Erbe · 5753 ms

## cq-05: Wann braucht eine unverheiratete Frau doch die Erlaubnis ihres Vormunds, um ihr Eigen zu verkaufen?

Erkannte Konzepte: rolle:frau, rolle:unverheiratete-frau, rolle:vormund, begriff:eigen, begriff:verfuegung, rolle:veraeusserer  
Belege: Ldr. I 45 § 2 · Ldr. I 44 § 1 · Ldr. I 45 § 1 · Ldr. I 9 § 1 · Ldr. I 9 § 2 · Ldr. I 9 § 4 · Begriff: Frau (begriff) · Begriff: Unverheiratete Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Eigen (begriff)  
Erwartet: lr-i-45 · Treffer: 1

> Eine unverheiratete Frau braucht die Erlaubnis ihres Vormunds, um ihr Eigen zu verkaufen, wenn der Vormund Erbe daran ist. [Ldr. I 45 § 1]
> 
> Erläuterung:
> Eine unverheiratete Frau, [Begriff: Unverheiratete Frau], verkauft ihr Eigen normalerweise ohne die Erlaubnis ihres [Begriff: Vormund]s. Es gibt jedoch eine Ausnahme: Wenn der Vormund Erbe an dem [Begriff: Eigen] ist, benötigt die unverheiratete Frau seine Erlaubnis für den Verkauf. [Ldr. I 45 § 1] Dies gilt auch für Jungfrauen.
> 
> Einordnung:
> Der Sachsenspiegel unterscheidet zwischen der allgemeinen Regel, dass eine unverheiratete Frau ihr Eigen ohne Vormundschaft verkaufen kann, und der Ausnahme, wenn der Vormund Erbe daran ist. [Ldr. I 45 § 1]

Zitatprüfung: **ok** · Kernbegriffe: Erbe · 4552 ms

## cq-06: Was kann eine Jungfrau oder Witwe tun, wenn ihr Vormund sie aus ihrem Gut verdrängt?

Erkannte Konzepte: rolle:maget, rolle:witwe, rolle:vormund  
Belege: Ldr. I 41 § 1 · Ldr. I 44 § 1 · Ldr. I 45 § 2 · Ldr. I 46 § 1 · Ldr. I 45 § 1 · Ldr. I 43 § 1 · Ldr. I 47 § 1 (gleiche Rolle) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Witwe (begriff) · Begriff: Vormund (begriff) · Begriff: Klage (begriff)  
Erwartet: lr-i-41 · Treffer: 1

> Eine Jungfrau oder Witwe kann gegen ihren Vormund klagen, wenn er sie aus ihrem Eigen, Lehen oder ihrer Leibzucht verdrängt [Ldr. I 41 § 1]. Wenn der Vormund nach Ladung zu drei Gerichtstagen nicht erscheint, wird ihm jede Vormundschaft abgesprochen, und der Richter wird Vormund der Frau [Ldr. I 41 § 1]. Der Richter setzt die Frau dann von Gerichts wegen wieder in das Gut ein, aus dem sie verdrängt worden war [Ldr. I 41 § 1].
> 
> Erläuterung:
> Eine [Begriff: Jungfrau (Maget)] ist eine unverheiratete Frau [Begriff: Jungfrau (Maget)], eine [Begriff: Witwe] ist eine Frau, deren Ehemann verstorben ist [Begriff: Witwe]. Wenn ein Vormund eine Jungfrau oder Witwe aus ihrem Gut verdrängt, kann diese klagen [Ldr. I 41 § 1]. Ein [Begriff: Vormund] ist eine Person, die eine andere vor Gericht vertritt [Begriff: Vormund]. Wenn der Vormund nicht zur Ladung erscheint, wird er abgesetzt und der Richter übernimmt die Vormundschaft [Ldr. I 41 § 1].
> 
> Einordnung:
> Der Sachsenspiegel sieht vor, dass eine Frau, die durch ihren Vormund aus ihrem Gut verdrängt wurde, rechtliche Schritte einleiten kann [Ldr. I 41 § 1].

Zitatprüfung: **ok** · Kernbegriffe: klagen · 8572 ms

## cq-07: Was geschieht mit einem Vormund, der nach dreimaliger Ladung nicht vor Gericht erscheint?

Erkannte Konzepte: rolle:vormund, begriff:ladung  
Belege: Ldr. I 41 § 1 · Ldr. I 67 § 2 · Ldr. I 63 § 5 · Ldr. I 44 § 1 · Ldr. I 42 § 1 · Ldr. I 46 § 1 · Begriff: Vormund (begriff) · Begriff: Ladung vor Gericht (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Klage (begriff) · Begriff: Eigen (begriff) · Begriff: Lehen (begriff) · Begriff: Leibzucht (begriff) · Begriff: Witwe (begriff)  
Erwartet: lr-i-41 · Treffer: 1

> Ein Vormund, der nach Ladung zu drei Gerichtstagen nicht erscheint, wird verfestet. [Ldr. I 67 § 2]
> 
> Erläuterung:
> Wenn ein Vormund nach einer [Begriff: Ladung vor Gericht] zu drei [Begriff: Gerichtstagen] nicht erscheint, wird er „verfestet“. [Ldr. I 67 § 2] Das bedeutet, dass ihm die [Begriff: Vormundschaft] abgesprochen wird. [Ldr. I 41 § 1] Danach wird der Richter zum Vormund der Frau und setzt sie von Gerichts wegen wieder in das Gut ein, aus dem sie verdrängt worden war. [Ldr. I 41 § 1]

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Vormundschaft · 4947 ms

## cq-08: Wann wird der Richter selbst Vormund einer Frau?

Erkannte Konzepte: rolle:frau, rolle:vormund, rolle:richter  
Belege: Ldr. I 41 § 1 · Ldr. I 43 § 1 · Ldr. I 47 § 2 · Ldr. I 44 § 1 · Ldr. I 47 § 1 · Ldr. I 46 § 1 · Ldr. I 45 § 1 (querverweis von Ldr. I 41) · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Richter (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Klage (begriff)  
Erwartet: lr-i-41 · Treffer: 1

> Der Richter wird in verschiedenen Situationen Vormund einer Frau. Bei einer Notklage, die nicht zum Kampf führt, und bei jeder handhaften Tat kann der Richter Vormünder für Frauen geben, wenn diese ihre rechten Vormünder nicht zur Hand haben [Ldr. I 43 § 1]. Auch nach der Absetzung eines Vormunds wird der Richter Vormund der Frau [Ldr. I 41 § 1].
> 
> Erläuterung:
> Eine [Begriff: Notklage] führt nicht zu einem Kampf, eine [Begriff: handhafte Tat] ist eine Handlung, die eine gerichtliche Auseinandersetzung erfordert. Wenn eine Frau keinen [Begriff: Vormund] hat, der sie vertreten kann, kann der [Begriff: Richter] diese Aufgabe übernehmen. Nach der Absetzung eines Vormunds, beispielsweise weil er eine Klage ablehnt [Ldr. I 41 § 1], übernimmt der Richter vorübergehend diese Funktion.
> 
> Einordnung:
> Der Richter greift ein, wenn eine Frau keinen eigenen Vormund hat oder der bestehende Vormund seine Pflichten nicht erfüllt [Ldr. I 41 § 1].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: – · 7109 ms

## cq-09: Wann darf oder muss der Richter einer Frau einen Vormund geben?

Erkannte Konzepte: rolle:frau, rolle:vormund, rolle:richter  
Belege: Ldr. I 43 § 1 · Ldr. I 44 § 1 · Ldr. I 41 § 1 · Ldr. I 47 § 2 · Ldr. I 47 § 1 · Ldr. I 46 § 1 · Ldr. I 45 § 2 (gleiche Rolle) · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Richter (begriff) · Begriff: Notklage (begriff) · Begriff: Handhafte Tat (begriff)  
Erwartet: lr-i-43, lr-i-44 · Treffer: 1

> Der Richter darf einer Frau einen Vormund geben, wenn sie eine Notklage erhebt, die nicht zum Kampf führt, oder eine handhafte Tat begeht, und ihren rechten Vormund nicht zur Hand hat [Ldr. I 43 § 1]. Auch wenn eine Jungfrau oder Witwe gegen ihren Vormund klagt, weil er ihr Gut nimmt, oder wenn es um Eigen geht, das ihr Mann ihr als Ersatz oder zu lebenslanger Nutzung gegeben hat, soll das Gericht ihr einen Vormund geben [Ldr. I 44 § 1].
> 
> Erläuterung:
> Eine [Begriff: Frau] benötigt einen [Begriff: Vormund], da sie vor Gericht an einen Vormund gebunden ist [Begriff: Frau]. Bei einer [Begriff: Notklage] oder einer [Begriff: Handhafte Tat] kann der [Begriff: Richter] einen Vormund bestellen, wenn die Frau ihren eigentlichen Vormund nicht hat [Ldr. I 43 § 1]. Wenn eine Frau ihren Vormund wegen Güterrechtsansprüchen klagt, muss der [Begriff: Richter] ihr einen Vormund geben [Ldr. I 44 § 1].
> 
> Einordnung:
> Der [Begriff: Richter] hat die Aufgabe, Vormünder zu bestellen und Gut zuzuweisen [Begriff: Richter].

Zitatprüfung: **ok** · Kernbegriffe: Notklage, handhaft · 7884 ms

## cq-10: Wer kann Vormund einer Frau sein, wenn die Klage zum Zweikampf führt?

Erkannte Konzepte: rolle:frau, rolle:vormund, begriff:klage, rolle:klaeger  
Belege: Ldr. I 43 § 1 · Ldr. I 42 § 2 · Ldr. I 42 § 1 · Ldr. I 46 § 1 · Ldr. I 41 § 1 · Ldr. I 44 § 1 · Ldr. I 47 § 1 (querverweis von Ldr. I 43) · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Klage (begriff) · Begriff: Kläger (begriff)  
Erwartet: lr-i-43 · Treffer: 1

> Wenn die Klage zum Zweikampf führt, darf jeder ebenbürtige Schwertmage der Frau ihr Vormund sein. [Ldr. I 43 § 1]
> 
> Erläuterung: Bei einer Klage, die zum Kampf führt, kann jeder Schwertmage, der der Frau ebenbürtig ist, ihr Vormund sein. Ein [Begriff: Schwertmage] ist eine Person, die im Kampf geschult ist. Die [Begriff: Klage] ist ein Vorbringen eines Anspruchs oder Vorwurfs vor Gericht.
> 
> Einordnung: Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Schwertmage · 4374 ms

## cq-11: Müssen Frauen vor Gericht einen Vormund haben?

Erkannte Konzepte: rolle:frau, rolle:vormund  
Belege: Ldr. I 46 § 1 · Ldr. I 47 § 1 · Ldr. I 44 § 1 · Ldr. I 41 § 1 · Ldr. I 43 § 1 · Ldr. I 47 § 2 · Ldr. I 45 § 2 (gleiche Rolle) · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Klage (begriff)  
Erwartet: lr-i-46 · Treffer: 1

> Ja, Frauen müssen in jeder Klage einen Vormund haben. Dies liegt daran, dass man sie dessen, was sie vor Gericht sagen oder tun, nicht überführen kann.
> 
> Erläuterung:
> Nach [Ldr. I 46 § 1] müssen sowohl Jungfrauen als auch Frauen in jeder [Begriff: Klage] einen [Begriff: Vormund] haben. Der Grund dafür ist, dass man ihnen nicht glauben kann, was sie vor Gericht sagen oder tun. Ein [Begriff: Vormund] ist eine Person, die eine andere Person, beispielsweise eine [Begriff: Frau] oder ein Kind, vor Gericht vertritt und deren [Begriff: Gut] verwaltet [Begriff: Vormundschaft].
> 
> Einordnung:
> Die Notwendigkeit eines Vormunds für Frauen unterstreicht ihre rechtliche Abhängigkeit im Sachsenspiegel [Begriff: Frau].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: jeder Klage · 5445 ms

## cq-12: Wer leistet den Eid, wenn eine Frau vor Gericht schwören muss?

Erkannte Konzepte: rolle:frau, begriff:eid  
Belege: Ldr. I 47 § 1 · Ldr. I 47 § 2 · Ldr. I 7 § 1 · Ldr. II 11 § 1 · Ldr. I 41 § 1 · Ldr. I 43 § 1 · Ldr. I 46 § 1 (gleiche Rolle) · Begriff: Frau (begriff) · Begriff: Eid (begriff) · Begriff: Vormund (begriff) · Begriff: Rechter (natürlicher) Vormund (begriff) · Begriff: Gewähr (Gewährschaft) (begriff) · Begriff: Vom Gericht bestellter Vormund (begriff)  
Erwartet: lr-i-47 · Treffer: 1

> Wenn eine Frau vor Gericht schwören muss, leistet sie den Eid selbst und nicht ihr Vormund. Der rechte Vormund soll für sie Gewähr geloben, empfangen und leisten.
> 
> Erläuterung:
> Gemäß [Ldr. I 47 § 1] muss eine Frau, wenn sie einen Eid leisten muss, diesen selbst ablegen. Der sogenannte rechte Vormund, also der natürliche Vormund [Begriff: Rechter (natürlicher) Vormund], übernimmt dabei die Verantwortung, indem er die Gewähr [Begriff: Gewähr (Gewährschaft)] leistet, empfängt und erfüllt.

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: selbst · 4404 ms

## cq-13: Wie lange dauert die Vormundschaft eines vom Gericht bestellten Vormunds?

Erkannte Konzepte: rolle:vormund, rolle:gerichtlicher-vormund, begriff:vormundschaft  
Belege: Ldr. I 47 § 2 · Ldr. I 44 § 1 · Ldr. I 47 § 1 · Ldr. I 43 § 1 · Ldr. I 41 § 1 · Ldr. I 42 § 1 · Begriff: Vormund (begriff) · Begriff: Vom Gericht bestellter Vormund (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Frau (begriff)  
Erwartet: lr-i-47 · Treffer: 1

> Die Vormundschaft des vom Gericht bestellten Vormunds dauert nicht länger als die Gerichtssitzung. Zu jedem Gerichtstag darf der Richter einen eigenen Vormund bestellen.
> 
> Erläuterung:
> Gemäß [Ldr. I 47 § 2] dauert die Vormundschaft des vom Gericht bestellten Vormunds nicht länger als die Gerichtssitzung. Das bedeutet, dass der Vormund nur für die Dauer der aktuellen Gerichtsverhandlung bestellt ist und der Richter zu jedem Gerichtstag einen neuen Vormund bestellen kann [Ldr. I 47 § 2]. Ein [Begriff: Vormund] ist eine Person, die eine andere Person, beispielsweise eine [Begriff: Frau] oder ein Kind, vor Gericht vertritt [Beleg 7].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Gericht · 5049 ms

## cq-14: Wer muss für eine Frau die Gewähr geloben und leisten?

Erkannte Konzepte: rolle:frau, begriff:gewaehrschaft  
Belege: Ldr. I 47 § 1 · Ldr. I 47 § 2 · Ldr. II 15 § 1 · Ldr. I 9 § 1 · Ldr. I 9 § 5 · Ldr. III 85 § 1 · Ldr. I 43 § 1 (querverweis von Ldr. I 47) · Ldr. I 46 § 1 (gleiche Rolle) · Begriff: Frau (begriff) · Begriff: Gewähr (Gewährschaft) (begriff) · Begriff: Eid (begriff) · Begriff: Vormund (begriff)  
Erwartet: lr-i-47 · Treffer: 1

> Der rechte Vormund soll für die Frau Gewähr geloben, empfangen und leisten. [Ldr. I 47 § 1] Der vom Gericht bestellte Vormund soll die Gewähr für die Frau ebenfalls geloben und empfangen. [Ldr. I 47 § 2]
> 
> Erläuterung:
> Wenn eine Frau vor Gericht steht, muss ein Vormund für sie die Gewähr leisten. Der "rechte Vormund" ist der reguläre Vormund der Frau, während der "vom Gericht bestellte Vormund" von einem Richter eingesetzt wird, wenn der reguläre Vormund nicht zur Verfügung steht. [Ldr. I 47 § 1] [Ldr. I 47 § 2] Ein [Begriff: Vormund] vertritt die Frau vor Gericht und verwaltet ihr Gut. [Begriff: Vormund]
> 
> Einordnung:
> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ok** · Kernbegriffe: Vormund · 6026 ms

## cq-15: Ab welchem Alter ist ein Mann mündig?

Erkannte Konzepte: rolle:mann, begriff:muendigkeit  
Belege: Ldr. I 42 § 1 · Ldr. I 42 § 2 · Ldr. I 2 § 1 · Ldr. I 6 § 1 · Ldr. II 65 § 1 · Ldr. III 29 § 2 · Ldr. I 45 § 1 (querverweis von Ldr. I 42) · Begriff: Mann (begriff) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Klage (begriff) · Begriff: Buße und Wergeld (begriff) · Begriff: Kind / Minderjähriger (begriff) · Begriff: Ehefrau (begriff) · Begriff: Gerichtlicher Zweikampf (begriff)  
Erwartet: lr-i-42 · Treffer: 1

> Ein Mann ist mit über einundzwanzig Jahren zu seinen Tagen gekommen. Mit über sechzig Jahren ist er über seine Tage hinaus.
> 
> Erläuterung:
> Der Sachsenspiegel unterscheidet zwischen dem Zeitpunkt, an dem ein Mann mündig ist, und dem Zeitpunkt, an dem er über seine Tage hinaus ist. Ein Mann ist mit über einundzwanzig Jahren zu seinen Tagen gekommen [Ldr. I 42 § 1]. Ein Mann, der über sechzig Jahre alt ist, ist über seine Tage hinaus [Ldr. I 42 § 1].
> 
> Einordnung:
> Wenn das Alter eines Mannes unbekannt ist, gilt er als mündig, wenn er Haare am Bart, an der Scham und unter jedem Arm hat [Ldr. I 42 § 1].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: einundzwanzig · 5302 ms

## cq-16: Verliert ein alter Mann Buße oder Wergeld, wenn er einen Vormund nimmt?

Erkannte Konzepte: rolle:mann, rolle:vormund, begriff:muendigkeit, begriff:busse-wergeld  
Belege: Ldr. I 42 § 1 · Ldr. I 42 § 2 · Ldr. I 41 § 1 · Ldr. I 8 § 2 · Ldr. I 44 § 1 · Ldr. I 45 § 2 · Begriff: Mann (begriff) · Begriff: Vormund (begriff) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Buße und Wergeld (begriff)  
Erwartet: lr-i-42 · Treffer: 1

> Ein Mann mindert weder seine Buße noch sein Wergeld, wenn er einen Vormund hat. [Ldr. I 42 § 1]
> 
> Erläuterung: Ein Mann, der über sechzig Jahre alt ist, darf einen Vormund haben, wenn er will, ohne dass dies seine Buße oder sein Wergeld mindert. [Ldr. I 42 § 1] Ein [Begriff: Vormund] ist eine Person, die eine andere Person vor Gericht vertritt und deren Gut verwaltet [Begriff: Vormund]. Ein [Begriff: Mann] ist ein männlicher Rechtsgenosse [Begriff: Mann]. Die [Begriff: Buße und Wergeld] sind Geldleistungen bei Verletzung oder Tötung [Begriff: Buße und Wergeld].
> 
> Einordnung: Der Sachsenspiegel regelt, dass ein Mann einen Vormund haben darf, ohne dass dies seine finanziellen Verpflichtungen im Schadensfall beeinflusst [Ldr. I 42 § 1].

Zitatprüfung: **ok** · Kernbegriffe: sechzig · 5903 ms

## cq-17: Woran erkennt man, ob jemand mündig ist, wenn sein Alter unbekannt ist?

Erkannte Konzepte: begriff:muendigkeit  
Belege: Ldr. I 42 § 1 · Ldr. I 42 § 2 · Ldr. I 2 § 1 · Ldr. III 29 § 2 · Ldr. III 42 § 6 · Lnr. 48 § 2 · Ldr. I 45 § 2 (querverweis von Ldr. I 42) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Mann (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Klage (begriff) · Begriff: Buße und Wergeld (begriff)  
Erwartet: lr-i-42 · Treffer: 1

> Wenn das Alter einer Person unbekannt ist, gilt sie als mündig, wenn sie Haare am Bart, an der Scham und unter jedem Arm hat. [Ldr. I 42 § 1]
> 
> Erläuterung:
> Die Mündigkeit, also der Zeitpunkt, ab dem eine Person sich selbst vertreten kann [Begriff: Mündigkeit (zu seinen Tagen kommen)], wird normalerweise durch das Alter bestimmt. Wenn das Alter jedoch unbekannt ist, gibt es ein Zeichen, das als Indiz dafür dient, dass eine Person mündig ist. Dieses Zeichen ist das Vorhandensein von Haaren an bestimmten Körperstellen. Es betrifft [Begriff: Mann], also männliche Rechtsgenossen [Begriff: Mann].
> 
> Einordnung:
> Die Mündigkeit ist ein wichtiger Status, da sie die Fähigkeit zur [Begriff: Klage] und zur Vertretung vor Gericht begründet [Ldr. I 42 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Haare · 5700 ms

## cq-18: Wer hat die Gewere am Gut der Ehefrau?

Erkannte Konzepte: rolle:ehefrau, begriff:gewere  
Belege: Ldr. I 31 § 1 · Ldr. I 45 § 2 · Ldr. I 31 § 2 · Ldr. I 9 § 5 · Ldr. I 41 § 1 · Ldr. I 45 § 1 · Begriff: Ehefrau (begriff) · Begriff: Gewere (begriff) · Begriff: Ehemann (begriff) · Begriff: Fahrende Habe (begriff) · Begriff: Gerade (begriff)  
Erwartet: lr-i-31 · Treffer: 1

> Der Ehemann hat die Gewere am Gut der Ehefrau. [Ldr. I 45 § 1] besagt, dass der Mann, auch wenn er seiner Frau nicht ebenbürtig ist, ihr Vormund ist. [Ldr. I 31 § 1] und [Ldr. I 45 § 2] bestätigen, dass die Ehefrau ohne Erlaubnis ihres Mannes nichts von ihrem Gut weggeben kann, weil er mit ihr in der Gewere sitzt.
> 
> Erläuterung:
> Die Gewere [Begriff: Gewere] bezeichnet die rechtlich geschützte tatsächliche Herrschaft über ein Gut [Begriff: Gut]. Nach dem Sachsenspiegel [Begriff: Ehemann] ist der Mann die Vormund [Begriff: Vormund] seiner [Begriff: Ehefrau]. Das bedeutet, er hat die Gewere am Gut seiner Frau. Die Ehefrau kann ohne seinen Willen keine Verfügung über ihr Gut treffen, weder über ihr Eigen noch über ihre [Begriff: Fahrende Habe] oder ihre Leibzucht [Begriff: Leibzucht].
> 
> Einordnung:
> [Ldr. I 45 § 1] stellt fest, dass die Frau mit der Ehe Standesgenossin ihres Mannes wird und in sein Recht tritt, sobald sie in sein Bett geht.

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Mann · 7088 ms

## cq-19: Was vererbt eine Frau, die vor ihrem Mann stirbt?

Erkannte Konzepte: rolle:mann, rolle:frau, rolle:ehemann, rolle:ehefrau  
Belege: Ldr. I 31 § 1 · Ldr. I 31 § 2 · Ldr. I 45 § 1 · Ldr. I 45 § 2 · Ldr. I 41 § 1 · Ldr. I 5 § 2 · Begriff: Mann (begriff) · Begriff: Frau (begriff) · Begriff: Ehemann (begriff) · Begriff: Ehefrau (begriff)  
Erwartet: lr-i-31 · Treffer: 1

> Eine Frau, die vor ihrem Mann stirbt, vererbt ihren Nächsten keine fahrende Habe, sondern nur Gerade und Eigen, wenn sie solches hat. [Ldr. I 31 § 1]
> 
> Erläuterung:
> Nach dem Sachsenspiegel stirbt eine Frau zu Lebzeiten ihres Mannes, so vererbt sie ihren Nächsten nicht die fahrende Habe, sondern nur Gerade und Eigen, falls vorhanden. [Ldr. I 31 § 1] [Begriff: Frau] ist eine weibliche Rechtsgenossin, die im Sachsenspiegel an einen Vormund gebunden ist. [Begriff: Ehefrau] steht unter der Vormundschaft ihres Mannes. [Ldr. I 31 § 1]
> 
> Einordnung:
> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ok** · Kernbegriffe: Gerade · 5069 ms

## cq-20: In welches Recht fällt eine Witwe nach dem Tod ihres Mannes zurück?

Erkannte Konzepte: rolle:mann, rolle:witwe  
Belege: Ldr. I 45 § 1 · Ldr. I 41 § 1 · Ldr. I 45 § 2 · Ldr. I 44 § 1 · Ldr. III 76 § 3 · Ldr. I 52 § 4 · Begriff: Mann (begriff) · Begriff: Witwe (begriff) · Begriff: Ehemann (begriff) · Begriff: Ehefrau (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Ebenbürtigkeit (begriff) · Begriff: Recht der Geburt (Stand) (begriff)  
Erwartet: lr-i-45 · Treffer: 1

> Eine Witwe fällt nach dem Tod ihres Mannes in das Recht ihrer Geburt zurück. [Ldr. I 45 § 1]
> 
> Erläuterung:
> Nach dem Tod des Mannes ist die Frau von seinem Recht frei und behält das Recht ihrer Geburt. [Ldr. I 45 § 1] Ein [Begriff: Mann] ist Vormund seiner [Begriff: Ehefrau], aber nach seinem Tod fällt die [Begriff: Witwe] in ihr [Begriff: Recht der Geburt (Stand)] zurück. [Ldr. I 45 § 1]
> 
> Einordnung:
> Das [Begriff: Recht der Geburt (Stand)] ist der Rechtsstand, den eine Person durch ihre Geburt hat. [Begriff: Recht der Geburt (Stand)]

Zitatprüfung: **ok** · Kernbegriffe: Geburt · 4652 ms

## cq-21: Welche Gerichte müssen die Pfleghaften besuchen?

Erkannte Konzepte: rolle:pfleghafter  
Belege: Ldr. I 2 § 3 · Ldr. I 2 § 1 · Ldr. I 2 § 2 · Ldr. I 2 § 4 · Ldr. III 45 § 4 · Lnr. 79 § 1 · Begriff: Pfleghafter (begriff) · Begriff: Gerichtspflicht (Dingpflicht) (begriff) · Begriff: Eigen (begriff) · Begriff: Fronbote (begriff) · Begriff: Christ (jeder christliche Mann) (begriff) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Schöffenbarfreier (begriff) · Begriff: Stände der Freien (begriff)  
Erwartet: lr-i-2 · Treffer: 1

> Die Pfleghaften müssen das Sendgericht des Bischofs sowie das Ding des Grafen besuchen.
> 
> Erläuterung:
> Die Pfleghaften sind eine der drei Gruppen der Freien [Begriff: Stände der Freien]. Sie besuchen das Sendgericht des Bischofs [Ldr. I 2 § 2] und das Ding des Grafen [Ldr. I 2 § 3]. Ein [Begriff: Pfleghafter] ist ein Freier mit Eigen, der zu Abgaben verpflichtet ist [Begriff: Pfleghafter].
> 
> Einordnung:
> Die Gerichtspflicht der Pfleghaften ist eine Verpflichtung, die sie als Freie haben [Begriff: Gerichtspflicht (Dingpflicht)].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: – · 4553 ms

## cq-22: Was muss der Bauermeister im Gericht anzeigen?

Erkannte Konzepte: rolle:bauermeister, begriff:ruege  
Belege: Ldr. I 2 § 4 · Ldr. I 2 § 1 · Ldr. I 2 § 2 · Ldr. I 2 § 3 · Ldr. I 13 § 2 · Ldr. III 64 § 11 · Begriff: Bauermeister (begriff) · Begriff: Rüge (Anzeige von Vergehen) (begriff) · Begriff: Landsasse (begriff) · Begriff: Gerichtspflicht (Dingpflicht) (begriff) · Begriff: Ungericht (Straftat) (begriff) · Begriff: Christ (jeder christliche Mann) (begriff) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Schöffenbarfreier (begriff)  
Erwartet: lr-i-2 · Treffer: 1

> Der Bauermeister muss im Gografending und in jedem Vogtding das Gerüfte, blutende Wunden, gezückte Schwerter zum Schaden eines anderen, das Ausbleiben dingpflichtiger Personen und jedes Ungericht an Leib oder Hand anzeigen. [Ldr. I 2 § 4]
> 
> Erläuterung:
> Der Bauermeister, ein Vorsteher einer Dorfgemeinde [Begriff: Bauermeister], hat die Pflicht, bestimmte Vergehen anzuzeigen, die im [Begriff: Vogtding] stattfinden. Dazu gehören Verletzungen, die durch Waffen verursacht wurden, das Fehlen von Personen, die zur [Begriff: Gerichtspflicht (Dingpflicht)] verpflichtet sind, und [Begriff: Ungericht (Straftat)]. Diese Anzeige, auch [Begriff: Rüge (Anzeige von Vergehen)] genannt, muss sowohl im Gografending als auch in jedem Vogtding erfolgen.
> 
> Einordnung:
> Der Bauermeister ist als Zeuge in solchen Fällen gültig [Ldr. I 5 § 2].

Zitatprüfung: **verworfen** – ungültig: Ldr. I 5 § 2 (nicht im Belegpaket) · Kernbegriffe: Wunde · 5975 ms

## cq-23: Wer hat den ersten Heerschild?

Erkannte Konzepte: begriff:heerschild  
Belege: Ldr. I 3 § 2 · Ldr. I 3 § 1 · Ldr. I 3 § 3 · Lnr. 1 § 1 · Lnr. 54 § 2 · Lnr. 69 § 1 · Begriff: Heerschild (begriff) · Begriff: König (begriff) · Begriff: Geistliche (Bischöfe, Äbte, Äbtissinnen) (begriff) · Begriff: Laienfürst (begriff) · Begriff: Freier Herr (begriff)  
Erwartet: lr-i-3 · Treffer: 1

> Der König hat den ersten Heerschild.
> 
> Erläuterung:
> Der König hat laut [Ldr. I 3 § 2] den ersten Heerschild. Auch [Lnr. 1 § 1] bestätigt, dass der Heerschild beim König beginnt. [Begriff: König] erklärt, dass der König den ersten Heerschild hat und unter seinem Bann das Grafengericht tagt.

Zitatprüfung: **ok** · Kernbegriffe: König · 3576 ms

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
> Die Zwei-Schwerter-Lehre ordnet die Verteilung der Gewalt zwischen dem Papst und dem Kaiser an. [Begriff: Zwei-Schwerter-Lehre]

Zitatprüfung: **ok** · Kernbegriffe: Kaiser · 4517 ms

## cq-25: Wer erbt zuerst, wenn mehrere Verwandte vorhanden sind?

Erkannte Konzepte: –  
Belege: Ldr. I 9 § 2 · Ldr. III 76 § 1 · Ldr. I 4 § 1 · Ldr. I 27 § 1 · Lnr. 49 § 2 · Ldr. I 17 § 2 · Ldr. I 31 § 1 (querverweis von Ldr. I 9) · Ldr. I 7 § 1 (querverweis von Ldr. I 9) · Begriff: Veräußerer (Verkäufer) (begriff) · Begriff: Erbe (begriff) · Begriff: Auflassung (begriff) · Begriff: Lehen (begriff) · Begriff: Ebenbürtigkeit (begriff)  
Erwartet: lr-i-3 · Treffer: 1

> Wenn ein Herr zwei oder drei Männern Gut verleiht, so soll der, der zuerst belehnt wurde, das erste Gut bekommen, das ihm frei wird.
> 
> Erläuterung: Wenn ein Lehnsherr mehreren Personen ein Gut verleiht, erhält die Person, die zuerst die Belehnung [Begriff: Belehnung] erhalten hat, zuerst das Gut, das ihr frei wird. Dabei ist relevant, wer zuerst das [Begriff: Lehen] erhalten hat.
> 
> Einordnung: Dazu enthält der Sachsenspiegel-Text hier keine weitere Aussage.

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: – · 4008 ms

## cq-26: Welche Regeln gelten für Frauen (einschließlich Ehefrauen, Witwen und Jungfrauen)?

Erkannte Konzepte: rolle:frau, rolle:ehefrau, rolle:maget, rolle:witwe  
Belege: Ldr. I 45 § 2 · Ldr. I 41 § 1 · Ldr. I 45 § 1 · Ldr. I 44 § 1 · Ldr. I 46 § 1 · Ldr. I 31 § 1 · Begriff: Frau (begriff) · Begriff: Ehefrau (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Witwe (begriff) · Begriff: Verfügung über Gut (begriff) · Begriff: Gewere (begriff) · Begriff: Eigen (begriff)  
Erwartet: lr-i-31, lr-i-41, lr-i-45, lr-i-46, lr-i-47 · Treffer: 0.8

> Frauen, einschließlich Ehefrauen, Witwen und Jungfrauen, benötigen in jeder Klage einen Vormund, da man sie dessen, was sie vor Gericht sagen oder tun, nicht überführen kann [Ldr. I 46 § 1]. Eine Ehefrau kann ohne Erlaubnis ihres Mannes nichts von ihrem Gut weggeben, kein Eigen verkaufen und keine Leibzucht auflassen, weil er mit ihr in der Gewere sitzt [Ldr. I 45 § 2]. Eine Jungfrau oder Witwe kann gegen ihren Vormund klagen, wenn er sie aus ihrem Eigen, Lehen oder ihrer Leibzucht verdrängt [Ldr. I 41 § 1].
> 
> Erläuterung:
> Eine [Begriff: Frau] benötigt einen [Begriff: Vormund], um vor Gericht handeln zu können [Ldr. I 46 § 1]. Eine [Begriff: Ehefrau] ist unter der Vormundschaft ihres Mannes und hat keine Verfügungsmöglichkeiten über ihr [Begriff: Gut] ohne dessen Erlaubnis [Ldr. I 45 § 2]. Eine [Begriff: Witwe] fällt nach dem Tod ihres Mannes in das Recht ihrer Geburt zurück [Ldr. I 31 § 1]. Eine [Begriff: Jungfrau] verkauft ihr [Begriff: Eigen] ohne Erlaubnis ihres Vormunds, es sei denn, er ist Erbe daran [Ldr. I 45 § 2].
> 
> Einordnung:
> Nach dem Tod des Mannes muss der nächste ebenbürtige [Begriff: Schwertmage] der Frau ihr Vormund sein [Ldr. I 31 § 1].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Vormund · 8866 ms

## cq-27: Welche Artikel verweisen auf Ldr. I 45?

Erkannte Konzepte: –  
Belege: Wissen: Aufbau: Landrecht und Lehnrecht (wissen) · Wissen: Kirchliche Kritik (wissen) · Ldr. III 44 § 3 · Ldr. II 46 § 1 · Lnr. 40 § 1 · Ldr. I 45 § 1  
Erwartet: lr-i-31, lr-i-41, lr-i-42 · Treffer: 0

> Der Beleg, der auf Ldr. I 45 verweist, ist [Ldr. I 45 § 1]. Dieser Artikel behandelt die Vormundschaft des Ehemanns über die Frau, den Rückfall der Witwe in das Recht ihrer Geburt und Verfügungsverbote der Ehefrau.

Zitatprüfung: **ok** · Kernbegriffe: – · 2767 ms

## cq-28: Darf eine Witwe wieder heiraten?

Erkannte Konzepte: rolle:witwe  
Belege: Ldr. I 41 § 1 · Ldr. I 45 § 1 · Ldr. I 31 § 2 · Ldr. I 44 § 1 · Ldr. I 45 § 2 · Ldr. II 33 § 1 · Begriff: Witwe (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Vormund (begriff) · Begriff: Klage (begriff) · Begriff: Eigen (begriff) · Begriff: Lehen (begriff) · Begriff: Leibzucht (begriff)  
Erwartet: (keine Aussage) · Treffer: –

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.
> 
> Erläuterung: Die Belege beschreiben die Rechte und Pflichten von Jungfrauen, Witwen, Ehefrauen und Vormündern, aber es gibt keine Aussage darüber, ob eine Witwe wieder heiraten darf. Die Belege definieren den Begriff der Witwe [Begriff: Witwe] als Frau, deren Ehemann gestorben ist und die in das Recht ihrer Geburt zurückfällt.

Zitatprüfung: **ablehnung** · Kernbegriffe: – · 3831 ms

## cq-29: Welche Strafe steht auf Diebstahl?

Erkannte Konzepte: –  
Belege: Ldr. II 13 § 1 · Ldr. I 6 § 2 · Ldr. I 39 § 1 · Ldr. II 13 § 6 · Ldr. II 13 § 3 · Ldr. III 22 § 2 · Ldr. I 7 § 1 (querverweis von Ldr. I 6) · Ldr. I 4 § 1 (querverweis von Ldr. I 6) · Begriff: Erbe (begriff) · Begriff: Nachlassschulden (Erbenhaftung) (begriff) · Begriff: Fahrende Habe (begriff) · Begriff: Bürgschaft und Gelöbnis (begriff) · Begriff: Zeugenbeweis (Gerichtszeugnis) (begriff)  
Erwartet: lr-ii-13 · Treffer: 1

> Der Dieb soll gehängt werden. Wenn aber im Dorf bei Tag ein Diebstahl geschieht, der weniger als drei Schillinge wert ist, so darf der Bürgermeister ihn am selben Tag richten, an Haut und Haar, oder mit drei Schillingen ablösen lassen. [Ldr. II 13 § 1]
> 
> Erläuterung:
> Der Dieb wird mit dem Tod bestraft. Bei Diebstählen geringeren Wertes kann der Bürgermeister eine andere Strafe verhängen oder eine Geldauflagen erheben. [Ldr. II 13 § 1] Dabei wird der Täter nicht ehrlos und rechtlos. [Ldr. II 13 § 1]

Zitatprüfung: **ok** · Kernbegriffe: hängen · 4983 ms

## cq-30: Was darf ein Mann seiner Frau als Morgengabe geben?

Erkannte Konzepte: rolle:mann, rolle:frau, rolle:ehemann, rolle:ehefrau  
Belege: Ldr. I 43 § 1 · Ldr. I 31 § 2 · Ldr. I 20 § 1 · Ldr. I 20 § 9 · Ldr. I 20 § 6 · Ldr. I 20 § 4 · Ldr. I 47 § 1 (querverweis von Ldr. I 43) · Ldr. I 46 § 1 (querverweis von Ldr. I 43) · Ldr. I 45 § 1 (querverweis von Ldr. I 31) · Begriff: Mann (begriff) · Begriff: Frau (begriff) · Begriff: Ehemann (begriff) · Begriff: Ehefrau (begriff) · Begriff: Richter (begriff) · Begriff: Notklage (begriff) · Begriff: Handhafte Tat (begriff)  
Erwartet: lr-i-20 · Treffer: 1

> Ein Mann darf seiner Frau am Morgen, wenn er mit ihr vor dem Essen zu Tisch geht, ohne Erlaubnis der Erben einen Knecht oder eine Magd geben, die noch unmündig sind, dazu Zäune, Gebäude und Weidevieh. Die Frau kann die Morgengabe mit Eid auf die Heiligen behaupten.
> 
> Erläuterung:
> Der Mann darf seiner Frau bestimmte Gegenstände als Morgengabe geben, ohne die Zustimmung ihrer Erben einholen zu müssen. Dazu gehören unmündige Knechte oder Magd sowie Zäune, Gebäude und Weidevieh. Die Frau kann die Morgengabe mit einem Eid auf die Heiligen beweisen.
> 
> Einordnung:
> Die Morgengabe ist eine Gabe, die der Mann seiner Frau zu Beginn der Ehe gibt [Ldr. I 20 § 3].

Zitatprüfung: **verworfen** – ungültig: Ldr. I 20 § 3 (nicht im Belegpaket) · Kernbegriffe: Morgengabe · 5491 ms

## cq-31: Wie lange dauert der Mutterschutz?

Erkannte Konzepte: –  
Belege: Ldr. I 47 § 2 · Ldr. III 75 § 3 · Lnr. 68 § 13 · Ldr. I 42 § 2 · Ldr. I 42 § 1 · Ldr. I 41 § 1 · Ldr. I 43 § 1 (querverweis von Ldr. I 47) · Begriff: Vom Gericht bestellter Vormund (begriff) · Begriff: Frau (begriff) · Begriff: Gewähr (Gewährschaft) (begriff) · Begriff: Vormundschaft (begriff)  
Erwartet: (keine Aussage) · Treffer: –

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ablehnung** · Kernbegriffe: – · 2023 ms

## cq-32: Was regelt der Sachsenspiegel zum Buchdruck?

Erkannte Konzepte: –  
Belege: Ldr. I 61 § 4 · Ldr. II 66 § 1 · Ldr. III 70 § 1 · Ldr. I 18 § 1 · Ldr. I 18 § 3 · Ldr. III 70 § 2  
Erwartet: (keine Aussage) · Treffer: –

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ablehnung** · Kernbegriffe: – · 1432 ms
