/* ==========================================================================
   Learn with Ans — shared JavaScript (navigation, helpers, data loading)
   Loaded on every page. Page scripts use the helpers on window.LWA.
   ========================================================================== */
(function () {
  "use strict";

  var doc = document;
  var LWA = (window.LWA = window.LWA || {});

  /* ---------- Mobile navigation ---------- */
  var nav = doc.querySelector(".site-nav");
  var toggle = doc.querySelector(".nav-toggle");
  function closeNav() {
    if (!nav) return;
    nav.classList.remove("open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }
  if (nav && toggle) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll(".nav-links a").forEach(function (a) { a.addEventListener("click", closeNav); });
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("open")) { closeNav(); toggle.focus(); } });
    doc.addEventListener("click", function (e) { if (nav.classList.contains("open") && !nav.contains(e.target)) closeNav(); });
  }

  /* ---------- Active link + footer year ---------- */
  var page = doc.body.getAttribute("data-page");
  if (page) {
    doc.querySelectorAll('.nav-links [data-nav="' + page + '"]').forEach(function (a) {
      a.classList.add("active");
      a.setAttribute("aria-current", "page");
    });
  }
  doc.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Small helpers ---------- */
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function param(name) { return new URLSearchParams(window.location.search).get(name); }
  function plural(n, word) { return n + " " + word + (n === 1 ? "" : "s"); }

  // inline formatting on ALREADY-ESCAPED text: `code`, **bold**, [text](https://link)
  function inline(s) {
    return s
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  }

  // Small fallback Markdown renderer, used only if assets/js/vendor/marked.umd.js doesn't load:
  // paragraphs, "- " bullets, "1. " numbered lists, ``` code blocks ```, `inline code`, **bold**, [links](url)
  function md(source) {
    var codes = [];
    var text = String(source || "").replace(/\r\n?/g, "\n");
    text = text.replace(/```[^\n]*\n([\s\S]*?)```/g, function (_, code) {
      codes.push(code.replace(/\n$/, ""));
      return "\n\n\u0000" + (codes.length - 1) + "\u0000\n\n";
    });
    var html = [];
    text.split(/\n[ \t]*\n/).forEach(function (block) {
      var b = block.replace(/^\n+|\n+$/g, "");
      if (!b.trim()) return;
      var code = b.trim().match(/^\u0000(\d+)\u0000$/);
      if (code) { html.push("<pre><code>" + esc(codes[+code[1]]) + "</code></pre>"); return; }
      var lines = b.split("\n");
      var list = null, para = [];
      function flushPara() { if (para.length) { html.push("<p>" + para.join("<br>") + "</p>"); para = []; } }
      function flushList() { if (list) { html.push("<" + list.tag + ">" + list.items.join("") + "</" + list.tag + ">"); list = null; } }
      lines.forEach(function (line) {
        var ul = line.match(/^\s*[-*]\s+(.*)$/);
        var ol = line.match(/^\s*\d+[.)]\s+(.*)$/);
        if (ul || ol) {
          var tag = ul ? "ul" : "ol";
          flushPara();
          if (list && list.tag !== tag) flushList();
          if (!list) list = { tag: tag, items: [] };
          list.items.push("<li>" + inline(esc((ul || ol)[1])) + "</li>");
        } else if (list && /^\s{2,}\S/.test(line)) {
          // indented line continues the previous list item
          list.items[list.items.length - 1] = list.items[list.items.length - 1].replace(/<\/li>$/, " " + inline(esc(line.trim())) + "</li>");
        } else {
          flushList();
          para.push(inline(esc(line.trim())));
        }
      });
      flushPara();
      flushList();
    });
    return html.join("\n");
  }

  // Full Markdown (tables, images, headings, code) with marked, then small touches:
  // links open in a new tab, wide tables scroll, "In simple words:" notes and [Verify] get their own style.
  function renderMarkdown(source) {
    var text = String(source || "").replace(/\r\n?/g, "\n").replace(/<!--[\s\S]*?-->/g, "");
    var html;
    try {
      html = window.marked && typeof window.marked.parse === "function"
        ? window.marked.parse(text, { gfm: true, breaks: false, async: false })
        : md(text);
    } catch (e) { html = md(text); }
    html = html.replace(/\[Verify\]/g, '<span class="verify" title="Check the latest value on Microsoft Learn">Verify</span>');
    var box = doc.createElement("div");
    box.innerHTML = html;
    box.querySelectorAll("a[href]").forEach(function (a) {
      if (/^https?:/i.test(a.getAttribute("href"))) { a.target = "_blank"; a.rel = "noopener"; }
    });
    box.querySelectorAll("img").forEach(function (img) {
      img.loading = "lazy";
      img.decoding = "async";
      if (!img.getAttribute("alt")) img.setAttribute("alt", "");
    });
    box.querySelectorAll("table").forEach(function (table) {
      var wrap = doc.createElement("div");
      wrap.className = "table-wrap";
      table.parentNode.insertBefore(wrap, table);
      wrap.appendChild(table);
    });
    box.querySelectorAll("p").forEach(function (p) {
      var first = p.firstElementChild;
      if (!first || first.tagName !== "STRONG" || p.firstChild !== first) return;
      var label = first.textContent.trim();
      if (/^(in simple words|roman urdu)/i.test(label)) p.classList.add("simple-note");
      else if (/^(simple|short) answer/i.test(label)) p.classList.add("answer-lead");
      else if (/:$/.test(label) && p.textContent.trim() === label) p.classList.add("answer-label");
    });
    return box.innerHTML;
  }

  // Wrap search words in <mark> (escapes everything else)
  function highlight(raw, words) {
    var text = String(raw || "");
    if (!words || !words.length) return esc(text);
    var pattern = new RegExp("(" + words.map(function (w) { return w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("|") + ")", "gi");
    return text.split(pattern).map(function (part, i) { return i % 2 ? "<mark>" + esc(part) + "</mark>" : esc(part); }).join("");
  }

  /* ---------- Dates ("Jan 2026") ---------- */
  var MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
  function dateValue(label) {
    var m = String(label || "").trim().toLowerCase().match(/^([a-z]{3})[a-z]*\s+(\d{4})$/);
    if (!m) { var y = String(label || "").match(/(\d{4})/); return y ? +y[1] * 12 : -1; }
    return +m[2] * 12 + Math.max(0, MONTHS.indexOf(m[1]));
  }

  /* ---------- Interview questions (Markdown files in data/questions) ---------- */
  var LEVELS = ["Basic", "Intermediate", "Advanced", "Scenario"];
  function levelName(word) {
    var w = String(word || "").toLowerCase();
    if (w === "beginner") return "Basic";
    for (var i = 0; i < LEVELS.length; i++) if (LEVELS[i].toLowerCase() === w) return LEVELS[i];
    return "Intermediate";
  }

  function parseQuestions(markdown, topicId) {
    var src = String(markdown || "").replace(/\r\n?/g, "\n").replace(/<!--[\s\S]*?-->/g, "");
    var out = [], cur = null, inFence = false;
    src.split("\n").forEach(function (line) {
      if (/^\s*```/.test(line)) inFence = !inFence;
      var heading = !inFence && line.match(/^##\s+(.+?)\s*#*\s*$/);
      if (heading) {
        if (cur) out.push(cur);
        cur = { q: heading[1], level: "Intermediate", body: [] };
        return;
      }
      if (!cur) return; // text before the first question (e.g. "# Title") is ignored
      if (!inFence && !cur.body.some(function (l) { return l.trim(); })) {
        var lv = line.match(/^\s*level\s*:\s*(basic|beginner|intermediate|advanced|scenario)\s*$/i);
        if (lv) { cur.level = levelName(lv[1]); return; }
      }
      cur.body.push(line);
    });
    if (cur) out.push(cur);
    return out.map(function (item, i) {
      return { id: topicId + "-" + (i + 1), n: i + 1, topic: topicId, q: item.q, level: item.level, a: item.body.join("\n").trim() };
    });
  }

  var questionsPromise = null;
  function loadQuestions() {
    if (questionsPromise) return questionsPromise;
    var topics = window.LWA_TOPICS || [];
    questionsPromise = Promise.all(topics.map(function (t) {
      return fetch("data/questions/" + t.id + ".md", { cache: "no-cache" })
        .then(function (res) { if (!res.ok) throw new Error("HTTP " + res.status); return res.text(); })
        .then(function (text) { return Object.assign({}, t, { questions: parseQuestions(text, t.id) }); })
        .catch(function () { return Object.assign({}, t, { questions: [], error: true }); });
    }));
    return questionsPromise;
  }

  /* ---------- Certification logos ---------- */
  var MS_LOGO = '<img class="issuer-logo" src="assets/img/logos/microsoft.png" alt="Microsoft" loading="lazy" width="28" height="28">';
  var G_LOGO = '<img class="issuer-logo" src="assets/img/logos/google.png" alt="Google" loading="lazy" width="28" height="28">';
  function logoHtml(logo) {
    var l = String(logo || "");
    if (l === "microsoft") return MS_LOGO;
    if (l === "google") return G_LOGO;
    if (/\.(png|jpe?g|svg|webp|gif)$/i.test(l)) return '<img src="' + esc(l) + '" alt="" loading="lazy" width="28" height="28"' + (/badges\/|pl-900/i.test(l) ? ' class="real-badge"' : /img\/logos\//.test(l) ? ' class="org-logo"' : "") + ">";
    return '<span aria-hidden="true">' + esc(l || "🏅") + "</span>";
  }

  /* ---------- Brand logos ---------- */
  /* An icon tile with the item's logo when it has one, otherwise its emoji */
  function iconTile(item, fallback, tag) {
    tag = tag || "div";
    var logo = item && item.logo;
    return "<" + tag + ' class="icon-tile' + (logo ? " has-logo" : "") + '" aria-hidden="true">' +
      (logo ? '<img src="' + esc(logo) + '" alt="" loading="lazy" decoding="async">' : esc((item && item.icon) || fallback || "")) +
      "</" + tag + ">";
  }
  /* A small logo (or the emoji) for chips, pills and headings */
  function iconMark(item) {
    if (item && item.logo) return '<img class="mark-logo" src="' + esc(item.logo) + '" alt="" loading="lazy" decoding="async">';
    return esc((item && item.icon) || "");
  }
  /* The logo of a company from data/profile.js (companyLogos) */
  function companyLogo(name) {
    var map = (window.LWA_PROFILE && window.LWA_PROFILE.companyLogos) || {};
    return map[name] || "";
  }

  var GROUP_LABELS = { applied: "Applied Skills", microsoft: "Microsoft", other: "Other" };
  function sortedCerts() {
    return (window.LWA_CERTS || []).slice().sort(function (a, b) { return dateValue(b.issued) - dateValue(a.issued); });
  }

  function certCard(c) {
    var group = GROUP_LABELS[c.group] ? c.group : "other";
    var inProgress = /progress|preparing/i.test(c.status || "");
    return '<article class="card card-link cert-card reveal">' +
      '<div class="cert-top"><div class="cert-logo">' + logoHtml(c.logo) + '</div><span class="tag ' + group + '">' + esc(c.type || GROUP_LABELS[group]) + "</span></div>" +
      "<div><h3>" + esc(c.title) + '</h3><div class="cert-issuer">' + esc(c.issuer) + "</div></div>" +
      '<div class="cert-meta">' + (c.issued ? "<span>📅 " + esc(c.issued) + "</span>" : "") + (c.credentialId ? "<span>🔑 ID " + esc(c.credentialId) + "</span>" : "") + "</div>" +
      '<div class="cert-foot"><span class="status' + (inProgress ? " progress" : "") + '">' + esc(c.status || "Earned") + "</span>" +
      '<a class="tc-go stretched" href="certification.html?id=' + encodeURIComponent(c.id) + '" aria-label="View details: ' + esc(c.title) + '">Details →</a></div>' +
      "</article>";
  }

  function topicCard(t, index, count) {
    var countLabel = typeof count === "number" ? (count ? plural(count, "question") : "Coming soon") : "Loading…";
    return '<article class="card card-link topic-card reveal">' +
      '<div class="tc-top">' + iconTile(t, "💡") + '<span class="tc-num">' + String(index + 1).padStart(2, "0") + "</span></div>" +
      "<h3>" + esc(t.title) + "</h3><p>" + esc(t.description) + "</p>" +
      '<div class="tc-foot"><span class="tc-count" data-count-for="' + esc(t.id) + '">' + countLabel + "</span>" +
      '<a class="tc-go stretched" href="interview-questions.html?topic=' + encodeURIComponent(t.id) + '" aria-label="Open ' + esc(t.title) + ' questions">Open →</a></div>' +
      "</article>";
  }

  /* ---------- Scroll reveal ---------- */
  var observer = null;
  function reveal(root) {
    var els = (root || doc).querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("in"); }); return; }
    if (!observer) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add("in"); observer.unobserve(entry.target); }
        });
      }, { rootMargin: "0px 0px -30px 0px", threshold: 0.06 });
    }
    els.forEach(function (el) { observer.observe(el); });
  }

  Object.assign(LWA, {
    esc: esc, md: md, inline: inline, renderMarkdown: renderMarkdown, highlight: highlight, param: param, plural: plural,
    dateValue: dateValue, LEVELS: LEVELS, parseQuestions: parseQuestions, loadQuestions: loadQuestions,
    logoHtml: logoHtml, certCard: certCard, topicCard: topicCard, sortedCerts: sortedCerts,
    iconTile: iconTile, iconMark: iconMark, companyLogo: companyLogo,
    GROUP_LABELS: GROUP_LABELS, reveal: reveal
  });

  reveal();
})();
