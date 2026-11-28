// Ansicht „Fragen“: natürlichsprachliche Fragen an den Sachsenspiegel, beantwortet im Browser.
//
// Frage → Embedding (transformers.js) → Top-k Paragraphen/Rechtssätze (+ Volltext, + Graph)
//       → Graph-Erweiterung → Prompt nur mit diesen Belegen → WebLLM → Zitatprüfung → Anzeige.
// Ohne WebGPU oder ohne geladenes Modell: Trefferliste mit Rechtssätzen.

import { html, esc, $, download, storage } from "../util.js";
import { engine, MODELS, webgpuInfo, modelBytes, OLLAMA_MODEL } from "../kg/engine.js";
import { splitSectionId } from "../kg/cite.js";
import { ABLEHNUNG } from "../kg/prompt.js";


const MOD = { darf: "darf", muss: "muss", darf_nicht: "darf nicht", ist: "ist", wird: "wird" };
const gb = (bytes) => (bytes / 1e9).toLocaleString("de-DE", { maximumFractionDigits: 2 }) + " GB";

export function renderAsk(ctx) {
  const evalMode = ctx.params.get("eval") === "1";
  const wantOllama = ctx.params.get("backend") === "ollama";
  const ollamaModel = ctx.params.get("model") || storage.get("ssl.ollamaModel", OLLAMA_MODEL);
  const q0 = ctx.params.get("q") || "";
  const savedModel = storage.get("ssl.llmModel", MODELS[0].id);

  const view = html`<div class="page page--narrow ask">
    <div class="section-head" style="margin-top:0">
      <h2>Fragen an den Sachsenspiegel</h2>
      <p>Stellen Sie eine Frage in heutigem Deutsch. Die Antwort wird <b>nur aus belegten Textstellen</b> der Edition Lübben (1879) gebildet und läuft vollständig in Ihrem Browser; nichts wird an einen Server geschickt.</p>
    </div>
    <p class="notice">Pilotphase: Ausgewertet sind bisher <b>Ldr. I 1–3, 31 und 41–47</b> (Vormundschaft über Frauen, Ehegüterrecht, Stände, Heerschilde). Übersetzungen und Rechtssätze sind <b>KI-Entwürfe</b>. Fragen zu anderen Artikeln beantwortet das System mit „${ABLEHNUNG}“</p>

    <section class="card ask-model" aria-labelledby="askModelH">
      <h3 id="askModelH" class="eyebrow" style="margin:0 0 8px">Sprachmodell (lokal, WebGPU)</h3>
      <p class="ask-status" data-gpu>Prüfe WebGPU …</p>
      <div class="ask-model__row">
        <label>Modell
          <select data-model>
            ${MODELS.map((m) => html`<option value="${m.id}" ${m.id === savedModel ? html`selected` : ""}>${m.label} – ca. ${m.size.toLocaleString("de-DE")} GB</option>`)}
          </select>
        </label>
        <button type="button" class="btn btn--primary" data-load-llm disabled>Sprachmodell laden</button>
        <button type="button" class="btn btn--ghost btn--small" data-clear-cache hidden>aus dem Cache löschen</button>
      </div>
      <p class="meta-source" data-model-info></p>
      <div class="ask-semantic">
        <button type="button" class="btn btn--small" data-load-emb>Semantische Suche aktivieren (ca. 120 MB)</button>
        <span class="meta-source" data-emb-status>Ohne sie sucht die Seite nur nach Wörtern und Begriffen.</span>
      </div>
      <div class="ask-ollama">
        <span class="eyebrow">oder lokal über Ollama</span>
        <label class="visually-hidden" for="ollamaModel">Ollama-Modell</label>
        <input id="ollamaModel" class="field" data-ollama-model value="${ollamaModel}" size="14" spellcheck="false" />
        <button type="button" class="btn btn--small" data-connect-ollama>Mit lokalem Ollama verbinden</button>
        <span class="meta-source" data-ollama-status>Kein WebGPU nötig. Am einfachsten mit dem Startskript <code>start.cmd</code> (Windows) bzw. <code>start.sh</code>.</span>
      </div>
      <div class="ask-progress" data-progress hidden>
        <progress max="1" value="0"></progress>
        <span data-progress-text></span>
      </div>
    </section>

    <form class="search-form ask-form" data-ask-form>
      <div class="search-form__main">
        <label class="visually-hidden" for="askQ">Ihre Frage</label>
        <input id="askQ" name="q" type="search" value="${q0}" placeholder="z. B. Wer ist Vormund einer Witwe?" autocomplete="off" />
        <button class="btn btn--primary" type="submit">Fragen</button>
      </div>
    </form>
    <div class="ask-examples" data-examples aria-label="Beispielfragen"></div>

    <div data-out aria-live="polite"></div>

    ${evalMode
      ? html`<section class="card" style="margin-top:20px">
          <h3 class="eyebrow">Evaluation</h3>
          <p class="meta-source">Stellt alle Competency Questions nacheinander und exportiert Fragen, Belege, Antworten, Zitatprüfung und Laufzeiten als JSON.</p>
          <button type="button" class="btn" data-eval>Evaluation starten</button>
          <p class="meta-source" data-eval-status></p>
        </section>`
      : ""}

    <details class="card" style="margin-top:20px">
      <summary><b>Wie funktioniert das?</b></summary>
      <ol style="color:var(--text-2);font-size:.92rem">
        <li>Die Frage wird mit einem mehrsprachigen Embedding-Modell (<code>multilingual-e5-small</code>) in einen Vektor übersetzt – mit demselben Modell, mit dem beim Build alle Paragraphen und Rechtssätze eingebettet wurden.</li>
        <li>Gesucht wird dreifach: nach Bedeutung (Vektoren), nach Wörtern (BM25) und im Wissensgraphen nach erkannten Rollen und Begriffen (z. B. „Witwe“ → auch Regeln für „unverheiratete Frau“ und „Frau“). Die Ergebnisse werden zusammengeführt.</li>
        <li>Der Graph ergänzt Querverweise und Paragraphen mit derselben Rolle (gekennzeichnet).</li>
        <li>Das Sprachmodell erhält <b>nur</b> diese Belege und muss jede Aussage im Format [Ldr. I 45 § 1] zitieren.</li>
        <li>Nachkontrolle: Jedes Zitat muss in den gelieferten Belegen vorkommen. Sonst wird die Antwort verworfen; Absätze ohne Zitat werden markiert. Inhaltliche Fehler bei korrektem Zitat kann diese Prüfung nicht erkennen – bitte die Belege lesen.</li>
      </ol>
    </details>
  </div>`;

  function mount(root) {
    const out = $("[data-out]", root);
    const sel = $("[data-model]", root);
    const btnLlm = $("[data-load-llm]", root);
    const btnEmb = $("[data-load-emb]", root);
    const btnClear = $("[data-clear-cache]", root);
    const prog = $("[data-progress]", root);
    const progBar = $("progress", prog);
    const progText = $("[data-progress-text]", prog);
    const modelInfo = $("[data-model-info]", root);
    const gpuEl = $("[data-gpu]", root);
    let gpu = { ok: false };
    let busy = false;
    let alive = true;

    const showProgress = (frac, text) => {
      prog.hidden = false;
      if (frac == null) progBar.removeAttribute("value");
      else progBar.value = frac;
      progText.textContent = text || "";
    };
    const hideProgress = () => (prog.hidden = true);

    async function refreshModelInfo() {
      const m = MODELS.find((x) => x.id === sel.value);
      const id = gpu.f16 === false ? m.alt : m.id;
      storage.set("ssl.llmModel", m.id);
      const setButton = (cached) => {
        if (engine.modelId === id) {
          btnLlm.textContent = "geladen ✓";
          btnLlm.disabled = true;
        } else {
          btnLlm.textContent = cached ? "Sprachmodell laden (aus dem Cache)" : `Sprachmodell laden (ca. ${m.size.toLocaleString("de-DE")} GB)`;
          btnLlm.disabled = !gpu.ok || busy;
        }
      };
      setButton(false); // sofort bedienbar; Cache-Prüfung (lädt WebLLM) läuft nebenher
      const cached = await Promise.race([engine.isCached(id), new Promise((r) => setTimeout(() => r(false), 8000))]);
      if (!alive || sel.value !== m.id) return;
      btnClear.hidden = !cached;
      setButton(cached);
      modelInfo.textContent = `${m.note}. Benötigt ca. ${m.vram.toLocaleString("de-DE")} GB Grafikspeicher.${gpu.f16 === false ? " Ihre Grafikkarte kann kein shader-f16 – es wird die f32-Variante geladen (etwas größer)." : ""} ${cached ? "Bereits im Browser-Cache – kein erneuter Download." : "Wird einmalig heruntergeladen und im Browser-Cache gespeichert."}`;
      const bytes = await modelBytes(id);
      if (bytes && alive && sel.value === m.id) modelInfo.textContent += ` Genaue Downloadgröße: ${gb(bytes)}.`;
    }

    // Start: Index laden, WebGPU prüfen
    engine
      .loadIndex()
      .then(() => {
        renderExamples();
        if (engine.embedder) markEmbReady();
        if (q0 && !wantOllama) ask(q0);
      })
      .catch((e) => (out.innerHTML = `<p class="notice notice--warn" role="alert">Der Wissensgraph konnte nicht geladen werden (${esc(e.message)}).</p>`));
    webgpuInfo().then((g) => {
      gpu = g;
      gpuEl.innerHTML = g.ok
        ? `<span class="ok-dot"></span> WebGPU verfügbar${g.f16 ? "" : " (ohne shader-f16)"}. Das Modell wird erst nach Klick geladen.`
        : `<span class="warn-dot"></span> ${esc(g.reason)} Antworten können nicht formuliert werden; Sie erhalten die passenden Belege und Rechtssätze.`;
      if (engine.modelId) gpuEl.innerHTML += ` Geladen: <b>${esc(engine.modelId)}</b>.`;
      refreshModelInfo();
    });
    sel.addEventListener("change", refreshModelInfo);

    btnEmb.addEventListener("click", async () => {
      btnEmb.disabled = true;
      try {
        await engine.loadIndex();
        await engine.loadEmbedder((p) => showProgress(p.total ? p.loaded / p.total : null, p.text));
        markEmbReady();
      } catch (e) {
        $("[data-emb-status]", root).textContent = `Fehler: ${e.message}`;
        btnEmb.disabled = false;
      }
      hideProgress();
    });
    function markEmbReady() {
      btnEmb.textContent = "Semantische Suche aktiv ✓";
      btnEmb.disabled = true;
      $("[data-emb-status]", root).textContent = "Fragen werden nach Bedeutung gesucht (multilingual-e5-small).";
    }

    btnLlm.addEventListener("click", async () => {
      const m = MODELS.find((x) => x.id === sel.value);
      const id = gpu.f16 === false ? m.alt : m.id;
      busy = true;
      btnLlm.disabled = true;
      sel.disabled = true;
      try {
        if (!engine.embedder) {
          await engine.loadIndex();
          await engine.loadEmbedder((p) => showProgress(p.total ? p.loaded / p.total : null, p.text));
          markEmbReady();
        }
        showProgress(0, "Sprachmodell wird vorbereitet …");
        await engine.loadLlm(id, (p) => showProgress(p.progress, p.text));
        gpuEl.innerHTML = `<span class="ok-dot"></span> Sprachmodell geladen: <b>${esc(id)}</b>.`;
      } catch (e) {
        gpuEl.innerHTML = `<span class="warn-dot"></span> Laden fehlgeschlagen: ${esc(e.message)}`;
      }
      busy = false;
      sel.disabled = false;
      hideProgress();
      refreshModelInfo();
    });
    async function connectOllama() {
      const st = $("[data-ollama-status]", root);
      const model = $("[data-ollama-model]", root).value.trim() || OLLAMA_MODEL;
      st.textContent = "Verbinde …";
      try {
        await engine.connectOllama(model);
        storage.set("ssl.ollamaModel", model);
        st.textContent = `Verbunden: ${engine.ollama.model} (Ollama, lokal).`;
        gpuEl.innerHTML = `<span class="ok-dot"></span> Antworten kommen vom lokalen Ollama: <b>${esc(engine.ollama.model)}</b>.`;
        if (!engine.embedder) {
          await engine.loadEmbedder((p) => showProgress(p.total ? p.loaded / p.total : null, p.text));
          markEmbReady();
          hideProgress();
        }
        refreshModelInfo();
        return true;
      } catch (e) {
        st.textContent = e.message;
        return false;
      }
    }
    $("[data-connect-ollama]", root).addEventListener("click", connectOllama);
    if (wantOllama && !engine.ollama) engine.loadIndex().then(connectOllama).then((ok) => ok && q0 && ask(q0));
    else if (engine.ollama) $("[data-ollama-status]", root).textContent = `Verbunden: ${engine.ollama.model} (Ollama, lokal).`;

    btnClear.addEventListener("click", async () => {
      const m = MODELS.find((x) => x.id === sel.value);
      await engine.clearCache(gpu.f16 === false ? m.alt : m.id);
      refreshModelInfo();
    });

    function renderExamples() {
      const ex = engine.cqs.filter((c) => c.im_pilot && c.kategorie !== "graph");
      $("[data-examples]", root).innerHTML = `<span class="eyebrow">Beispiele</span> ${ex
        .map((c) => `<button type="button" class="chip chip--link" data-ex="${esc(c.frage)}" title="${c.negativ ? "Negativbeispiel: dazu enthält der Text keine Aussage" : esc(c.kategorie)}">${esc(c.frage)}</button>`)
        .join(" ")}`;
    }
    root.addEventListener("click", (e) => {
      const b = e.target.closest("[data-ex]");
      if (!b) return;
      $("#askQ", root).value = b.dataset.ex;
      ask(b.dataset.ex);
    });

    $("[data-ask-form]", root).addEventListener("submit", (e) => {
      e.preventDefault();
      const q = $("#askQ", root).value.trim();
      if (q) ask(q);
    });

    async function ask(q, { silent = false } = {}) {
      if (busy && !silent) return null;
      busy = true;
      history.replaceState(null, "", `#fragen?q=${encodeURIComponent(q)}${evalMode ? "&eval=1" : ""}`);
      out.innerHTML = `<p class="meta-source">Suche Belege …</p>`;
      let result = null;
      try {
        const r = await engine.retrieve(q);
        const answerBox = engine.ready ? `<section class="card ask-answer" data-answer><p class="meta-source">Antwort wird erzeugt …</p></section>` : noLlmNote(r);
        out.innerHTML = answerBox + conceptLine(r) + evidenceHtml(r);
        result = { frage: q, konzepte: r.concepts, belege: r.evidence.map((b) => ({ zitierform: b.zitierform, via: b.via })), semantisch: r.dense };
        if (engine.ready) {
          const box = $("[data-answer]", out);
          const a = await engine.answer(q, r.evidence, (t) => (box.innerHTML = `<div class="ask-answer__text is-streaming">${formatAnswer(t, null)}</div>`));
          box.innerHTML = answerHtml(a, r);
          Object.assign(result, { modell: engine.modelId, antwort: a.text, ms: a.ms, urteil: a.check.urteil, ungueltig: a.check.ungueltig.map((z) => z.raw) });
        }
      } catch (e) {
        out.innerHTML = `<p class="notice notice--warn" role="alert">Fehler: ${esc(e.message)}</p>`;
      }
      busy = false;
      return result;
    }

    $("[data-eval]", root)?.addEventListener("click", async () => {
      const st = $("[data-eval-status]", root);
      const rows = [];
      const list = engine.cqs.filter((c) => c.im_pilot);
      for (const [i, c] of list.entries()) {
        st.textContent = `${i + 1}/${list.length}: ${c.frage}`;
        const r = await ask(c.frage, { silent: true });
        if (r) rows.push({ id: c.id, erwartet: c.erwartet, negativ: c.negativ, kern: c.kern, ...r });
      }
      st.textContent = `Fertig: ${rows.length} Fragen.`;
      download(`sachsenspiegel-eval-${engine.modelId || "ohne-llm"}.json`, JSON.stringify({ manifest: engine.manifest?.version, modell: engine.modelId, userAgent: navigator.userAgent, rows }, null, 2));
    });

    return () => {
      alive = false;
    };
  }

  return { html: view, mount, title: "Fragen" };
}

// ---------- Darstellung ----------

function noLlmNote(r) {
  return `<p class="notice">${r.evidence.length ? "Ohne geladenes Sprachmodell zeigt die Seite die passendsten Belege und Rechtssätze. " : ""}Für eine formulierte Antwort laden Sie oben ein Sprachmodell.${r.dense ? "" : " Tipp: Die semantische Suche verbessert die Trefferauswahl."}</p>`;
}

function conceptLine(r) {
  if (!r.concepts.length) return "";
  const label = (id) => engine.R.matcher.byId.get(id)?.label || id;
  return `<p class="ask-concepts"><span class="eyebrow">Erkannt im Graphen</span> ${r.concepts
    .map((id) => `<a class="chip chip--link" href="#graph/${encodeURIComponent(id)}">${esc(label(id))}</a>`)
    .join(" ")}${r.modality ? ` <span class="chip">Modalität: ${esc(MOD[r.modality])}</span>` : ""}</p>`;
}

/** Antworttext: Zitate verlinken, ungültige markieren. */
function formatAnswer(text, check) {
  const bad = new Set((check?.ungueltig || []).map((z) => z.raw));
  const body = esc(text).replace(/\[([^\]\n]{3,80})\]/g, (m, inner) =>
    inner
      .split(/\s*;\s*/)
      .map((part) => {
        const z = check?.gueltig.find((g) => g.raw === part);
        if (z) {
          const { articleId, section } = z.parsed;
          return `<a class="cite" href="#article/${articleId}${section ? "?s=" + section : ""}">[${part}]</a>`;
        }
        if (bad.has(part)) return `<span class="cite cite--bad" title="Dieses Zitat steht nicht in den gelieferten Belegen">[${part}]</span>`;
        return `[${part}]`;
      })
      .join(" ")
  );
  return body
    .split(/\n\s*\n/)
    .map((para) => `<p>${para.replace(/\n/g, "<br>")}</p>`)
    .join("");
}

function answerHtml(a, r) {
  const c = a.check;
  const verdict = {
    ok: ["ok", "Alle Zitate stammen aus den gelieferten Belegen."],
    ablehnung: ["neutral", "Das Modell hat in den Belegen keine Antwort gefunden."],
    "teilweise-unbelegt": ["warn", "Einige Absätze enthalten kein Zitat – diese Teile sind nicht belegt."],
    verworfen: ["bad", c.ungueltig.length ? `Antwort verworfen: ${c.ungueltig.length} Zitat(e) stehen nicht in den Belegen.` : "Antwort verworfen: keine Zitate."],
  }[c.urteil];
  const text = formatAnswer(a.text, c);
  return `<div class="ask-verdict ask-verdict--${verdict[0]}">${esc(verdict[1])}</div>
    ${c.urteil === "verworfen" ? `<details><summary>Verworfene Antwort trotzdem anzeigen</summary><div class="ask-answer__text">${text}</div></details>` : `<div class="ask-answer__text">${text}</div>`}
    <p class="meta-source">Maschinell erzeugte Antwort (${esc(engine.modelId)}, ${(a.ms / 1000).toFixed(1)} s), nur aus den unten gezeigten Belegen. Kein Rechtsrat; bitte die Originalstellen prüfen.</p>`;
}

function evidenceHtml(r) {
  if (!r.evidence.length) return `<p class="notice">Keine passenden Belege gefunden.</p>`;
  return `<h3 class="eyebrow" style="margin:22px 0 8px">Belege (${r.evidence.length})</h3><div class="ask-evidence">${r.evidence
    .map((b) => {
      const hit = engine.R.sectionIndex.get(b.sectionId);
      const { article: a, paragraph: p } = hit;
      const { articleId, section } = splitSectionId(p.id);
      return `<article class="card ask-ev">
        <header class="ask-ev__head">
          <a class="ask-ev__cite" href="#article/${articleId}?s=${section}">${esc(p.zitierform)}</a>
          <span class="ask-ev__title">${esc(a.titel_modern.text)}</span>
          ${b.via !== "suche" ? `<span class="chip" title="vom Wissensgraphen ergänzt">${esc(b.via)}</span>` : ""}
          <span class="badge badge--draft" title="Provenienz der Übersetzung und Rechtssätze">KI-Entwurf</span>
        </header>
        <p class="ask-ev__trans">${esc(p.uebersetzung_frei.text)}</p>
        ${p.rechtssaetze.length ? `<ul class="rs-list">${p.rechtssaetze.map(rsItem).join("")}</ul>` : ""}
        <div class="src-text ask-ev__orig" lang="nds"><span class="eyebrow">Original (Lübben 1879${p.luebben ? `, S. ${esc(p.luebben.seite)}, Z. ${p.luebben.zeile}` : ""})</span> ${esc(p.text_original.text)}</div>
      </article>`;
    })
    .join("")}</div>`;
}

export function rsItem(r) {
  return `<li class="rs" data-rs="${esc(r.id)}"><span class="rs__mod rs__mod--${r.modalitaet}">${esc(MOD[r.modalitaet])}</span> ${esc(r.satz)}${
    r.bedingung ? ` <span class="rs__cond">Bedingung: ${esc(r.bedingung)}</span>` : ""
  }${r.ausnahme ? ` <span class="rs__exc">Ausnahme: ${esc(r.ausnahme)}</span>` : ""}</li>`;
}
