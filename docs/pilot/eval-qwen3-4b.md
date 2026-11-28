# Evaluation: Antworten mit qwen3:4b (Ollama, Stellvertreter)

```json
{
  "modell": "qwen3:4b",
  "embedding": "Xenova/multilingual-e5-small",
  "fragen": 2,
  "retrieval": {
    "recallMittel": 1,
    "ersterTrefferAufRang1": 1,
    "ohneTreffer": []
  },
  "antworten": {
    "zitateOk": 0,
    "verworfen": [],
    "teilweiseUnbelegt": [
      "cq-01",
      "cq-03"
    ],
    "erwarteterArtikelZitiert": "2/2",
    "ablehnungKorrekt": "2/2",
    "kernStichworte": "4/4",
    "mittlereDauerMs": 4574
  }
}
```

## cq-01: Wer ist Vormund einer Witwe?

Erkannte Konzepte: rolle:witwe, rolle:vormund  
Belege: Ldr. I 41 § 1 · Ldr. I 45 § 1 · Ldr. I 45 § 2 · Ldr. I 42 § 1 · Ldr. I 47 § 2  
Erwartet: lr-i-45 · Treffer: 1

> Okay, let's tackle this question: "Wer ist Vormund einer Witwe?" which translates to "Who is the guardian of a widow?"
> 
> First, I need to check the provided Belege (sources) to find information about the guardian of a widow.
> 
> Starting with Beleg 1: [Ldr. I 41 § 1] talks about a widow or young woman suing an unfaithful guardian. It mentions that if the guardian is not present after three court days, he is "balemünden" (discharged), and the judge becomes the guardian. But this is about the process of removing a guardian, not who the guardian is for a widow.
> 
> Beleg 2: [Ldr. I 45 § 1] states that even if a man is not of equal status to his wife, he is still her guardian. After his death, the widow returns to her birth rights and the next equal-status swertmage (a type of noble title) becomes her guardian. The key point here is that after the husband dies, the widow's guardian is the next "ebenbürtiger Schwertmage" (equal-status swertmage). The original text says: "dor dat mot ir uoremunde sin ere neste euenbordighe swertmach, unde nicht eres mannes." So the next equal-status swertmage becomes her guardian.
> 
> Beleg 3: [Ldr. I 45 § 2] deals with the rights of married women and unmarried women regarding selling property. It mentions that unmarried women can sell their property without the guardian's permission unless he is the heir. But this is about the guardian's role for unmarried women, not widows.
> 
> Beleg 4: [Ldr. I 42 § 1] is about maturity and guardianship for young men. Not directly relevant here.
> 
> Beleg 5: [Ldr. I 47

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: Schwertmage, ebenbürtig · 6745 ms

## cq-03: Was darf eine Ehefrau ohne Zustimmung ihres Mannes nicht tun?

Erkannte Konzepte: rolle:mann, rolle:ehefrau  
Belege: Ldr. I 45 § 2 · Ldr. I 42 § 1 · Ldr. I 31 § 1 · Ldr. I 45 § 1 · Ldr. I 31 § 2  
Erwartet: lr-i-31, lr-i-45 · Treffer: 1

> Okay, let's tackle this question. The user is asking: "Was darf eine Ehefrau ohne Zustimmung ihres Mannes nicht tun?" which translates to "What can a wife not do without her husband's consent?"
> 
> First, I need to check the provided Belege (sources) to find the relevant sections. The user specified to answer only using the Belege given and cite in the format [Ldr. I 45 § 1].
> 
> Looking at Beleg 1: [Ldr. I 45 § 2] has the translation: "Eine Frau kann auch ohne Erlaubnis ihres Mannes nichts von ihrem Gut weggeben, kein Eigen verkaufen und keine Leibzucht auflassen, weil er mit ihr in der Gewere sitzt." So this says a wife can't sell her property, sell her eigen (which I think is a type of land or property), and can't give up her leibzucht (maybe a term for her right to have children or something) without her husband's permission.
> 
> The Rechtssätze (legal statements) for Beleg 1 list:
> - Eine Ehefrau kann ohne Erlaubnis ihres Mannes nichts von ihrem Gut weggeben. Ausnahme: mit Erlaubnis des Mannes.
> - Eine Ehefrau kann ohne Erlaubnis ihres Mannes kein Eigen verkaufen. Ausnahme: mit Erlaubnis des Mannes.
> - Eine Ehefrau kann ohne Erlaubnis ihres Mannes keine Leibzucht auflassen, weil er mit ihr in der Gewere sitzt. Ausnahme: mit Erlaubnis des Mannes.
> 
> So the answer here is that a wife cannot sell her property, sell her eigen, and give up her leibzucht without her husband's consent.
> 
> But the user wants the answer cited in the format [Ldr. I 45 § 1]. Wait, the Beleg 1

Zitatprüfung: **teilweise-unbelegt** · Kernbegriffe: verkaufen, Leibzucht · 2403 ms
