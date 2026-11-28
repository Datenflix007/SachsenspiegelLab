#!/usr/bin/env node
/**
 * apply-vertiefung.mjs – überträgt die inhaltliche Vertiefung einer Tranche auf die Artikel
 * (moderner Titel, Beschreibung, Rollen, Begriffe, Querverweise, Rechtssätze; alles ki-entwurf).
 *
 *   node scripts/kg/apply-vertiefung.mjs <spec.json>
 *
 * Spezifikation je Artikel-ID:
 *   {
 *     "lr-i-4": {
 *       "titel": "…", "beschreibung": "…",
 *       "rollen": ["erbe", …], "begriffe": ["lehen", …],          // ohne Präfix
 *       "querverweise": [{ "ziel": "lr-i-17", "art": "inhaltlich", "grund": "…" }],
 *       "uebersetzung": { "1": "neue Übersetzung (optional)" },
 *       "uebersetzung_hinweis": { "1": "unsichere Stelle …" },
 *       "s": { "1": [ { "a": "erbe", "m": "wird", "h": "Handlung", "satz": "ganzer Satz", "w": "Wortlaut im Original",
 *                       "o": "Objekt", "or": "rolle-objekt", "b": "Bedingung", "x": "Ausnahme",
 *                       "bg": ["lehen"], "hw": "Hinweis" } ] }
 *     }
 *   }
 * Setzt "stufe": "vertieft", wenn alle §§ des Artikels am Druck geprüft sind (text_original.hinweis „gegengelesen“);
 * sonst bleibt „basis“ und es gibt eine Meldung. Prüft Wortlaut-Anker und Konzepte vor dem Schreiben.
 */
import { readFile, writeFile } from "node:fs/promises";
import { p } from "./lib.mjs";

const KI = "ki-entwurf";
const spec = JSON.parse(await readFile(p(process.argv[2]), "utf8"));
const concepts = new Set(JSON.parse(await readFile(p("data/concepts.jsonld"), "utf8")).konzepte.map((c) => c.id));
const fehler = [];
const meldungen = [];
const docs = new Map();

for (const [id, a] of Object.entries(spec)) {
  if (id.startsWith("_")) continue;
  const path = `data/articles/${id}.jsonld`;
  const d = JSON.parse(await readFile(p(path), "utf8"));
  const rolle = (x) => `rolle:${x}`;
  const begriff = (x) => `begriff:${x}`;
  if (a.titel) d.titel_modern = { text: a.titel, provenienz: KI };
  if (a.beschreibung) d.beschreibung_modern = { text: a.beschreibung, provenienz: KI };
  d.rollen = { ids: (a.rollen || []).map(rolle), provenienz: KI };
  d.begriffe = { ids: (a.begriffe || []).map(begriff), provenienz: KI };
  d.querverweise = (a.querverweise || []).map((q) => ({ ...q, provenienz: KI }));
  for (const c of [...d.rollen.ids, ...d.begriffe.ids]) if (!concepts.has(c)) fehler.push(`${id}: Konzept ${c} fehlt in concepts.jsonld`);
  for (const par of d.paragraphen) {
    if (a.uebersetzung?.[par.nr]) par.uebersetzung_frei = { text: a.uebersetzung[par.nr], provenienz: KI };
    if (a.uebersetzung_hinweis?.[par.nr]) par.uebersetzung_frei.hinweis = a.uebersetzung_hinweis[par.nr];
    const list = a.s?.[par.nr] || [];
    par.rechtssaetze = list.map((r, i) => {
      const rs = {
        id: `${par.id}-r${i + 1}`,
        typ: "Rechtssatz",
        satz: r.satz,
        adressat: rolle(r.a),
        modalitaet: r.m,
        handlung: r.h,
        objekt: r.o ?? null,
        objekt_rolle: r.or ? rolle(r.or) : null,
        bedingung: r.b ?? null,
        ausnahme: r.x ?? null,
        wortlaut: r.w,
        beleg: `${id} § ${par.nr}`,
        begriffe: (r.bg || []).map(begriff),
        provenienz: KI,
        ...(r.hw ? { hinweis: r.hw } : {}),
      };
      if (!par.text_original.text.includes(r.w)) fehler.push(`${rs.id}: Wortlaut „${r.w}“ steht nicht im Originaltext`);
      for (const c of [rs.adressat, rs.objekt_rolle, ...rs.begriffe].filter(Boolean)) if (!concepts.has(c)) fehler.push(`${rs.id}: Konzept ${c} fehlt`);
      if (!["darf", "muss", "darf_nicht", "ist", "wird"].includes(r.m)) fehler.push(`${rs.id}: Modalität ${r.m}`);
      return rs;
    });
  }
  const geprueft = d.paragraphen.every((x) => /gegengelesen/.test(x.text_original.hinweis || ""));
  if (geprueft) d.stufe = "vertieft";
  else meldungen.push(`${id}: noch nicht alle §§ am Druck geprüft – bleibt „basis“`);
  docs.set(path, d);
}
if (fehler.length) {
  console.error("FEHLER (nichts geschrieben):\n  " + fehler.join("\n  "));
  process.exit(1);
}
for (const [path, d] of docs) await writeFile(p(path), JSON.stringify(d, null, 2) + "\n", "utf8");
console.log(`Vertiefung übernommen: ${docs.size} Artikel, ${[...docs.values()].reduce((n, d) => n + d.paragraphen.reduce((m, x) => m + x.rechtssaetze.length, 0), 0)} Rechtssätze`);
if (meldungen.length) console.log(meldungen.join("\n"));
