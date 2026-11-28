# Evaluation: Antworten mit qwen3:14b (Ollama, Stellvertreter)

```json
{
  "modell": "qwen3:14b",
  "embedding": "Xenova/multilingual-e5-small",
  "fragen": 50,
  "retrieval": {
    "recallMittel": 0.956,
    "ersterTrefferAufRang1": 41,
    "ohneTreffer": [
      "cq-41",
      "cq-48"
    ]
  },
  "antworten": {
    "zitateOk": 26,
    "verworfen": [
      "cq-10",
      "cq-19",
      "cq-22",
      "cq-30"
    ],
    "teilweiseUnbelegt": [
      "cq-04",
      "cq-05",
      "cq-08",
      "cq-09",
      "cq-12",
      "cq-14",
      "cq-16",
      "cq-21",
      "cq-24",
      "cq-34",
      "cq-35",
      "cq-36",
      "cq-37",
      "cq-38",
      "cq-39",
      "cq-42",
      "cq-43",
      "cq-45",
      "cq-47",
      "cq-50"
    ],
    "erwarteterArtikelZitiert": "35/45",
    "ablehnungKorrekt": "47/50",
    "kernStichworte": "62/70",
    "mittlereDauerMs": 4545
  }
}
```

## cq-01: Wer ist Vormund einer Witwe?

Erkannte Konzepte: rolle:witwe, rolle:vormund  
Belege: Ldr. I 23 § 2 · Ldr. I 41 § 1 · Ldr. I 44 § 1 · Ldr. I 45 § 1 · Ldr. I 45 § 2 · Begriff: Witwe (begriff) · Begriff: Vormund (begriff) · Begriff: Rechter (natürlicher) Vormund (begriff) · Begriff: Kind / Minderjähriger (begriff)  
Erwartet: lr-i-23, lr-i-45 · Treffer: 1

> Der rechte Vormund einer Witwe ist ihr nächster ebenbürtiger Schwertmage, nicht der ihres verstorbenen Ehemannes.  
> Erläuterung: Nach dem Tod ihres Ehemannes fällt die Witwe in das Recht ihrer Geburt zurück, und ihr Vormund muss ihr nächster ebenbürtiger Schwertmage sein [Ldr. I 45 § 1]. Der Ehemann ist nicht mehr ihr Vormund, da er gestorben ist [Ldr. I 45 § 1]. Ein Schwertmage ist eine Person, die dem gleichen Stand angehört und daher als Vormund geeignet ist [Begriff: Rechter (natürlicher) Vormund].

Zitatprüfung: **ok** · Kernbegriffe: Schwertmage, ebenbürtig · 13261 ms

## cq-02: Wer ist Vormund einer Ehefrau?

Erkannte Konzepte: rolle:ehefrau, rolle:vormund  
Belege: Ldr. I 45 § 1 · Ldr. I 42 § 2 · Ldr. I 41 § 1 · Ldr. I 23 § 2 · Ldr. I 45 § 2 · Begriff: Ehefrau (begriff) · Begriff: Vormund (begriff) · Begriff: Ehemann (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Ebenbürtigkeit (begriff)  
Erwartet: lr-i-42, lr-i-45 · Treffer: 1

> Der Ehemann ist Vormund seiner Ehefrau. Erläuterung: Nach dem Sachsenspiegel ist der Ehemann die rechtliche Vertretung seiner Ehefrau und verwaltet ihr Gut in seiner Gewere [Ldr. I 45 § 1]. Dies gilt unabhängig davon, ob er seiner Frau ebenbürtig ist oder nicht. Wenn der Ehemann stirbt, verliert die Ehefrau seine Vormundschaft und erhält wieder das Recht ihrer Geburt [Ldr. I 45 § 1]. Ein weiterer Vormund kann nur der nächstebenbürtige Schwertmage der Ehefrau sein, nicht der Schwertmage ihres verstorbenen Ehemannes [Ldr. I 45 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Mann · 4048 ms

## cq-03: Was darf eine Ehefrau ohne Zustimmung ihres Mannes nicht tun?

Erkannte Konzepte: rolle:mann, rolle:ehefrau  
Belege: Ldr. I 21 § 1 · Ldr. I 25 § 4 · Ldr. I 20 § 1 · Ldr. I 34 § 1 · Ldr. I 45 § 2 · Ldr. I 31 § 1 · Ldr. I 20 § 4 (querverweis von Ldr. I 21) · Begriff: Mann (begriff) · Begriff: Ehefrau (begriff) · Begriff: Frau (begriff) · Begriff: Leibzucht (begriff) · Begriff: Eigen (begriff) · Begriff: Auflassung (begriff) · Begriff: Ehemann (begriff)  
Erwartet: lr-i-31, lr-i-45 · Treffer: 1

> Eine Ehefrau darf ohne Zustimmung ihres Mannes nichts von ihrem Gut weggeben, kein Eigen verkaufen und keine Leibzucht auflassen [Ldr. I 45 § 2].
> 
> Erläuterung: Eine Ehefrau ist unter der Vormundschaft ihres Mannes, der ihr Gut in seiner Gewere hat [Begriff: Ehefrau]. Sie darf ohne seine Zustimmung weder ihr Gut weggeben noch Eigen verkaufen noch Leibzucht aufgeben, da der Mann mit ihr in der Gewere sitzt [Ldr. I 45 § 2]. Einzig mit Erlaubnis ihres Mannes darf sie diese Handlungen vornehmen.

Zitatprüfung: **ok** · Kernbegriffe: verkaufen, Leibzucht · 3772 ms

## cq-04: Darf eine unverheiratete Frau ihr Eigen ohne Erlaubnis ihres Vormunds verkaufen?

Erkannte Konzepte: rolle:frau, rolle:unverheiratete-frau, rolle:vormund, begriff:eigen, begriff:verfuegung, rolle:veraeusserer  
Belege: Ldr. I 45 § 2 · Ldr. I 44 § 1 · Ldr. I 45 § 1 · Ldr. I 5 § 2 · Ldr. I 34 § 1 · Ldr. I 41 § 1 · Begriff: Frau (begriff) · Begriff: Unverheiratete Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Eigen (begriff) · Begriff: Verfügung über Gut (begriff) · Begriff: Veräußerer (Verkäufer) (begriff)  
Erwartet: lr-i-45 · Treffer: 1

> Nein, eine unverheiratete Frau darf ihr Eigen nicht ohne Erlaubnis ihres Vormunds verkaufen, es sei denn, ihr Vormund ist Erbe an dem Eigen.
> 
> Erläuterung: Nach dem Sachsenspiegel ist eine unverheiratete Frau ihrem Vormund untergeordnet, und sie benötigt seine Erlaubnis, um ihr Eigen zu verkaufen. Dies gilt jedoch nicht, wenn der Vormund Erbe an dem Eigen ist. In diesem Fall ist die Frau nicht an die Erlaubnis des Vormunds gebunden. Der Begriff „Vormund“ bezeichnet die Person, die eine andere vor Gericht vertritt und deren Gut verwaltet [Begriff: Vormund]. Der Begriff „Eigen“ bezeichnet Grundbesitz zu eigenem Recht [Begriff: Eigen]. Die Verfügung über Gut umfasst das Verkaufen von Gut [Begriff: Verfügung über Gut].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Erbe · 6845 ms

## cq-05: Wann braucht eine unverheiratete Frau doch die Erlaubnis ihres Vormunds, um ihr Eigen zu verkaufen?

Erkannte Konzepte: rolle:frau, rolle:unverheiratete-frau, rolle:vormund, begriff:eigen, begriff:verfuegung, rolle:veraeusserer  
Belege: Ldr. I 45 § 2 · Ldr. I 44 § 1 · Ldr. I 45 § 1 · Ldr. I 34 § 1 · Ldr. I 5 § 2 · Ldr. I 23 § 2 · Begriff: Frau (begriff) · Begriff: Unverheiratete Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Eigen (begriff) · Begriff: Verfügung über Gut (begriff) · Begriff: Veräußerer (Verkäufer) (begriff)  
Erwartet: lr-i-45 · Treffer: 1

> Wenn der Vormund Erbe am Eigen ist, braucht die unverheiratete Frau seine Erlaubnis, um es zu verkaufen.
> 
> Erläuterung: Nach dem Sachsenspiegel braucht eine unverheiratete Frau die Erlaubnis ihres Vormunds, um ihr Eigen zu verkaufen, wenn dieser Erbe an dem Eigen ist. Andernfalls darf sie es ohne Erlaubnis verkaufen. Der Begriff „Eigen“ bezeichnet Grundbesitz zu eigenem Recht [Begriff: Eigen]. Die Vormundschaft ist eine Verpflichtung, eine andere Person vor Gericht zu vertreten und deren Gut zu verwaltet [Begriff: Vormund].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Erbe · 4289 ms

## cq-06: Was kann eine Jungfrau oder Witwe tun, wenn ihr Vormund sie aus ihrem Gut verdrängt?

Erkannte Konzepte: rolle:maget, rolle:witwe, rolle:vormund  
Belege: Ldr. I 41 § 1 · Ldr. I 44 § 1 · Ldr. I 45 § 2 · Ldr. I 46 § 1 · Ldr. I 45 § 1 · Ldr. I 23 § 2 · Begriff: Jungfrau (Maget) (begriff) · Begriff: Witwe (begriff) · Begriff: Vormund (begriff) · Begriff: Klage (begriff) · Begriff: Eigen (begriff)  
Erwartet: lr-i-41 · Treffer: 1

> Eine Jungfrau oder Witwe kann gegen ihren Vormund klagen, wenn er sie aus ihrem Gut verdrängt, und bei Nichterscheinen des Vormunds kann sie ihn absetzen.  
> Erläuterung: Nach [Ldr. I 41 § 1] kann eine Jungfrau oder Witwe nach Landrecht gegen ihren Vormund klagen, wenn er sie aus ihrem Eigen, Lehen oder ihrer Leibzucht verdrängt. Wenn der Vormund nicht zu drei Gerichtstagen erscheint, wird ihm die Vormundschaft abgesprochen, und der Richter wird ihr neuer Vormund. Zudem muss eine Jungfrau oder Witwe in jeder Klage einen Vormund haben, wie [Ldr. I 46 § 1] besagt.

Zitatprüfung: **ok** · Kernbegriffe: klagen · 5126 ms

## cq-07: Was geschieht mit einem Vormund, der nach dreimaliger Ladung nicht vor Gericht erscheint?

Erkannte Konzepte: rolle:vormund, begriff:ladung  
Belege: Ldr. I 41 § 1 · Ldr. I 67 § 2 · Ldr. I 63 § 5 · Ldr. I 44 § 1 · Ldr. I 42 § 1 · Ldr. I 46 § 1 · Begriff: Vormund (begriff) · Begriff: Ladung vor Gericht (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Klage (begriff) · Begriff: Eigen (begriff) · Begriff: Lehen (begriff) · Begriff: Leibzucht (begriff) · Begriff: Witwe (begriff)  
Erwartet: lr-i-41 · Treffer: 1

> Er wird abgesetzt und verfestet.  
> Erläuterung: Wenn ein Vormund nach dreimaliger Ladung nicht vor Gericht erscheint, wird ihm die Vormundschaft abgesprochen und er wird verfestet. Dies gilt insbesondere, wenn eine Jungfrau oder Witwe gegen ihn klagt, weil er sie aus ihrem Eigen, Lehen oder ihrer Leibzucht verdrängt. Verfestet bedeutet, dass er nicht mehr als Vormund anerkannt wird und der Richter stattdessen Vormund der Frau wird. Die Verfestigung erfolgt, wenn der Vormund nicht zur Gerichtsverhandlung erscheint, wie in den Belegen beschrieben [Ldr. I 41 § 1] [Ldr. I 67 § 2].

Zitatprüfung: **ok** · Kernbegriffe: Vormundschaft · 5049 ms

## cq-08: Wann wird der Richter selbst Vormund einer Frau?

Erkannte Konzepte: rolle:frau, rolle:vormund, rolle:richter  
Belege: Ldr. I 41 § 1 · Ldr. I 43 § 1 · Ldr. I 47 § 2 · Ldr. I 44 § 1 · Ldr. I 47 § 1 · Ldr. I 23 § 2 · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Richter (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Klage (begriff) · Begriff: Eigen (begriff) · Begriff: Lehen (begriff)  
Erwartet: lr-i-41 · Treffer: 1

> Direkte Antwort: Der Richter wird selbst Vormund einer Frau, wenn sie gegen ihren Vormund klagt und dieser nicht zu Gericht erscheint.
> 
> Erläuterung: Nach [Ldr. I 41 § 1] wird der Richter Vormund der Frau, wenn der beklagte Vormund nach drei Gerichtstagen nicht erscheint. In diesem Fall setzt der Richter die Frau von Gerichts wegen wieder in das Gut ein, aus dem sie verdrängt worden war. Zudem kann der Richter gemäß [Ldr. I 43 § 1] bei einer Notklage oder handhaften Tat, bei der die Frau keinen rechten Vormund zur Hand hat, einen Vormund bestellten.

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: – · 4812 ms

## cq-09: Wann darf oder muss der Richter einer Frau einen Vormund geben?

Erkannte Konzepte: rolle:frau, rolle:vormund, rolle:richter  
Belege: Ldr. I 43 § 1 · Ldr. I 44 § 1 · Ldr. I 41 § 1 · Ldr. I 47 § 2 · Ldr. I 47 § 1 · Ldr. I 46 § 1 · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Richter (begriff) · Begriff: Notklage (begriff) · Begriff: Handhafte Tat (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Schwertmage (begriff) · Begriff: Gerichtlicher Zweikampf (begriff)  
Erwartet: lr-i-43, lr-i-44 · Treffer: 1

> Der Richter muss einer Frau einen Vormund geben, wenn sie in einer Klage vor Gericht erscheint, und darf es in bestimmten Fällen tun, wenn sie keinen rechten Vormund zur Hand hat.  
> 
> Erläuterung: Nach [Ldr. I 43 § 1] muss der Richter einer Frau einen Vormund geben, wenn sie keine rechten Vormünder zur Hand hat, und darf es tun, wenn die Klage nicht zum Kampf führt. In [Ldr. I 44 § 1] muss der Richter einer Jungfrau oder Witwe einen Vormund geben, wenn sie gegen ihren Vormund klagt, weil er ihr Gut nimmt. In [Ldr. I 46 § 1] muss jede Frau in jeder Klage einen Vormund haben, weil man sie nicht überführen kann, was sie vor Gericht sagt oder tut.

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: – · 5415 ms

## cq-10: Wer kann Vormund einer Frau sein, wenn die Klage zum Zweikampf führt?

Erkannte Konzepte: rolle:frau, rolle:vormund, begriff:klage, rolle:klaeger  
Belege: Ldr. I 43 § 1 · Ldr. I 42 § 2 · Ldr. I 42 § 1 · Ldr. I 41 § 1 · Ldr. I 46 § 1 · Ldr. I 44 § 1 · Ldr. I 47 § 1 (querverweis von Ldr. I 43) · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Klage (begriff) · Begriff: Kläger (begriff)  
Erwartet: lr-i-43 · Treffer: 1

> Jeder ebenbürtige Schwertmage der Frau darf ihr Vormund sein, wenn die Klage zum Zweikampf führt.
> 
> Erläuterung: Nach dem Sachsenspiegel darf bei einer Klage, die zum Kampf führt, jeder ebenbürtige Schwertmage der Frau ihr Vormund sein. Ein Schwertmage ist eine Person, die im Kampf für jemanden kämpfen kann. Dies gilt speziell, wenn die Klage nicht zum Gerichtsverfahren, sondern zum Zweikampf führt. Der Vormund muss demnach demselben Stand oder Rang entsprechen wie die Frau, für die er Vormund ist.

Zitatprüfung: **verworfen** · Kernbegriffe: Schwertmage · 4373 ms

## cq-11: Müssen Frauen vor Gericht einen Vormund haben?

Erkannte Konzepte: rolle:frau, rolle:vormund  
Belege: Ldr. I 46 § 1 · Ldr. I 47 § 1 · Ldr. I 41 § 1 · Ldr. I 43 § 1 · Ldr. I 44 § 1 · Ldr. I 47 § 2 · Ldr. I 45 § 2 (gleiche Rolle) · Begriff: Frau (begriff) · Begriff: Vormund (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Klage (begriff)  
Erwartet: lr-i-46 · Treffer: 1

> Ja, Frauen müssen vor Gericht einen Vormund haben.  
> Erläuterung: Nach dem Sachsenspiegel müssen Jungfrauen und Frauen in jeder Klage einen Vormund haben, weil man sie dessen, was sie vor Gericht sagen oder tun, nicht überführen kann [Ldr. I 46 § 1]. Der Vormund ist eine Person, die eine andere (z. B. eine Frau) vor Gericht vertritt und deren Gut verwaltet [Begriff: Vormund]. Die Vormundschaft ist die rechtliche Vertretung und Gutsverwaltung für eine Person, die nicht selbst vor Gericht handelt [Begriff: Vormundschaft].

Zitatprüfung: **ok** · Kernbegriffe: jeder Klage · 4622 ms

## cq-12: Wer leistet den Eid, wenn eine Frau vor Gericht schwören muss?

Erkannte Konzepte: rolle:frau, begriff:eid  
Belege: Ldr. I 47 § 1 · Ldr. I 6 § 3 · Ldr. I 13 § 1 · Ldr. I 20 § 9 · Ldr. I 20 § 6 · Ldr. I 47 § 2 · Ldr. I 43 § 1 (querverweis von Ldr. I 47) · Ldr. I 7 § 1 (querverweis von Ldr. I 6) · Begriff: Frau (begriff) · Begriff: Eid (begriff) · Begriff: Vormund (begriff) · Begriff: Rechter (natürlicher) Vormund (begriff) · Begriff: Gewähr (Gewährschaft) (begriff)  
Erwartet: lr-i-47 · Treffer: 1

> Die Frau leistet den Eid selbst, nicht ihr Vormund. Der rechte Vormund leistet die Gewähr für sie.
> 
> Erläuterung: Wenn eine Frau vor Gericht schwören muss, ist sie selbst verpflichtet, den Eid zu leisten, nicht ihr Vormund [Ldr. I 47 § 1]. Der rechte Vormund leistet jedoch die Gewähr für sie, also verspricht er, für sie einzustehen [Ldr. I 47 § 1]. Ein Vormund ist eine Person, die eine andere vor Gericht vertritt [Begriff: Vormund]. Ein rechter Vormund ist der, der einer Person von Rechts wegen zusteht, wie beispielsweise der Ehemann [Begriff: Rechter (natürlicher) Vormund]. Ein Eid ist eine feierliche Versicherung der Wahrheit [Begriff: Eid].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: selbst · 5851 ms

## cq-13: Wie lange dauert die Vormundschaft eines vom Gericht bestellten Vormunds?

Erkannte Konzepte: rolle:vormund, rolle:gerichtlicher-vormund, begriff:vormundschaft  
Belege: Ldr. I 47 § 2 · Ldr. I 44 § 1 · Ldr. I 47 § 1 · Ldr. I 43 § 1 · Ldr. I 41 § 1 · Ldr. I 23 § 2 · Begriff: Vormund (begriff) · Begriff: Vom Gericht bestellter Vormund (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Frau (begriff) · Begriff: Gewähr (Gewährschaft) (begriff) · Begriff: Richter (begriff)  
Erwartet: lr-i-47 · Treffer: 1

> Die Vormundschaft eines vom Gericht bestellten Vormunds dauert nicht länger als die Gerichtssitzung [Ldr. I 47 § 2].  
> Erläuterung: Der vom Gericht bestellte Vormund hat keine Haftung zu befürchten, außer dass er die Wahrheit bekennen muss, wenn das Gericht ihn fragt. Seine Vormundschaft endet mit der Gerichtssitzung. Zu jedem Gerichtstag darf der Richter einen eigenen Vormund bestellen.

Zitatprüfung: **ok** · Kernbegriffe: Gericht · 3932 ms

## cq-14: Wer muss für eine Frau die Gewähr geloben und leisten?

Erkannte Konzepte: rolle:frau, begriff:gewaehrschaft  
Belege: Ldr. I 47 § 1 · Ldr. I 47 § 2 · Ldr. II 15 § 1 · Ldr. I 9 § 1 · Ldr. I 21 § 1 · Ldr. I 9 § 5 · Ldr. I 43 § 1 (querverweis von Ldr. I 47) · Begriff: Frau (begriff) · Begriff: Gewähr (Gewährschaft) (begriff) · Begriff: Eid (begriff) · Begriff: Vormund (begriff) · Begriff: Rechter (natürlicher) Vormund (begriff) · Begriff: Vom Gericht bestellter Vormund (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Richter (begriff)  
Erwartet: lr-i-47 · Treffer: 1

> Der rechte Vormund muss für eine Frau die Gewähr geloben und leisten.
> 
> Erläuterung: Nach dem Sachsenspiegel muss der rechte Vormund einer Frau die Gewähr geloben und leisten, wenn es bei ihr zu einem Eid kommt [Ldr. I 47 § 1]. Der rechte Vormund ist in der Regel der Ehemann oder ein nächster ebenbürtiger Schwertmage [Begriff: Rechter (natürlicher) Vormund]. Der vom Gericht bestellte Vormund leistet ebenfalls Gewähr, aber nur für die Dauer der Gerichtssitzung [Ldr. I 47 § 2].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Vormund · 4744 ms

## cq-15: Ab welchem Alter ist ein Mann mündig?

Erkannte Konzepte: rolle:mann, begriff:muendigkeit  
Belege: Ldr. I 42 § 1 · Ldr. I 25 § 2 · Ldr. I 23 § 1 · Ldr. I 42 § 2 · Ldr. I 2 § 1 · Ldr. I 23 § 2 · Begriff: Mann (begriff) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Klage (begriff) · Begriff: Buße und Wergeld (begriff)  
Erwartet: lr-i-42 · Treffer: 1

> Ein Mann ist ab 21 Jahren mündig.  
> Erläuterung: Nach dem Sachsenspiegel ist ein Mann ab dem Alter von über einundzwanzig Jahren zu seinen Tagen gekommen, was die Mündigkeit bedeutet [Ldr. I 42 § 1]. Dieses Alter wird als der Zeitpunkt angesehen, ab dem ein Mann sich selbst vertreten kann [Begriff: Mündigkeit (zu seinen Tagen kommen)].

Zitatprüfung: **ok** · Kernbegriffe: einundzwanzig · 3563 ms

## cq-16: Verliert ein alter Mann Buße oder Wergeld, wenn er einen Vormund nimmt?

Erkannte Konzepte: rolle:mann, rolle:vormund, begriff:muendigkeit, begriff:busse-wergeld  
Belege: Ldr. I 42 § 1 · Ldr. I 23 § 2 · Ldr. I 42 § 2 · Ldr. I 41 § 1 · Begriff: Mann (begriff) · Begriff: Vormund (begriff) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Buße und Wergeld (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Klage (begriff)  
Erwartet: lr-i-42 · Treffer: 1

> Nein, ein alter Mann verliert weder Buße noch Wergeld, wenn er einen Vormund nimmt.
> 
> Erläuterung: Nach dem Sachsenspiegel verliert ein Mann, der über sechzig Jahre alt ist, weder seine Buße noch sein Wergeld, wenn er einen Vormund nimmt [Ldr. I 42 § 1]. Dies gilt unabhängig davon, ob er einen Vormund hat oder nicht.

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: sechzig · 3337 ms

## cq-17: Woran erkennt man, ob jemand mündig ist, wenn sein Alter unbekannt ist?

Erkannte Konzepte: begriff:muendigkeit  
Belege: Ldr. I 42 § 1 · Ldr. I 23 § 1 · Ldr. I 25 § 2 · Ldr. I 23 § 2 · Ldr. I 42 § 2 · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Mann (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Klage (begriff) · Begriff: Buße und Wergeld (begriff) · Begriff: Schwertmage (begriff)  
Erwartet: lr-i-42 · Treffer: 1

> Man erkennt Mündigkeit anhand von körperlichen Merkmalen, wenn das Alter unbekannt ist. Erläuterung: Nach dem Sachsenspiegel ist jemand mündig, wenn er Haare am Bart, an der Scham und unter jedem Arm hat. Dies gilt als Zeichen dafür, dass er zu seinen Tagen gekommen ist. Einordnung: Diese Regel hilft, bei unbekanntem Alter die Mündigkeit zu bestimmen [Ldr. I 42 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Haare · 6655 ms

## cq-18: Wer hat die Gewere am Gut der Ehefrau?

Erkannte Konzepte: rolle:ehefrau, begriff:gewere  
Belege: Ldr. I 31 § 1 · Ldr. I 45 § 2 · Ldr. I 20 § 4 · Ldr. I 31 § 2 · Ldr. I 20 § 6 · Ldr. I 20 § 7 · Ldr. I 45 § 1 (querverweis von Ldr. I 31) · Begriff: Ehefrau (begriff) · Begriff: Gewere (begriff) · Begriff: Ehemann (begriff) · Begriff: Fahrende Habe (begriff) · Begriff: Gerade (begriff)  
Erwartet: lr-i-31 · Treffer: 1

> Der Ehemann hat die Gewere am Gut der Ehefrau.  
> Erläuterung: Mit der Heirat nimmt der Ehemann das ganze Gut der Ehefrau zu rechter Vormundschaft in seine Gewere [Ldr. I 31 § 2]. Die Ehefrau kann ohne Erlaubnis ihres Mannes nichts von ihrem Gut weggeben, weil er mit ihr in der Gewere sitzt [Ldr. I 45 § 2]. Ein [Begriff: Gewere] ist die rechtliche Herrschaft über ein Gut, und der Ehemann hat diese Herrschaft über das Gut seiner Ehefrau.

Zitatprüfung: **ok** · Kernbegriffe: Mann, Vormundschaft · 4515 ms

## cq-19: Was vererbt eine Frau, die vor ihrem Mann stirbt?

Erkannte Konzepte: rolle:mann, rolle:frau, rolle:ehemann, rolle:ehefrau  
Belege: Ldr. I 31 § 1 · Ldr. I 27 § 1 · Ldr. I 20 § 7 · Ldr. I 11 § 1 · Ldr. I 31 § 2 · Ldr. I 45 § 1 · Ldr. I 45 § 2 (querverweis von Ldr. I 31) · Begriff: Mann (begriff) · Begriff: Frau (begriff) · Begriff: Ehemann (begriff) · Begriff: Ehefrau (begriff) · Begriff: Gewere (begriff)  
Erwartet: lr-i-20, lr-i-31 · Treffer: 1

> Eine Frau vererbt ihre Gerade an ihre nächste Nichte, die ihr von weiblicher Seite verwandt ist, und ihr Erbe an den nächsten Verwandten, sei es Frau oder Mann.
> 
> Erläuterung: Nach dem Sachsenspiegel vererbt eine Frau zwei Dinge: ihre Gerade an ihre nächste weibliche Verwandte (die Nichte) und ihr Erbe an den nächsten Verwandten, unabhängig davon, ob es sich um eine Frau oder einen Mann handelt. Die Gerade bezieht sich auf ein bestimmtes Erbteil, das an die nächste weibliche Verwandte geht, während das Erbe allgemeiner ist und an den nächsten Verwandten fällt. Die Nichte hat hier Vorrang vor der Mutter des Mannes, wie in anderen Belegen beschrieben wird.

Zitatprüfung: **verworfen** · Kernbegriffe: Gerade · 5102 ms

## cq-20: In welches Recht fällt eine Witwe nach dem Tod ihres Mannes zurück?

Erkannte Konzepte: rolle:mann, rolle:witwe  
Belege: Ldr. I 45 § 1 · Ldr. I 20 § 3 · Ldr. I 20 § 2 · Ldr. I 27 § 1 · Ldr. I 25 § 4 · Ldr. I 20 § 7 · Ldr. I 31 § 2 (querverweis von Ldr. I 45) · Ldr. I 43 § 1 (querverweis von Ldr. I 45) · Begriff: Mann (begriff) · Begriff: Witwe (begriff) · Begriff: Ehemann (begriff) · Begriff: Ehefrau (begriff)  
Erwartet: lr-i-45 · Treffer: 1

> In das Recht ihrer Geburt.
> 
> Erläuterung: Nach dem Tod ihres Mannes fällt die Witwe in das Recht ihrer Geburt zurück, wie in [Ldr. I 45 § 1] beschrieben. Dies bedeutet, dass sie nicht mehr unter der Vormundschaft ihres Ehemannes steht, sondern wieder unter dem Recht ihres ursprünglichen Standes.

Zitatprüfung: **ok** · Kernbegriffe: Geburt · 3351 ms

## cq-21: Welche Gerichte müssen die Pfleghaften besuchen?

Erkannte Konzepte: rolle:pfleghafter  
Belege: Ldr. I 2 § 3 · Ldr. I 2 § 1 · Ldr. I 2 § 2 · Ldr. I 2 § 4 · Ldr. III 45 § 4 · Lnr. 79 § 1 · Begriff: Pfleghafter (begriff) · Begriff: Gerichtspflicht (Dingpflicht) (begriff) · Begriff: Eigen (begriff) · Begriff: Fronbote (begriff) · Begriff: Christ (jeder christliche Mann) (begriff) · Begriff: Mündigkeit (zu seinen Tagen kommen) (begriff) · Begriff: Schöffenbarfreier (begriff) · Begriff: Stände der Freien (begriff)  
Erwartet: lr-i-2 · Treffer: 1

> Die Pfleghaften müssen das Ding des Schultheißen besuchen.
> 
> Erläuterung: Nach dem Sachsenspiegel müssen die Pfleghaften alle sechs Wochen das Ding des Schultheißen besuchen [Ldr. I 2 § 3]. Zudem besuchen sie das Send des Dompröpsten [Ldr. I 2 § 2]. Es gibt keine weiteren Pflichten für die Pfleghaften bezüglich der Gerichte, die sie besuchen müssen.

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Schultheiß · 3787 ms

## cq-22: Was muss der Bauermeister im Gericht anzeigen?

Erkannte Konzepte: rolle:bauermeister, begriff:ruege  
Belege: Ldr. I 2 § 4 · Ldr. I 13 § 2 · Ldr. I 2 § 1 · Ldr. I 2 § 2 · Ldr. I 2 § 3 · Ldr. III 86 § 1 · Begriff: Bauermeister (begriff) · Begriff: Rüge (Anzeige von Vergehen) (begriff) · Begriff: Landsasse (begriff) · Begriff: Gerichtspflicht (Dingpflicht) (begriff) · Begriff: Ungericht (Straftat) (begriff) · Begriff: Kind / Minderjähriger (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Eid (begriff)  
Erwartet: lr-i-2 · Treffer: 1

> Der Bauermeister muss im Gericht das Gerüfte, blutende Wunden, gezückte Schwerter zum Schaden eines anderen, das Ausbleiben Dingpflichtiger und jedes Ungericht an Leib oder Hand anzeigen, sofern es nicht schon durch Klage vor Gericht gebracht ist.
> 
> Erläuterung: Der Bauermeister hat die Pflicht, bestimmte Vergehen im Gericht anzuzeigen, wie beispielsweise Gerüchte, blutige Verletzungen, gezückte Schwerter, das Nichterscheinen von Personen, die zum Gericht gehen müssen, und Straftaten an Leib oder Hand. Diese Pflicht gilt jedoch nicht, wenn die Tat bereits durch eine Klage vor Gericht behandelt wurde. Der Bauermeister ist also ein wichtiger Überbringer von Informationen im Gerichtsverfahren.

Zitatprüfung: **verworfen** · Kernbegriffe: Wunde · 5437 ms

## cq-23: Wer hat den ersten Heerschild?

Erkannte Konzepte: begriff:heerschild  
Belege: Ldr. I 3 § 2 · Ldr. I 25 § 4 · Ldr. I 27 § 2 · Ldr. I 25 § 3 · Ldr. I 3 § 1 · Begriff: Heerschild (begriff) · Begriff: König (begriff) · Begriff: Geistliche (Bischöfe, Äbte, Äbtissinnen) (begriff) · Begriff: Laienfürst (begriff) · Begriff: Freier Herr (begriff) · Begriff: Schöffenbarfreier (begriff) · Begriff: Ehefrau (begriff) · Begriff: Ehemann (begriff)  
Erwartet: lr-i-3 · Treffer: 1

> Der König hat den ersten Heerschild.
> 
> Erläuterung: Nach dem Sachsenspiegel ist der König der einzige, der den ersten Heerschild trägt. Dies ist eine klare Regel, die in mehreren Stellen des Textes erwähnt wird. Der erste Heerschild steht für den höchsten Rang in der lehnrechtlichen Ordnung. [Ldr. I 3 § 2]

Zitatprüfung: **ok** · Kernbegriffe: König · 3307 ms

## cq-24: Wem hat Gott das weltliche Schwert gegeben?

Erkannte Konzepte: –  
Belege: Ldr. I 1 § 1 · Ldr. III 63 § 1 · Ldr. III 44 § 1 · Lnr. 67 § 1 · Ldr. I 2 § 4 · Begriff: Papst (begriff) · Begriff: Zwei-Schwerter-Lehre (begriff) · Begriff: Kaiser (begriff) · Begriff: Geistliche (Bischöfe, Äbte, Äbtissinnen) (begriff)  
Erwartet: lr-i-1 · Treffer: 1

> Dem Kaiser hat Gott das weltliche Schwert gegeben.
> 
> Erläuterung: Nach der Zwei-Schwerter-Lehre [Ldr. I 1 § 1] hat Gott dem Kaiser das weltliche Schwert gegeben, während dem Papst das geistliche Schwert gehört. Der Kaiser ist somit der Träger des weltlichen Schwerts [Begriff: Kaiser].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Kaiser · 3022 ms

## cq-25: Wer erbt zuerst, wenn mehrere Verwandte vorhanden sind?

Erkannte Konzepte: –  
Belege: Ldr. I 9 § 2 · Ldr. I 27 § 1 · Ldr. I 27 § 2 · Ldr. I 17 § 1 · Ldr. III 76 § 1 · Ldr. I 4 § 1 · Begriff: Veräußerer (Verkäufer) (begriff) · Begriff: Erbe (begriff) · Begriff: Auflassung (begriff) · Begriff: Lehen (begriff)  
Erwartet: lr-i-3 · Treffer: 1

> Der Sohn erbt zuerst, gefolgt von der Tochter, wenn kein Sohn vorhanden ist.  
> Erläuterung: Nach dem Sachsenspiegel erbt der Sohn das Erbe von Vater und Mutter, Schwester und Bruder, bevor die Tochter es erbt [Ldr. I 17 § 1]. Wenn kein Sohn vorhanden ist, erbt die Tochter [Ldr. I 17 § 1]. Kinder des Sohnes und der Tochter erben vor Vater und Mutter, Bruder und Schwester des Verstorbenen [Ldr. I 17 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Erbe · 4418 ms

## cq-26: Welche Regeln gelten für Frauen (einschließlich Ehefrauen, Witwen und Jungfrauen)?

Erkannte Konzepte: rolle:frau, rolle:ehefrau, rolle:maget, rolle:witwe  
Belege: Ldr. I 45 § 2 · Ldr. I 45 § 1 · Ldr. I 41 § 1 · Ldr. I 44 § 1 · Ldr. I 46 § 1 · Ldr. I 37 § 1 · Ldr. I 31 § 1 (querverweis von Ldr. I 45) · Begriff: Frau (begriff) · Begriff: Ehefrau (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Witwe (begriff)  
Erwartet: lr-i-5, lr-i-11, lr-i-17, lr-i-20, lr-i-21, lr-i-22, lr-i-24, lr-i-25, lr-i-27, lr-i-31, lr-i-32, lr-i-33, lr-i-41, lr-i-45, lr-i-46, lr-i-47 · Treffer: 0.25

> Frauen, einschließlich Ehefrauen, Witwen und Jungfrauen, unterliegen in vielen Fällen der Vormundschaft eines Mannes und haben eingeschränkte Rechte, Gut zu verwalten oder zu veräußern [Ldr. I 45 § 2]. Ehefrauen benötigen die Erlaubnis ihres Mannes, um Gut zu vergeben oder Leibzucht aufzugeben, während Jungfrauen und unverheiratete Frauen dies ohne Erlaubnis ihres Vormunds tun können, es sei denn, der Vormund ist Erbe an dem Gut [Ldr. I 45 § 2]. Witwen fallen nach dem Tod ihres Ehemannes in das Recht ihrer Geburt zurück und benötigen einen neuen Vormund, der ihr Schwertmage sein muss [Ldr. I 45 § 1]. In jeder Klage müssen Frauen einen Vormund haben, da sie vor Gericht nicht selbst über ihre Aussagen oder Handlungen Rechenschaft ablegen können [Ldr. I 46 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Vormund · 6516 ms

## cq-27: Welche Artikel verweisen auf Ldr. I 45?

Erkannte Konzepte: –  
Belege: Wissen: Aufbau: Landrecht und Lehnrecht (wissen) · Wissen: Kirchliche Kritik (wissen) · Ldr. III 44 § 3 · Ldr. II 46 § 1 · Lnr. 40 § 1 · Ldr. I 25 § 4  
Erwartet: lr-i-23, lr-i-31, lr-i-41, lr-i-42 · Treffer: 0

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ablehnung** · Kernbegriffe: – · 1174 ms

## cq-28: Darf eine Witwe wieder heiraten?

Erkannte Konzepte: rolle:witwe  
Belege: Ldr. I 41 § 1 · Ldr. I 31 § 2 · Ldr. I 20 § 2 · Ldr. I 45 § 1 · Ldr. I 20 § 3 · Ldr. I 24 § 1 · Ldr. I 44 § 1 (querverweis von Ldr. I 41) · Begriff: Witwe (begriff) · Begriff: Jungfrau (Maget) (begriff) · Begriff: Vormund (begriff) · Begriff: Klage (begriff) · Begriff: Eigen (begriff)  
Erwartet: (keine Aussage) · Treffer: –

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ablehnung** · Kernbegriffe: – · 1736 ms

## cq-29: Welche Strafe steht auf Diebstahl?

Erkannte Konzepte: –  
Belege: Ldr. II 13 § 1 · Ldr. I 39 § 1 · Ldr. I 6 § 2 · Ldr. I 38 § 1 · Ldr. II 13 § 6 · Ldr. II 13 § 3 · Ldr. I 38 § 3 (querverweis von Ldr. I 39) · Begriff: Rechtloser (begriff) · Begriff: Rechtlosigkeit (begriff) · Begriff: Unschuldseid (begriff) · Begriff: Gottesurteil (begriff) · Begriff: Gerichtlicher Zweikampf (begriff) · Begriff: Erbe (begriff) · Begriff: Nachlassschulden (Erbenhaftung) (begriff) · Begriff: Fahrende Habe (begriff)  
Erwartet: lr-ii-13 · Treffer: 1

> Die Strafe für Diebstahl ist die Todesstrafe durch den Galgen [Ldr. II 13 § 1]. Ausnahmen gelten, wenn der Diebstahl im Dorf bei Tag geschieht und der Wert des gestohlenen Gutes weniger als drei Schillinge beträgt; in diesem Fall darf der Bauermeister den Täter am selben Tag richten, indem er ihn am Leben lässt, ihm drei Schillinge ablöst oder ihn am selben Tag mit Haut und Haar richten lässt [Ldr. II 13 § 1].

Zitatprüfung: **ok** · Kernbegriffe: – · 4187 ms

## cq-30: Was darf ein Mann seiner Frau als Morgengabe geben?

Erkannte Konzepte: rolle:mann, rolle:frau, rolle:ehemann, rolle:ehefrau, begriff:morgengabe  
Belege: Ldr. I 20 § 8 · Ldr. I 20 § 1 · Ldr. I 20 § 4 · Ldr. I 20 § 9 · Ldr. I 20 § 6 · Ldr. I 24 § 1 · Ldr. I 21 § 1 (querverweis von Ldr. I 20) · Ldr. I 22 § 4 (querverweis von Ldr. I 20) · Ldr. I 24 § 4 (querverweis von Ldr. I 20) · Begriff: Mann (begriff) · Begriff: Frau (begriff) · Begriff: Ehemann (begriff) · Begriff: Ehefrau (begriff) · Begriff: Morgengabe (begriff) · Begriff: Mann von ritterlicher Art (begriff)  
Erwartet: lr-i-20 · Treffer: 1

> Ein Mann von ritterlicher Art darf seiner Frau am Morgen, wenn er mit ihr vor dem Essen zu Tisch geht, ohne Erlaubnis der Erben einen Knecht oder eine Magd, die noch unmündig sind, sowie Zäune, Gebäude und Weidevieh als Morgengabe geben. Ein Mann, der nicht von ritterlicher Art ist, darf seiner Frau als Morgengabe nur das beste Pferd oder Stück Vieh geben, das er hat.
> 
> Erläuterung: Ein Mann von ritterlicher Art hat das Recht, seiner Frau eine umfangreichere Morgengabe zu geben als ein Mann, der nicht von ritterlicher Art ist. Die Morgengabe umfasst bei einem Mann von ritterlicher Art Knechte oder Magden, Zäune, Gebäude und Weidevieh. Ein Mann, der nicht von ritterlicher Art ist, darf seiner Frau nur das beste Pferd oder Stück Vieh geben.

Zitatprüfung: **verworfen** · Kernbegriffe: Morgengabe · 6118 ms

## cq-31: Wie lange dauert der Mutterschutz?

Erkannte Konzepte: –  
Belege: Ldr. I 47 § 2 · Ldr. III 75 § 3 · Ldr. I 20 § 2 · Lnr. 68 § 13 · Ldr. I 42 § 2 · Ldr. I 42 § 1 · Ldr. I 43 § 1 (querverweis von Ldr. I 47) · Begriff: Vom Gericht bestellter Vormund (begriff) · Begriff: Frau (begriff) · Begriff: Gewähr (Gewährschaft) (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Richter (begriff)  
Erwartet: (keine Aussage) · Treffer: –

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ablehnung** · Kernbegriffe: – · 1798 ms

## cq-32: Was regelt der Sachsenspiegel zum Buchdruck?

Erkannte Konzepte: –  
Belege: Ldr. I 18 § 3 · Ldr. I 18 § 1 · Ldr. I 18 § 2 · Ldr. I 30 § 1 · Ldr. I 61 § 4 · Ldr. II 66 § 1 · Ldr. I 17 § 1 (querverweis von Ldr. I 18) · Ldr. I 19 § 2 (querverweis von Ldr. I 18) · Begriff: Sachse (begriff) · Begriff: Urteilsschelte (begriff) · Begriff: Gerichtlicher Zweikampf (begriff)  
Erwartet: (keine Aussage) · Treffer: –

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ablehnung** · Kernbegriffe: – · 1836 ms

## cq-33: Was darf ein Mann von ritterlicher Art seiner Frau als Morgengabe geben?

Erkannte Konzepte: rolle:mann, rolle:frau, rolle:ehemann, rolle:ehefrau, rolle:ritterbuertiger, begriff:morgengabe  
Belege: Ldr. I 20 § 1 · Ldr. I 20 § 8 · Ldr. I 20 § 4 · Ldr. I 20 § 9 · Ldr. I 20 § 6 · Ldr. I 20 § 7 · Ldr. I 21 § 1 (querverweis von Ldr. I 20) · Ldr. I 22 § 4 (querverweis von Ldr. I 20) · Ldr. I 24 § 1 (querverweis von Ldr. I 20) · Begriff: Mann (begriff) · Begriff: Frau (begriff) · Begriff: Ehemann (begriff) · Begriff: Ehefrau (begriff) · Begriff: Mann von ritterlicher Art (begriff)  
Erwartet: lr-i-20 · Treffer: 1

> Ein Mann von ritterlicher Art darf seiner Frau als Morgengabe einen Knecht oder eine Magd, die noch unmündig sind, sowie Zäune, Gebäude und Weidevieh geben [Ldr. I 20 § 1].  
> 
> Erläuterung: Dies gilt, wenn der Mann am Morgen vor dem Essen zu Tisch geht und die Morgengabe ohne Erlaubnis der Erben gibt. Ein „Mann von ritterlicher Art“ ist ein Mann ritterlicher Abkunft, der im Sachsenspiegel als jemand mit besonderen Rechten beschrieben wird [Begriff: Mann von ritterlicher Art].

Zitatprüfung: **ok** · Kernbegriffe: Knecht, Magd, Zäune, Vieh · 4436 ms

## cq-34: Wer erbt, wenn ein Mann ohne Kinder stirbt und sein Vater schon tot ist?

Erkannte Konzepte: rolle:mann, rolle:vater  
Belege: Ldr. I 17 § 1 · Ldr. I 11 § 1 · Ldr. I 13 § 1 · Ldr. I 33 § 1 · Ldr. I 37 § 1 · Begriff: Mann (begriff) · Begriff: Vater (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Mutter (begriff)  
Erwartet: lr-i-17 · Treffer: 1

> Die Mutter erbt, wenn ein Mann ohne Kinder stirbt und sein Vater bereits tot ist.
> 
> Erläuterung: Nach dem Sachsenspiegel erbt die Mutter das Erbe, wenn der Vater des Verstorbenen nicht mehr lebt. Das gilt, solange der Vater nicht mehr vorhanden ist, und die Mutter erbt mit besserem Recht als der Bruder des Verstorbenen [Ldr. I 17 § 1].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Mutter, Bruder · 3551 ms

## cq-35: Welche Rechte behielten die Sachsen gegen den Willen Karls?

Erkannte Konzepte: rolle:sachse  
Belege: Ldr. I 18 § 1 · Ldr. I 18 § 3 · Ldr. I 18 § 2 · Ldr. I 29 § 1 · Ldr. Vorr. § 3 · Ldr. III 53 § 1 · Ldr. I 17 § 1 (querverweis von Ldr. I 18) · Begriff: Sachse (begriff) · Begriff: Urteilsschelte (begriff) · Begriff: Gerichtlicher Zweikampf (begriff) · Begriff: Unschuldseid (begriff)  
Erwartet: lr-i-18 · Treffer: 1

> Die Sachsen behielten drei Rechte gegen den Willen Karls: das schwäbische Recht, das Recht, ein Urteil zu schelten und den Gerichtlichen Zweikampf, sowie das Recht, sich durch den Unschuldseid zu befreien.
> 
> Erläuterung: Das erste Recht ist das schwäbische Recht, das wegen der Frauen besteht [Ldr. I 18 § 1]. Das zweite Recht ist, dass ein Sachse ein Urteil schelten darf, sich auf seine „vordere Hand“ und die größere Zahl berufen und es selbsiebt gegen sieben andere ausfechten darf [Ldr. I 18 § 3]. Das dritte Recht ist, dass jemand, der etwas nicht vor Gericht getan hat, sich mit seinem Unschuldseid davon befreien kann [Ldr. I 18 § 2].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Unschuld, Urteil · 5882 ms

## cq-36: Können Schwaben von der weiblichen Seite erben?

Erkannte Konzepte: rolle:erbe, begriff:erbe, rolle:schwabe  
Belege: Ldr. I 17 § 2 · Ldr. I 27 § 1 · Ldr. I 19 § 1 · Ldr. I 29 § 1 · Ldr. I 19 § 2 · Ldr. I 17 § 1 · Ldr. I 3 § 2 (querverweis von Ldr. I 17) · Begriff: Erbe (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Schwabe (begriff) · Begriff: Frau (begriff)  
Erwartet: lr-i-17 · Treffer: 1

> Nein, Schwaben können von der weiblichen Seite nicht erben.
> 
> Erläuterung: Nach dem Sachsenspiegel ist der Schwabe von der weiblichen Seite erbunfähig, weil die Frauen in seinem Geschlecht aufgrund der Missetat ihrer Vorfahren erblos gemacht wurden [Ldr. I 17 § 2]. Dies gilt speziell für den Schwaben, der anders als der Sachse nicht von der weiblichen Seite erben kann.

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Missetat · 3812 ms

## cq-37: Was muss ein Vater seinen Kindern nach dem Tod der Mutter herausgeben?

Erkannte Konzepte: rolle:vater, rolle:mutter  
Belege: Ldr. I 11 § 1 · Ldr. I 25 § 5 · Ldr. I 17 § 1 · Ldr. I 33 § 1 · Ldr. I 13 § 1 · Begriff: Vater (begriff) · Begriff: Mutter (begriff) · Begriff: Kind / Minderjähriger (begriff) · Begriff: Vormundschaft (begriff)  
Erwartet: lr-i-11 · Treffer: 1

> Der Vater muss seinen Kindern nach dem Tod der Mutter das ganze Gut ihrer Mutter zurückgeben, es sei denn, es ist ihm durch Unglück und ohne seine Schuld verloren gegangen.
> 
> Erläuterung: Wenn ein Vater seine Kinder nach dem Tod ihrer Mutter in Vormundschaft hält, muss er ihnen das ganze Gut ihrer Mutter zurückgeben, wenn sie sich von ihm trennen. Dies gilt jedoch nicht, wenn das Gut durch Unglück und ohne die Schuld des Vaters verloren gegangen ist [Ldr. I 11 § 1].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Gut, Mutter · 4277 ms

## cq-38: Muss ein Bruder den Schaden mittragen, wenn sein Bruder das gemeinsame Gut verspielt?

Erkannte Konzepte: rolle:bruder, begriff:gemeinschaftsgut  
Belege: Ldr. I 12 § 1 · Lnr. 32 § 2 · Lnr. 32 § 3 · Ldr. I 14 § 1 · Ldr. I 14 § 2 · Lnr. 8 § 1 · Ldr. I 13 § 1 (querverweis von Ldr. I 12) · Begriff: Bruder (begriff) · Begriff: Gemeinsames Gut (begriff) · Begriff: Ehemann (begriff)  
Erwartet: lr-i-12 · Treffer: 1

> Nein, ein Bruder muss den Schaden nicht mittragen, wenn sein Bruder das gemeinsame Gut verspielt.
> 
> Erläuterung: Nach dem Sachsenspiegel ist das gemeinsame Gut von Brüdern so gestaltet, dass Gewinn und Schaden gemeinsam sind, aber wenn ein Bruder sein Gut ohne Zustimmung der Mitberechtigten verspielt, verhurt oder verschwendet, trägt er den Schaden allein [Ldr. I 12 § 1]. Das bedeutet, dass der Schaden nicht auf die anderen Brüder übergeht, wenn ein Bruder eigenmächtig handelt.

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: allein · 4446 ms

## cq-39: Was muss die Witwe als Heergewäte herausgeben?

Erkannte Konzepte: rolle:witwe, begriff:heergewaete  
Belege: Ldr. I 22 § 4 · Ldr. I 23 § 1 · Ldr. I 24 § 1 · Ldr. I 22 § 5 · Ldr. I 22 § 1 · Ldr. I 27 § 2 · Ldr. I 20 § 3 (querverweis von Ldr. I 22) · Begriff: Witwe (begriff) · Begriff: Heergewäte (begriff) · Begriff: Unschuldseid (begriff) · Begriff: Schwertmage (begriff) · Begriff: Sohn (begriff) · Begriff: Vormundschaft (begriff)  
Erwartet: lr-i-22 · Treffer: 1

> Die Witwe muss als Heergewäte das Schwert ihres Mannes, das beste Ross gesattelt oder das beste Pferd, den besten Harnisch, den er für seinen Leib hatte, und einen Heerpfühl (ein Bett, ein Kissen, ein Leintuch, ein Tischtuch, zwei Becken und ein Handtuch) herausgeben [Ldr. I 22 § 4].  
> 
> Erläuterung: Das Heergewäte besteht aus spezifischen Gegenständen, die der Witwe gehören oder die sie nach dem Tod ihres Mannes übergeben muss. Wenn sie einige dieser Dinge nicht besitzt, muss sie sie nicht geben, wenn sie für jede Forderung einzeln ihren Unschuldseid leistet. Ausnahme: Wenn etwas nachweislich vorhanden ist, kann weder sie noch der Mann einen Unschuldseid leisten.

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Schwert, Pferd, Harnisch · 5994 ms

## cq-40: Behält eine geschiedene Frau ihre Leibzucht?

Erkannte Konzepte: rolle:frau, begriff:leibzucht  
Belege: Ldr. I 21 § 2 · Ldr. I 32 § 1 · Ldr. I 21 § 1 · Ldr. I 45 § 2 · Ldr. I 41 § 1 · Ldr. III 74 § 1 · Begriff: Frau (begriff) · Begriff: Leibzucht (begriff) · Begriff: Erbe (begriff) · Begriff: Gewere (begriff) · Begriff: Ehefrau (begriff) · Begriff: Eigen (begriff)  
Erwartet: lr-i-21 · Treffer: 1

> Ja, eine geschiedene Frau behält ihre Leibzucht, sofern sie mit Recht geschieden wird.  
> Erläuterung: Nach [Ldr. I 21 § 2] und [Ldr. III 74 § 1] behält eine Frau ihre Leibzucht, wenn sie mit Recht geschieden wird, auch wenn der Mann ihr die Leibzucht an seinem Eigen gegeben hat. Die Leibzucht bleibt ihr erhalten, unabhängig davon, ob sie das Gut weiterhin nutzen kann oder nicht.

Zitatprüfung: **ok** · Kernbegriffe: Leibzucht, behält · 4225 ms

## cq-41: Was geschieht mit einem Nachlass, für den es keinen Erben gibt?

Erkannte Konzepte: rolle:erbe, begriff:erbe  
Belege: Ldr. I 6 § 1 · Ldr. I 6 § 4 · Ldr. I 6 § 2 · Ldr. I 5 § 3 · Ldr. I 17 § 1 · Begriff: Erbe (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Nachlassschulden (Erbenhaftung) (begriff) · Begriff: Zeugenbeweis (Gerichtszeugnis) (begriff) · Begriff: Fahrende Habe (begriff) · Begriff: Bürgschaft und Gelöbnis (begriff)  
Erwartet: lr-i-28 · Treffer: 0

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ablehnung** · Kernbegriffe: – · 1781 ms

## cq-42: Verliert ein Mann sein Lehen, wenn er ins Kloster geht?

Erkannte Konzepte: rolle:mann, begriff:lehen  
Belege: Ldr. I 25 § 3 · Ldr. I 25 § 4 · Ldr. I 25 § 5 · Ldr. I 25 § 2 · Ldr. I 4 § 1 · Ldr. I 38 § 2 · Begriff: Mann (begriff) · Begriff: Lehen (begriff) · Begriff: Mönch (begriff) · Begriff: Lehnrecht (begriff) · Begriff: Heerschild (begriff) · Begriff: Zeugenbeweis (Gerichtszeugnis) (begriff)  
Erwartet: lr-i-25 · Treffer: 1

> Ja, ein mündiger Mann verliert sein Lehen, wenn er ins Kloster geht, es sei denn, er ist ohne den Willen seiner Ehefrau eingetreten und wird nach Sendrecht von ihr zurückgefordert.
> 
> Erläuterung: Tritt ein mündiger Mann ins Kloster ein, verliert er sein Lehen, weil er den Heerschild aufgegeben hat [Ldr. I 25 § 3]. Ausnahme: Ist er ohne den Willen seiner Ehefrau eingetreten und wird nach Sendrecht von ihr zurückgefordert, behält er sein Landrecht, nicht aber sein Lehen [Ldr. I 25 § 4]. Ein Mann darf seinen Heerschild auch ohne Zustimmung seiner Frau niederlegen [Ldr. I 25 § 4].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Lehen, Heerschild · 5306 ms

## cq-43: Muss der Vormund dem Erben des Kindes Rechenschaft ablegen?

Erkannte Konzepte: rolle:vormund, rolle:erbe, begriff:erbe  
Belege: Ldr. I 23 § 2 · Ldr. I 45 § 2 · Ldr. I 11 § 1 · Ldr. I 23 § 1 · Ldr. I 42 § 2 · Begriff: Vormund (begriff) · Begriff: Erbe (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Rechter (natürlicher) Vormund (begriff) · Begriff: Kind / Minderjähriger (begriff) · Begriff: Vormundschaft (begriff)  
Erwartet: lr-i-23 · Treffer: 1

> Ja, der Vormund muss dem Erben des Kindes Rechenschaft ablegen, außer wenn er selbst Erbe ist.
> 
> Erläuterung: Nach dem Sachsenspiegel muss der Vormund des Kindes dem Erben des Kindes Jahr für Jahr Rechenschaft über das Gut des Kindes geben, solange das Kind mündig geworden ist. Dies gilt nicht, wenn der Vormund zugleich Erbe ist. Der Begriff „Erbe“ bezeichnet die Person, der ein Nachlass oder Gut nach dem Tod eines anderen zufällt [Begriff: Erbe]. Der Vormund ist die Person, die eine andere (z. B. ein Kind) vor Gericht vertritt und deren Gut verwaltet [Begriff: Vormund].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Jahr, Erbe · 5141 ms

## cq-44: Was gehört zur Gerade einer Frau?

Erkannte Konzepte: rolle:frau, begriff:gerade  
Belege: Ldr. I 24 § 3 · Ldr. I 27 § 1 · Ldr. I 20 § 7 · Ldr. I 5 § 3 · Ldr. I 31 § 1 · Ldr. I 20 § 4 · Begriff: Frau (begriff) · Begriff: Gerade (begriff) · Begriff: Witwe (begriff) · Begriff: Erbe (begriff) · Begriff: Erbe (Nachlass) (begriff)  
Erwartet: lr-i-24 · Treffer: 1

> Zur Gerade einer Frau gehören unter anderem Schafe, Gänse, Kisten mit aufklappbarem Deckel, Garn, Betten, Kissen, Tücher, Becken, Leuchter, Leinen, Frauenkleider, Ringe, Armgold, Kopfschmuck, Psalter und Andachtsbücher, Sessel, Truhen, Teppiche, Wandbehänge und Kopfputz [Ldr. I 24 § 3]. Ungeschnittenes Tuch sowie unverarbeitetes Gold und Silber gehören nicht zur Gerade [Ldr. I 24 § 3].

Zitatprüfung: **ok** · Kernbegriffe: Schafe, Gänse, Kleider · 4374 ms

## cq-45: Wem gehört ein Schatz, der in der Erde gefunden wird?

Erkannte Konzepte: –  
Belege: Ldr. I 35 § 1 · Ldr. I 20 § 2 · Ldr. Vorr. § 3 · Ldr. III 47 § 1 · Ldr. I 24 § 4 · Ldr. III 66 § 3 · Ldr. I 21 § 2 (querverweis von Ldr. I 20) · Ldr. I 22 § 1 (querverweis von Ldr. I 20) · Begriff: König (begriff) · Begriff: Schatzfund (begriff) · Begriff: Witwe (begriff)  
Erwartet: lr-i-35 · Treffer: 1

> Der Schatz, der in der Erde gefunden wird, gehört der königlichen Gewalt, wenn er tiefer liegt als der Pflug geht.
> 
> Erläuterung: Nach dem Sachsenspiegel gehört ein Schatz, der tiefer in der Erde vergraben ist als ein Pflug reicht, der königlichen Gewalt. Dies gilt unabhängig davon, wo der Schatz gefunden wird. Der Begriff „königliche Gewalt“ bezieht sich auf die Macht des Königs, wie im [Begriff: König] definiert.

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Pflug, königlich · 4084 ms

## cq-46: Wer ist nach dem Sachsenspiegel rechtlos?

Erkannte Konzepte: rolle:rechtloser, begriff:rechtlosigkeit  
Belege: Ldr. I 38 § 2 · Ldr. I 38 § 1 · Ldr. III 70 § 1 · Ldr. I 48 § 1 · Ldr. I 38 § 3 · Ldr. II 18 § 2 · Ldr. I 39 § 1 (querverweis von Ldr. I 38) · Ldr. I 16 § 1 (querverweis von Ldr. I 38) · Begriff: Rechtloser (begriff) · Begriff: Rechtlosigkeit (begriff) · Begriff: Reichsacht (begriff)  
Erwartet: lr-i-38 · Treffer: 1

> Lohnkämpfer und ihre Kinder, Spielleute, unehelich Geborene, überführte Diebe und Räuber sowie wer Jahr und Tag in der Reichsacht ist, sind rechtlos [Ldr. I 38 § 1].  
> Erläuterung: Diese Gruppen verlieren ihr Recht, wodurch sie nicht mehr vor Gericht eideswürdig sein können und bestimmte Rechte, wie das Erwerben ehelicher Kinder, verlieren [Ldr. I 38 § 3].  
> Einordnung: Rechtlosigkeit bedeutet eine Minderung der Rechtsstellung, wodurch betroffene Personen nicht mehr mit Eid unschuldig werden können [Begriff: Rechtlosigkeit].

Zitatprüfung: **ok** · Kernbegriffe: Spielleute, unehelich · 5077 ms

## cq-47: Wie kann sich ein Rechtloser gegen den Vorwurf des Diebstahls verteidigen?

Erkannte Konzepte: rolle:rechtloser  
Belege: Ldr. I 39 § 1 · Ldr. I 38 § 1 · Ldr. I 38 § 3 · Ldr. I 48 § 3 · Ldr. I 6 § 2 · Ldr. I 38 § 2 · Begriff: Rechtloser (begriff) · Begriff: Rechtlosigkeit (begriff) · Begriff: Unschuldseid (begriff) · Begriff: Gottesurteil (begriff)  
Erwartet: lr-i-39 · Treffer: 1

> Ein Rechtloser kann sich gegen den Vorwurf des Diebstahls nicht mit Eid verteidigen, sondern muss eine der drei Gottesurteilsformen wählen: glühendes Eisen tragen, in einen siedenden Kessel greifen oder sich gegen einen Kämpen verteidigen [Ldr. I 39 § 1].
> 
> Erläuterung: Ein Rechtloser ist nach Ldr. I 38 § 1 und Ldr. I 38 § 2 jemand, der aufgrund von Diebstahl, Raub oder anderen Gründen rechtlos ist. Solche Personen können sich nicht mit Eid reinigen, wie in Ldr. I 39 § 1 festgelegt ist. Stattdessen haben sie die Wahl zwischen drei Formen des Gottesurteils, um sich zu verteidigen. Diese Formen sind in Ldr. I 39 § 1 beschrieben.

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Eisen, Kessel · 5936 ms

## cq-48: Erbt ein Kind, das erst nach dem Tod seines Vaters geboren wird?

Erkannte Konzepte: rolle:vater  
Belege: Ldr. I 11 § 1 · Ldr. I 17 § 1 · Ldr. I 13 § 1 · Ldr. I 10 § 1 · Begriff: Vater (begriff) · Begriff: Kind / Minderjähriger (begriff) · Begriff: Vormundschaft (begriff) · Begriff: Ehefrau (begriff) · Begriff: Vormund (begriff) · Begriff: Mündel (begriff) · Begriff: Erbe (Nachlass) (begriff) · Begriff: Mutter (begriff)  
Erwartet: lr-i-33 · Treffer: 0

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage.

Zitatprüfung: **ablehnung** · Kernbegriffe: – · 1657 ms

## cq-49: Was geschieht mit dem Eigen und Lehen eines Geächteten?

Erkannte Konzepte: begriff:eigen, begriff:lehen  
Belege: Ldr. I 38 § 2 · Ldr. I 38 § 3 · Ldr. I 34 § 2 · Ldr. I 38 § 1 · Lnr. 55 § 2 · Ldr. I 9 § 1 · Ldr. I 39 § 1 (querverweis von Ldr. I 38) · Begriff: Eigen (begriff) · Begriff: Lehen (begriff) · Begriff: Reichsacht (begriff) · Begriff: Rechtlosigkeit (begriff) · Begriff: Erbe (begriff)  
Erwartet: lr-i-38 · Treffer: 1

> Das Eigen des Geächteten geht an die königliche Gewalt, das Lehen an den Herrn.  
> Erläuterung: Wer Jahr und Tag in der Reichsacht ist, wird rechtlos, wodurch das Lehen dem Herrn und das Eigen der königlichen Gewalt zufällt [Ldr. I 38 § 2]. Die Erben können das Eigen innerhalb eines Jahres und Tages mit ihrem Eid aus der königlichen Gewalt holen, es sei denn, echte Not hat sie daran gehindert [Ldr. I 38 § 2]. Das Eigen von Dienstleuten kann nicht in die königliche Gewalt kommen, wenn sie sich an ihrem Recht verwirken [Ldr. I 38 § 2].  
> Einordnung: Dies zeigt, wie die Rechtlosigkeit die Vermögensverhältnisse beeinflusst [Begriff: Rechtlosigkeit].

Zitatprüfung: **ok** · Kernbegriffe: Jahr und Tag, königliche · 5639 ms

## cq-50: Darf ein Mann sein Eigen ohne Erlaubnis des Richters weggeben?

Erkannte Konzepte: rolle:mann, rolle:richter, begriff:eigen  
Belege: Ldr. I 34 § 1 · Ldr. I 45 § 2 · Ldr. I 31 § 1 · Ldr. I 34 § 3 · Ldr. I 8 § 1 · Ldr. I 34 § 2 · Ldr. I 52 § 1 (querverweis von Ldr. I 34) · Begriff: Mann (begriff) · Begriff: Richter (begriff) · Begriff: Eigen (begriff) · Begriff: Veräußerer (Verkäufer) (begriff) · Begriff: Auflassung (begriff) · Begriff: Ehefrau (begriff) · Begriff: Verfügung über Gut (begriff)  
Erwartet: lr-i-34 · Treffer: 1

> Ja, ein Mann darf sein Eigen ohne Erlaubnis des Richters weggeben, sofern er eine halbe Hufe und eine Hofstätte behält, auf der man einen Wagen wenden kann.
> 
> Erläuterung: Nach dem Sachsenspiegel darf ein Mann sein Eigen mit Zustimmung der Erben weggeben, ohne dass der Richter seine Erlaubnis erteilen muss, solange er eine halbe Hufe und eine Hofstätte behält [Ldr. I 34 § 1]. Allerdings muss er dem Richter seine Rechte leisten. Wenn der Richter die Veräußerung zu Unrecht verweigert, kann der Mann das Eigen vor dem König vergeben, wenn dieser nach Sachsen kommt, sofern bezeugt ist, dass der Richter es zu Unrecht verweigert hat [Ldr. I 34 § 3].

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Erben, Hufe · 5611 ms
