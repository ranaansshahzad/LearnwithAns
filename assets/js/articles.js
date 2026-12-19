/* Articles: the list (articles.html), the reader (article.html?id=...) and "Latest articles" on the home page */
(function () {
  "use strict";
  const L = window.LWA;
  const esc = L.esc;
  const ARTICLES = window.LWA_ARTICLES || [];
  const CATS = window.LWA_ARTICLE_CATEGORIES || [];
  const catOf = (a) => CATS.find((c) => c.id === a.category) || { id: a.category, title: a.category || "Article", icon: "📰" };
  const typeClass = (t) => String(t || "").toLowerCase().replace(/[^a-z]+/g, "-");
  const meta = (a, withDate) => {
    const c = catOf(a);
    return `<div class="ac-meta"><span class="ac-cat"><span aria-hidden="true">${L.iconMark(c)}</span> ${esc(c.title)}</span>` +
      (a.type ? `<span class="ac-type ${typeClass(a.type)}">${esc(a.type)}</span>` : "") +
      (withDate && a.date ? `<span class="ac-date">📅 ${esc(a.date)}</span>` : "") + "</div>";
  };

  function articleCard(a) {
    const img = a.cardImage || a.image;
    return `<article class="card card-link article-card reveal">
      ${img ? `<div class="ac-media"><img src="${esc(img)}" alt="" loading="lazy" width="960" height="420"></div>` : ""}
      <div class="ac-body">
        ${meta(a, false)}
        <h3>${esc(a.title)}</h3>
        <p>${esc(a.summary)}</p>
        <div class="ac-foot"><span>📅 ${esc(a.date)}</span><a class="tc-go stretched" href="article.html?id=${encodeURIComponent(a.id)}" aria-label="Read: ${esc(a.title)}">Read article →</a></div>
      </div>
    </article>`;
  }
  L.articleCard = articleCard;

  /* ---------- home page: latest articles ---------- */
  const latest = document.getElementById("latest-articles");
  if (latest) {
    latest.innerHTML = ARTICLES.slice(0, 3).map(articleCard).join("");
    L.reveal(latest);
  }

  /* ---------- list page ---------- */
  const list = document.getElementById("article-list");
  const chips = document.getElementById("article-chips");
  if (list && chips) {
    let filter = L.param("category") || "all";
    if (filter !== "all" && !CATS.some((c) => c.id === filter)) filter = "all";
    const counts = {};
    ARTICLES.forEach((a) => { counts[a.category] = (counts[a.category] || 0) + 1; });
    const meta2 = document.getElementById("article-meta");
    if (meta2) meta2.innerHTML = `<span class="pill">📰 ${L.plural(ARTICLES.length, "article")}</span><span class="pill">⚡ Power Platform · 🧭 Dynamics 365 · 🤖 Copilot & agents</span>`;

    const render = () => {
      chips.innerHTML = [{ id: "all", title: "All articles", icon: "" }].concat(CATS).map((c) => {
        const n = c.id === "all" ? ARTICLES.length : (counts[c.id] || 0);
        const on = filter === c.id;
        return `<button type="button" class="chip${on ? " active" : ""}" data-filter="${esc(c.id)}" aria-pressed="${on}">${c.icon || c.logo ? `<span aria-hidden="true">${L.iconMark(c)}</span>` : ""}${esc(c.title)} <span class="count">${n}</span></button>`;
      }).join("");
      const shown = ARTICLES.filter((a) => filter === "all" || a.category === filter);
      const cat = CATS.find((c) => c.id === filter);
      list.innerHTML = shown.length
        ? shown.map(articleCard).join("")
        : `<div class="empty"><b>No articles here yet</b>New ${esc(cat ? cat.title : "")} updates are coming soon.</div>`;
      L.reveal(list);
    };
    chips.addEventListener("click", (e) => {
      const b = e.target.closest("[data-filter]");
      if (!b) return;
      filter = b.getAttribute("data-filter");
      history.replaceState(null, "", location.pathname + (filter === "all" ? "" : "?category=" + encodeURIComponent(filter)));
      render();
    });
    render();
  }

  /* ---------- reader ---------- */
  const view = document.getElementById("article-view");
  if (!view) return;
  const a = ARTICLES.find((x) => x.id === L.param("id"));
  if (!a) {
    view.innerHTML = `<div class="empty" style="margin-top:40px"><b>Article not found</b>The link may be old. <a href="articles.html">See all articles →</a></div>`;
    return;
  }
  document.title = a.title + " | Learn with Ans";
  const c = catOf(a);
  const others = ARTICLES.filter((x) => x !== a).slice(0, 3);
  view.innerHTML = `
    <div class="article">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="articles.html">Articles</a><span>/</span><a href="articles.html?category=${encodeURIComponent(c.id)}">${esc(c.title)}</a></nav>
      <header class="article-head">
        ${meta(a, true)}
        <h1>${esc(a.title)}</h1>
        <p class="lead">${esc(a.summary)}</p>
        <div class="article-by"><img src="assets/img/profile.jpg" alt="" width="44" height="44"><div><b>Rana Ans Shahzad</b><span>Dynamics 365 CE &amp; Power Platform Developer</span></div></div>
      </header>
      <div class="article-grid${a.image ? "" : " no-figure"}">
        <div class="article-main">
          <div class="prose" id="article-body"><div class="rm-loading">Loading…</div></div>
          ${(a.tags || []).length ? `<div class="tags article-tags">${a.tags.map((t) => `<span class="tag-s">${esc(t)}</span>`).join("")}</div>` : ""}
          ${(a.sources || []).length ? `<div class="sources-box"><h2>Sources</h2><ul>${a.sources.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a></li>`).join("")}</ul></div>` : ""}
          ${a.linkedin ? `<p class="article-li">Originally shared on <a href="${esc(a.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>. Follow for more Power Platform, Dynamics 365 and Copilot updates.</p>` : ""}
        </div>
        ${a.image ? `<aside class="article-figure"><a href="${esc(a.image)}" target="_blank" rel="noopener"><img src="${esc(a.image)}" alt="${esc(a.imageAlt || "")}" width="1280" height="1600" loading="lazy"></a><span>Open the full-size image ↗</span></aside>` : ""}
      </div>
      ${others.length ? `<section class="more-articles"><h2>More articles</h2><div class="flex-grid">${others.map(articleCard).join("")}</div></section>` : ""}
    </div>`;
  fetch(a.file, { cache: "no-cache" })
    .then((r) => { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); })
    .then((text) => { document.getElementById("article-body").innerHTML = L.renderMarkdown(text); })
    .catch(() => {
      document.getElementById("article-body").innerHTML = `<div class="empty"><b>This article couldn't load</b>Open the live website, or preview locally with a small web server.</div>`;
    });
  L.reveal(view);
})();
