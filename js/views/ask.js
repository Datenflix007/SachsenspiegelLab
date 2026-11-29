// Ansicht „Fragen“: Chat mit Belegen. Links die Chats der Sitzung, rechts der Verlauf mit Rückfragen.
//
// Frage → Embedding (transformers.js) → Suche (Bedeutung, Wörter, Graph) → Belegpaket (+ Hintergrundwissen aus
// knowledge.md) → Sprachmodell (WebLLM im Browser oder lokales Ollama) → Zitatprüfung → Anzeige mit Belegen.
// Rückmeldungen und Wissensbeiträge gehen als Vorschlag (Pull Request) an knowledge/beitraege/.

import { html, esc, $, $$, download, storage } from "../util.js";
import { engine, MODELS, webgpuInfo, modelBytes, OLLAMA_MODEL } from "../kg/engine.js";
import { splitSectionId, splitZitatGruppe, begriffKey, gleicherBegriff } from "../kg/cite.js";
import { ABLEHNUNG } from "../kg/prompt.js";

const REPO = "https://github.com/Datenflix007/SachsenspiegelLab";
const MOD = { darf: "darf", muss: "muss", darf_nicht: "darf nicht", ist: "ist", wird: "wird" };
const EXAMPLES_VISIBLE = 4;
const CHATS_KEY = "ssl.chats.v1";

// ---------- Chats (localStorage) ----------
const loadChats = () => storage.get(CHATS_KEY, []);
const saveChats = (chats) => storage.set(CHATS_KEY, chats.slice(0, 50));
const newId = () => `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
const fmtDate = (iso) => new Date(iso).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });

export function renderAsk(ctx) {
  const evalMode = ctx.params.get("eval") === "1";
  const q0 = ctx.params.get("q") || "";
  const wantOllama = ctx.params.get("backend") === "ollama";
  const ollamaModel = ctx.params.get("model") || storage.get("ssl.ollamaModel", OLLAMA_MODEL);
  const savedModel = storage.get("ssl.llmModel", MODELS[0].id);

  const view = html`<div class="chat">
    <aside class="chat-side" aria-label="Chats">
      <button type="button" class="btn btn--primary chat-new" data-new>＋ Neuer Chat</button>
      <nav class="chat-list" data-chats aria-label="Bisherige Chats"></nav>
      <details class="chat-help">
        <summary>Wie funktioniert das?</summary>
        <p>Die Frage wird nach Bedeutung, Wörtern und im Wissensgraphen gesucht. Das Sprachmodell bekommt <b>nur</b> die gefundenen
          Belege und muss jede Aussage zitieren, z. B. [Ldr. I 45 § 1]. Zitate, die nicht in den Belegen stehen, führen zum
          Verwerfen der Antwort. Inhaltliche Fehler bei korrektem Zitat erkennt die Prüfung nicht – bitte die Belege lesen.</p>
        <p>Hintergrundwissen (Eike von Repgow, Überlieferung …) stammt aus <a href="${REPO}/blob/main/knowledge.md" target="_blank" rel="noopener">knowledge.md</a> und wird als [Wissen: …] gekennzeichnet.</p>
        <p>Alles läuft im Browser bzw. auf Ihrem Rechner. Chats bleiben nur in diesem Browser gespeichert.</p>
      </details>
    </aside>

    <section class="chat-main">
      <header class="chat-bar">
        <div class="chat-model" data-model-bar><span class="warn-dot"></span> Antwortmodell wird geprüft …</div>
        <button type="button" class="btn btn--small btn--ghost" data-settings aria-expanded="false">Einstellungen</button>
      </header>

      <section class="chat-settings card" data-settings-panel hidden>
        <div class="chat-settings__grid">
          <div>
            <h3 class="eyebrow">Im Browser (WebGPU)</h3>
            <p class="meta-source" data-gpu>Prüfe WebGPU …</p>
            <div class="ask-model__row">
              <select data-model aria-label="Sprachmodell">
                ${MODELS.map((m) => html`<option value="${m.id}" ${m.id === savedModel ? html`selected` : ""}>${m.label} – ca. ${m.size.toLocaleString("de-DE")} GB</option>`)}
              </select>
              <button type="button" class="btn btn--primary btn--small" data-load-llm disabled>Laden</button>
              <button type="button" class="btn btn--ghost btn--small" data-clear-cache hidden>aus dem Cache löschen</button>
            </div>
            <p class="meta-source" data-model-info></p>
          </div>
          <div>
            <h3 class="eyebrow">Oder lokal über Ollama</h3>
            <div class="ask-model__row">
              <input class="field" data-ollama-model value="${ollamaModel}" size="14" spellcheck="false" aria-label="Ollama-Modell" />
              <button type="button" class="btn btn--small" data-connect-ollama>Verbinden</button>
            </div>
            <p class="meta-source" data-ollama-status>Kein WebGPU nötig. Ollama läuft auf Ihrem Rechner; das Startskript installiert und startet alles.</p>
            ${downloadBox()}
            <h3 class="eyebrow" style="margin-top:12px">Suche</h3>
            <button type="button" class="btn btn--small" data-load-emb>Semantische Suche aktivieren (ca. 120 MB)</button>
            <p class="meta-source" data-emb-status>Ohne sie sucht die Seite nach Wörtern und Begriffen.</p>
          </div>
        </div>
        ${evalMode ? html`<p><button type="button" class="btn btn--small" data-eval>Evaluation aller Competency Questions starten</button> <span class="meta-source" data-eval-status></span></p>` : ""}
      </section>
      <div class="ask-progress" data-progress hidden><progress max="1" value="0"></progress><span data-progress-text></span></div>

      <div class="chat-thread" data-thread aria-live="polite"></div>

      <form class="chat-composer" data-ask-form>
        <label class="visually-hidden" for="askQ">Ihre Frage</label>
        <textarea id="askQ" name="q" rows="1" placeholder="Frage zum Sachsenspiegel, z. B. „Wer ist Vormund einer Witwe?“" autocomplete="off">${q0}</textarea>
        <button class="btn btn--primary" type="submit" data-send>Fragen</button>
      </form>
      <p class="chat-note">Ausgewertet sind alle 313 Artikel (Vorrede, Landrecht I–III, Lehnrecht); Übersetzungen und Rechtssätze sind KI-Entwürfe. Kein Rechtsrat.</p>
    </section>
  </div>`;

  function mount(root) {
    const thread = $("[data-thread]", root);
    const input = $("#askQ", root);
    const sel = $("[data-model]", root);
    const btnLlm = $("[data-load-llm]", root);
    const btnEmb = $("[data-load-emb]", root);
    const btnClear = $("[data-clear-cache]", root);
    const prog = $("[data-progress]", root);
    const panel = $("[data-settings-panel]", root);
    let gpu = { ok: false };
    let busy = false;
    let alive = true;
    let chats = loadChats();
    let current = null; // aktiver Chat (Objekt) oder null = neuer, leerer Chat
    let showAllExamples = false;

    // ---------- Einstellungen / Modellzeile ----------
    const showProgress = (frac, text) => {
      prog.hidden = false;
      const bar = $("progress", prog);
      if (frac == null) bar.removeAttribute("value");
      else bar.value = frac;
      $("[data-progress-text]", prog).textContent = text || "";
    };
    const hideProgress = () => (prog.hidden = true);
    const setPanel = (open) => {
      panel.hidden = !open;
      $("[data-settings]", root).setAttribute("aria-expanded", String(open));
    };
    $("[data-settings]", root).addEventListener("click", () => setPanel(panel.hidden));

    function renderModelBar() {
      const bar = $("[data-model-bar]", root);
      if (engine.ollama) bar.innerHTML = `<span class="ok-dot"></span> Antworten: <b>${esc(engine.ollama.model)}</b> <span class="meta-source">(Ollama, lokal)</span>`;
      else if (engine.llm) bar.innerHTML = `<span class="ok-dot"></span> Antworten: <b>${esc(MODELS.find((m) => m.id === engine.modelId || m.alt === engine.modelId)?.label || engine.modelId)}</b> <span class="meta-source">(im Browser)</span>`;
      else bar.innerHTML = `<span class="warn-dot"></span> Kein Sprachmodell geladen – Sie erhalten die passenden Belege. <button type="button" class="link-btn" data-open-settings>Modell einrichten</button>`;
      bar.innerHTML += engine.embedder ? ` <span class="chip" title="Fragen werden nach Bedeutung gesucht">semantisch</span>` : "";
    }
    root.addEventListener("click", (e) => e.target.closest("[data-open-settings]") && setPanel(true));

    async function refreshModelInfo() {
      const m = MODELS.find((x) => x.id === sel.value);
      const id = gpu.f16 === false ? m.alt : m.id;
      storage.set("ssl.llmModel", m.id);
      const setButton = (cached) => {
        btnLlm.textContent = engine.modelId === id ? "geladen ✓" : cached ? "Laden (aus dem Cache)" : `Laden (ca. ${m.size.toLocaleString("de-DE")} GB)`;
        btnLlm.disabled = engine.modelId === id || !gpu.ok || busy;
      };
      setButton(false);
      $("[data-model-info]", root).textContent = `${m.note}. Benötigt ca. ${m.vram.toLocaleString("de-DE")} GB Grafikspeicher; einmaliger Download, danach im Browser-Cache.`;
      const cached = await Promise.race([engine.isCached(id), new Promise((r) => setTimeout(() => r(false), 8000))]);
      if (!alive || sel.value !== m.id) return;
      btnClear.hidden = !cached;
      setButton(cached);
      const bytes = await modelBytes(id);
      if (bytes && alive && sel.value === m.id) $("[data-model-info]", root).textContent += ` Download: ${(bytes / 1e9).toLocaleString("de-DE", { maximumFractionDigits: 2 })} GB.`;
      return cached;
    }
    sel.addEventListener("change", refreshModelInfo);

    async function loadEmbedder() {
      if (engine.embedder) return markEmbReady();
      btnEmb.disabled = true;
      try {
        await engine.loadIndex();
        await engine.loadEmbedder((p) => showProgress(p.total ? p.loaded / p.total : null, p.text));
        storage.set("ssl.semantic", true);
        markEmbReady();
      } catch (e) {
        $("[data-emb-status]", root).textContent = `Fehler: ${e.message}`;
        btnEmb.disabled = false;
      }
      hideProgress();
    }
    function markEmbReady() {
      btnEmb.textContent = "Semantische Suche aktiv ✓";
      btnEmb.disabled = true;
      $("[data-emb-status]", root).textContent = "Fragen werden nach Bedeutung gesucht (multilingual-e5-small).";
      renderModelBar();
    }
    btnEmb.addEventListener("click", loadEmbedder);

    async function loadLlm() {
      const m = MODELS.find((x) => x.id === sel.value);
      const id = gpu.f16 === false ? m.alt : m.id;
      busy = true;
      btnLlm.disabled = true;
      try {
        await loadEmbedder();
        showProgress(0, "Sprachmodell wird vorbereitet …");
        await engine.loadLlm(id, (p) => showProgress(p.progress, p.text));
        storage.set("ssl.backend", { typ: "webllm", modell: m.id });
        setPanel(false);
      } catch (e) {
        $("[data-gpu]", root).textContent = `Laden fehlgeschlagen: ${e.message}`;
      }
      busy = false;
      hideProgress();
      renderModelBar();
      refreshModelInfo();
    }
    btnLlm.addEventListener("click", loadLlm);
    btnClear.addEventListener("click", async () => {
      const m = MODELS.find((x) => x.id === sel.value);
      await engine.clearCache(gpu.f16 === false ? m.alt : m.id);
      refreshModelInfo();
    });

    async function connectOllama({ quiet = false } = {}) {
      const st = $("[data-ollama-status]", root);
      const model = $("[data-ollama-model]", root).value.trim() || OLLAMA_MODEL;
      st.textContent = "Verbinde …";
      try {
        await engine.connectOllama(model);
        storage.set("ssl.ollamaModel", model);
        storage.set("ssl.backend", { typ: "ollama", modell: model });
        st.textContent = `Verbunden: ${engine.ollama.model}.`;
        renderModelBar();
        loadEmbedder();
        setPanel(false);
        return true;
      } catch (e) {
        st.textContent = e.message;
        if (!quiet) setPanel(true);
        return false;
      }
    }
    $("[data-connect-ollama]", root).addEventListener("click", () => connectOllama());

    // Start: Index, WebGPU, gemerkte Einstellung wiederherstellen
    const ready = engine.loadIndex().then(() => {
      renderSide();
      renderThread();
    });
    ready.catch((e) => (thread.innerHTML = `<p class="notice notice--warn" role="alert">Der Wissensgraph konnte nicht geladen werden (${esc(e.message)}).</p>`));
    renderModelBar();
    // Gemerkte Einstellung sofort anwenden: nichts eingerichtet → Einstellungen offen; Ollama → gleich verbinden.
    const pref = storage.get("ssl.backend", null);
    const start = (async () => {
      await ready.catch(() => {});
      if (engine.ready) return;
      if (wantOllama || pref?.typ === "ollama") {
        if (pref?.typ === "ollama" && !wantOllama) $("[data-ollama-model]", root).value = pref.modell;
        const ok = await connectOllama({ quiet: true });
        if (!ok) setPanel(true);
      } else {
        if (!pref) setPanel(true);
        if (storage.get("ssl.semantic", false)) loadEmbedder();
      }
    })();
    webgpuInfo().then(async (g) => {
      gpu = g;
      $("[data-gpu]", root).textContent = g.ok ? `WebGPU verfügbar${g.f16 ? "" : " (ohne shader-f16, f32-Variante)"}.` : `${g.reason} Nutzen Sie Ollama oder erhalten Sie nur Belege.`;
      const cached = await refreshModelInfo();
      await start;
      // zuletzt genutztes Browser-Modell liegt im Cache → automatisch laden
      if (!engine.ready && pref?.typ === "webllm" && g.ok && cached && sel.value === pref.modell) loadLlm();
    });
    start.then(() => q0 && alive && ask(q0));

    // ---------- Chats links ----------
    function renderSide() {
      const list = $("[data-chats]", root);
      list.innerHTML = chats.length
        ? chats
            .map(
              (c) => `<div class="chat-item ${current?.id === c.id ? "is-on" : ""}">
                <button type="button" class="chat-item__open" data-chat="${c.id}" title="${esc(c.runden.map((r) => r.frage).join(" · "))}">
                  <span class="chat-item__title">${esc(c.titel)}</span>
                  <span class="chat-item__meta">${fmtDate(c.geaendert)} · ${c.runden.length} Frage${c.runden.length === 1 ? "" : "n"}</span>
                </button>
                <button type="button" class="chat-item__del" data-del="${c.id}" title="Chat löschen" aria-label="Chat löschen">×</button>
              </div>`
            )
            .join("")
        : `<p class="meta-source">Noch keine Chats. Ihre Fragen erscheinen hier.</p>`;
    }
    root.addEventListener("click", (e) => {
      const open = e.target.closest("[data-chat]");
      const del = e.target.closest("[data-del]");
      if (open) {
        current = chats.find((c) => c.id === open.dataset.chat) || null;
        renderSide();
        renderThread();
        input.focus();
      } else if (del) {
        chats = chats.filter((c) => c.id !== del.dataset.del);
        if (current?.id === del.dataset.del) {
          current = null;
          showAllExamples = false;
        }
        saveChats(chats);
        renderSide();
        renderThread();
      } else if (e.target.closest("[data-new]")) {
        current = null;
        showAllExamples = false;
        renderSide();
        renderThread();
        input.focus();
      }
    });

    // ---------- Verlauf ----------
    function renderThread() {
      if (!current || !current.runden.length) {
        thread.innerHTML = emptyState();
        return;
      }
      thread.innerHTML = current.runden.map((r, i) => roundHtml(r, i === current.runden.length - 1)).join("");
    }
    function emptyState() {
      const ex = engine.cqs.filter((c) => c.im_pilot && c.kategorie !== "graph");
      const pos = ex.filter((c) => !c.negativ);
      const visible = [...pos.slice(0, EXAMPLES_VISIBLE - 1), { frage: "Wer war Eike von Repgow?", kategorie: "hintergrund" }];
      const rest = [...pos.slice(EXAMPLES_VISIBLE - 1), ...ex.filter((c) => c.negativ)];
      return `<div class="chat-empty">
        <h2>Fragen an den Sachsenspiegel</h2>
        <p>Antworten entstehen nur aus belegten Textstellen der Edition Lübben (1879) – jede Aussage mit Fundstelle.</p>
        <div class="chat-examples">
          ${visible.map((c) => `<button type="button" class="chip chip--link" data-ex="${esc(c.frage)}">${esc(c.frage)}</button>`).join("")}
          ${
            showAllExamples
              ? rest.map((c) => `<button type="button" class="chip chip--link" data-ex="${esc(c.frage)}" title="${c.negativ ? "Dazu sagt der Text nichts – Test für die Ablehnung" : ""}">${esc(c.frage)}</button>`).join("") +
                `<button type="button" class="chip chip--more" data-more>weniger</button>`
              : `<button type="button" class="chip chip--more" data-more>+ ${rest.length} weitere Beispiele</button>`
          }
        </div>
      </div>`;
    }
    root.addEventListener("click", (e) => {
      if (e.target.closest("[data-more]")) {
        showAllExamples = !showAllExamples;
        renderThread();
      }
      const ex = e.target.closest("[data-ex]");
      if (ex) ask(ex.dataset.ex);
    });

    function roundHtml(r, latest) {
      const answer = r.antwort == null ? noLlmNote(r) : answerHtml(r);
      return `<article class="chat-round" data-round="${esc(r.id)}">
        <div class="chat-q"><span>${esc(r.frage)}</span></div>
        <div class="chat-a">
          ${r.pending ? `<div class="ask-answer__text is-streaming" data-stream>${r.streamText ? formatAnswer(r.streamText, null) : `<p class="meta-source">${esc(r.pending)}</p>`}</div>` : answer}
          ${conceptLine(r)}
          ${r.belege?.length ? `<details class="chat-ev"><summary>Belege (${r.belege.filter((b) => !b.begriff).length}${r.belege.some((b) => b.begriff) ? ` + ${r.belege.filter((b) => b.begriff).length} Begriffe` : ""})</summary>${evidenceHtml(r)}</details>` : ""}
          ${r.pending ? "" : feedbackHtml(r)}
        </div>
      </article>`;
    }

    // ---------- Fragen ----------
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        $("[data-ask-form]", root).requestSubmit();
      }
    });
    input.addEventListener("input", () => {
      input.style.height = "auto";
      input.style.height = Math.min(input.scrollHeight, 160) + "px";
    });
    $("[data-ask-form]", root).addEventListener("submit", (e) => {
      e.preventDefault();
      const q = input.value.trim();
      if (q) ask(q);
    });

    async function ask(q, { silent = false, neu = false } = {}) {
      if (busy && !silent) return null;
      busy = true;
      $("[data-send]", root).disabled = true;
      input.value = "";
      input.style.height = "auto";
      if (!current || neu) {
        current = { id: newId(), titel: q.length > 60 ? q.slice(0, 57) + "…" : q, erstellt: new Date().toISOString(), geaendert: null, runden: [] };
        chats.unshift(current);
      }
      const verlauf = current.runden.filter((r) => r.antwort).map((r) => ({ frage: r.frage, antwort: r.antwort, belege: r.belege.map((b) => b.sectionId) }));
      const r = { id: newId(), frage: q, pending: engine.ready ? "Frage wird gedeutet, Belege werden gesucht …" : "Suche Belege …", belege: [] };
      current.runden.push(r);
      current.geaendert = new Date().toISOString();
      renderSide();
      renderThread();
      scrollToRound();
      try {
        const res = await engine.retrieve(q, { verlauf });
        Object.assign(r, {
          konzepte: res.concepts,
          modalitaet: res.modality,
          deutung: res.deutung?.begriffe || [],
          semantisch: res.dense,
          belege: res.evidence.map((b) => ({ sectionId: b.sectionId, zitierform: b.zitierform, via: b.via, wissen: !!b.wissen, begriff: !!b.begriff })),
        });
        if (engine.ready) {
          r.pending = "Antwort wird erzeugt …";
          renderThread();
          const a = await engine.answer(q, res.evidence, (t) => {
            r.streamText = t;
            const el = $(`[data-round="${CSS.escape(r.id)}"] [data-stream]`, root);
            if (el) el.innerHTML = formatAnswer(t, null);
          }, { verlauf, deutung: res.deutung });
          Object.assign(r, { antwort: a.text, ms: a.ms, modell: engine.modelId, urteil: a.check.urteil, gueltig: a.check.gueltig.map((z) => z.raw), ungueltig: a.check.ungueltig.map((z) => z.raw), ohneErklaerung: (a.check.ohneErklaerung || []).map((z) => z.raw), unbelegtTeile: a.check.unbelegt.length });
        }
      } catch (e) {
        r.fehler = e.message;
      }
      delete r.pending;
      delete r.streamText;
      saveChats(chats);
      busy = false;
      $("[data-send]", root).disabled = false;
      renderThread(); // nicht scrollen: die Antwort soll von oben lesbar sein
      return r;
    }
    /** Neue Frage an den oberen Rand holen (nur beim Absenden, nie nach der Antwort). */
    const scrollToRound = () => thread.lastElementChild?.scrollIntoView({ block: "start", behavior: "smooth" });

    // ---------- Rückmeldung / Wissensbeiträge ----------
    root.addEventListener("click", (e) => {
      const b = e.target.closest("[data-fb]");
      if (!b) return;
      const round = current?.runden.find((x) => x.id === b.closest("[data-round]").dataset.round);
      if (!round) return;
      const kind = b.dataset.fb;
      if (kind === "gut") {
        round.feedback = round.feedback === "gut" ? null : "gut";
        saveChats(chats);
        renderThread();
        return;
      }
      const box = b.closest(".chat-a").querySelector("[data-fb-form]");
      box.hidden = false;
      box.dataset.art = kind;
      box.querySelector("[data-fb-title]").textContent = kind === "korrektur" ? "Was ist an der Antwort nicht korrekt?" : "Was wissen Sie dazu? (Hintergrund, Literatur, Hinweise)";
      box.querySelector("textarea").focus();
    });
    root.addEventListener("submit", (e) => {
      const form = e.target.closest("[data-fb-form]");
      if (!form) return;
      e.preventDefault();
      const round = current?.runden.find((x) => x.id === form.closest("[data-round]").dataset.round);
      const text = form.querySelector("textarea").value.trim();
      if (!round || !text) return;
      const quelle = form.querySelector("input").value.trim();
      const via = e.submitter?.dataset.via || "pr";
      window.open(via === "issue" ? issueUrl(round, form.dataset.art, text, quelle) : prUrl(round, form.dataset.art, text, quelle), "_blank", "noopener");
      round.feedback = form.dataset.art;
      saveChats(chats);
      renderThread();
    });

    // ---------- Evaluation (#fragen?eval=1) ----------
    $("[data-eval]", root)?.addEventListener("click", async () => {
      const st = $("[data-eval-status]", root);
      const rows = [];
      const list = engine.cqs.filter((c) => c.im_pilot);
      for (const [i, c] of list.entries()) {
        st.textContent = `${i + 1}/${list.length}: ${c.frage}`;
        const r = await ask(c.frage, { silent: true, neu: true });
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

// ---------- Startskript zum Herunterladen ----------

function detectOs() {
  const p = (navigator.userAgentData?.platform || navigator.platform || navigator.userAgent || "").toLowerCase();
  if (p.includes("win")) return "windows";
  if (p.includes("mac") || p.includes("iphone") || p.includes("ipad")) return "macos";
  return "linux";
}
function downloadBox() {
  const os = detectOs();
  const items = [
    { os: "windows", label: "Windows", file: "downloads/sachsenspiegel-lokal-windows.bat", hinweis: "Herunterladen und doppelklicken. Windows warnt evtl. („Computer wurde geschützt“) → „Weitere Informationen“ → „Trotzdem ausführen“." },
    { os: "macos", label: "macOS", file: "downloads/sachsenspiegel-lokal.sh", hinweis: "Herunterladen, Terminal öffnen und eingeben: bash ~/Downloads/sachsenspiegel-lokal.sh" },
    { os: "linux", label: "Linux", file: "downloads/sachsenspiegel-lokal.sh", hinweis: "Herunterladen und im Terminal ausführen: bash ~/Downloads/sachsenspiegel-lokal.sh" },
  ];
  const mine = items.find((i) => i.os === os);
  return html`<div class="dl-box">
    <a class="btn btn--small btn--primary" href="${mine.file}" download>⬇ Startskript für ${mine.label}</a>
    ${items.filter((i) => i.os !== os).map((i) => html` <a class="dl-alt" href="${i.file}" download>${i.label}</a>`)}
    <p class="meta-source">${mine.hinweis} Das Skript installiert bei Bedarf Ollama und das Sprachmodell (Auswahl klein/groß), gibt diese Seite in Ollama frei und öffnet sie wieder – danach hier „Verbinden“.</p>
  </div>`;
}

// ---------- Darstellung ----------

function noLlmNote(r) {
  if (r.fehler) return `<p class="notice notice--warn">Fehler: ${esc(r.fehler)}</p>`;
  return `<p class="chat-hint">Ohne geladenes Sprachmodell zeigt die Seite die passendsten Belege. Für eine formulierte Antwort oben „Modell einrichten“.</p>`;
}

function conceptLine(r) {
  if (!r.konzepte?.length) return "";
  const label = (id) => engine.R?.matcher.byId.get(id)?.label || id;
  return `<p class="ask-concepts"><span class="eyebrow">Im Graphen</span> ${r.konzepte
    .map((id) => `<a class="chip chip--link" href="#graph/${encodeURIComponent(id)}">${esc(label(id))}</a>`)
    .join(" ")}${r.modalitaet ? ` <span class="chip">${esc(MOD[r.modalitaet])}</span>` : ""}</p>`;
}

/** Antworttext: Zitate verlinken, ungültige markieren. */
function formatAnswer(text, r) {
  const ok = new Set(r?.gueltig || []);
  const bad = new Set(r?.ungueltig || []);
  const ohne = new Set(r?.ohneErklaerung || []);
  const body = esc(text).replace(/\[([^\]\n]{3,80})\]/g, (m, inner) =>
    splitZitatGruppe(inner)
      .map((part) => {
        const bg = part.match(/^(?:Wissen:\s*)?Begriff:\s*(.+)$/i);
        if (bg && ok.has(part)) {
          const key = begriffKey(bg[1]);
          const c = engine.R?.concepts.find((x) => [x.label, ...(x.alt_labels || []), ...(x.formen_original || [])].some((l) => gleicherBegriff(begriffKey(l), key)));
          return `<a class="cite cite--begriff" href="#graph/${encodeURIComponent(c?.id || "")}" title="Begriffserklärung (KI-Entwurf)">[${part}]</a>`;
        }
        const w = part.match(/^Wissen:\s*(.+)$/i);
        if (w && ok.has(part)) return `<a class="cite cite--wissen" href="https://github.com/Datenflix007/SachsenspiegelLab/blob/main/knowledge.md" target="_blank" rel="noopener" title="Hintergrundwissen aus knowledge.md">[${part}]</a>`;
        const z = part.match(/^(Ldr\.?\s?(?:Vorr\.?|(?:III|II|I)\s?\d+)|Lnr\.?\s?\d+)(?:,?\s?§\s?(\d+))?$/i);
        if (z && ok.has(part)) {
          const id = zitatToId(part);
          return id ? `<a class="cite" href="#article/${id.articleId}${id.section ? "?s=" + id.section : ""}">[${part}]</a>` : `[${part}]`;
        }
        if (ohne.has(part)) return `<span class="cite cite--ohne" title="Zu diesem Begriff wurde keine Erklärung mitgeliefert – nicht belegt">[${part}]</span>`;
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
function zitatToId(s) {
  const t = s.replace(/\s+/g, " ").trim();
  const R = { I: "lr-i", II: "lr-ii", III: "lr-iii" };
  let m = t.match(/^Ldr\.? ?(III|II|I) ?(\d{1,2})(?:,? ?§ ?(\d{1,2}))?$/i);
  if (m) return { articleId: `${R[m[1].toUpperCase()]}-${m[2]}`, section: m[3] ? +m[3] : null };
  m = t.match(/^Lnr\.? ?(\d{1,2})(?:,? ?§ ?(\d{1,2}))?$/i);
  if (m) return { articleId: `lehnrecht-${m[1]}`, section: m[2] ? +m[2] : null };
  if (/^Ldr\.? ?Vorr/i.test(t)) return { articleId: "lr-prolog", section: null };
  return null;
}

function answerHtml(r) {
  if (r.fehler) return `<p class="notice notice--warn">Fehler: ${esc(r.fehler)}</p>`;
  const verdict = {
    ok: ["ok", "Alle Zitate stammen aus den Belegen."],
    ablehnung: ["neutral", "In den Belegen steht dazu nichts."],
    "teilweise-unbelegt": ["warn", r.ohneErklaerung?.length && !r.unbelegtTeile ? "Belegt – aber einzelne Begriffsverweise (gestrichelt) haben keine mitgelieferte Erklärung." : "Teile der Antwort sind ohne Zitat – nicht belegt."],
    verworfen: ["bad", r.ungueltig?.length ? `Verworfen: ${r.ungueltig.length} Zitat(e) stehen nicht in den Belegen.` : "Verworfen: keine Zitate."],
  }[r.urteil] || ["neutral", ""];
  const text = formatAnswer(r.antwort, r);
  return `<div class="ask-verdict ask-verdict--${verdict[0]}">${esc(verdict[1])}</div>
    ${r.urteil === "verworfen" ? `<details><summary>Verworfene Antwort trotzdem anzeigen</summary><div class="ask-answer__text">${text}</div></details>` : `<div class="ask-answer__text">${text}</div>`}
    <p class="chat-meta">${esc(String(r.modell || "").replace(/^ollama:/, ""))} · ${((r.ms || 0) / 1000).toFixed(1)} s${r.deutung?.length ? ` · gesucht auch unter: ${esc(r.deutung.join(", "))}` : ""}</p>`;
}

function feedbackHtml(r) {
  const ablehnung = r.urteil === "ablehnung" || (r.antwort || "").includes(ABLEHNUNG);
  const done = r.feedback && r.feedback !== "gut" ? `<span class="meta-source">Vorschlag geöffnet – danke!</span>` : "";
  return `<div class="chat-fb">
      ${r.antwort ? `<button type="button" class="link-btn ${r.feedback === "gut" ? "is-on" : ""}" data-fb="gut" title="Antwort war hilfreich (nur lokal gespeichert)">👍 hilfreich</button>` : ""}
      ${r.antwort && !ablehnung ? `<button type="button" class="link-btn" data-fb="korrektur">⚠ Angabe nicht korrekt</button>` : ""}
      <button type="button" class="link-btn" data-fb="ergaenzung">${ablehnung ? "✎ Sie wissen etwas dazu? Wissen ergänzen" : "✎ Wissen ergänzen"}</button>
      ${done}
    </div>
    <form class="chat-fb-form card" data-fb-form hidden>
      <p class="eyebrow" data-fb-title></p>
      <textarea class="field" rows="3" required placeholder="Ihr Hinweis in eigenen Worten"></textarea>
      <input class="field" placeholder="Quelle (Literatur, Link, Fundstelle) – möglichst angeben" />
      <div class="chat-fb-form__row">
        <button type="submit" class="btn btn--primary btn--small" data-via="pr" title="Öffnet GitHub mit vorbereiteter Datei in knowledge/beitraege/ – daraus wird ein Pull Request">Als Vorschlag (Pull Request) einreichen</button>
        <button type="submit" class="btn btn--small btn--ghost" data-via="issue">oder als Issue</button>
      </div>
      <p class="meta-source">Vorschläge werden geprüft und dann in knowledge.md bzw. in die Daten übernommen. Ein GitHub-Konto ist nötig.</p>
    </form>`;
}

function beitragMd(r, art, text, quelle) {
  const yaml = (s) => JSON.stringify(String(s || ""));
  return `---
art: ${art}
frage: ${yaml(r.frage)}
${art === "korrektur" ? `antwort_modell: ${yaml((r.antwort || "").slice(0, 1200))}\n` : ""}belege: [${(r.belege || []).map((b) => b.zitierform).join(", ")}]
eingereicht: ${new Date().toISOString().slice(0, 10)}
---

${text}

Quellen: ${quelle || "(keine Angabe)"}
`;
}
function prUrl(r, art, text, quelle) {
  const slug = r.frage.toLowerCase().replace(/ß/g, "ss").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
  const file = `knowledge/beitraege/${new Date().toISOString().slice(0, 10)}-${art}-${slug || "beitrag"}.md`;
  return `${REPO}/new/main?filename=${encodeURIComponent(file)}&value=${encodeURIComponent(beitragMd(r, art, text, quelle))}`;
}
function issueUrl(r, art, text, quelle) {
  const title = `${art === "korrektur" ? "Korrektur" : "Wissensbeitrag"}: ${r.frage}`.slice(0, 120);
  return `${REPO}/issues/new?title=${encodeURIComponent(title)}&labels=${encodeURIComponent("wissensbeitrag")}&body=${encodeURIComponent(beitragMd(r, art, text, quelle))}`;
}

function evidenceHtml(r) {
  const begriffe = r.belege.filter((b) => b.begriff).map((b) => engine.R?.matcher.byId.get(b.sectionId)).filter(Boolean);
  const begriffHtml = begriffe.length
    ? `<div class="ask-ev ask-ev--begriffe card"><span class="eyebrow">Begriffe</span><dl>${begriffe
        .map((c) => `<dt><a href="#graph/${encodeURIComponent(c.id)}">${esc(c.label)}</a></dt><dd>${esc(c.definition.text)}${c.formen_original?.length ? ` <i lang="nds">(${esc(c.formen_original.join(", "))})</i>` : ""}</dd>`)
        .join("")}</dl><p class="meta-source">Begriffserklärungen des SachsenspiegelLab (KI-Entwurf), kein Sachsenspiegel-Text.</p></div>`
    : "";
  return `<div class="ask-evidence">${begriffHtml}${r.belege
    .filter((b) => !b.begriff)
    .map((b) => {
      if (b.wissen) {
        const w = engine.R?.wissenIndex.get(b.sectionId);
        if (!w) return "";
        return `<article class="card ask-ev ask-ev--wissen">
          <header class="ask-ev__head"><span class="ask-ev__cite">Wissen: ${esc(w.titel)}</span>
            <span class="chip" title="knowledge.md – kein Sachsenspiegel-Text">Hintergrund</span>
            <span class="badge ${/geprüft/i.test(w.status) ? "badge--verified" : "badge--draft"}">${esc(w.status)}</span></header>
          <p class="ask-ev__trans">${esc(w.text)}</p>
          ${w.quellen ? `<p class="meta-source">Quellen: ${esc(w.quellen)}</p>` : ""}
        </article>`;
      }
      const hit = engine.R?.sectionIndex.get(b.sectionId);
      if (!hit) return "";
      const { article: a, paragraph: p } = hit;
      const { articleId, section } = splitSectionId(p.id);
      return `<article class="card ask-ev">
        <header class="ask-ev__head">
          <a class="ask-ev__cite" href="#article/${articleId}?s=${section}">${esc(p.zitierform)}</a>
          <span class="ask-ev__title">${esc(a.titel_modern.text)}</span>
          ${b.via !== "suche" ? `<span class="chip" title="vom Wissensgraphen bzw. aus dem Verlauf ergänzt">${esc(b.via)}</span>` : ""}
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

void html;
void $$;
