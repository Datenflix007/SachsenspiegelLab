#!/usr/bin/env node
/**
 * tranche.mjs – kompakte Eingabe einer Vertiefungs-Tranche.
 *
 *   node scripts/kg/tranche.mjs show <artikel-id…>   Lesehilfe: §§ mit Seite, Text (nach REGELN) und Übersetzung
 *   node scripts/kg/tranche.mjs expand <name>        data/source/vertiefung/<name>.txt →
 *        ocr-review/<name>.json, vertiefung/<name>.json, vertiefung/konzepte-<name>.json
 *
 * Format der .txt (Felder mit „ | “ getrennt, hintere Felder dürfen fehlen):
 *   ! Infozeile
 *   & rolle:x | Label | alt,alt | orig,orig | Definition | broader,broader | related,related
 *   # artikel-id | Titel | Beschreibung | rollen | begriffe | ziel=Grund; ziel=Grund
 *   § nr | Kapitelzahl(en) | Druckseite (sonst aus dem Index)
 *   - falsch > richtig || falsch > richtig     am Druck gelesene Korrekturen (Text NACH den Regeln); „!wort“ setzt eine Regel aus
 *   ~ Stelle | Hinweis                         Fußnote/Lesart, Text bleibt
 *   ? Stelle | Lesung | Grund                  unsicher, nicht korrigiert
 *   x Stelle | Grund                           Apparatrest, wird entfernt
 *   = Neue Übersetzung          h Übersetzungshinweis
 *   + adressat | modalität | Handlung | Satz | Wortlaut („Anfang … Ende“ möglich) | begriffe | Bedingung | Ausnahme | objekt-rolle
 *
 *     Satz „=“ übernimmt die Übersetzung des §, „=2“ / „=2-3“ deren Satz 2 (bis 3); Wortlaut „…“ = ganzer §.
 *
 * REGELN sind häufige OCR-Verlesungen (c/e, h/b/li, cl/d …); sie werden beim Gegenlesen am Druck mitgeprüft.
 * Alle Korrekturen landen als Einzelhinweise (Wort-Diff OCR → Druck) im Prüfprotokoll.
 */
import { readFile, writeFile } from "node:fs/promises";
import { p } from "./lib.mjs";

const R = {};
for (const z of `unde=uncle,uude,imde,undc,uudc,unclc,uncl,uiide,iinde,nnde,nude;Unde=Uncle,Uude,Undc;vnde=vncle,vndc,vude,vnd c;ne=nc;he=lie,lic,hc;He=Hc,Lie;
heft=lieft,hcft;sic=sie;en=cn;ene=enc;er=cr;ere=cre,erc;de=dc,cle,clc;des=cles,dcs,clcs;dat=clat;dar=clar;den=clen,dcn;der=cler,dcr;do=clo;deme=cleme,clemc,demc;De=Dc,Cle;Des=Dcs;Dat=Bat,Hat;
eder=ecler,cder,edcr,eclcr,cdcr;man=mau,inan,rnan;Man=Mau;kan=kau;enen=cnen,encn,cncn;eme=emc,cme,eine;sine=sinc;sines=sincs;sinen=sincn,siuen;siner=sincr;sineme=sinemc,siueme;sin=siu;
wille=willc;hant=haut;nine=ninc;nien=nicn;nin=niu,uin;nicht=nieht,niclit,nielit,nicbt,niebt;recht=reclit,rceht,reeht,recbt,rccht,rechi;rechte=rechtc,reclite,recbte,rcchte,reehte;rechtes=recbtes,rechtcs;
richte=richtc,riebte,ricbte,riehte;richtere=richterc,riebtere,ricbtere,ricktere,riehtere;richten=richtcn,riebten;Eu=Eu;En=Eu,Eii;weder=wedcr,wcder,weclcr,wecler;ofte=oftc,ofce;uer=ucr;uor=nor,uer=uer;uan=uau,nan;
hebben=hebbcn,liebben,hcbben;hebbe=liebbe,hebbc;heuet=lieuet,hcuet,heuct;heue=lieue;herre=hcrre,berre,lierre,herrc;herren=hcrren,lierren,berren,herrcn;heren=lieren,hcren;here=lierc,liere,hcre,herc;
wif=wil';kint=kiut,kirnt;Swe=Swc;swe=swc,svve;Swer=Swcr;swer=swcr;Sweme=Swcme;sweme=swcme;lenes=leues,lencs;len=lcn,leu;gheue=gheuc;mannes=manncs,marines,manucs;manne=marine,manue,mannc;
sunder=sundcr;lantrecht=lantreclit,lantrecbt,lantreeht;lenrecht=lenreclit,lenrecbt,lenreeht;lant=laut;hus=bus;ordel=ordcl,orclel;delen=clelen,delcn;binnen=binncn,biunen;under=nnder,uuder;vnder=vuder;
clage=elage;claghe=elaghe,claghc;claghen=claghcn,elaghen;claget=elaget;one=onc;also=alfo;alse=alsc;men=mcn,meu;Men=Mcn;it=il;wol=wo1;mot=niot,inot;mach=macli,maeh,niach;magh=maglı;sal=fal;sines=sines;
wedde=wcdde,wedclc;bote=botc;coninc=eoninc;gude=gudc;iewelk=icwelk;iar=iär;alle=allc;al=ai;is=ist_;denne=dennc,denue;wanne=wannc,wanue;noch=noeh;oc=oe;ok=ole;vnder=vuder;kindere=kinclere;bode=bodc;
er=cr;eren=ercn,cren;erer=ercr;gut=gilt;antwarden=autwarden;antworden=autworden;don=clon;dor=clor,dör_;dre=clre;dorp=clorp;uoghet=uoglıet;sone=sonc;suluen=sulucn;suster=sustcr`.replace(/\n/g, "").split(";")) {
  const [to, fr] = z.split("=");
  for (const f of (fr || "").split(",")) if (f && f !== to) R[f] = to;
}
const WORT = /[A-Za-zÄÖÜäöüß]+/g;
const regeln = (t, aus = new Set()) =>
  t.replace(WORT, (w) => (aus.has(w) ? w : Object.hasOwn(R, w) ? R[w] : w.replace(/([gcC])b(?=[aeioutdsl]|$)/g, "$1h")));

const art = async (id) => JSON.parse(await readFile(p(`data/articles/${id}.jsonld`), "utf8"));
const norm = (t) => t.replace(/\s{2,}/g, " ").replace(/\s+([,.;:])/g, "$1").trim();
const zaehle = (hay, n) => hay.split(n).length - 1;
const [, , cmd, ...args] = process.argv;

/** Einzelhinweise aus dem Wort-Diff; je Stelle so viel Kontext, dass sie im OCR-Text eindeutig ist. */
function diffHinweise(von, nach) {
  const X = von.split(" "), Y = nach.split(" "), n = X.length, m = Y.length;
  const T = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) T[i][j] = X[i] === Y[j] ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
  const seg = []; // { x:[], y:[], eq }
  for (let i = 0, j = 0; i < n || j < m; ) {
    if (i < n && j < m && X[i] === Y[j]) { seg.push({ x: [X[i++]], y: [Y[j++]], eq: true }); continue; }
    const s = { x: [], y: [], eq: false };
    while ((i < n || j < m) && !(i < n && j < m && X[i] === Y[j])) {
      if (j >= m || (i < n && T[i + 1][j] >= T[i][j + 1])) s.x.push(X[i++]);
      else s.y.push(Y[j++]);
    }
    if (s.x.length === s.y.length) s.x.forEach((w, k) => seg.push({ x: [w], y: [s.y[k]], eq: w === s.y[k] }));
    else seg.push(s);
  }
  const xs = (a, b) => seg.slice(a, b + 1).flatMap((s) => s.x).join(" ");
  const ys = (a, b) => seg.slice(a, b + 1).flatMap((s) => s.y).join(" ");
  let B = [];
  seg.forEach((s, i) => !s.eq && B.push([i, i]));
  for (let wieder = true; wieder; ) {
    wieder = false;
    for (const r of B) while (!xs(...r) || !ys(...r) || zaehle(von, xs(...r)) > 1) {
      if (r[1] < seg.length - 1) r[1]++;
      else if (r[0] > 0) r[0]--;
      else break;
    }
    const M = [];
    for (const r of B.sort((a, b) => a[0] - b[0])) {
      const l = M.at(-1);
      if (l && r[0] <= l[1]) { l[1] = Math.max(l[1], r[1]); wieder = true; } else M.push([...r]);
    }
    B = M;
  }
  return B.map((r) => ["k", xs(...r), ys(...r)]);
}

if (cmd === "show") {
  for (const id of args) {
    const d = await art(id);
    console.log(`# ${id.replace("lehnrecht", "L")} ${d.titel_modern.text}${d.stufe === "vertieft" ? " [VERTIEFT]" : ""}`);
    for (const q of d.paragraphen) console.log(`§${q.nr} ${q.luebben?.blatt ?? "B?"}: ${regeln(q.text_ocr)}\n » ${q.uebersetzung_frei.text}`);
  }
} else if (cmd === "expand") {
  const name = args[0];
  const src = (await readFile(p(`data/source/vertiefung/${name}.txt`), "utf8")).replace(/\r/g, "").split("\n");
  const fehler = [], review = {}, spec = {}, konzepte = [], acc = new Map();
  let info = name, doc = null, a = null, par = null, aid = null;
  const cells = (s) => s.split(/ \|(?=\s|$)/).map((x) => x.trim());
  const csv = (s) => (s || "").split(",").map((x) => x.trim()).filter(Boolean);
  for (const [i, line] of src.entries()) {
    if (!line.trim()) continue;
    const k = line[0], rest = line.slice(1).trim(), z = i + 1;
    const bad = (m) => fehler.push(`Z. ${z}: ${m}`);
    if (k === "!") info = rest;
    else if (k === "&") {
      const [id, label, alt, orig, def, broader, related] = cells(rest);
      if (!def) bad("Konzept unvollständig");
      konzepte.push({ id, label, alt: csv(alt), orig: csv(orig), def, broader: csv(broader), related: csv(related) });
    } else if (k === "#") {
      const [id, titel, beschreibung, rollen, begriffe, qv] = cells(rest);
      aid = id; par = null;
      doc = await art(id).catch(() => null);
      if (!doc) { bad(`Artikel ${id} fehlt`); continue; }
      a = spec[id] = { titel, beschreibung, rollen: csv(rollen), begriffe: csv(begriffe), s: {},
        querverweise: (qv || "").split(";").map((x) => x.trim()).filter(Boolean).map((x) => { const [t, ...g] = x.split("="); return { ziel: t.trim(), art: "inhaltlich", grund: g.join("=").trim() }; }) };
    } else if (k === "§") {
      const [nr, kap, seite] = cells(rest);
      par = doc?.paragraphen.find((x) => String(x.nr) === nr);
      if (!par) { bad(`§ ${nr} fehlt in ${aid}`); continue; }
      const L = par.luebben, kaps = csv(kap);
      if (!seite && !L) bad(`${par.id}: Seite angeben (keine Fundstelle)`);
      acc.set(par.id, { aid, par, pairs: [], aus: new Set(), extra: [], apparat: [], rs: [], kap: kaps[0] || null, kapw: kaps.slice(1).join(", "),
        seite: seite || (L ? (L.bis_seite && L.bis_seite !== L.seite ? `${L.seite}–${L.bis_seite}` : L.seite) : "?") });
    } else if (!par) bad("Zeile ohne §");
    else {
      const A = acc.get(par.id);
      if (k === "-") for (const x of rest.split("||").map((y) => y.trim()).filter(Boolean)) {
        if (/^!\S+$/.test(x)) { A.aus.add(x.slice(1)); continue; }
        const m = x.match(/^(.+?) >(?: (.*))?$/);
        if (!m) bad(`Korrektur „${x}“`);
        else if (m[1] !== m[2]) A.pairs.push([m[1], (m[2] || "").trim(), z]);
      }
      else if (k === "~") { const [s, h] = cells(rest); A.extra.push(["f", s, h]); }
      else if (k === "?") { const [s, l, g] = cells(rest); A.extra.push(["u", s, l, g]); }
      else if (k === "x") { const [s, g] = cells(rest); A.apparat.push([s, g || "Apparatrest bzw. Kolumne, kein Text des Artikels", z]); }
      else if (k === "=") (a.uebersetzung ??= {})[par.nr] = rest;
      else if (k === "h") (a.uebersetzung_hinweis ??= {})[par.nr] = rest;
      else if (k === "+") {
        const [ad, m, h, satz, w, bg, b, x, or] = cells(rest);
        if (!w) bad("Rechtssatz unvollständig");
        else A.rs.push({ a: ad, m, h, satz, w, bg: csv(bg), b: b || undefined, x: x || undefined, or: or || undefined, z });
      } else bad(`unbekannt: ${line.slice(0, 40)}`);
    }
  }
  for (const [sid, A] of acc) {
    const ocr = A.par.text_ocr;
    let basis = ocr;
    for (const [s, , z] of A.apparat) { if (!basis.includes(s)) fehler.push(`Z. ${z}: Apparat „${s}“ nicht im OCR`); basis = basis.split(s).join(""); }
    basis = norm(basis);
    let ziel = regeln(basis, A.aus);
    for (const [f, r, z] of A.pairs) {
      const esc = f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const m = new RegExp(`(?<![A-Za-zÄÖÜäöüß0-9])${esc}(?![A-Za-zÄÖÜäöüß0-9])`).exec(ziel);
      const at = m ? m.index : ziel.indexOf(f);
      if (at < 0 && r && ziel.includes(r)) continue; // Regel hat die Stelle schon berichtigt
      if (at < 0) { fehler.push(`Z. ${z}: ${sid}: „${f}“ nicht im Text`); continue; }
      ziel = ziel.slice(0, at) + r + ziel.slice(at + f.length);
    }
    ziel = norm(ziel);
    const h = [...A.apparat.map(([s, g]) => ["a", s, g]), ...diffHinweise(basis, ziel)];
    const probe = () => { let t = ocr; for (const [k, o, l] of h) t = t.split(o).join(k === "a" ? "" : l); return norm(t); };
    if (probe() !== ziel || h.some(([, o]) => !ocr.includes(o))) {
      h.length = 0;
      if (ocr !== ziel) h.push(["k", ocr, ziel, "Gesamter Paragraph am Druck neu gelesen"]);
      console.error("Gesamtersetzung:", sid);
    }
    for (const e of A.extra) {
      if (!ocr.includes(e[1])) {
        const w = e[1].split(" ").filter((x) => ocr.includes(x)).sort((q, r) => r.length - q.length)[0] || ocr.split(" ")[0];
        if (!w) { fehler.push(`${sid}: Stelle „${e[1]}“ nicht auffindbar`); continue; }
        if (e[0] === "f") e[2] = `„${e[1]}“: ${e[2]}`;
        else e[3] = `„${e[1]}“: ${e[3] || ""}`;
        e[1] = w;
      }
      h.push(e);
    }
    if (ocr.includes("ü")) h.push(["zu"]);
    if (ocr.includes("ö")) h.push(["zo"]);
    review[sid] = { seite: A.seite, kapitel: A.kap, ...(A.kapw ? { kapitel_weitere: A.kapw } : {}), h };
    spec[A.aid].s[A.par.nr] = A.rs.map(({ z, ...r }) => {
      const ms = r.satz.match(/^=(\d+)?(?:-(\d+))?$/);
      if (ms) {
        const voll = spec[A.aid].uebersetzung?.[A.par.nr] || A.par.uebersetzung_frei.text;
        const S = voll.split(/(?<=[.!?]“?)\s+(?=[A-ZÄÖÜ„])/);
        r.satz = ms[1] ? S.slice(ms[1] - 1, ms[2] || ms[1]).join(" ") : voll;
        if (!r.satz) fehler.push(`Z. ${z}: Satz ${ms[0]} gibt es nicht`);
      }
      const [v, e] = r.w.split("…").map((x) => x.trim());
      const s = v ? ziel.indexOf(v) : 0;
      const f = s < 0 ? -1 : e ? ziel.indexOf(e, s + v.length) : 0;
      if (s < 0 || f < 0) fehler.push(`Z. ${z}: Wortlaut „${r.w}“ nicht in: ${ziel}`);
      else if (e !== undefined) r.w = ziel.slice(s, e ? f + e.length : undefined).trim();
      return r;
    });
  }
  for (const id of Object.keys(spec)) for (const q of (await art(id)).paragraphen) if (!acc.has(q.id)) fehler.push(`${q.id}: § fehlt in der Tranche`);
  if (fehler.length) { console.error("FEHLER (nichts geschrieben):\n" + fehler.join("\n")); process.exit(1); }
  const out = (f, x) => writeFile(p(f), JSON.stringify(x, null, 1) + "\n", "utf8");
  await out(`data/source/ocr-review/${name}.json`, { _info: `OCR-Prüfung am Druckbild Lübben 1879: ${info}. Erzeugt aus vertiefung/${name}.txt. Gelesen von Claude am Seitenbild, KI-Entwurf.`, ...review });
  await out(`data/source/vertiefung/${name}.json`, { _info: `${info}. Rechtssätze mit wörtlichem Anker im am Druck geprüften Text. KI-Entwurf. Erzeugt aus vertiefung/${name}.txt.`, ...spec });
  await out(`data/source/vertiefung/konzepte-${name}.json`, konzepte);
  console.log(`${name}: ${Object.keys(spec).length} Artikel, ${acc.size} §§, ${[...acc.values()].reduce((s, A) => s + A.rs.length, 0)} Rechtssätze, ${konzepte.length} Konzepte`);
} else {
  console.error("Aufruf: tranche.mjs show <id…> | expand <name>");
  process.exit(2);
}
