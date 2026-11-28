# Evaluation: Antworten mit qwen3.5:4b (Ollama, Stellvertreter)

```json
{
  "modell": "qwen3.5:4b",
  "embedding": "Xenova/multilingual-e5-small",
  "fragen": 30,
  "retrieval": {
    "recallMittel": 0.968,
    "ersterTrefferAufRang1": 19,
    "ohneTreffer": []
  },
  "antworten": {
    "zitateOk": 10,
    "verworfen": [
      "cq-01",
      "cq-03",
      "cq-04",
      "cq-05",
      "cq-06",
      "cq-07",
      "cq-08",
      "cq-10",
      "cq-13",
      "cq-14",
      "cq-15",
      "cq-16",
      "cq-17",
      "cq-19",
      "cq-20",
      "cq-21",
      "cq-22",
      "cq-24",
      "cq-27",
      "cq-30"
    ],
    "teilweiseUnbelegt": [],
    "erwarteterArtikelZitiert": "8/27",
    "ablehnungKorrekt": "28/30",
    "kernStichworte": "30/30",
    "mittlereDauerMs": 1248
  }
}
```

## cq-01: Wer ist Vormund einer Witwe?

Erkannte Konzepte: rolle:witwe, rolle:vormund  
Belege: Ldr. I 41 § 1 · Ldr. I 45 § 1 · Ldr. I 45 § 2 · Ldr. I 42 § 1 · Ldr. I 47 § 2  
Erwartet: lr-i-45 · Treffer: 1

> Nach dem Tod des Mannes muss der nächste ebenbürtige Schwertmage der Frau ihr Vormund sein. Der Vormund ihres Mannes ist danach nicht zuständig. Eine Witwe erhält nach dem Tod ihres Ehemannes das Recht ihrer Geburt zurück. Sie wird von seinem Recht frei und behält ihr Geburtsrecht.

Zitatprüfung: **verworfen** · Kernbegriffe: Schwertmage, ebenbürtig · 7752 ms

## cq-02: Wer ist Vormund einer Ehefrau?

Erkannte Konzepte: rolle:ehefrau, rolle:vormund  
Belege: Ldr. I 45 § 2 · Ldr. I 41 § 1 · Ldr. I 45 § 1 · Ldr. I 42 § 1 · Ldr. I 31 § 1  
Erwartet: lr-i-42, lr-i-45 · Treffer: 1

> Der Ehemann ist der Vormund seiner Frau, sobald sie in sein Bett geht [Ldr. I 45 § 1]. Stirbt der Mann, ist die Frau von seinem Recht frei und muss dann ihr nächster ebenbürtiger Schwertmage als Vormund haben [Ldr. I 45 § 1]. Jungfrauen und unverheiratete Frauen haben einen Vormund, wobei dieser Erbe am Eigen sein kann, ohne dass eine Erlaubnis zum Verkauf benötigt wird [Ldr. I 45 § 2]. Ein Mann darf vor und nach seinen Tagen einen Vormund haben, wenn er ihn braucht oder will [Ldr. I 42 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Mann · 1286 ms

## cq-03: Was darf eine Ehefrau ohne Zustimmung ihres Mannes nicht tun?

Erkannte Konzepte: rolle:mann, rolle:ehefrau  
Belege: Ldr. I 45 § 2 · Ldr. I 42 § 1 · Ldr. I 31 § 1 · Ldr. I 45 § 1 · Ldr. I 31 § 2  
Erwartet: lr-i-31, lr-i-45 · Treffer: 1

> Eine Ehefrau kann ohne Erlaubnis ihres Mannes nichts von ihrem Gut weggeben, kein Eigen verkaufen und keine Leibzucht auflassen. Dies gilt unabhängig davon, ob der Mann ihrer Frau ebenbürtig ist oder nicht. Die Frau tritt in das Recht ihres Ehemanns ein, sobald sie in sein Bett geht, was die Vormundschaft begründet. Ohne seinen Willen darf sie nichts tun, das er rechtlich hinnehmen müsste. Diese Verfügungsverbote gelten zu Lebzeiten des Mannes, da ihm das ganze Gut seiner Frau zur rechten Vormundschaft in seine Gewere übergeben wird.

Zitatprüfung: **verworfen** · Kernbegriffe: verkaufen, Leibzucht · 1147 ms

## cq-04: Darf eine unverheiratete Frau ihr Eigen ohne Erlaubnis ihres Vormunds verkaufen?

Erkannte Konzepte: rolle:frau, rolle:unverheiratete-frau, rolle:vormund, begriff:eigen, begriff:verfuegung  
Belege: Ldr. I 45 § 2 · Ldr. I 41 § 1 · Ldr. I 47 § 1 · Ldr. I 45 § 1 · Ldr. I 47 § 2 · Ldr. I 31 § 2 (querverweis von Ldr. I 45)  
Erwartet: lr-i-45 · Treffer: 1

> Ja, eine unverheiratete Frau darf ihr Eigen ohne Erlaubnis ihres Vormunds verkaufen. Dies gilt jedoch nur dann, wenn der Vormund kein Erbe am Eigen ist. Ist der Vormund Erbe an dem Eigen, braucht die unverheiratete Frau für den Verkauf seine Erlaubnis.

Zitatprüfung: **verworfen** · Kernbegriffe: Erbe · 789 ms

## cq-05: Wann braucht eine unverheiratete Frau doch die Erlaubnis ihres Vormunds, um ihr Eigen zu verkaufen?

Erkannte Konzepte: rolle:frau, rolle:unverheiratete-frau, rolle:vormund, begriff:eigen, begriff:verfuegung  
Belege: Ldr. I 45 § 2 · Ldr. I 41 § 1 · Ldr. I 47 § 2 · Ldr. I 47 § 1 · Ldr. I 42 § 1  
Erwartet: lr-i-45 · Treffer: 1

> Eine unverheiratete Frau benötigt die Erlaubnis ihres Vormunds zum Verkauf ihres Eigens, wenn dieser Vormund nicht Erbe an dem Eigen ist. Nur in dem Fall, dass der Vormund Erbe daran ist, kann sie ohne seine Erlaubnis verkaufen. Dies gilt für Jungfrauen und unverheiratete Frauen im Allgemeinen.

Zitatprüfung: **verworfen** · Kernbegriffe: Erbe · 784 ms

## cq-06: Was kann eine Jungfrau oder Witwe tun, wenn ihr Vormund sie aus ihrem Gut verdrängt?

Erkannte Konzepte: rolle:maget, rolle:witwe, rolle:vormund  
Belege: Ldr. I 41 § 1 · Ldr. I 45 § 2 · Ldr. I 45 § 1 · Ldr. I 42 § 1 · Ldr. I 44 § 1  
Erwartet: lr-i-41 · Treffer: 1

> Eine Jungfrau oder Witwe kann nach Landrecht gegen ihren Vormund klagen, wenn er sie aus ihrem Eigen, Lehen oder ihrer Leibzucht verdrängt hat. Der beklagte Vormund wird zu drei Gerichtstagen geladen und erscheint er nicht spätestens am dritten Tag, so wird ihm jede Vormundschaft abgesprochen. Nach der Absetzung des Vormunds ist der Richter Vormund der Frau und setzt sie von Gerichts wegen wieder in die Gewere des Gutes ein, aus dem sie verdrängt worden war.

Zitatprüfung: **verworfen** · Kernbegriffe: klagen · 1084 ms

## cq-07: Was geschieht mit einem Vormund, der nach dreimaliger Ladung nicht vor Gericht erscheint?

Erkannte Konzepte: rolle:vormund, begriff:ladung  
Belege: Ldr. I 41 § 1 · Ldr. I 42 § 1 · Ldr. I 47 § 2 · Ldr. I 45 § 2 · Ldr. I 45 § 1  
Erwartet: lr-i-41 · Treffer: 1

> Wenn ein Vormund nach dreimaliger Ladung nicht am dritten Tag erscheint, wird ihm jede Vormundschaft abgesprochen. Der Richter übernimmt dann die Vormundschaft der Frau und setzt sie von Gerichts wegen wieder in das Gut ein, aus dem sie verdrängt worden war. Dies gilt für Jungfrauen oder Witwen, die gegen ihren ungetreuen Vormund klagen.

Zitatprüfung: **verworfen** · Kernbegriffe: Vormundschaft · 835 ms

## cq-08: Wann wird der Richter selbst Vormund einer Frau?

Erkannte Konzepte: rolle:frau, rolle:vormund, rolle:richter  
Belege: Ldr. I 41 § 1 · Ldr. I 47 § 2 · Ldr. I 47 § 1 · Ldr. I 43 § 1 · Ldr. I 45 § 1 · Ldr. I 44 § 1 (querverweis von Ldr. I 41)  
Erwartet: lr-i-41 · Treffer: 1

> Der Richter wird Vormund einer Frau, wenn sie von ihrem Vormund abgesetzt wurde, weil dieser sie verdrängt hat. Dies geschieht nach der Klage einer Jungfrau oder Witwe, falls der beklagte Vormund nicht innerhalb von drei Gerichtstagen erscheint. In diesem Fall setzt der Richter die Frau wieder in das Gut ein und übernimmt selbst die Vormundschaft.

Zitatprüfung: **verworfen** · Kernbegriffe: abgesetzt · 836 ms

## cq-09: Wann darf oder muss der Richter einer Frau einen Vormund geben?

Erkannte Konzepte: rolle:frau, rolle:vormund, rolle:richter  
Belege: Ldr. I 41 § 1 · Ldr. I 47 § 2 · Ldr. I 47 § 1 · Ldr. I 43 § 1 · Ldr. I 44 § 1 · Ldr. I 45 § 1 (querverweis von Ldr. I 41)  
Erwartet: lr-i-43, lr-i-44 · Treffer: 1

> Der Richter muss einer Jungfrau oder Witwe einen Vormund geben, wenn sie nach Landrecht gegen ihren Vormund klagen, dass dieser ihr Gut nimmt [Ldr. I 45 § 1]. Dies gilt auch, wenn es um Eigen geht, das der Mann ihr als Ersatz oder auf Lebenszeit gegeben hat [Ldr. I 45 § 1]. Zudem darf der Richter Frauen Vormünder geben bei einer Notklage, die nicht zum Kampf führt [Ldr. I 43 § 1]. Auch bei jeder handhaften Tat ist ein gerichtlicher Vormund möglich, wenn die Frau ihren rechten Vormund nicht zur Hand hat [Ldr. I 43 § 1]. Führt die Klage jedoch zum Kampf, darf der Richter keinen Vormund bestellen, sondern jeder ihrer ebenbürtigen Schwertmagen wird ihr Vormund [Ldr. I 43 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Notklage, handhaft · 1469 ms

## cq-10: Wer kann Vormund einer Frau sein, wenn die Klage zum Zweikampf führt?

Erkannte Konzepte: rolle:frau, rolle:vormund, begriff:klage  
Belege: Ldr. I 41 § 1 · Ldr. I 47 § 2 · Ldr. I 43 § 1 · Ldr. I 47 § 1 · Ldr. I 42 § 1 · Ldr. I 44 § 1 (querverweis von Ldr. I 41)  
Erwartet: lr-i-43 · Treffer: 1

> Wenn die Klage gegen eine Frau zum Kampf führt, darf jeder ihrer ebenbürtigen Schwertmagen ihr Vormund sein. Dies gilt laut Sachsenspiegel für jede Klage, die zu einem Kampfe führt. In diesem Fall ist der Richter nicht als Vormund tätig, sondern es kommt zur Wahl eines männlichen Verwandten oder Freundes aus dem Kreis der Schwertmagen. Die Belege geben keine weiteren Einschränkungen oder Ausnahmen für diesen Fall an.

Zitatprüfung: **verworfen** · Kernbegriffe: Schwertmage · 980 ms

## cq-11: Müssen Frauen vor Gericht einen Vormund haben?

Erkannte Konzepte: rolle:frau, rolle:vormund  
Belege: Ldr. I 41 § 1 · Ldr. I 47 § 2 · Ldr. I 47 § 1 · Ldr. I 46 § 1 · Ldr. I 42 § 1 · Ldr. I 44 § 1 (querverweis von Ldr. I 41)  
Erwartet: lr-i-46 · Treffer: 1

> Ja, Jungfrauen und Frauen müssen in jeder Klage einen Vormund haben. Dies gilt unabhängig davon, ob sie klagen oder verteidigt werden müssen, da man sie sonst nicht überführen kann, was sie vor Gericht sagen oder tun [Ldr. I 46 § 1]. Auch wenn eine Jungfrau oder Witwe gegen ihren eigenen Vormund klagt, muss ihr das Gericht für diese Klage einen Vormund geben [Ldr. I 44 § 1]. Der rechte Vormund soll in solchen Fällen für die Frau Gewähr geloben, empfangen und leisten, während sie selbst den Eid leisten muss [Ldr. I 47 § 1]. Ein Mann darf nach Erreichen seines zwanzigsten Lebensjahres keinen Vormund haben, es sei denn, er will einen oder ist über sechzig Jahre alt [Ldr. I 42 § 1].

Zitatprüfung: **ok** · Kernbegriffe: jeder Klage · 1544 ms

## cq-12: Wer leistet den Eid, wenn eine Frau vor Gericht schwören muss?

Erkannte Konzepte: rolle:frau, begriff:eid  
Belege: Ldr. I 47 § 1 · Ldr. I 47 § 2 · Ldr. I 41 § 1 · Ldr. I 43 § 1 · Ldr. I 46 § 1  
Erwartet: lr-i-47 · Treffer: 1

> Wenn es bei Frauen zu einem Eid kommt, müssen sie ihn selbst leisten und nicht ihr Vormund [Ldr. I 47 § 1]. Der rechte Vormund soll zwar für die Frau Gewähr geloben, empfangen und leisten, aber er leistet den Eid nicht an Stelle der Frau [Ldr. I 47 § 1]. Der vom Gericht bestellte Vormund muss nur die Wahrheit bekennen, wenn das Gericht ihn fragt, und hat keine Haftung zu befürchten [Ldr. I 47 § 2]. Die Dauer der Vormundschaft des gerichtlichen Vormunds endet mit der Gerichtssitzung [Ldr. I 47 § 2].

Zitatprüfung: **ok** · Kernbegriffe: selbst · 1155 ms

## cq-13: Wie lange dauert die Vormundschaft eines vom Gericht bestellten Vormunds?

Erkannte Konzepte: rolle:vormund, rolle:gerichtlicher-vormund, begriff:vormundschaft  
Belege: Ldr. I 47 § 2 · Ldr. I 41 § 1 · Ldr. I 42 § 1 · Ldr. I 45 § 2 · Ldr. I 47 § 1  
Erwartet: lr-i-47 · Treffer: 1

> Die Vormundschaft des vom Gericht bestellten Vormunds dauert nicht länger als die Gerichtssitzung. Dies gilt unabhängig davon, ob es sich um einen eigenen Vormund für jeden Gerichtstag handelt oder ob eine andere Form der Vormundschaft vorliegt. Der gerichtliche Vormund muss lediglich die Wahrheit bekennen, wenn er von Gerichts wegen gefragt wird, und darf deswegen keine Haftung befürchten. Eine Absetzung des Vormunds kann eintreten, wenn dieser nicht zur Verantwortung gezogen wird, was jedoch die Dauer der ursprünglichen Bestellung nicht verändert.

Zitatprüfung: **verworfen** · Kernbegriffe: Gericht · 1035 ms

## cq-14: Wer muss für eine Frau die Gewähr geloben und leisten?

Erkannte Konzepte: rolle:frau, begriff:gewaehrschaft  
Belege: Ldr. I 47 § 1 · Ldr. I 47 § 2 · Ldr. I 41 § 1 · Ldr. I 43 § 1 · Ldr. I 46 § 1  
Erwartet: lr-i-47 · Treffer: 1

> Der rechte Vormund soll für die Frau die Gewähr geloben, empfangen und leisten. Der vom Gericht bestellte Vormund muss ebenfalls die Gewähr für sie geloben und empfangen. Er hat nur dann etwas zu befürchten, wenn er von Gerichts wegen gefragt wird und die Wahrheit bekennen muss.

Zitatprüfung: **verworfen** · Kernbegriffe: Vormund · 616 ms

## cq-15: Ab welchem Alter ist ein Mann mündig?

Erkannte Konzepte: rolle:mann, begriff:muendigkeit  
Belege: Ldr. I 42 § 1 · Ldr. I 2 § 1 · Ldr. I 42 § 2 · Ldr. I 45 § 1 · Ldr. I 45 § 2  
Erwartet: lr-i-42 · Treffer: 1

> Ein Mann gilt als mündig, sobald er über einundzwanzig Jahre alt ist. Wenn das Alter eines Menschen unbekannt ist, wird er als mündig angesehen, wenn er Haare am Bart, an der Scham und unter jedem Arm hat. Ein Mann mit sechzig Jahren oder mehr ist bereits „über seine Tage hinaus" und darf einen Vormund haben, ohne dass dies seine Buße oder sein Wergeld mindert.

Zitatprüfung: **verworfen** · Kernbegriffe: einundzwanzig · 887 ms

## cq-16: Verliert ein alter Mann Buße oder Wergeld, wenn er einen Vormund nimmt?

Erkannte Konzepte: rolle:mann, rolle:vormund, begriff:muendigkeit, begriff:busse-wergeld  
Belege: Ldr. I 42 § 1 · Ldr. I 41 § 1 · Ldr. I 45 § 2 · Ldr. I 45 § 1 · Ldr. I 47 § 2  
Erwartet: lr-i-42 · Treffer: 1

> Ein alter Mann verliert weder seine Buße noch sein Wergeld, wenn er einen Vormund hat. Dies gilt für Männer über sechzig Jahren, die als „über ihre Tage hinaus" gelten und einen Vormund haben dürfen, falls sie wollen. Die Belege enthalten keine Aussagen darüber, ob ein junger Mann oder eine Frau bei der Annahme eines Vormunds Buße oder Wergeld verlieren könnten.

Zitatprüfung: **verworfen** · Kernbegriffe: sechzig · 915 ms

## cq-17: Woran erkennt man, ob jemand mündig ist, wenn sein Alter unbekannt ist?

Erkannte Konzepte: begriff:muendigkeit  
Belege: Ldr. I 42 § 1 · Ldr. I 2 § 1 · Ldr. I 42 § 2 · Ldr. I 2 § 4 · Ldr. I 2 § 2  
Erwartet: lr-i-42 · Treffer: 1

> Wenn das Alter eines Menschen nicht bekannt ist, gilt er als mündig, wenn er Haare am Bart, an der Scham und unter jedem Arm hat. Dies wird in den Belegen so formuliert: „Ist das Alter eines Menschen nicht ne wet, heuet he har an barde unde dar nedene unde under ieweder arme, so sal men weten, dat he to sinen daghen ghecomen is."

Zitatprüfung: **verworfen** · Kernbegriffe: Haare · 962 ms

## cq-18: Wer hat die Gewere am Gut der Ehefrau?

Erkannte Konzepte: rolle:ehefrau, begriff:gewere  
Belege: Ldr. I 45 § 2 · Ldr. I 31 § 1 · Ldr. I 31 § 2 · Ldr. I 41 § 1 · Ldr. I 45 § 1 · Ldr. I 43 § 1 (querverweis von Ldr. I 45)  
Erwartet: lr-i-31 · Treffer: 1

> Der Mann hat über das gesamte Gut seiner Frau die Gewere zur Vormundschaft, sobald sie in sein Bett geht [Ldr. I 45 § 1]. Er kann am Gut seiner Frau keine andere Gewere erlangen als die, die er bei der Heirat empfangen hat [Ldr. I 31 § 2]. Ohne seinen Willen darf keine Frau vom Gut ihres Mannes etwas weggeben [Ldr. I 31 § 1]. Stirbt die Frau vor dem Mann, vererbt sie nur Gerade und Eigen an ihre Nächsten, nicht fahrende Habe [Ldr. I 31 § 1].

Zitatprüfung: **ok** · Kernbegriffe: Mann, Vormundschaft · 1234 ms

## cq-19: Was vererbt eine Frau, die vor ihrem Mann stirbt?

Erkannte Konzepte: rolle:mann, rolle:frau, rolle:ehemann, rolle:ehefrau  
Belege: Ldr. I 45 § 1 · Ldr. I 31 § 1 · Ldr. I 45 § 2 · Ldr. I 31 § 2 · Ldr. I 42 § 1  
Erwartet: lr-i-31 · Treffer: 1

> Eine Frau vererbt keine fahrende Habe, sondern nur Gerade und Eigen an ihre nächsten Verwandten. Dies gilt nur, wenn sie vor ihrem Mann stirbt. Wenn der Mann vor ihr stirbt, ist dies eine andere Situation, die im Text nicht als Gegenbeispiel zur Vererbung durch die Witwe genannt wird. Die Frau kann zudem ohne Erlaubnis ihres Mannes nichts von ihrem Gut weggeben, da er mit ihr in der Gewere sitzt.

Zitatprüfung: **verworfen** · Kernbegriffe: Gerade · 933 ms

## cq-20: In welches Recht fällt eine Witwe nach dem Tod ihres Mannes zurück?

Erkannte Konzepte: rolle:mann, rolle:witwe  
Belege: Ldr. I 45 § 1 · Ldr. I 41 § 1 · Ldr. I 42 § 1 · Ldr. I 45 § 2 · Ldr. I 44 § 1  
Erwartet: lr-i-45 · Treffer: 1

> Nach dem Tod ihres Mannes fällt die Witwe in das Recht ihrer Geburt zurück. Sie wird von der Vormundschaft ihres verstorbenen Ehemanns frei und behält ihr ursprüngliches Recht. Ihr nächster Vormund ist dann ihr nächster ebenbürtiger Schwertmage, nicht der Schwertmage des Mannes.

Zitatprüfung: **verworfen** · Kernbegriffe: Geburt · 849 ms

## cq-21: Welche Gerichte müssen die Pfleghaften besuchen?

Erkannte Konzepte: rolle:pfleghafter  
Belege: Ldr. I 2 § 1 · Ldr. I 2 § 3 · Ldr. I 2 § 2 · Ldr. I 2 § 4 · Ldr. I 47 § 2  
Erwartet: lr-i-2 · Treffer: 1

> Die Pfleghaften sind verpflichtet, das Ding des Schultheißen alle sechs Wochen zu besuchen. Aus ihrer Mitte darf man einen Fronboten wählen, wenn der Fronbote stirbt. Die Belege enthalten keine weiteren Angaben über andere Gerichte, die von den Pfleghaften besucht werden müssen.

Zitatprüfung: **verworfen** · Kernbegriffe: Schultheiß · 730 ms

## cq-22: Was muss der Bauermeister im Gericht anzeigen?

Erkannte Konzepte: rolle:bauermeister, begriff:ruege  
Belege: Ldr. I 2 § 4 · Ldr. I 2 § 1 · Ldr. I 2 § 2 · Ldr. I 47 § 2 · Ldr. I 41 § 1  
Erwartet: lr-i-2 · Treffer: 1

> Der Bauermeister muss im Gografending und in jedem Vogtding das Gerüfte, blutende Wunden, gezückte Schwerter zum Schaden eines anderen, das Ausbleiben Dingpflichtiger und jedes Ungericht an Leib oder Hand anzeigen. Er ist jedoch nicht verpflichtet, andere Dinge anzugeben, wenn die Tat bereits durch Klage vor Gericht gebracht wurde.

Zitatprüfung: **verworfen** · Kernbegriffe: Wunde · 824 ms

## cq-23: Wer hat den ersten Heerschild?

Erkannte Konzepte: begriff:heerschild  
Belege: Ldr. I 3 § 2 · Ldr. I 3 § 3 · Ldr. I 3 § 1 · Ldr. I 1 § 1  
Erwartet: lr-i-3 · Treffer: 1

> Der König hat den ersten Heerschild. Dies ist in Beleg 1, Abschnitt 2, Satz 1 festgehalten: [Ldr. I 3 § 2]. Die Bischöfe, Äbte und Äbtissinnen erhalten den zweiten, die Laienfürsten den dritten, die freien Herren den vierten, und die schöffenbaren Leute sowie Lehnsleute der freien Herren den fünften. Die Lehnsleute dieser Gruppe führen den sechsten Heerschild. Die Verwandtschaft endet mit dem siebenten Glied, wobei der Papst zwar eine Ehe im fünften Grad erlaubt hat, aber kein Recht setzen kann, das das Landrecht verschlechtert.

Zitatprüfung: **ok** · Kernbegriffe: König · 1240 ms

## cq-24: Wem hat Gott das weltliche Schwert gegeben?

Erkannte Konzepte: –  
Belege: Ldr. I 1 § 1 · Ldr. I 2 § 4 · Ldr. I 2 § 2 · Ldr. I 3 § 2  
Erwartet: lr-i-1 · Treffer: 1

> Gott hat dem Kaiser das weltliche Schwert gegeben. Dies steht in der Übersetzung des Belegs: „Deme keysere dat werdlike". Der Text erklärt, dass der Papst das geistliche und der Kaiser das weltliche Schwert erhalten hat. Es wird ferner ausgeführt, dass der Kaiser dem Papst den Steigbügel halten soll, wenn dieser auf einem weißen Pferd reitet.

Zitatprüfung: **verworfen** · Kernbegriffe: Kaiser · 882 ms

## cq-25: Wer erbt zuerst, wenn mehrere Verwandte vorhanden sind?

Erkannte Konzepte: –  
Belege: Ldr. I 31 § 1 · Ldr. I 3 § 3 · Ldr. I 45 § 2 · Ldr. I 3 § 2  
Erwartet: lr-i-3 · Treffer: 1

> Wer näher zur Sippe gehört, nimmt das Erbe vor den anderen. [Ldr. I 3 § 3]
> Wer gleich nah zur Sippe gehört, nimmt das Erbe zu gleichen Teilen. [Ldr. I 3 § 3]
> Die Erbberechtigung der Verwandtschaft endet mit dem siebenten Grad. [Ldr. I 3 § 3]

Zitatprüfung: **ok** · Kernbegriffe: näher · 909 ms

## cq-26: Welche Regeln gelten für Frauen (einschließlich Ehefrauen, Witwen und Jungfrauen)?

Erkannte Konzepte: rolle:frau, rolle:ehefrau, rolle:maget, rolle:witwe  
Belege: Ldr. I 45 § 2 · Ldr. I 45 § 1 · Ldr. I 41 § 1 · Ldr. I 31 § 1 · Ldr. I 47 § 1 · Ldr. I 31 § 2 (querverweis von Ldr. I 45)  
Erwartet: lr-i-31, lr-i-41, lr-i-45, lr-i-46, lr-i-47 · Treffer: 0.8

> Frauen unterliegen der Vormundschaft des Ehemanns, sobald sie in sein Bett gehen, wobei dieser auch nicht ebenbürtige Männer Vormund ist. [Ldr. I 45 § 1]
> Eine Ehefrau darf ohne Erlaubnis ihres Mannes kein Gut weggeben, Eigen verkaufen oder Leibzucht auflassen. [Ldr. I 45 § 2]
> Nach dem Tod des Ehemanns wird die Witwe frei von seinem Recht und erhält das Recht ihrer Geburt; ihr Vormund ist dann der nächste ebenbürtige Schwertmage. [Ldr. I 45 § 1]
> Jungfrauen und unverheiratete Frauen müssen ihren Vormunds Erlaubnis für den Verkauf ihres Eigens einholen, es sei denn, dieser ist Erbe daran. [Ldr. I 45 § 2]
> Frauen können gegen einen ungetreuen Vormund klagen, der sie aus Gut oder Leibzucht verdrängt hat, und erhalten bei Nichterscheinen des Vormunds dessen Absetzung durch den Richter. [Ldr. I 41 § 1]
> Bei Eiden müssen Frauen selbst leisten, während ihr rechte Vormund für sie Gewähr geloben, empfangen und leisten muss. [Ldr. I 47 § 1]
> Mit der Heirat nimmt der Mann das ganze Gut der Frau zu rechter Vormundschaft in seine Gewere, wodurch die Frau keine Gaben an Eigen oder fahrende Habe machen kann, die ihren Erben nach dem Tod entziehen würden. [Ldr. I 31 § 2]

Zitatprüfung: **ok** · Kernbegriffe: Vormund · 2433 ms

## cq-27: Welche Artikel verweisen auf Ldr. I 45?

Erkannte Konzepte: –  
Belege: Ldr. I 3 § 2 · Ldr. I 3 § 3 · Ldr. I 42 § 1  
Erwartet: lr-i-31, lr-i-41, lr-i-42 · Treffer: 0.3333333333333333

> Keiner der vorliegenden Belege verweist auf einen Artikel des Sachsenspiegels mit der Nummer Ldr. I 45. Die bereitgestellten Texte behandeln ausschließlich Themen wie die Heerschildordnung (§§ 2, 3), Verwandtschaftsgrade (§§ 2, 3) sowie Mündigkeit und Altersvorschriften (§ 1). Da keine Aussage über Artikel Ldr. I 45 im Text steht, kann die Frage nicht beantwortet werden.

Zitatprüfung: **verworfen** · Kernbegriffe: – · 988 ms

## cq-28: Darf eine Witwe wieder heiraten?

Erkannte Konzepte: rolle:witwe  
Belege: Ldr. I 41 § 1 · Ldr. I 45 § 1 · Ldr. I 45 § 2 · Ldr. I 44 § 1 · Ldr. I 47 § 1 · Ldr. I 31 § 2 (querverweis von Ldr. I 45)  
Erwartet: (keine Aussage) · Treffer: –

> Die vorliegenden Belege enthalten keine Aussage darüber, ob eine Witwe wieder heiraten darf oder nicht. Der Text beschreibt zwar die Rechte der Witwe nach dem Tod ihres Mannes, wie den Rückfall in das Recht ihrer Geburt und die Bestellung eines neuen Vormunds durch ihren nächsten ebenbürtigen Schwertmage [Ldr. I 45 § 1], aber er regelt nichts über die Möglichkeit einer erneuten Ehe.

Zitatprüfung: **ok** · Kernbegriffe: – · 912 ms

## cq-29: Welche Strafe steht auf Diebstahl?

Erkannte Konzepte: –  
Belege: Ldr. I 3 § 3 · Ldr. I 45 § 2 · Ldr. I 45 § 1 · Ldr. I 41 § 1  
Erwartet: (keine Aussage) · Treffer: –

> Dazu enthält der Sachsenspiegel-Text hier keine Aussage. Der vorliegende Text befasst sich ausschließlich mit Verwandtschaftsgraden, Vormundschaftsregeln sowie Klageverfahren gegen Vormunde und erwähnt den Diebstahl nicht.

Zitatprüfung: **ablehnung** · Kernbegriffe: – · 674 ms

## cq-30: Wie viel Morgengabe erhält eine Ehefrau?

Erkannte Konzepte: rolle:ehefrau  
Belege: Ldr. I 45 § 2 · Ldr. I 31 § 1 · Ldr. I 45 § 1 · Ldr. I 31 § 2 · Ldr. I 47 § 1 · Ldr. I 43 § 1 (querverweis von Ldr. I 45)  
Erwartet: (keine Aussage) · Treffer: –

> Der vorliegende Text enthält keine Aussage darüber, wie viel Morgengabe eine Ehefrau erhält. Die Belege beschreiben lediglich die Vormundschaft des Mannes, Verfügungsrechte über das Gut und die Erbeinsetzung von Schwertmagen, aber nicht den Betrag einer Morgengabe.

Zitatprüfung: **verworfen** · Kernbegriffe: – · 767 ms
