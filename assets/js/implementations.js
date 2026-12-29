/* Implementations: the list (implementations.html) and case studies (implementation.html?id=...) */
(function () {
  "use strict";
  const L = window.LWA;
  const esc = L.esc;
  const P = window.LWA_PROFILE || {};
  const PROJECTS = P.projects || [];
  const CATS = [
    { id: "ai", title: "AI & automation", icon: "🤖", logo: "assets/img/logos/copilot.png" },
    { id: "dynamics-365", title: "Dynamics 365", icon: "🧭", logo: "assets/img/logos/dynamics-365.png" },
    { id: "power-apps", title: "Power Apps & Power Platform", icon: "📱", logo: "assets/img/logos/power-apps.png" },
    { id: "integration", title: "Integrations", icon: "🔗" },
    { id: "sharepoint", title: "SharePoint & SPFx", icon: "📁", logo: "assets/img/logos/sharepoint.png" },
    { id: "reporting", title: "Reporting & BI", icon: "📊", logo: "assets/img/logos/power-bi.png" }
  ];
  const caseUrl = (p) => "implementation.html?id=" + encodeURIComponent(p.id);
  const techTags = (p) => `<div class="tags">${(p.tech || []).map((t) => `<span class="tag-s">${esc(t)}</span>`).join("")}</div>`;

  function implCard(p) {
    return `<article class="card project-card${p.caseStudy ? " card-link has-case" : ""} reveal">
      <div class="p-top"><span class="p-platform">${esc(p.platform)}</span>${p.company ? `<span class="p-company">${L.iconMark({ logo: L.companyLogo(p.company) })}${esc(p.company)}</span>` : ""}</div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.description)}</p>
      ${techTags(p)}
      ${p.caseStudy ? `<a class="tc-go stretched p-case" href="${caseUrl(p)}" aria-label="Read the case study: ${esc(p.title)}">Read the case study →</a>` : ""}
    </article>`;
  }
  L.implCard = implCard;

  const SHOWCASE = (P.showcase || []).map((s) => Object.assign({}, s, { project: PROJECTS.find((p) => p.id === s.projectId) })).filter((s) => s.project);
  const showFor = (p) => SHOWCASE.find((s) => s.project === p);

  function appsBlock(s) {
    if (!s || !(s.apps || []).length) return "";
    return `<div class="feature-apps">
      <div class="apps-head"><div><h4>Inside the <span class="grad">apps</span></h4>${s.intro ? `<p>${esc(s.intro)}</p>` : ""}</div><span class="pill">🔒 Shared with client approval</span></div>
      <div class="apps">${s.apps.map((a) => `
        <article class="app">
          <div class="app-top"><span class="icon-tile" aria-hidden="true">${esc(a.icon)}</span><div><h5>${esc(a.name)}</h5><span class="audience">${esc(a.audience)}</span></div></div>
          <p>${esc(a.summary)}</p>
          <ul>${(a.features || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        </article>`).join("")}</div>
    </div>`;
  }

  function flowSteps(p) {
    if (!(p.flow || []).length) return "";
    return `<ol class="flow-steps">${p.flow.map((s, i) => `
      <li class="flow-step"><span class="fs-ico" aria-hidden="true">${esc(s.icon || "•")}</span><span class="fs-n">${String(i + 1).padStart(2, "0")}</span><b>${esc(s.title)}</b><span>${esc(s.text)}</span></li>`).join("")}</ol>`;
  }

  /* ---------- list page ---------- */
  const grid = document.getElementById("impl-grid");
  const chips = document.getElementById("impl-chips");
  const featuredEl = document.getElementById("impl-featured");
  if (grid && chips) {
    if (featuredEl) {
      let at = 0;
      const consent = `<article class="card consent reveal"><div class="icon-tile" aria-hidden="true">🔒</div><div><h3>Shared with client approval</h3><p>Every project detail in this portfolio is published with the client's permission. Where a client has not given permission, their project stays confidential and is not mentioned here. In future too, nothing will be made public without the client's consent.</p></div></article>`;
      const drawFeature = () => {
        const s = SHOWCASE[at], p = s.project;
        const tabs = SHOWCASE.map((x, i) => `<button type="button" class="chip${i === at ? " active" : ""}" data-feature="${i}" aria-pressed="${i === at}"><span aria-hidden="true">${esc(x.icon)}</span>${esc(x.label)}${(x.apps || []).length ? ` <span class="count">${x.apps.length} apps</span>` : ""}</button>`).join("");
        return `<div class="featured">
          <div class="chips" role="toolbar" aria-label="Featured case studies">${tabs}</div>
          <article class="impl-feature">
            <div class="if-copy">
              <div class="feature-top"><span class="eyebrow">Featured case study</span><span class="feature-pos">${at + 1} of ${SHOWCASE.length}</span></div>
              <h2>${esc(p.title)}</h2>
              ${p.client ? `<p class="if-client">Client: <b>${esc(p.client)}</b> · ${esc(p.company)}</p>` : (p.company ? `<p class="if-client">${esc(p.company)}</p>` : "")}
              <p>${esc(p.description)}</p>
              ${techTags(p)}
              <div class="actions">${p.caseStudy ? `<a class="btn btn-primary" href="${caseUrl(p)}">Read the case study <span class="arr">→</span></a>` : ""}<button type="button" class="btn btn-ghost" data-feature-next>Next one <span class="arr">→</span></button></div>
            </div>
            <div class="if-flow">${flowSteps(p)}</div>
            ${appsBlock(s)}
          </article>
        </div>`;
      };
      featuredEl.innerHTML = consent + '<div data-feature-box></div>';
      const box = featuredEl.querySelector("[data-feature-box]");
      const paint = () => { box.innerHTML = SHOWCASE.length ? drawFeature() : ""; };
      featuredEl.addEventListener("click", (e) => {
        const tab = e.target.closest("[data-feature]");
        const next = e.target.closest("[data-feature-next]");
        if (!tab && !next) return;
        at = tab ? Number(tab.getAttribute("data-feature")) : (at + 1) % SHOWCASE.length;
        paint();
        const focus = featuredEl.querySelector(next ? "[data-feature-next]" : '[data-feature="' + at + '"]');
        if (focus) focus.focus({ preventScroll: true });
      });
      paint();
    }
    const meta = document.getElementById("impl-meta");
    const countries = (P.stats || []).find((s) => /countr/i.test(s.label || ""));
    if (meta) meta.innerHTML = `<span class="pill">🚀 ${L.plural(PROJECTS.length, "implementation")}</span>` +
      (countries ? `<span class="pill">🌍 ${esc(countries.value)} countries</span>` : "") +
      `<span class="pill">📄 ${PROJECTS.filter((p) => p.caseStudy).length} detailed case ${PROJECTS.filter((p) => p.caseStudy).length === 1 ? "study" : "studies"}</span>`;

    let filter = L.param("category") || "all";
    if (filter !== "all" && !CATS.some((c) => c.id === filter)) filter = "all";
    const counts = {};
    PROJECTS.forEach((p) => (p.categories || []).forEach((c) => { counts[c] = (counts[c] || 0) + 1; }));
    const render = () => {
      chips.innerHTML = [{ id: "all", title: "All", icon: "" }].concat(CATS).filter((c) => c.id === "all" || counts[c.id]).map((c) => {
        const n = c.id === "all" ? PROJECTS.length : counts[c.id];
        const on = filter === c.id;
        return `<button type="button" class="chip${on ? " active" : ""}" data-filter="${esc(c.id)}" aria-pressed="${on}">${c.icon || c.logo ? `<span aria-hidden="true">${L.iconMark(c)}</span>` : ""}${esc(c.title)} <span class="count">${n}</span></button>`;
      }).join("");
      const shown = PROJECTS.filter((p) => filter === "all" || (p.categories || []).includes(filter));
      grid.innerHTML = shown.map(implCard).join("");
      L.reveal(grid);
    };
    chips.addEventListener("click", (e) => {
      const b = e.target.closest("[data-filter]");
      if (!b) return;
      filter = b.getAttribute("data-filter");
      history.replaceState(null, "", location.pathname + (filter === "all" ? "" : "?category=" + encodeURIComponent(filter)));
      render();
    });
    render();
    L.reveal();
  }

  /* ---------- case study page ---------- */
  const view = document.getElementById("impl-view");
  if (!view) return;
  const p = PROJECTS.find((x) => x.id === L.param("id"));
  if (!p) {
    view.innerHTML = `<div class="empty" style="margin-top:40px"><b>Implementation not found</b>The link may be old. <a href="implementations.html">See all implementations →</a></div>`;
    return;
  }
  document.title = p.title + " | Learn with Ans";
  const cats = (p.categories || []).map((id) => CATS.find((c) => c.id === id)).filter(Boolean);
  const others = PROJECTS.filter((x) => x !== p).slice(0, 3);
  const hasFlow = (p.flow || []).length > 0;
  view.innerHTML = `
    <section class="detail-hero case-hero">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="implementations.html">Implementations</a><span>/</span><span>${esc(p.title)}</span></nav>
      <div class="pill-row">${cats.map((c) => `<span class="pill">${L.iconMark(c)} ${esc(c.title)}</span>`).join("")}<span class="pill">📍 ${esc(p.platform)}</span><span class="pill">${L.iconMark({ logo: L.companyLogo(p.company), icon: "🏢" })} ${esc(p.company)}</span></div>
      <h1>${esc(p.title)}</h1>
      ${p.client ? `<p class="case-client">Client: <b>${esc(p.client)}</b></p>` : ""}
      <p class="lead">${esc(p.description)}</p>
      ${techTags(p)}
    </section>
    ${p.caseStudy ? `<div class="case-grid${hasFlow ? "" : " no-aside"}">
      <div class="case-main"><div class="prose" id="case-body"><div class="rm-loading">Loading…</div></div></div>
      ${hasFlow ? `<aside class="case-aside" aria-label="The flow at a glance"><h2>The flow at a glance</h2>${flowSteps(p)}</aside>` : ""}
    </div>` : (hasFlow ? `<section class="case-section reveal"><h2>How it works</h2>${flowSteps(p)}</section>` : "")}
    ${appsBlock(showFor(p)) ? `<section class="case-section reveal">${appsBlock(showFor(p))}</section>` : ""}
    <section class="case-section">
      <div class="section-head"><span class="eyebrow">More work</span><h2>Other <span class="grad">implementations</span></h2></div>
      <div class="flex-grid">${others.map(implCard).join("")}</div>
      <div class="more-wrap"><a class="btn btn-ghost" href="implementations.html">All implementations <span class="arr">→</span></a></div>
    </section>`;
  const body = document.getElementById("case-body");
  if (body) {
    fetch(p.caseStudy, { cache: "no-cache" })
      .then((r) => { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); })
      .then((text) => { body.innerHTML = L.renderMarkdown(text); })
      .catch(() => { body.innerHTML = `<div class="empty"><b>The case study couldn't load</b>Open the live website, or preview locally with a small web server.</div>`; });
  }
  L.reveal(view);
})();
