// Baut den RDF-Gesamtgraphen aus data/articles/*.jsonld + data/concepts.jsonld (+ Ontologie)
// und ergänzt abgeleitete Tripel (Typen von Hilfsknoten, inverse Relationen, Konzeptbezüge).
import { readFile } from "node:fs/promises";
import jsonld from "jsonld";
import N3 from "n3";
import { p, BASE, SSP, loadArticles, loadConcepts } from "./lib.mjs";

const { DataFactory, Parser, Store, Writer } = N3;
const { namedNode, quad } = DataFactory;
const RDF = "http://www.w3.org/1999/02/22-rdf-syntax-ns#";
const SKOS = "http://www.w3.org/2004/02/skos/core#";
const s = (x) => namedNode(SSP + x);
const TYPE = namedNode(RDF + "type");

export const PREFIXES = {
  ssp: SSP,
  id: BASE,
  rolle: BASE + "rolle/",
  begriff: BASE + "begriff/",
  skos: SKOS,
  rdf: RDF,
  rdfs: "http://www.w3.org/2000/01/rdf-schema#",
  xsd: "http://www.w3.org/2001/XMLSchema#",
  owl: "http://www.w3.org/2002/07/owl#",
  dcterms: "http://purl.org/dc/terms/",
  prov: "http://www.w3.org/ns/prov#",
};

export async function loadContext() {
  return JSON.parse(await readFile(p("data/context.jsonld"), "utf8"))["@context"];
}

async function toQuads(doc, ctx) {
  const nq = await jsonld.toRDF({ ...doc, "@context": ctx }, { format: "application/n-quads", safe: true });
  return new Parser({ format: "N-Quads" }).parse(nq);
}

/** @returns {{store, articles, concepts, ctx}} */
export async function buildStore({ withOntology = true } = {}) {
  const ctx = await loadContext();
  const articles = await loadArticles();
  const concepts = await loadConcepts();
  const store = new Store();
  for (const { doc } of articles) store.addQuads(await toQuads(doc, ctx));
  // _info nicht mitgeben: sonst würde „konzepte“ (@graph) zu einem benannten Graphen
  const { _info, ...conceptGraph } = concepts;
  store.addQuads(await toQuads(conceptGraph, ctx));
  derive(store, articles);
  if (withOntology) {
    const ttl = await readFile(p("data/ontology.ttl"), "utf8");
    store.addQuads(new Parser({ format: "Turtle" }).parse(ttl));
  }
  return { store, articles, concepts, ctx };
}

function derive(store, articles) {
  const add = (a, b, c) => store.addQuad(quad(a, b, c));
  const objs = (subj, pred) => store.getObjects(subj, pred, null);
  // Hilfsknoten typisieren
  const feldProps = ["textOriginal", "uebersetzungFrei", "titelModern", "beschreibungModern", "ueberschriftOriginal", "kapitelOldenburg"];
  for (const fp of feldProps) for (const q of store.getQuads(null, s(fp), null)) add(q.object, TYPE, s("Feld"));
  for (const q of store.getQuads(null, namedNode(SKOS + "definition"), null)) add(q.object, TYPE, s("Feld"));
  for (const q of store.getQuads(null, s("luebben"), null)) add(q.object, TYPE, s("Fundstelle"));
  for (const q of store.getQuads(null, s("querverweis"), null)) add(q.object, TYPE, s("Querverweis"));
  for (const cls of ["Rolle", "Rechtsbegriff"]) for (const subj of store.getSubjects(TYPE, s(cls), null)) add(subj, TYPE, s("Konzept"));

  const idOf = (x) => namedNode(BASE + x);
  for (const { doc } of articles) {
    const art = idOf(doc.id);
    // Artikel → Konzepte
    for (const r of doc.rollen.ids) add(art, s("betrifftRolle"), namedNode(BASE + "rolle/" + r.split(":")[1]));
    for (const b of doc.begriffe.ids) add(art, s("betrifftBegriff"), namedNode(BASE + "begriff/" + b.split(":")[1]));
    for (const q of doc.querverweise) add(art, s("verweistAuf"), idOf(q.ziel.replace(/-s\d+$/, "")));
    for (const par of doc.paragraphen) {
      const pn = idOf(par.id);
      add(pn, s("teilVon"), art);
      for (const r of par.rechtssaetze) {
        const rn = idOf(r.id);
        // Beleg „lr-i-45 § 1“ → Paragraph-IRI
        const m = r.beleg.match(/^(.+) § (\d+)$/);
        add(rn, s("belegtIn"), idOf(`${m[1]}-s${m[2]}`));
        const rolle = (x) => namedNode(BASE + "rolle/" + x.split(":")[1]);
        add(rn, s("betrifftRolle"), rolle(r.adressat));
        if (r.objekt_rolle) add(rn, s("betrifftRolle"), rolle(r.objekt_rolle));
        for (const b of r.begriffe || []) add(rn, s("betrifftBegriff"), namedNode(BASE + "begriff/" + b.split(":")[1]));
      }
    }
  }
}

export function toTurtle(store) {
  return new Promise((resolve, reject) => {
    const w = new Writer({ prefixes: PREFIXES });
    // deterministische Reihenfolge
    const qs = store.getQuads(null, null, null, null).sort((a, b) => cmp(a, b));
    w.addQuads(qs);
    w.end((err, out) => (err ? reject(err) : resolve(out)));
  });
}
const key = (q) => `${q.subject.value}\u0000${q.predicate.value}\u0000${q.object.termType}${q.object.value}\u0000${q.object.datatype?.value || ""}${q.object.language || ""}`;
const cmp = (a, b) => (key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0);
