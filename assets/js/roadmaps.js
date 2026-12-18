/* Roadmaps: the list page (roadmaps.html) and the reader (roadmap.html?id=...) */
(function () {
  "use strict";
  const L = window.LWA;
  const esc = L.esc;
  const ROADMAPS = window.LWA_ROADMAPS || [];
  const listEl = document.getElementById("roadmap-list");
  const readerEl = document.getElementById("roadmap-reader");

  const countLabel = (r) => r.type === "pdf"
    ? `📄 ${r.pages} pages · PDF`
    : `📚 ${L.plural(r.sessions.filter((s) => s.n > 0).length, "session")}`;

  function roadmapCard(r) {
    const first = r.type === "pdf" ? "" : (r.sessions[0] || {}).id;
    const href = "roadmap.html?id=" + encodeURIComponent(r.id) + (first ? "&s=" + encodeURIComponent(first) : "");
    return `<article class="card roadmap-card reveal">
      <div class="rc-top">
        <div class="icon-tile" aria-hidden="true">${esc(r.icon || "🧭")}</div>
        <div class="rc-meta"><span class="pill">${countLabel(r)}</span><span class="pill">🗣️ ${esc(r.language || "English")}</span></div>
      </div>
      <h3>${esc(r.title)}</h3>
      <p>${esc(r.description)}</p>
      <div class="tags">${(r.tags || []).map((t) => `<span class="tag-s">${esc(t)}</span>`).join("")}</div>
      <div class="actions">
        <a class="btn btn-primary btn-sm" href="${href}">${r.type === "pdf" ? "Read the roadmap" : "Start reading"} <span class="arr">→</span></a>
        ${r.type === "pdf" ? `<a class="btn btn-ghost btn-sm" href="${esc(r.file)}" download>Download PDF</a>` : ""}
      </div>
    </article>`;
  }
  L.roadmapCard = roadmapCard;

  if (listEl) {
    listEl.innerHTML = ROADMAPS.map(roadmapCard).join("");
    L.reveal(listEl);
  }
  if (!readerEl) return;

  /* ---------- reader ---------- */
  const navEl = document.getElementById("rm-nav");
  const bodyEl = document.getElementById("rm-body");
  const cache = {};
  let current = null;

  const slug = (s) => String(s).toLowerCase().replace(/<[^>]+>/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);

  function render() {
    const id = L.param("id");
    const r = ROADMAPS.find((x) => x.id === id);
    if (!r) {
      document.title = "Roadmaps | Learn with Ans";
      navEl.innerHTML = "";
      bodyEl.innerHTML = `<div class="empty"><b>Roadmap not found</b>The link may be old. <a href="roadmaps.html">See all roadmaps →</a></div>`;
      return;
    }
    if (r.type === "pdf") renderPdf(r);
    else renderSessions(r);
  }

  function sideHead(r) {
    return `<a class="back" href="roadmaps.html">← All roadmaps</a>
      <div class="rm-title"><span aria-hidden="true">${esc(r.icon || "🧭")}</span>${esc(r.title)}</div>`;
  }

  /* -- roadmaps made of Markdown sessions -- */
  function renderSessions(r) {
    const sessions = r.sessions;
    let index = sessions.findIndex((s) => s.id === L.param("s"));
    if (index < 0) index = 0;
    const s = sessions[index];
    current = { r, index };
    document.title = s.title + " | Learn with Ans";

    navEl.innerHTML = sideHead(r) + `
      <label class="rm-select"><span class="sr-only">Choose a session</span>
        <select data-session>${sessions.map((x, i) => `<option value="${esc(x.id)}"${i === index ? " selected" : ""}>${x.n ? x.n + ". " : ""}${esc(x.short)}</option>`).join("")}</select>
      </label>
      <ol class="rm-list">${sessions.map((x, i) => `<li><a href="roadmap.html?id=${encodeURIComponent(r.id)}&amp;s=${encodeURIComponent(x.id)}" data-s="${esc(x.id)}"${i === index ? ' class="active" aria-current="page"' : ""}><span class="rm-n">${x.n ? String(x.n).padStart(2, "0") : "★"}</span><span>${esc(x.short)}</span></a></li>`).join("")}</ol>`;

    bodyEl.innerHTML = `<div class="rm-loading">Loading…</div>`;
    const file = s.file;
    const show = (text) => {
      if (!current || current.r !== r || current.index !== index) return;
      const prev = sessions[index - 1], next = sessions[index + 1];
      const pager = (x, dir) => x
        ? `<a class="rm-pager ${dir}" href="roadmap.html?id=${encodeURIComponent(r.id)}&amp;s=${encodeURIComponent(x.id)}" data-s="${esc(x.id)}"><small>${dir === "prev" ? "← Previous" : "Next →"}</small><b>${esc(x.short)}</b></a>`
        : "<span></span>";
      bodyEl.innerHTML = `
        <div class="rm-kicker"><span class="pill">${s.n ? "Session " + s.n + " of " + sessions.filter((x) => x.n > 0).length : "Overview"}</span><span class="pill">🗣️ ${esc(r.language || "English")}</span></div>
        <div class="prose">${L.renderMarkdown(text)}</div>
        <nav class="rm-pagers" aria-label="Sessions">${pager(prev, "prev")}${pager(next, "next")}</nav>`;
      figures(bodyEl);
      onThisPage(bodyEl);
    };
    if (cache[file]) { show(cache[file]); return; }
    fetch(file, { cache: "no-cache" })
      .then((res) => { if (!res.ok) throw new Error("HTTP " + res.status); return res.text(); })
      .then((text) => { cache[file] = text; show(text); })
      .catch(() => {
        bodyEl.innerHTML = `<div class="empty"><b>This session couldn't load</b>Open the live website, or preview locally with a small web server.</div>`;
      });
  }

  // an image followed by a caption paragraph with the same text becomes a figure
  function figures(root) {
    root.querySelectorAll(".prose p").forEach((p) => {
      const img = p.querySelector("img");
      if (!img || p.textContent.trim() || p.children.length !== 1) return;
      const fig = document.createElement("figure");
      fig.appendChild(img);
      const next = p.nextElementSibling;
      const alt = (img.getAttribute("alt") || "").trim();
      if (next && next.tagName === "P" && alt && next.textContent.trim() === alt) {
        const cap = document.createElement("figcaption");
        cap.textContent = alt;
        fig.appendChild(cap);
        next.remove();
      }
      p.replaceWith(fig);
    });
  }

  // small "In this session" list built from the H2 headings
  function onThisPage(root) {
    const heads = [...root.querySelectorAll(".prose h2")];
    heads.forEach((h, i) => { h.id = "h-" + (slug(h.textContent) || i); });
    if (heads.length < 3) return;
    const box = document.createElement("details");
    box.className = "rm-toc";
    box.innerHTML = `<summary>In this session <span>${heads.length} parts</span></summary><ol>${heads.map((h) => `<li><a href="#${h.id}" data-jump="${h.id}">${esc(h.textContent)}</a></li>`).join("")}</ol>`;
    const title = root.querySelector(".prose h1");
    if (title) title.after(box); else root.querySelector(".prose").prepend(box);
  }

  /* -- PDF roadmaps -- */
  function renderPdf(r) {
    current = { r, index: 0 };
    const page = Math.max(1, Math.min(r.pages || 9999, parseInt(L.param("page"), 10) || 1));
    document.title = r.title + " | Learn with Ans";
    const src = (p) => esc(r.file) + "#page=" + p;
    const active = r.sections.reduce((a, x) => (x.page <= page ? x : a), r.sections[0]);

    navEl.innerHTML = sideHead(r) + `
      <label class="rm-select"><span class="sr-only">Choose a section</span>
        <select data-pdfsection>${r.sections.map((x) => `<option value="${x.page}"${x === active ? " selected" : ""}>${esc(x.short)} (page ${x.page})</option>`).join("")}</select>
      </label>
      <ol class="rm-list">${r.sections.map((x) => `<li><a href="roadmap.html?id=${encodeURIComponent(r.id)}&amp;page=${x.page}" data-pdfpage="${x.page}"${x === active ? ' class="active" aria-current="true"' : ""}><span class="rm-n">p${x.page}</span><span>${esc(x.short)}</span></a></li>`).join("")}</ol>`;

    const inline = navigator.pdfViewerEnabled !== false && window.matchMedia("(min-width: 861px)").matches;
    bodyEl.innerHTML = `
      <div class="rm-kicker"><span class="pill">📄 ${r.pages} pages · PDF</span><span class="pill">🗣️ ${esc(r.language || "English")}</span>${r.size ? `<span class="pill">⬇️ ${esc(r.size)}</span>` : ""}</div>
      <div class="prose"><h1>${esc(r.title)}</h1><p>${esc(r.description)}</p></div>
      <div class="actions">
        <a class="btn btn-primary btn-sm" href="${src(page)}" target="_blank" rel="noopener">Open PDF ${page > 1 ? "at page " + page : ""} ↗</a>
        <a class="btn btn-ghost btn-sm" href="${esc(r.file)}" download>Download PDF</a>
      </div>
      ${inline
        ? `<div class="pdf-frame"><iframe title="${esc(r.title)}" src="${src(page)}" loading="lazy"></iframe></div>`
        : `<div class="empty pdf-note"><b>Open the PDF to read it</b>Your browser can't show the PDF inside this page. Choose a section, then tap “Open PDF” to start reading from that page.</div>`}`;
  }

  /* ---------- events ---------- */
  function go(params, push) {
    const qs = new URLSearchParams(params).toString();
    history[push ? "pushState" : "replaceState"](null, "", location.pathname + "?" + qs);
    render();
    const top = readerEl.getBoundingClientRect().top + window.scrollY - 100;
    if (window.scrollY > top) window.scrollTo({ top, behavior: "smooth" });
  }

  readerEl.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || !current) return;
    const s = e.target.closest("[data-s]");
    if (s) { e.preventDefault(); go({ id: current.r.id, s: s.getAttribute("data-s") }, true); return; }
    const p = e.target.closest("[data-pdfpage]");
    if (p) { e.preventDefault(); go({ id: current.r.id, page: p.getAttribute("data-pdfpage") }, true); return; }
    const j = e.target.closest("[data-jump]");
    if (j) {
      e.preventDefault();
      const h = document.getElementById(j.getAttribute("data-jump"));
      if (h) window.scrollTo({ top: h.getBoundingClientRect().top + window.scrollY - 96, behavior: "smooth" });
    }
  });
  readerEl.addEventListener("change", (e) => {
    if (e.target.matches("[data-session]") && current) go({ id: current.r.id, s: e.target.value }, true);
    if (e.target.matches("[data-pdfsection]") && current) go({ id: current.r.id, page: e.target.value }, true);
  });
  window.addEventListener("popstate", render);
  render();
})();
