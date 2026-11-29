// Browser-Seite der Fragen-Kette: lädt Index und Graph, bettet Fragen ein (transformers.js) und
// beantwortet sie mit einem lokalen Sprachmodell (WebLLM, WebGPU). Alles läuft im Browser.

import { createRetriever, search, buildEvidence, dequantize } from "./retrieve.js";
import { buildMessages, cleanAnswer, istRueckfrage, nachbereiten, stilFuer } from "./prompt.js";
import { sucheMitDeutung } from "./deuten.js";
import { pruefeZitate } from "./cite.js";

// Fest gepinnte Versionen (müssen zu build/manifest.json bzw. zur geprüften Modellliste passen)
export const TRANSFORMERS_URL = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2";
export const WEBLLM_URL = "https://esm.run/@mlc-ai/web-llm@0.2.89";
const HF = "https://huggingface.co/mlc-ai";
export const OLLAMA_DEFAULT = "http://localhost:11434";
export const OLLAMA_MODEL = "gemma4:e2b"; // im Pilot bestes Modell (siehe docs/pilot/BERICHT.md)

/**
 * Wählbare Sprachmodelle (WebLLM 0.2.89). size = gemessene Downloadgröße der Gewichte (GB),
 * wird zur Laufzeit aus der Modell-Konfiguration nachgeprüft.
 */
export const MODELS = [
  { id: "gemma-4-E2B-it-q4f16_1-MLC", label: "Gemma 4 E2B (empfohlen)", size: 2.8, vram: 3.4, f16: true, alt: "gemma-4-E2B-it-q4f32_1-MLC", note: "im Pilottest 30/30 Antworten korrekt zitiert, alle Negativfragen abgelehnt; gutes Deutsch" },
  { id: "Qwen3-4B-q4f16_1-MLC", label: "Qwen3 4B", size: 2.26, vram: 3.4, f16: true, alt: "Qwen3-4B-q4f32_1-MLC", thinking: true, note: "im Pilot nicht im Browser getestet; Denkmodus wird abgeschaltet" },
  { id: "Ministral-3-3B-Instruct-2512-BF16-q4f16_1-MLC", label: "Ministral 3 3B", size: 1.93, vram: 2.9, f16: true, alt: "Ministral-3-3B-Instruct-2512-BF16-q4f32_1-MLC", note: "kleiner; im Pilottest zitierte es in 5 von 30 Antworten außerhalb der Belege (verworfen)" },
  { id: "Qwen3-8B-q4f16_1-MLC", label: "Qwen3 8B (groß, erklärt ausführlicher)", size: 4.61, vram: 5.7, f16: true, alt: "Qwen3-8B-q4f32_1-MLC", thinking: true, note: "für Grafikkarten ab ca. 8 GB; erklärt und ordnet ein (ausführlicher Antwortstil)" },
  { id: "Qwen3.5-9B-q4f16_1-MLC", label: "Qwen3.5 9B (groß)", size: 5.04, vram: 6.4, f16: true, alt: "Qwen3.5-9B-q4f32_1-MLC", note: "für Grafikkarten ab ca. 8 GB; ausführlicher Antwortstil; im Browser noch nicht getestet" },
  { id: "Qwen3-1.7B-q4f16_1-MLC", label: "Qwen3 1.7B (leicht)", size: 0.97, vram: 2.0, f16: true, alt: "Qwen3-1.7B-q4f32_1-MLC", thinking: true, note: "für schwächere Grafikkarten; im Pilot nicht getestet, vermutlich ungenauer" },
];

const once = (fn) => {
  let p;
  return () => (p ??= fn());
};

export async function webgpuInfo() {
  if (!("gpu" in navigator)) return { ok: false, reason: "Dieser Browser unterstützt kein WebGPU." };
  try {
    const adapter = await navigator.gpu.requestAdapter();
    if (!adapter) return { ok: false, reason: "Keine WebGPU-fähige Grafikkarte gefunden." };
    return { ok: true, f16: adapter.features.has("shader-f16") };
  } catch (e) {
    return { ok: false, reason: `WebGPU nicht verfügbar (${e.message}).` };
  }
}

/** Downloadgröße eines WebLLM-Modells aus tensor-cache.json bzw. ndarray-cache.json (Bytes). */
export async function modelBytes(modelId) {
  for (const f of ["tensor-cache.json", "ndarray-cache.json"]) {
    try {
      const r = await fetch(`${HF}/${modelId}/resolve/main/${f}`);
      if (!r.ok) continue;
      const j = await r.json();
      if (j.records) return j.records.reduce((s, x) => s + (x.nbytes || 0), 0);
    } catch {}
  }
  return null;
}

export class QaEngine {
  constructor() {
    this.R = null;
    this.embedder = null;
    this.llm = null;
    this.modelId = null;
    this.manifest = null;
    this.cqs = [];
  }

  /** Index, Graph und Vektoren laden (klein, sofort). */
  loadIndex = once(async () => {
    const get = async (f, type = "json") => {
      const r = await fetch(`build/${f}`, { cache: "no-cache" });
      if (!r.ok) throw new Error(`build/${f}: HTTP ${r.status}`);
      return type === "json" ? r.json() : r.arrayBuffer();
    };
    const [manifest, index, kg, bin, cqs] = await Promise.all([get("manifest.json"), get("search-index.json"), get("kg.json"), get("embeddings.bin", "bin"), get("cq-questions.json").catch(() => [])]);
    this.manifest = manifest;
    this.cqs = cqs;
    this.E = index.embedding;
    const int8 = new Int8Array(bin);
    if (int8.length !== index.chunks.length * this.E.dim) throw new Error("embeddings.bin passt nicht zum Suchindex");
    this.R = createRetriever({ chunks: index.chunks, concepts: kg.concepts, articles: kg.articles, wissen: kg.wissen || [], vectors: dequantize(int8, this.E.dim), dim: this.E.dim });
    return this;
  });

  /** Embedding-Modell (transformers.js, gleiches Modell und gleiche Quantisierung wie im Build). */
  async loadEmbedder(onProgress) {
    if (this.embedder) return;
    const { pipeline, env } = await import(TRANSFORMERS_URL);
    env.allowLocalModels = false;
    const files = new Map();
    this.embedder = await pipeline("feature-extraction", this.E.model, {
      dtype: this.E.dtype,
      progress_callback: (p) => {
        if (p.status === "progress" && p.total) {
          files.set(p.file, p);
          const loaded = [...files.values()].reduce((s, x) => s + x.loaded, 0);
          const total = [...files.values()].reduce((s, x) => s + x.total, 0);
          onProgress?.({ loaded, total, text: `Embedding-Modell: ${(loaded / 1e6).toFixed(0)} / ${(total / 1e6).toFixed(0)} MB` });
        }
      },
    });
  }

  async embed(q) {
    if (!this.embedder) return null;
    const out = await this.embedder(this.E.queryPrefix + q, { pooling: this.E.pooling, normalize: this.E.normalize });
    return Float32Array.from(out.data);
  }

  /** Sprachmodell laden (WebLLM im Web Worker). */
  async loadLlm(modelId, onProgress) {
    if (this.llm && this.modelId === modelId) return;
    const webllm = await import(WEBLLM_URL);
    if (this.llm) await this.llm.unload?.();
    this.ollama = null;
    const worker = new Worker(new URL("./llm-worker.js", import.meta.url), { type: "module" });
    this.llm = await webllm.CreateWebWorkerMLCEngine(worker, modelId, {
      initProgressCallback: (r) => onProgress?.({ progress: r.progress, text: r.text }),
    }, { context_window_size: 8192 }); // Vorgabe 4096 reicht nicht: Belege + Antwort würden mitten im Wort abbrechen
    this.modelId = modelId;
  }

  async isCached(modelId) {
    try {
      const webllm = await import(WEBLLM_URL);
      return await webllm.hasModelInCache(modelId);
    } catch {
      return false;
    }
  }

  async clearCache(modelId) {
    const webllm = await import(WEBLLM_URL);
    await webllm.deleteModelAllInfoInCache(modelId);
  }

  /**
   * Suche + Belegpaket (ohne Sprachmodell nutzbar).
   * verlauf: frühere Runden [{frage, antwort, belege:[sectionId]}] – bei Rückfragen wird mit der vorigen Frage
   * zusammen gesucht, und die Belege der letzten Runde bleiben (nachrangig) im Paket.
   */
  async retrieve(question, { verlauf = [] } = {}) {
    await this.loadIndex();
    // Eine neue, eigenständige Frage im selben Gespräch darf nicht mit den Belegen der vorigen vermischt werden.
    const last = istRueckfrage(question) ? verlauf.at(-1) : null;
    const res = await sucheMitDeutung(this.R, question, {
      embed: (t) => this.embed(t),
      chat: this.ready ? (m, n) => this.frage(m, n) : null,
      kontext: last?.frage || "",
    });
    if (last) {
      // Rückfrage: zuerst die Treffer der Rückfrage selbst (ihre eigenen Begriffe zählen), dann Treffer im Kontext
      // der vorigen Frage (für knappe Rückfragen wie „Und bei der Ehefrau?“), zuletzt Belege der vorigen Antwort.
      const query = `${last.frage} ${question}`;
      const ctxRes = search(this.R, query, await this.embed(query));
      const own = res.sections.filter((x) => x.via !== "querverweis").slice(0, 4);
      const merged = [...own];
      const have = new Set(merged.map((x) => x.sectionId));
      for (const s of [...ctxRes.sections, ...res.sections]) if (merged.length < 7 && !have.has(s.sectionId)) (merged.push(s), have.add(s.sectionId));
      for (const sid of (last.belege || []).slice(0, 2)) if (!have.has(sid)) merged.push({ sectionId: sid, via: "vorige Antwort", chunks: [], score: 0 });
      res.sections = merged;
      res.concepts = [...new Set([...res.concepts, ...ctxRes.concepts])];
    }
    const evidence = buildEvidence(this.R, res);
    return { ...res, evidence, dense: !!this.embedder };
  }

  /**
   * Alternative zu WebLLM: ein lokal laufendes Ollama (http://localhost:11434). Braucht kein WebGPU.
   * Von einer anderen Herkunft aus (z. B. GitHub Pages) muss Ollama mit OLLAMA_ORIGINS gestartet sein
   * (das Startskript aus downloads/ bzw. start.ps1/start.sh erledigt das).
   */
  async connectOllama(model, host = OLLAMA_DEFAULT) {
    let res;
    try {
      res = await fetch(`${host}/api/tags`);
    } catch {
      throw new Error(`Ollama unter ${host} nicht erreichbar (läuft es? Am einfachsten mit dem Startskript oben starten; es gibt diese Seite in Ollama frei).`);
    }
    if (!res.ok) throw new Error(`Ollama antwortet mit HTTP ${res.status}`);
    const names = ((await res.json()).models || []).map((m) => m.name);
    const hit = names.find((n) => n === model || n === `${model}:latest`);
    if (!hit) throw new Error(`Modell „${model}“ ist in Ollama nicht installiert (vorhanden: ${names.join(", ") || "keine"}). Installieren mit: ollama pull ${model}`);
    this.ollama = { host, model: hit };
    this.llm = null;
    this.modelId = `ollama:${hit}`;
  }

  async answerOllama(messages, onToken, maxTokens = 700) {
    const res = await fetch(`${this.ollama.host}/api/chat`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ model: this.ollama.model, messages, stream: true, think: false, options: { temperature: 0.1, top_p: 0.9, num_predict: maxTokens, num_ctx: 8192 } }),
    });
    if (!res.ok || !res.body) throw new Error(`Ollama: ${(await res.json().catch(() => null))?.error || `HTTP ${res.status}`}`);
    const reader = res.body.getReader();
    const dec = new TextDecoder();
    let buf = "";
    let text = "";
    let fertig = false;
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      let nl;
      while ((nl = buf.indexOf("\n")) >= 0) {
        const line = buf.slice(0, nl).trim();
        buf = buf.slice(nl + 1);
        if (!line) continue;
        const j = JSON.parse(line);
        if (j.error) throw new Error(`Ollama: ${j.error}`);
        text += j.message?.content || "";
        fertig ||= j.done;
        onToken?.(cleanAnswer(text));
      }
    }
    if (!fertig) throw new Error("Ollama hat die Verbindung vor dem Ende der Antwort getrennt (Modell abgestürzt oder zu wenig Speicher?).");
    if (!cleanAnswer(text)) throw new Error("Ollama hat eine leere Antwort geliefert.");
    return text;
  }

  /** Kurzer Zwischenaufruf des geladenen Modells (Deutung, Ja/Nein-Urteil), ohne Streaming in die Anzeige. */
  async frage(messages, maxTokens = 200) {
    if (this.ollama && !this.llm) return this.answerOllama(messages, null, maxTokens);
    const m = MODELS.find((x) => x.id === this.modelId || x.alt === this.modelId);
    const r = await this.llm.chat.completions.create({ messages, temperature: 0, max_tokens: maxTokens, ...(m?.thinking ? { extra_body: { enable_thinking: false } } : {}) });
    return r.choices?.[0]?.message?.content || "";
  }

  get ready() {
    return !!(this.llm || this.ollama);
  }

  /** Antwort erzeugen; onToken erhält den bisherigen Text. */
  async answer(question, evidence, onToken, { verlauf = [], deutung = null } = {}) {
    if (!istRueckfrage(question)) verlauf = [];
    const check = (text) => pruefeZitate(text, evidence.filter((b) => !b.wissen && !b.begriff).map((b) => b.sectionId), { wissenTitel: evidence.filter((b) => b.wissen).map((b) => b.zitierform.replace(/^Wissen:\s*/, "")), begriffTitel: evidence.filter((b) => b.begriff).map((b) => b.aliase || [b.zitierform.replace(/^Begriff:\s*/, "")]) });
    if (this.ollama && !this.llm) {
      const t0 = performance.now();
      const stil = stilFuer(this.ollama.model);
      const roh = await this.answerOllama(buildMessages(question, evidence, { verlauf, stil, deutung }), onToken);
      const a = await nachbereiten(question, evidence, roh, { stil, check, chat: (um, n) => this.frage(um, n) });
      return { ...a, ms: Math.round(performance.now() - t0) };
    }
    if (!this.llm) throw new Error("Kein Sprachmodell geladen.");
    const m = MODELS.find((x) => x.id === this.modelId || x.alt === this.modelId);
    const messages = buildMessages(question, evidence, { noThink: !!m?.thinking, verlauf, stil: stilFuer(this.modelId), deutung });
    const t0 = performance.now();
    const stream = await this.llm.chat.completions.create({
      messages,
      temperature: 0.1,
      top_p: 0.9,
      max_tokens: 700,
      stream: true,
      ...(m?.thinking ? { extra_body: { enable_thinking: false } } : {}),
    });
    let text = "";
    for await (const chunk of stream) {
      text += chunk.choices[0]?.delta?.content || "";
      onToken?.(cleanAnswer(text));
    }
    const a = await nachbereiten(question, evidence, text, { stil: stilFuer(this.modelId), check, chat: (um, n) => this.frage(um, n) });
    return { ...a, ms: Math.round(performance.now() - t0) };
  }
}

/** gemeinsame Instanz für alle Ansichten (Modelle werden nur einmal geladen) */
export const engine = new QaEngine();
