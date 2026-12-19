/* Certification roadmaps: road-style tracks (certifications.html) and track tiles (home page) */
(function () {
  "use strict";
  const L = window.LWA;
  const esc = L.esc;
  const TRACKS = window.LWA_CERT_TRACKS || [];
  const LEVELS = window.LWA_CERT_LEVELS || {};
  const STOP_COLORS = ["#2563eb", "#16a34a", "#7c3aed", "#0891b2", "#db2777"];

  const examUrl = (c) => c.url || "https://learn.microsoft.com/en-us/credentials/certifications/exams/" + String(c.code).toLowerCase() + "/";

  /* Official Microsoft Certified badges: Microsoft's own badge for the level,
     or the certification's own badge where Microsoft publishes one */
  const B = "assets/img/badges/";
  const LEVEL_BADGES = {
    fundamentals: B + "microsoft-certified-fundamentals.png",
    associate: B + "microsoft-certified-associate.png",
    expert: B + "microsoft-certified-expert.png",
    business: B + "ai-business-professional.png"
  };
  const CODE_BADGES = {
    "PL-900": "assets/img/certs/pl-900.png",
    "AB-900": B + "ab-900.png",
    "AB-730": B + "ai-business-professional.png",
    "AB-731": B + "ai-transformation-leader.png"
  };
  const badgeSrc = (c) => CODE_BADGES[c.code] || LEVEL_BADGES[c.level] || LEVEL_BADGES.associate;
  function badge(c) {
    if (c.type === "learn") return '<span class="cbadge-learn" aria-hidden="true"><img src="assets/img/logos/microsoft.png" alt="" loading="lazy" decoding="async"></span>';
    return '<img class="cbadge-img" src="' + esc(badgeSrc(c)) + '" alt="" width="52" height="52" loading="lazy" decoding="async">';
  }
  L.certBadge = badge;

  function statusTag(c) {
    if (c.status === "new") return '<span class="ci-status st-new">New 2026</span>';
    if (c.status === "beta") return '<span class="ci-status st-beta">Beta</span>';
    if (c.status === "renamed") return '<span class="ci-status st-renamed">New exam code</span>';
    return "";
  }

  function certItem(c) {
    const lvl = LEVELS[c.level] || {};
    const learn = c.type === "learn";
    return '<li class="cert-item">' + badge(c) +
      '<div class="ci-text"><div class="ci-top">' +
      (learn ? '<span class="ci-lvl lvl-learn">Free learning</span>'
             : '<a class="ci-code" href="' + esc(examUrl(c)) + '" target="_blank" rel="noopener" title="Open ' + esc(c.code) + ' on Microsoft Learn">' + esc(c.code) + ' ↗</a><span class="ci-lvl lvl-' + esc(c.level) + '">' + esc(lvl.label || "") + "</span>") +
      statusTag(c) +
      (c.earned ? '<a class="ci-earned" href="about.html#certifications" title="Ans has earned this certification">✓ Earned by Ans</a>' : "") +
      "</div>" +
      (learn ? '<a class="ci-name" href="' + esc(examUrl(c)) + '" target="_blank" rel="noopener">' + esc(c.name) + " ↗</a>" : '<b class="ci-name">' + esc(c.name) + "</b>") +
      (c.note ? '<span class="ci-note">' + esc(c.note) + "</span>" : "") +
      "</div></li>";
  }

  function summit(k) {
    const a = "smt-a-" + k, b = "smt-b-" + k;
    return '<svg class="summit-art" viewBox="0 0 150 118" aria-hidden="true">' +
      '<defs><linearGradient id="' + a + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b5bdb"/><stop offset="1" stop-color="#1e3a8a"/></linearGradient>' +
      '<linearGradient id="' + b + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#93c5fd"/><stop offset="1" stop-color="#60a5fa"/></linearGradient></defs>' +
      '<circle cx="75" cy="58" r="56" fill="#dbeafe" opacity=".55"/>' +
      '<path d="M8 116 L52 58 L70 78 L96 34 L142 116 Z" fill="url(#' + b + ')"/>' +
      '<path d="M30 116 L75 46 L120 116 Z" fill="url(#' + a + ')"/>' +
      '<path d="M75 46 L64 63 L71 60 L76 66 L81 59 L88 63 Z" fill="#fff" opacity=".9"/>' +
      '<line x1="75" y1="47" x2="75" y2="13" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M76 14 L99 20 L76 27 Z" fill="#f97316"/>' +
      "</svg>";
  }

  function stopHtml(stop, i) {
    const color = STOP_COLORS[i % STOP_COLORS.length];
    return '<li class="stop" style="--sc:' + color + '">' +
      '<span class="pin" aria-hidden="true"><span class="pin-head"><b>' + (i + 1) + '</b></span><span class="pin-anchor"></span></span>' +
      '<div class="stop-card">' +
      '<div class="stop-head"><span class="stop-num">' + (i + 1) + '</span><div><h3>' + esc(stop.title) + '</h3><span class="stop-stage">' + esc(stop.stage || "") + "</span></div></div>" +
      '<p class="stop-text">' + esc(stop.text || "") + "</p>" +
      '<ul class="cert-list">' + (stop.certs || []).map(certItem).join("") + "</ul>" +
      "</div></li>";
  }

  function goalHtml(goal, k) {
    return '<li class="stop stop-goal">' +
      '<span class="pin summit" aria-hidden="true">' + summit(k) + '<span class="pin-anchor"></span></span>' +
      '<div class="stop-card goal-card">' +
      '<span class="goal-eyebrow">🏁 Destination</span>' +
      "<h3>" + esc(goal.title) + "</h3>" +
      (goal.text ? '<p class="stop-text">' + esc(goal.text) + "</p>" : "") +
      '<ul class="cert-list">' + (goal.certs || []).map(certItem).join("") + "</ul>" +
      "</div></li>";
  }

  function retiredHtml(list) {
    if (!(list || []).length) return "";
    return '<div class="retired-strip"><span class="rs-label">Retired recently</span><ul>' +
      list.map((r) => '<li><s>' + esc(r.code) + "</s> " + esc(r.name) + ' <span class="rs-date">· ' + esc(r.date) + "</span>" +
        (r.next ? ' <span class="rs-next">→ ' + esc(r.next) + "</span>" : ' <span class="rs-none">no direct replacement</span>') + "</li>").join("") +
      "</ul></div>";
  }

  function trackHtml(t, n) {
    const goalCode = ((t.goal && t.goal.certs) || [])[0];
    return '<section class="track reveal" id="' + esc(t.id) + '" aria-labelledby="h-' + esc(t.id) + '">' +
      '<header class="track-head">' +
      '<span class="track-num">' + String(n + 1).padStart(2, "0") + "</span>" +
      '<div class="track-title"><span class="track-ico' + (t.logo ? " has-logo" : "") + '" aria-hidden="true">' + L.iconMark(t) + "</span>" +
      '<div><span class="eyebrow">Roadmap ' + (n + 1) + ' of ' + TRACKS.length + "</span>" +
      '<h2 id="h-' + esc(t.id) + '">' + esc(t.title) + "</h2>" +
      '<p class="track-tag">' + esc(t.tagline || "") + "</p></div></div>" +
      '<p class="track-sum">' + esc(t.summary || "") + "</p>" +
      (goalCode ? '<div class="track-goal"><span>🏁 Destination</span><b>' + esc(goalCode.code) + " · " + esc(goalCode.name) + "</b></div>" : "") +
      "</header>" +
      '<div class="road" data-road>' +
      '<svg class="road-svg" aria-hidden="true"></svg>' +
      '<ol class="road-stops" style="--n:' + ((t.stops || []).length + 1) + '">' +
      (t.stops || []).map((s, i) => stopHtml(s, i)).join("") + goalHtml(t.goal || { title: "", certs: [] }, n) +
      "</ol></div>" +
      retiredHtml(t.retired) +
      "</section>";
  }

  /* ---------- draw the road through the pins ---------- */
  function drawRoad(road) {
    const svg = road.querySelector(".road-svg");
    if (!svg) return;
    const box = road.getBoundingClientRect();
    if (!box.width) return;
    const pts = Array.from(road.querySelectorAll(".pin-anchor")).map((a) => {
      const r = a.getBoundingClientRect();
      return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top };
    });
    if (pts.length < 2) return;
    const vertical = getComputedStyle(road).getPropertyValue("--road-dir").trim() === "v";
    let d;
    if (vertical) {
      d = "M" + pts[0].x.toFixed(1) + " " + Math.max(0, pts[0].y - 70).toFixed(1) + " L" + pts[0].x.toFixed(1) + " " + pts[0].y.toFixed(1);
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i], dy = (b.y - a.y) / 2;
        d += " C" + a.x.toFixed(1) + " " + (a.y + dy).toFixed(1) + " " + b.x.toFixed(1) + " " + (b.y - dy).toFixed(1) + " " + b.x.toFixed(1) + " " + b.y.toFixed(1);
      }
    } else {
      d = "M0 " + pts[0].y.toFixed(1) + " L" + pts[0].x.toFixed(1) + " " + pts[0].y.toFixed(1);
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i], dx = (b.x - a.x) / 2;
        d += " C" + (a.x + dx).toFixed(1) + " " + a.y.toFixed(1) + " " + (b.x - dx).toFixed(1) + " " + b.y.toFixed(1) + " " + b.x.toFixed(1) + " " + b.y.toFixed(1);
      }
    }
    const w = Math.round(box.width), h = Math.round(box.height);
    svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    svg.setAttribute("width", w);
    svg.setAttribute("height", h);
    svg.innerHTML = '<path class="r-shadow" d="' + d + '"/><path class="r-edge" d="' + d + '"/><path class="r-base" d="' + d + '"/><path class="r-line" d="' + d + '"/>';
  }
  function drawAll() { document.querySelectorAll("[data-road]").forEach(drawRoad); }

  /* ---------- certifications page ---------- */
  const root = document.getElementById("cert-roadmaps");
  if (root) {
    const nav = document.getElementById("track-nav");
    if (nav) nav.innerHTML = TRACKS.map((t, i) => '<a class="chip" href="#' + esc(t.id) + '"><span aria-hidden="true">' + L.iconMark(t) + "</span>" + esc(t.title) + ' <span class="count">' + (i + 1) + "</span></a>").join("");
    const legend = document.getElementById("cert-legend");
    if (legend) {
      legend.innerHTML = Object.keys(LEVEL_BADGES).map((k) => '<span class="lg-item">' + badge({ code: "", level: k }) + "<span><b>" + esc(LEVELS[k].label) + "</b>" + esc(LEVELS[k].stage) + "</span></span>").join("") +
        '<span class="lg-item lg-tags"><span class="ci-status st-new">New 2026</span><span class="ci-status st-beta">Beta</span><span class="ci-status st-renamed">New exam code</span></span>';
    }
    const checked = document.getElementById("cert-checked");
    if (checked) checked.textContent = window.LWA_CERT_CHECKED || "";
    root.innerHTML = TRACKS.map(trackHtml).join("");
    L.reveal(root);
    drawAll();
    let raf = 0;
    const redraw = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(drawAll); };
    window.addEventListener("resize", redraw);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(redraw);
    window.addEventListener("load", redraw);
    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(redraw);
      document.querySelectorAll("[data-road]").forEach((r) => ro.observe(r));
    }
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) setTimeout(() => target.scrollIntoView(), 60);
    }
  }

  /* ---------- home page: one tile per roadmap, built like the topic cards ---------- */
  const tiles = document.getElementById("cert-track-tiles");
  if (tiles) {
    tiles.innerHTML = TRACKS.map((t, i) => {
      const first = (t.stops || []).map((s) => (s.certs || []).filter((c) => c.type !== "learn").map((c) => c.code)[0]).filter(Boolean)[0];
      const goal = ((t.goal && t.goal.certs) || []).map((c) => c.code)[0];
      return '<article class="card card-link topic-card track-tile reveal">' +
        '<div class="tc-top">' + L.iconTile(t, "🏅") + '<span class="tc-num">' + String(i + 1).padStart(2, "0") + "</span></div>" +
        "<h3>" + esc(t.title) + "</h3><p>" + esc(t.tagline || "") + "</p>" +
        '<div class="tt-path">' + (first ? '<span class="tt-code">' + esc(first) + "</span>" : "") +
        (goal ? '<span class="tt-arrow" aria-hidden="true">→</span><span class="tt-code tt-goal">🏁 ' + esc(goal) + "</span>" : "") + "</div>" +
        '<div class="tc-foot"><span class="tc-count">' + (t.stops || []).length + " stages</span>" +
        '<a class="tc-go stretched" href="certifications.html#' + esc(t.id) + '" aria-label="Open the ' + esc(t.title) + ' certification roadmap">Open →</a></div>' +
        "</article>";
    }).join("");
    L.reveal(tiles);
  }
})();
