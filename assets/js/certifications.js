/* Ans's certifications: the list on the About page (#certifications) and the detail page (certification.html?id=...) */
(function () {
  "use strict";
  const L = window.LWA;
  const esc = L.esc;
  const certs = L.sortedCerts();
  const LINKEDIN_CERTS = window.LWA_LINKS_CERTS || "https://www.linkedin.com/in/ranaansshahzad/details/certifications/";

  if (document.getElementById("cert-grid")) renderList();
  if (document.getElementById("cert-detail")) renderDetail();

  /* ---------- list page ---------- */
  function renderList() {
    const grid = document.getElementById("cert-grid");
    const chips = document.getElementById("cert-chips");
    const meta = document.getElementById("cert-meta");
    const groups = ["all", "applied", "microsoft", "other"];
    const count = (g) => (g === "all" ? certs.length : certs.filter((c) => c.group === g).length);
    let filter = groups.includes(L.param("filter")) ? L.param("filter") : "all";

    meta.innerHTML =
      `<span class="pill">🏅 ${certs.length} certifications &amp; badges</span>` +
      `<span class="pill">🧪 ${count("applied")} Microsoft Applied Skills</span>` +
      `<span class="pill">📅 Latest: ${esc(certs[0] ? certs[0].issued : "")}</span>`;

    function draw() {
      chips.innerHTML = groups.map((g) => {
        const label = g === "all" ? "All" : L.GROUP_LABELS[g];
        return `<button type="button" class="chip${filter === g ? " active" : ""}" data-filter="${g}" aria-pressed="${filter === g}">${label} <span class="count">${count(g)}</span></button>`;
      }).join("");
      const list = filter === "all" ? certs : certs.filter((c) => c.group === filter);
      grid.innerHTML = list.map((c) => L.certCard(c)).join("");
      L.reveal(grid);
    }

    chips.addEventListener("click", (e) => {
      const b = e.target.closest("[data-filter]");
      if (!b) return;
      filter = b.getAttribute("data-filter");
      history.replaceState(null, "", location.pathname + (filter === "all" ? "" : "?filter=" + filter) + location.hash);
      draw();
    });
    draw();
  }

  /* ---------- detail page ---------- */
  function renderDetail() {
    const root = document.getElementById("cert-detail");
    const id = L.param("id");
    const c = certs.find((x) => x.id === id);

    if (!c) {
      root.innerHTML = `
        <section class="detail-hero">
          <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="about.html">About</a><span>/</span><a href="about.html#certifications">Certifications</a></nav>
          <h1>Certification not found</h1>
          <p class="lead" style="margin-top:12px">This link may be out of date. Browse all certifications instead.</p>
          <div class="actions"><a class="btn btn-primary" href="about.html#certifications">All my certifications <span class="arr">→</span></a></div>
        </section>`;
      return;
    }

    document.title = c.title + " | Learn with Ans";
    const group = L.GROUP_LABELS[c.group] ? c.group : "other";
    const modules = c.modules || [];
    const topics = (window.LWA_TOPICS || []);
    const related = (c.relatedTopics || []).map((tid) => topics.find((t) => t.id === tid)).filter(Boolean);
    const others = certs.filter((x) => x.id !== c.id).sort((a, b) => (b.group === c.group) - (a.group === c.group)).slice(0, 3);
    const verifyUrl = c.credentialUrl || LINKEDIN_CERTS;
    const pad = (n) => String(n).padStart(2, "0");

    root.innerHTML = `
      <section class="detail-hero">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="about.html">About</a><span>/</span><a href="about.html#certifications">Certifications</a><span>/</span><span>${esc(c.issuer)}</span></nav>
        <span class="tag ${group}">${esc(c.type || L.GROUP_LABELS[group])}</span>
        <div class="detail-title"><div class="cert-logo">${L.logoHtml(c.logo)}</div><h1>${esc(c.title)}</h1></div>
        <p class="lead">${esc(c.summary || "")}</p>
        ${(c.skills || []).length ? `<div class="pill-row" style="margin-top:20px">${c.skills.map((s) => `<span class="pill">${esc(s)}</span>`).join("")}</div>` : ""}
        <div class="actions">
          <a class="btn btn-primary" href="${esc(verifyUrl)}" target="_blank" rel="noopener">${c.credentialUrl ? "Verify credential" : "Verify on LinkedIn"} ↗</a>
          <a class="btn btn-ghost" href="about.html#certifications">← All my certifications</a>
        </div>
        <div class="facts">
          <div class="fact"><span>Issuer</span><b>${esc(c.issuer)}</b></div>
          <div class="fact"><span>Type</span><b>${esc(c.type || L.GROUP_LABELS[group])}</b></div>
          <div class="fact"><span>Issued</span><b>${esc(c.issued || "—")}</b></div>
          <div class="fact"><span>${c.credentialId ? "Credential ID" : "Status"}</span><b>${esc(c.credentialId || c.status || "Earned")}</b></div>
        </div>
      </section>

      ${modules.length ? `
      <section class="section">
        <div class="section-head reveal">
          <span class="eyebrow">What it covers</span>
          <h2>Key <span class="grad">topics</span></h2>
          <p>The main areas this credential covers.</p>
        </div>
        <div class="module-grid">
          ${modules.map((m, i) => `
            <article class="module reveal">
              <div class="module-head"><span class="module-num">${pad(i + 1)}</span><h3>${esc(m.title)}</h3></div>
              <ul>${(m.points || []).map((p) => `<li>${L.inline(esc(p))}</li>`).join("")}</ul>
            </article>`).join("")}
        </div>
      </section>` : ""}

      ${related.length ? `
      <section class="section">
        <div class="section-head reveal">
          <span class="eyebrow">Practise next</span>
          <h2>Related interview <span class="grad">topics</span></h2>
          <p>Turn what this certification covers into confident interview answers.</p>
        </div>
        <div class="flex-grid">${related.map((t) => L.topicCard(t, topics.indexOf(t))).join("")}</div>
      </section>` : ""}

      <section class="section">
        <div class="section-head reveal">
          <span class="eyebrow">Keep exploring</span>
          <h2>More <span class="grad">certifications</span></h2>
        </div>
        <div class="flex-grid">${others.map((x) => L.certCard(x)).join("")}</div>
      </section>`;

    L.reveal(root);
    if (related.length) {
      L.loadQuestions().then((loaded) => loaded.forEach((t) => {
        const el = root.querySelector(`[data-count-for="${t.id}"]`);
        if (el) el.textContent = t.error ? "Coming soon" : L.plural(t.questions.length, "question");
      }));
    }
  }
})();
