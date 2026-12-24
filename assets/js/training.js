/* Training programs: the catalogue (training.html), one program's syllabus (program.html?id=...)
   and the tiles on the home page (#training-home). Content lives in data/training.js;
   exam names and levels come from data/cert-roadmaps.js so both pages stay in step. */
(function () {
  "use strict";
  const L = window.LWA;
  const esc = L.esc;
  const TRACKS = window.LWA_TRAINING_TRACKS || [];
  const CERTS = window.LWA_CERT_PROGRAMS || [];
  const PROGRAMS = window.LWA_PROGRAMS || [];
  const LEVELS = window.LWA_CERT_LEVELS || {};
  const EMAIL = (window.LWA_PROFILE && window.LWA_PROFILE.email) || "ranaansshahzad@gmail.com";
  const EXAM = "https://learn.microsoft.com/en-us/credentials/certifications/exams/";
  const FLAGSHIP = { id: "flagship", label: "Flagship program", title: "Flagship program", anchor: "flagship" };
  const TAG_CLASS = { technical: "microsoft", professional: "other", flagship: "applied" };
  const PHASE_ICONS = ["🧱", "🛠️", "📊", "🧩", "🚀", "🎯", "🏁"];
  const TINTS = ["warm", "cool", "rose"];

  const pad = (n) => String(n).padStart(2, "0");
  const trackOf = (id) => (id === "flagship" ? FLAGSHIP : TRACKS.find((t) => t.id === id)) || { id: id, label: id, title: id, anchor: "" };
  const inTrack = (id) => PROGRAMS.filter((p) => p.track === id);
  const trackCount = (t) => (t.id === "certification" ? CERTS.length : inTrack(t.id).length);
  const programUrl = (p) => "program.html?id=" + encodeURIComponent(p.id);
  const mailto = (subject) => "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject);
  const examUrl = (code) => EXAM + String(code).toLowerCase() + "/";
  const stepWord = (p) => (p.track === "flagship" ? "phase" : "module");
  // the last words of a heading in the gradient, like the other section titles
  function gradTail(text, n) {
    const words = String(text || "").trim().split(/\s+/);
    if (words.length <= n) return `<span class="grad">${esc(words.join(" "))}</span>`;
    return `${esc(words.slice(0, -n).join(" "))} <span class="grad">${esc(words.slice(-n).join(" "))}</span>`;
  }

  /* ---------- exams: details from the certification roadmaps ---------- */
  const EXAMS = {};
  (window.LWA_CERT_TRACKS || []).forEach((t) => {
    (t.stops || []).concat(t.goal ? [t.goal] : []).forEach((s) => (s.certs || []).forEach((c) => {
      if (c.code && !EXAMS[c.code]) EXAMS[c.code] = Object.assign({ roadmap: t.id }, c);
    }));
  });
  const examInfo = (c) => Object.assign({}, EXAMS[c.code] || {}, c, {
    name: (EXAMS[c.code] || {}).name || c.name,
    level: (EXAMS[c.code] || {}).level || c.level,
    status: (EXAMS[c.code] || {}).status || c.status,
    earned: (EXAMS[c.code] || {}).earned || c.earned,
    roadmap: c.roadmap || (EXAMS[c.code] || {}).roadmap
  });

  /* ---------- cards ---------- */
  function programCard(p, i) {
    const n = (p.modules || []).length;
    return `<article class="card card-link topic-card reveal">
      <div class="tc-top">${L.iconTile(p, "🎓")}<span class="tc-num">${pad(i + 1)}</span></div>
      <h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p>
      <div class="tc-foot"><span class="tc-count">⏱ ${esc(p.duration)}${n ? " · " + L.plural(n, stepWord(p)) : ""}</span>
      <a class="tc-go stretched" href="${programUrl(p)}" aria-label="Open the syllabus: ${esc(p.title)}">Open syllabus →</a></div>
    </article>`;
  }
  L.programCard = programCard;

  function certCard(c) {
    const e = examInfo(c);
    const lvl = LEVELS[e.level] || {};
    const status = e.status === "new" ? '<span class="ci-status st-new">New 2026</span>'
      : e.status === "renamed" ? '<span class="ci-status st-renamed">New exam code</span>' : "";
    const badge = L.certBadge ? L.certBadge(e) : L.iconTile({ icon: "🏅" });
    return `<article class="card card-link topic-card track-tile reveal">
      <div class="tc-top">${badge}<span class="tc-num">${esc(e.code)}</span></div>
      <h3>${esc(e.name)}</h3><p>${esc(e.summary)}</p>
      <div class="tt-path"><span class="ci-lvl lvl-${esc(e.level)}">${esc(lvl.label || e.level || "")}</span>${status}${e.replaces ? `<span class="tt-code">Replaces <s>${esc(e.replaces)}</s></span>` : ""}${e.earned ? '<span class="ci-earned">✓ Earned by Ans</span>' : ""}</div>
      <div class="tc-foot"><span class="tc-count">⏱ ${esc(e.study || "")}</span>
      <a class="tc-go stretched" href="${examUrl(e.code)}" target="_blank" rel="noopener" aria-label="Open exam ${esc(e.code)} on Microsoft Learn">Exam page ↗</a></div>
    </article>`;
  }

  function pathCard(t, i) {
    return `<article class="card card-link path-card tint-${esc(t.tint || TINTS[i % 3])} reveal">
      <div class="icon-tile" aria-hidden="true">${esc(t.icon || "🎓")}</div>
      <h3>${esc(t.title)}</h3>
      <p>${esc(t.text)}</p>
      <ul>${(t.points || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <a class="tc-go stretched" href="#${esc(t.anchor)}">${esc(String(t.link || "Explore {n} programs").replace("{n}", trackCount(t)))} →</a>
    </article>`;
  }

  function phaseSteps(p) {
    return `<ol class="flow-steps">${(p.modules || []).map((m, i) => `
      <li class="flow-step"><span class="fs-ico" aria-hidden="true">${PHASE_ICONS[i] || "•"}</span><span class="fs-n">${pad(i + 1)}</span><b>${esc(m.title)}</b><span>${esc(m.label || "")}</span></li>`).join("")}</ol>`;
  }

  function flagshipFeature(p) {
    return `<article class="impl-feature reveal" id="flagship">
      <div class="if-copy">
        <span class="eyebrow">Flagship program</span>
        <h2>${esc(p.title)}</h2>
        <p class="if-client">⏱ <b>${esc(p.duration)}</b> · ${esc(p.level)} · ${esc(p.format)}</p>
        <p>${esc(p.summary)}</p>
        <div class="tags">${(p.stack || []).map((s) => `<span class="tag-s">${esc(s.title)}</span>`).join("")}</div>
        <div class="actions"><a class="btn btn-primary" href="${programUrl(p)}">See the full plan <span class="arr">→</span></a><a class="btn btn-ghost" href="${mailto("Training enquiry: " + p.title)}">Ask about it</a></div>
      </div>
      <div class="if-flow">${phaseSteps(p)}</div>
    </article>`;
  }

  /* ---------- home page tiles ---------- */
  const home = document.getElementById("training-home");
  if (home) {
    const flagship = PROGRAMS.find((p) => p.track === "flagship");
    const tiles = [];
    if (flagship) tiles.push({ item: flagship, title: flagship.title, text: flagship.summary, foot: flagship.duration + " · " + L.plural((flagship.modules || []).length, "phase"), href: programUrl(flagship), go: "See the plan →" });
    TRACKS.forEach((t) => tiles.push({ item: t, title: t.title, text: t.short || t.text, foot: L.plural(trackCount(t), "program"), href: "training.html#" + t.anchor, go: "Explore →" }));
    home.innerHTML = tiles.map((x, i) => `<article class="card card-link topic-card reveal">
      <div class="tc-top">${L.iconTile(x.item, "🎓")}<span class="tc-num">${pad(i + 1)}</span></div>
      <h3>${esc(x.title)}</h3><p>${esc(x.text)}</p>
      <div class="tc-foot"><span class="tc-count">${esc(x.foot)}</span><a class="tc-go stretched" href="${x.href}" aria-label="${esc(x.title)}">${x.go}</a></div>
    </article>`).join("");
    L.reveal(home);
  }

  /* ---------- catalogue page (training.html) ---------- */
  const paths = document.getElementById("training-paths");
  if (paths) {
    const tech = inTrack("technical");
    const prof = inTrack("professional");
    const flagship = PROGRAMS.find((p) => p.track === "flagship");
    const foundation = CERTS.filter((c) => c.stage === "foundation");
    const specialist = CERTS.filter((c) => c.stage !== "foundation");
    const set = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };

    set("training-meta",
      `<span class="pill">🎓 ${L.plural(PROGRAMS.length + CERTS.length, "program")}</span>` +
      `<span class="pill">🏅 ${CERTS.length} certification programs</span>` +
      `<span class="pill">🛠️ ${tech.length} technical programs</span>` +
      `<span class="pill">🌱 ${prof.length} career programs</span>`);
    paths.innerHTML = TRACKS.map(pathCard).join("");
    if (flagship) set("training-flagship", flagshipFeature(flagship));
    set("cert-foundation", foundation.map(certCard).join(""));
    set("cert-specialist", specialist.map(certCard).join(""));
    set("foundation-count", L.plural(foundation.length, "exam"));
    set("specialist-count", L.plural(specialist.length, "exam"));
    set("technical-grid", tech.map(programCard).join(""));
    set("professional-grid", prof.map(programCard).join(""));
    set("training-checked", esc(window.LWA_TRAINING_CHECKED || window.LWA_CERT_CHECKED || ""));
    L.reveal();
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) setTimeout(() => target.scrollIntoView(), 60);
    }
  }

  /* ---------- one program (program.html?id=...) ---------- */
  const view = document.getElementById("program-view");
  if (!view) return;
  const p = PROGRAMS.find((x) => x.id === L.param("id"));
  if (!p) {
    view.innerHTML = `<div class="empty" style="margin-top:40px"><b>Program not found</b>The link may be old. <a href="training.html">See all training programs →</a></div>`;
    return;
  }
  document.title = p.title + " | Learn with Ans";
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", p.summary);

  const track = trackOf(p.track);
  const topics = window.LWA_TOPICS || [];
  const interview = (p.interviewTopics || []).map((id) => topics.find((t) => t.id === id)).filter(Boolean);
  const RM = {};
  (window.LWA_LP_PATHS || []).forEach((path) => (path.stages || []).forEach((s) => (s.topics || []).forEach((t) => { RM[t.id] = { t: t, p: path }; })));
  const roadmap = (p.roadmapTopics || []).filter((id) => RM[id]);
  const exams = (p.certs || []).map((code) => Object.assign({ code: code }, EXAMS[code] || {}));
  const ask = mailto("Training enquiry: " + p.title);
  const steps = p.modules || [];
  const word = stepWord(p);

  // three more programs: the next ones in the same track (the flagship shows its closest technical programs)
  let more;
  if (p.track === "flagship") {
    more = (p.related || []).map((id) => PROGRAMS.find((x) => x.id === id)).filter(Boolean);
  } else {
    const list = inTrack(p.track);
    const at = list.indexOf(p);
    more = list.slice(at + 1).concat(list.slice(0, at)).slice(0, 3);
  }
  if (!more.length) more = PROGRAMS.filter((x) => x !== p).slice(0, 3);

  const stackHtml = (p.stack || []).length ? `
    <section class="section" id="stack">
      <div class="section-head reveal">
        <span class="eyebrow">Inside the program</span>
        <h2>The tools you will <span class="grad">use together</span></h2>
        <p>Dynamics 365 CE is the centre of the plan. Each card shows what you will build with one part of the platform, from apps and flows to reports, agents and code.</p>
      </div>
      <div class="flex-grid">${p.stack.map((s) => `
        <article class="card topic-card reveal">
          <div class="tc-top">${L.iconTile(s, "🧩")}</div>
          <h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>
          <div class="tags">${(s.tags || []).map((t) => `<span class="tag-s">${esc(t)}</span>`).join("")}</div>
        </article>`).join("")}
      </div>
    </section>` : "";

  const realWorldHtml = p.realWorld ? `
    <section class="section" id="real-world">
      <div class="section-head reveal">
        <span class="eyebrow">On a real project</span>
        <h2>${gradTail(p.realWorld.title, 2)}</h2>
        <p>${esc(p.realWorld.text)}</p>
      </div>
    </section>` : "";

  const result = p.result || { items: [] };
  const practiseHtml = roadmap.length || exams.length || interview.length ? `
    <section class="section" id="practise">
      <div class="section-head reveal">
        <span class="eyebrow">Practise next</span>
        <h2>Keep learning <span class="grad">on this site</span></h2>
        <p>Open the matching roadmap topics${exams.length ? ", Microsoft exams" : ""}${interview.length ? " and interview questions" : ""}.</p>
      </div>
      ${roadmap.length || exams.length ? `<nav class="chips track-nav" aria-label="Related roadmap topics and exams">${roadmap.map((id) => `<a class="chip" href="roadmaps.html?path=${encodeURIComponent(RM[id].p.id)}&amp;topic=${encodeURIComponent(id)}"><span aria-hidden="true">🧭</span>${esc(RM[id].t.t)} <span class="count">${esc(RM[id].p.short || RM[id].p.title)}</span></a>`).join("")}${exams.map((e) => `<a class="chip" href="${examUrl(e.code)}" target="_blank" rel="noopener" title="${esc(e.name || "")}"><span aria-hidden="true">🏅</span>${esc(e.code)} <span class="count">Exam ↗</span></a>`).join("")}</nav>` : ""}
      ${interview.length ? `<div class="flex-grid">${interview.map((t) => L.topicCard(t, topics.indexOf(t))).join("")}</div>` : ""}
    </section>` : "";

  view.innerHTML = `
    <section class="detail-hero">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="training.html">Training</a><span>/</span><a href="training.html#${esc(track.anchor)}">${esc(track.label || track.title)}</a><span>/</span><span>${esc(p.short || p.title)}</span></nav>
      <span class="tag ${TAG_CLASS[p.track] || "microsoft"}">${esc(track.label || track.title)}</span>
      <div class="detail-title"><div class="cert-logo">${L.logoHtml(p.logo || p.icon)}</div><h1>${esc(p.title)}</h1></div>
      <p class="lead">${esc(p.summary)}</p>
      <div class="pill-row" style="margin-top:20px">${(p.highlights || []).map((h) => `<span class="pill">${esc(h)}</span>`).join("")}</div>
      <div class="actions">
        <a class="btn btn-primary" href="#syllabus">See the syllabus <span class="arr">↓</span></a>
        <a class="btn btn-ghost" href="${ask}">Ask about this program</a>
      </div>
      <div class="facts">
        <div class="fact"><span>Duration</span><b>${esc(p.duration)}</b></div>
        <div class="fact"><span>Level</span><b>${esc(p.level)}</b></div>
        <div class="fact"><span>Format</span><b>${esc(p.format)}</b></div>
        <div class="fact"><span>Outcome</span><b>${esc(p.outcome)}</b></div>
      </div>
    </section>

    ${p.overview ? `
    <section class="section" id="overview">
      <div class="section-head reveal">
        <span class="eyebrow">About this program</span>
        <h2>${gradTail(p.overview.title, 2)}</h2>
        <p>${esc(p.overview.text)}</p>
      </div>
    </section>` : ""}
    ${stackHtml}

    <section class="section" id="syllabus">
      <div class="section-head reveal">
        <span class="eyebrow">${p.track === "flagship" ? "Day 1 to day 90" : "Syllabus"}</span>
        <h2>${p.track === "flagship" ? "Phase by phase, <span class=\"grad\">week by week</span>" : "What you will cover, <span class=\"grad\">in order</span>"}</h2>
        <p>${esc(L.plural(steps.length, word))}, from the first steps to a finished project.</p>
      </div>
      <div class="module-grid">${steps.map((m, i) => `
        <article class="module reveal">
          <div class="module-head"><span class="module-num">${pad(i + 1)}</span><div>${m.label ? `<span class="th-part">${esc(m.label)}</span>` : ""}<h3>${esc(m.title)}</h3></div></div>
          <ul>${(m.points || []).map((x) => `<li>${L.inline(esc(x))}</li>`).join("")}</ul>
        </article>`).join("")}
      </div>
    </section>
    ${realWorldHtml}

    ${(result.items || []).length ? `
    <section class="section" id="outcome">
      <div class="section-head reveal">
        <span class="eyebrow">What you'll achieve</span>
        <h2>${gradTail(result.title, 2)}</h2>
        <p>${esc(result.text)}</p>
      </div>
      <div class="grid grid-3">${result.items.map((it, i) => `
        <article class="card path-card tint-${TINTS[i % 3]} reveal">
          <div class="icon-tile" aria-hidden="true">${esc(it.icon)}</div>
          <h3>${esc(it.title)}</h3>
          <p>${esc(it.text)}</p>
        </article>`).join("")}
      </div>
    </section>` : ""}
    ${practiseHtml}

    <section class="section" id="more-programs">
      <div class="section-head reveal">
        <span class="eyebrow">Keep exploring</span>
        <h2>More <span class="grad">programs</span></h2>
      </div>
      <div class="flex-grid">${more.map((x) => programCard(x, PROGRAMS.filter((y) => y.track === x.track).indexOf(x))).join("")}</div>
      <div class="more-wrap"><a class="btn btn-ghost" href="training.html">All training programs <span class="arr">→</span></a></div>
    </section>

    <section class="cta-band reveal">
      <div>
        <h2>Want to learn this with guidance?</h2>
        <p>Ask a question about this program, or get in touch about training for you or your team.</p>
      </div>
      <div class="actions">
        <a class="btn btn-primary" href="${ask}">Ask about this program <span class="arr">→</span></a>
        <a class="btn btn-ghost" href="about.html#contact">Contact Ans</a>
      </div>
    </section>`;

  L.reveal(view);
  if (interview.length) {
    L.loadQuestions().then((loaded) => loaded.forEach((t) => {
      const el = view.querySelector(`[data-count-for="${t.id}"]`);
      if (el) el.textContent = t.error ? "Coming soon" : L.plural(t.questions.length, "question");
    }));
  }
})();
