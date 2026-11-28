# Beiträge zu knowledge.md

Hier landen Vorschläge von Nutzerinnen und Nutzern der Fragen-Seite, jeweils als eigene Datei per Pull Request
(Button „Wissen ergänzen“ bzw. „Angabe nicht korrekt“ unter einer Antwort). Sie fließen **nicht automatisch** in die
Antworten ein: Erst nach Prüfung wird der Inhalt in [`knowledge.md`](../../knowledge.md) eingearbeitet (oder als Korrektur
an Übersetzung/Rechtssätzen in `data/articles/` umgesetzt) und die Beitragsdatei gelöscht.

Format einer Beitragsdatei (`JJJJ-MM-TT-<kurztitel>.md`):

```markdown
---
art: ergaenzung | korrektur
frage: "Die gestellte Frage"
antwort_modell: "Die Antwort, auf die sich der Beitrag bezieht (bei Korrekturen)"
belege: [Ldr. I 45 § 1, …]
eingereicht: JJJJ-MM-TT
---

Der Beitrag in eigenen Worten.

Quellen: Literaturangabe, Link oder Fundstelle (möglichst angeben).
```
