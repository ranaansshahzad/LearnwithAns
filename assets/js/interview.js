/* Interview questions page: topics grouped by part, search, level filter and accordion answers */
(function () {
  "use strict";
  const L = window.LWA;
  const esc = L.esc;
  const view = document.getElementById("iq-view");
  const chipsEl = document.getElementById("topic-chips");
  const input = document.getElementById("q");
  const meta = document.getElementById("hero-meta");
  const LEVELS = ["All"].concat(L.LEVELS);
  const PARTS = window.LWA_PARTS || [];

  const state = { topic: L.param("topic") || "", q: L.param("q") || "", level: "All" };
  let data = [];
  const byId = {};
  input.value = state.q;

  const words = (q) => q.toLowerCase().split(/\s+/).map((w) => w.trim()).filter((w) => w.length > 1);
  const total = () => data.reduce((n, t) => n + t.questions.length, 0);
  const findTopic = (id) => data.find((t) => t.id === id);
  const partOf = (t) => PARTS.find((p) => p.id === t.part);
  const partTopics = (p) => data.filter((t) => t.part === p.id);
  // topics whose part isn't listed in LWA_PARTS still show, in an "Other topics" group
  const groups = () => {
    const list = PARTS.map((p) => ({ id: p.id, title: p.title, topics: partTopics(p) })).filter((g) => g.topics.length);
    const rest = data.filter((t) => !partOf(t));
    if (rest.length) list.push({ id: "other", title: "Other topics", topics: rest });
    return list;
  };

  L.loadQuestions().then((topics) => {
    data = topics;
    data.forEach((t) => t.questions.forEach((q) => { byId[q.id] = q; }));
    meta.innerHTML =
      `<span class="pill">💬 ${total()} questions</span>` +
      `<span class="pill">📚 ${topics.length} topics</span>` +
      `<span class="pill">🧭 ${groups().length} learning tracks</span>` +
      `<span class="pill">🟢 Basic → 🔥 Scenario</span>`;
    if (state.topic && !findTopic(state.topic)) state.topic = "";
    render(true);
  });

  /* ---------- rendering ---------- */
  function render(initial) {
    const w = words(state.q);
    if (w.length) renderResults(w);
    else if (state.topic) renderTopic();
    else renderHub();
    renderChips(w.length > 0);
    const t = findTopic(state.topic);
    document.title = (t ? t.title + " interview questions" : "Interview Questions") + " | Learn with Ans";
    L.reveal(view);
    if (initial) openFromHash();
  }

  function renderChips(searching) {
    if (searching) { chipsEl.innerHTML = ""; chipsEl.hidden = true; return; }
    chipsEl.hidden = false;
    const t = findTopic(state.topic);
    if (!t) {
      chipsEl.setAttribute("aria-label", "Jump to a learning track");
      chipsEl.innerHTML = groups().map((g) =>
        `<button type="button" class="chip" data-part="${esc(g.id)}">${esc(g.title)} <span class="count">${g.topics.length}</span></button>`
      ).join("");
      return;
    }
    // inside a topic: the other topics of the same track
    chipsEl.setAttribute("aria-label", "Topics in this track");
    const siblings = groups().find((g) => g.topics.includes(t)).topics;
    chipsEl.innerHTML =
      `<button type="button" class="chip" data-topic="">← All topics</button>` +
      siblings.map((s) => {
        const on = s.id === t.id;
        return `<button type="button" class="chip${on ? " active" : ""}" data-topic="${esc(s.id)}" aria-pressed="${on}"><span aria-hidden="true">${esc(s.icon)}</span>${esc(s.short || s.title)} <span class="count">${s.questions.length}</span></button>`;
      }).join("");
  }

  function renderHub() {
    let n = 0;
    view.innerHTML = groups().map((g, gi) => {
      const count = g.topics.reduce((sum, t) => sum + t.questions.length, 0);
      const cards = g.topics.map((t) => L.topicCard(t, n++, t.questions.length)).join("");
      return `<section class="part-block" id="part-${esc(g.id)}">
        <div class="part-head reveal">
          <span class="part-num">${String(gi + 1).padStart(2, "0")}</span>
          <h2>${esc(g.title)}</h2>
          <span class="part-count">${L.plural(g.topics.length, "topic")} · ${L.plural(count, "question")}</span>
        </div>
        <div class="flex-grid cols-4">${cards}</div>
      </section>`;
    }).join("");
  }

  function qaItem(q, topicTitle, w) {
    return `<details class="qa reveal" id="${esc(q.id)}">
      <summary>
        <span class="q-num">Q${q.n}</span>
        <span class="q-text">${topicTitle ? `<span class="q-topic">${esc(topicTitle)}</span>` : ""}${L.highlight(q.q, w)}</span>
        <span class="q-meta"><span class="level ${q.level.toLowerCase()}">${esc(q.level)}</span><span class="chev" aria-hidden="true">▼</span></span>
      </summary>
      <div class="qa-body">
        <div class="answer" data-answer="${esc(q.id)}"></div>
        <div class="qa-actions">
          <button type="button" class="link-btn" data-copy="${esc(q.id)}">🔗 Copy link</button>
          ${topicTitle ? `<a class="link-btn" href="interview-questions.html?topic=${encodeURIComponent(q.topic)}#${esc(q.id)}" data-goto="${esc(q.topic)}" data-hash="${esc(q.id)}">Open in topic →</a>` : ""}
        </div>
      </div>
    </details>`;
  }

  // answers are turned into HTML only when a question is opened (keeps big topics fast)
  function fill(details) {
    const box = details.querySelector("[data-answer]");
    if (!box || box.hasAttribute("data-done")) return;
    const q = byId[box.getAttribute("data-answer")];
    box.innerHTML = q ? L.renderMarkdown(q.a) : "";
    box.setAttribute("data-done", "");
  }
  view.addEventListener("toggle", (e) => {
    if (e.target.matches && e.target.matches("details.qa") && e.target.open) fill(e.target);
  }, true);

  function emptyBox(title, text) {
    return `<div class="empty"><b>${esc(title)}</b>${esc(text)}</div>`;
  }

  function topicSelect(current) {
    return `<label class="topic-switch"><span>Switch topic</span><select data-switch>${groups().map((g) =>
      `<optgroup label="${esc(g.title)}">${g.topics.map((t) =>
        `<option value="${esc(t.id)}"${t.id === current ? " selected" : ""}>${esc(t.title)} (${t.questions.length})</option>`).join("")}</optgroup>`
    ).join("")}</select></label>`;
  }

  function renderTopic() {
    const t = findTopic(state.topic);
    const counts = { All: t.questions.length };
    t.questions.forEach((q) => { counts[q.level] = (counts[q.level] || 0) + 1; });
    if (state.level !== "All" && !counts[state.level]) state.level = "All";
    const list = t.questions.filter((q) => state.level === "All" || q.level === state.level);
    const seg = LEVELS.filter((l) => l === "All" || counts[l]).map((l) =>
      `<button type="button" data-level="${l}" class="${state.level === l ? "active" : ""}" aria-pressed="${state.level === l}">${l} <span>${counts[l] || 0}</span></button>`
    ).join("");
    const part = partOf(t);

    let body;
    if (t.error) body = emptyBox("Questions couldn't load", "Open the live website, or preview locally with a small web server (for example the VS Code Live Server extension).");
    else if (!list.length) body = emptyBox("No questions here yet", "Choose another topic.");
    else body = `<div class="qa-list">${list.map((q) => qaItem(q, null, [])).join("")}</div>`;

    view.innerHTML = `
      <div class="topic-head reveal">
        <div class="icon-tile" aria-hidden="true">${esc(t.icon)}</div>
        <div class="th-main">
          <a class="back" href="interview-questions.html" data-goto="">← All topics</a>
          ${part ? `<span class="th-part">${esc(part.title)}</span>` : ""}
          <h2>${esc(t.title)}</h2>
          <p>${esc(t.description)}</p>
        </div>
        ${topicSelect(t.id)}
      </div>
      <div class="toolbar">
        <div class="seg" role="group" aria-label="Filter by level">${seg}</div>
        ${list.length ? '<button type="button" class="link-btn" data-expand>Expand all</button>' : ""}
      </div>
      ${body}`;
  }

  function renderResults(w) {
    const pool = data.filter((t) => !state.topic || t.id === state.topic);
    const results = [];
    pool.forEach((t) => t.questions.forEach((q) => {
      const title = q.q.toLowerCase();
      const hay = title + " " + q.a.toLowerCase();
      if (w.every((x) => hay.includes(x))) results.push({ q, t, score: w.filter((x) => title.includes(x)).length });
    }));
    results.sort((a, b) => b.score - a.score);
    const shown = results.slice(0, 80);
    const where = state.topic
      ? ` in <b>${esc(findTopic(state.topic).title)}</b> · <button type="button" class="link-btn" data-alltopics>Search all topics</button>`
      : "";
    view.innerHTML =
      `<p class="results-head"><b>${results.length}</b> result${results.length === 1 ? "" : "s"} for “${esc(state.q)}”${where} · <button type="button" class="link-btn" data-clear>Clear search</button></p>` +
      (results.length
        ? `<div class="qa-list">${shown.map((r) => qaItem(r.q, r.t.title, w)).join("")}</div>` +
          (results.length > shown.length ? `<p class="results-more">Showing the best ${shown.length}. Add another word to narrow the search.</p>` : "")
        : emptyBox("No matching questions", "Try another word, or clear the search to browse topics."));
  }

  /* ---------- URL + state ---------- */
  function update(push, hash) {
    const params = new URLSearchParams();
    if (state.topic) params.set("topic", state.topic);
    if (state.q) params.set("q", state.q);
    const qs = params.toString();
    const url = location.pathname + (qs ? "?" + qs : "") + (hash ? "#" + hash : "");
    history[push ? "pushState" : "replaceState"](null, "", url);
    render(false);
  }

  function openFromHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const el = document.getElementById(id);
    if (el && el.tagName === "DETAILS") {
      fill(el);
      el.open = true;
      el.classList.add("in");
      setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    }
  }

  function scrollToTop() {
    const top = view.getBoundingClientRect().top + window.scrollY - 170;
    if (window.scrollY > top) window.scrollTo({ top, behavior: "smooth" });
  }

  function openTopic(id) {
    state.topic = id;
    state.q = "";
    state.level = "All";
    input.value = "";
    update(true);
    scrollToTop();
  }

  window.addEventListener("popstate", () => {
    state.topic = L.param("topic") || "";
    state.q = L.param("q") || "";
    state.level = "All";
    input.value = state.q;
    if (state.topic && !findTopic(state.topic)) state.topic = "";
    render(true);
  });

  let timer;
  input.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => { state.q = input.value.trim(); update(false); }, 180);
  });

  chipsEl.addEventListener("click", (e) => {
    const part = e.target.closest("[data-part]");
    if (part) {
      const el = document.getElementById("part-" + part.getAttribute("data-part"));
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 96, behavior: "smooth" });
      return;
    }
    const b = e.target.closest("[data-topic]");
    if (!b) return;
    openTopic(b.getAttribute("data-topic"));
  });

  view.addEventListener("change", (e) => {
    if (e.target.matches("[data-switch]")) openTopic(e.target.value);
  });

  view.addEventListener("click", (e) => {
    const go = e.target.closest("[data-goto]");
    if (go && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
      e.preventDefault();
      state.topic = go.getAttribute("data-goto");
      state.q = "";
      state.level = "All";
      input.value = "";
      const hash = go.getAttribute("data-hash");
      update(true, hash);
      if (hash) openFromHash(); else scrollToTop();
      return;
    }
    const card = e.target.closest('a.stretched[href*="?topic="]');
    if (card && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
      e.preventDefault();
      openTopic(new URL(card.href).searchParams.get("topic") || "");
      return;
    }
    const lvl = e.target.closest("[data-level]");
    if (lvl) { state.level = lvl.getAttribute("data-level"); render(false); return; }

    const exp = e.target.closest("[data-expand]");
    if (exp) {
      const items = view.querySelectorAll("details.qa");
      const open = exp.textContent.trim() === "Expand all";
      items.forEach((d) => { if (open) fill(d); d.open = open; d.classList.add("in"); });
      exp.textContent = open ? "Collapse all" : "Expand all";
      return;
    }
    if (e.target.closest("[data-alltopics]")) {
      state.topic = "";
      update(false);
      return;
    }
    if (e.target.closest("[data-clear]")) {
      state.q = "";
      input.value = "";
      update(false);
      input.focus();
      return;
    }
    const copy = e.target.closest("[data-copy]");
    if (copy) {
      const id = copy.getAttribute("data-copy");
      const topic = id.replace(/-\d+$/, "");
      const url = location.origin + location.pathname + "?topic=" + encodeURIComponent(topic) + "#" + id;
      const done = () => { copy.textContent = "✓ Link copied"; setTimeout(() => { copy.textContent = "🔗 Copy link"; }, 1800); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(done, () => window.prompt("Copy this link:", url));
      else window.prompt("Copy this link:", url);
    }
  });
})();
