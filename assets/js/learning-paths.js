/* Learn with Ans — interactive learning roadmaps
   Renders roadmaps.html (#lp-view) and the home page teaser (#lp-home).
   Content lives in data/learning-paths.js. */
(function () {
  "use strict";
  const L = window.LWA;
  const esc = L.esc;
  const PATHS = window.LWA_LP_PATHS || [];
  const GROUPS = window.LWA_LP_GROUPS || [];
  const ROUTES = window.LWA_LP_ROUTES || [];
  const AREAS = window.LWA_LP_AREAS || [];
  const AREA = Object.fromEntries(AREAS.map((a) => [a.id, a]));
  const PATH = Object.fromEntries(PATHS.map((p) => [p.id, p]));
  const LEARN = "https://learn.microsoft.com/en-us/training/browse/?terms=";
  const EXAM = "https://learn.microsoft.com/en-us/credentials/certifications/exams/";
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- index: every topic with its path and stage ---------- */
  const TOPIC = {};
  const ORDER = {};
  PATHS.forEach((p) => {
    ORDER[p.id] = [];
    p.stages.forEach((s, si) => s.topics.forEach((t) => {
      TOPIC[t.id] = { t, p, s, si };
      ORDER[p.id].push(t.id);
    }));
  });
  const groupOf = (p) => GROUPS.find((g) => (g.paths || [g.path]).indexOf(p.id) !== -1);
  const groupPaths = (g) => (g.paths || [g.path]).map((id) => PATH[id]).filter(Boolean);
  const topicCount = (paths) => paths.reduce((n, p) => n + ORDER[p.id].length, 0);
  const stageCount = (paths) => paths.reduce((n, p) => n + p.stages.length, 0);
  const groupTitle = (g) => g.title || (PATH[g.path] && PATH[g.path].title) || "";
  const groupLogo = (g) => ({ logo: g.logo || (PATH[g.path] && PATH[g.path].logo), icon: (PATH[g.path] && PATH[g.path].icon) || "🧭" });
  const groupAccent = (g) => g.accent || (PATH[g.path] && PATH[g.path].accent) || ["#7b5cff", "#ec5f8e"];
  const groupTagline = (g) => g.tagline || (PATH[g.path] && PATH[g.path].tagline) || "";
  const shortName = (p) => p.short || p.title;
  const accentStyle = (a) => "--acc1:" + a[0] + ";--acc2:" + a[1];

  /* ---------- progress (saved in this browser only) ---------- */
  const KEY = "lwa-lp-done-v1";
  let done = new Set();
  try { done = new Set(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch (e) { done = new Set(); }
  function saveDone() { try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch (e) { /* storage unavailable */ } }
  const doneIn = (ids) => ids.filter((id) => done.has(id)).length;

  function ring(pct, size) {
    const r = (size - 8) / 2, c = 2 * Math.PI * r;
    return '<svg class="lp-ring" viewBox="0 0 ' + size + " " + size + '" width="' + size + '" height="' + size + '" aria-hidden="true">' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" class="lp-ring-bg"/>' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" class="lp-ring-fg" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + (c * (1 - pct)).toFixed(1) + '"/></svg>';
  }
  function logoImg(item, cls) {
    if (item && item.logo) return '<img class="' + (cls || "") + '" src="' + esc(item.logo) + '" alt="" loading="lazy" decoding="async">';
    return '<span class="' + (cls || "") + ' lp-emoji" aria-hidden="true">' + esc((item && item.icon) || "🧭") + "</span>";
  }

  /* ======================================================= HOME TEASER */
  const home = document.getElementById("lp-home");
  if (home) {
    home.innerHTML = GROUPS.map((g, i) => {
      const paths = groupPaths(g);
      const foot = g.paths ? paths.length + " paths · " + topicCount(paths) + " topics" : stageCount(paths) + " stages · " + topicCount(paths) + " topics";
      return '<article class="card card-link topic-card lp-home-card reveal" style="' + accentStyle(groupAccent(g)) + '">' +
        '<div class="tc-top">' + L.iconTile(groupLogo(g), "🧭") + '<span class="tc-num">' + String(i + 1).padStart(2, "0") + "</span></div>" +
        "<h3>" + esc(groupTitle(g)) + "</h3><p>" + esc(groupTagline(g)) + "</p>" +
        '<div class="tc-foot"><span class="tc-count">' + esc(foot) + "</span>" +
        '<a class="tc-go stretched" href="roadmaps.html?path=' + encodeURIComponent(g.paths ? g.paths[0] : g.path) + '#lp-view" aria-label="Open the ' + esc(groupTitle(g)) + ' roadmap">Start →</a></div>' +
        "</article>";
    }).join("");
    L.reveal(home);
  }

  /* ======================================================= ROADMAPS PAGE */
  const view = document.getElementById("lp-view");
  if (!view || !PATHS.length) return;
  const cardsEl = document.getElementById("lp-cards");
  const statsEl = document.getElementById("lp-stats");
  const rolesEl = document.getElementById("lp-roles");
  const routeEl = document.getElementById("lp-route");
  const drawerWrap = document.getElementById("lp-drawer");
  const drawer = drawerWrap.querySelector(".lp-drawer");
  const drawerBody = document.getElementById("lp-drawer-body");

  const params = new URLSearchParams(location.search);
  const asked = params.get("path");
  const askedGroup = GROUPS.find((g) => g.id === asked);
  const startPath = PATH[asked] ? asked : askedGroup ? (askedGroup.paths ? askedGroup.paths[0] : askedGroup.path) : PATHS[0].id;
  const state = { path: startPath, stage: 0, area: "", role: "" };
  const st = parseInt(params.get("stage"), 10);
  if (st > 0 && st <= PATH[state.path].stages.length) state.stage = st - 1;
  let lastFocus = null;
  let openTopic = "";

  function writeUrl() {
    const q = new URLSearchParams();
    q.set("path", state.path);
    if (state.stage) q.set("stage", String(state.stage + 1));
    if (openTopic) q.set("topic", openTopic);
    try { history.replaceState(null, "", location.pathname + "?" + q.toString() + location.hash); } catch (e) { /* file:// */ }
  }

  /* ---------- stats ---------- */
  if (statsEl) {
    const total = PATHS.reduce((n, p) => n + ORDER[p.id].length, 0);
    const stats = [["4", "Core roadmaps"], [String(PATHS.length - 4), "Module paths"], [String(stageCount(PATHS)), "Stages"], [String(total), "Topics"]];
    statsEl.innerHTML = stats.map((s) => '<div class="lp-stat"><b>' + s[0] + "</b><span>" + s[1] + "</span></div>").join("");
  }

  /* ---------- 3D path cards ---------- */
  function renderCards() {
    const cur = groupOf(PATH[state.path]);
    cardsEl.innerHTML = GROUPS.map((g, i) => {
      const paths = groupPaths(g);
      const ids = paths.reduce((a, p) => a.concat(ORDER[p.id]), []);
      const pct = ids.length ? doneIn(ids) / ids.length : 0;
      const active = cur && cur.id === g.id;
      const meta = g.paths ? paths.length + " paths" : paths[0].stages.length + " stages";
      return '<button type="button" class="lp-card' + (active ? " active" : "") + '" data-group="' + esc(g.id) + '" aria-pressed="' + active + '" style="' + accentStyle(groupAccent(g)) + '">' +
        '<span class="lp-card-in">' +
          '<span class="lp-card-top"><span class="lp-card-logo">' + logoImg(groupLogo(g)) + '</span><span class="lp-card-num">' + String(i + 1).padStart(2, "0") + "</span></span>" +
          '<span class="lp-card-title">' + esc(groupTitle(g)) + "</span>" +
          '<span class="lp-card-tag">' + esc(groupTagline(g)) + "</span>" +
          '<span class="lp-card-foot"><span>' + esc(meta) + " · " + ids.length + " topics</span>" +
            '<span class="lp-card-prog">' + ring(pct, 34) + "<i>" + Math.round(pct * 100) + "%</i></span></span>" +
        "</span></button>";
    }).join("");
  }
  cardsEl.addEventListener("click", (e) => {
    const b = e.target.closest(".lp-card");
    if (!b) return;
    const g = GROUPS.find((x) => x.id === b.dataset.group);
    const cur = groupOf(PATH[state.path]);
    if (cur && cur.id === g.id && g.paths) { scrollToView(); return; }
    selectPath(g.paths ? g.paths[0] : g.path, 0, true);
  });
  if (!reduceMotion) {
    cardsEl.addEventListener("pointermove", (e) => {
      const c = e.target.closest(".lp-card");
      if (!c || e.pointerType === "touch") return;
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--ry", ((x - 0.5) * 14).toFixed(2) + "deg");
      c.style.setProperty("--rx", ((0.5 - y) * 12).toFixed(2) + "deg");
      c.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
      c.style.setProperty("--my", (y * 100).toFixed(1) + "%");
    });
    cardsEl.addEventListener("pointerout", (e) => {
      const c = e.target.closest(".lp-card");
      if (c && !c.contains(e.relatedTarget)) { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); }
    });
  }

  /* ---------- where do I start? ---------- */
  function renderRoles() {
    rolesEl.innerHTML = ROUTES.map((r) => '<button type="button" class="lp-role' + (state.role === r.id ? " active" : "") + '" data-role="' + esc(r.id) + '" aria-pressed="' + (state.role === r.id) + '"><span class="lp-role-ico" aria-hidden="true">' + esc(r.icon) + "</span>" + esc(r.label) + "</button>").join("");
    const r = ROUTES.find((x) => x.id === state.role);
    if (!r) { routeEl.innerHTML = '<p class="lp-route-hint">Choose the option that fits you best and you get an ordered list of topics across all the roadmaps. Click any step to open it.</p>'; return; }
    routeEl.innerHTML = '<p class="lp-route-note">' + esc(r.note) + "</p>" +
      '<ol class="lp-route-list">' + r.steps.map((id, i) => {
        const x = TOPIC[id];
        return '<li><button type="button" class="lp-route-step' + (done.has(id) ? " is-done" : "") + '" data-topic="' + esc(id) + '" style="' + accentStyle(x.p.accent) + '">' +
          '<span class="lp-route-n">' + (done.has(id) ? "✓" : i + 1) + "</span>" +
          '<span class="lp-route-txt"><b>' + esc(x.t.t) + "</b><small>" + logoImg(x.p, "lp-mini") + esc(shortName(x.p)) + " · " + esc(x.s.level) + "</small></span></button></li>";
      }).join("") + "</ol>";
  }
  rolesEl.addEventListener("click", (e) => {
    const b = e.target.closest(".lp-role");
    if (!b) return;
    state.role = state.role === b.dataset.role ? "" : b.dataset.role;
    renderRoles();
  });
  routeEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-topic]");
    if (b) goToTopic(b.dataset.topic, b);
  });

  /* ---------- the selected roadmap ---------- */
  function topicCard(t, idx) {
    const a = AREA[t.a] || { label: t.a, icon: "•" };
    const isDone = done.has(t.id);
    const dim = state.area && state.area !== t.a;
    return '<article class="lp-topic' + (isDone ? " is-done" : "") + (dim ? " is-dim" : "") + (state.area === t.a ? " is-hit" : "") + '" data-area="' + esc(t.a) + '" style="--i:' + idx + '">' +
      '<div class="lp-topic-top"><span class="lp-area"><span aria-hidden="true">' + a.icon + "</span>" + esc(a.label) + "</span>" +
        '<label class="lp-check" title="Mark as done"><input type="checkbox" data-done="' + esc(t.id) + '"' + (isDone ? " checked" : "") + '><span class="lp-check-box" aria-hidden="true"></span><span class="sr-only">Mark “' + esc(t.t) + '” as done</span></label></div>' +
      "<h4>" + esc(t.t) + "</h4><p>" + esc(t.d) + "</p>" +
      '<div class="lp-topic-meta"><span>📚 ' + t.learn.length + " to learn</span>" + (t.pre.length ? "<span>↩ " + t.pre.length + " before</span>" : '<span class="lp-ok">✓ No prerequisites</span>') +
        (t.cert ? '<span class="lp-exam">🏅 ' + esc(t.cert) + "</span>" : "") + "</div>" +
      '<button type="button" class="lp-open" data-topic="' + esc(t.id) + '" aria-label="Open topic: ' + esc(t.t) + '">Open topic <span aria-hidden="true">→</span></button>' +
      "</article>";
  }

  function render() {
    const p = PATH[state.path];
    const g = groupOf(p);
    const s = p.stages[state.stage];
    const ids = ORDER[p.id];
    const pct = ids.length ? doneIn(ids) / ids.length : 0;
    const areaCounts = {};
    p.stages.forEach((x) => x.topics.forEach((t) => { areaCounts[t.a] = (areaCounts[t.a] || 0) + 1; }));
    const firstId = ids[0];
    const inStage = new Set(s.topics.map((t) => t.id));
    const before = [];
    s.topics.forEach((t) => t.pre.forEach((id) => { if (!inStage.has(id) && before.indexOf(id) === -1) before.push(id); }));

    view.style.cssText = accentStyle(p.accent);
    view.innerHTML =
      '<div class="lp-head">' +
        '<div class="lp-head-main">' +
          '<div class="lp-logo3d">' + logoImg(p) + "</div>" +
          '<div class="lp-head-copy"><span class="lp-eyebrow">' + (g && g.paths ? esc(groupTitle(g)) + " · " : "Roadmap · ") + esc(p.level) + "</span>" +
            "<h2>" + esc(p.title) + "</h2><p>" + esc(p.summary) + "</p>" +
            '<div class="lp-meta"><span>⏱ ' + esc(p.pace) + "</span><span>👥 " + esc(p.audience) + "</span>" +
              (p.certTrack ? '<a href="certifications.html#' + esc(p.certTrack) + '">🏅 Matching certification roadmap →</a>' : "") + "</div></div>" +
          '<div class="lp-progress">' + ring(pct, 92) + '<div class="lp-progress-txt"><b>' + Math.round(pct * 100) + "%</b><span>" + doneIn(ids) + " of " + ids.length + " topics</span></div></div>" +
        "</div>" +
        (g && g.paths ? '<nav class="lp-mods" aria-label="' + esc(groupTitle(g)) + '">' + groupPaths(g).map((x) =>
          '<button type="button" class="lp-mod' + (x.id === p.id ? " active" : "") + '" data-path="' + esc(x.id) + '" aria-pressed="' + (x.id === p.id) + '">' + logoImg(x, "lp-mini") + esc(shortName(x)) + "</button>").join("") + "</nav>" : "") +
        '<div class="lp-starthere"><span class="lp-pin" aria-hidden="true">📍</span><div><b>Start here</b><p>' + esc(p.start) + "</p></div>" +
          '<button type="button" class="btn btn-primary btn-sm" data-topic="' + esc(firstId) + '">Open the first topic <span class="arr">→</span></button></div>' +
      "</div>" +

      '<div class="lp-life" role="group" aria-label="Filter by part of the delivery lifecycle"><span class="lp-life-label">Lifecycle covered</span>' +
        AREAS.filter((a) => areaCounts[a.id]).map((a) => '<button type="button" class="lp-life-chip' + (state.area === a.id ? " active" : "") + '" data-area="' + esc(a.id) + '" aria-pressed="' + (state.area === a.id) + '"><span aria-hidden="true">' + a.icon + "</span>" + esc(a.label) + " <i>" + areaCounts[a.id] + "</i></button>").join("") +
        (state.area ? '<button type="button" class="lp-life-clear" data-area="">Clear</button>' : "") +
      "</div>" +

      '<div class="lp-stepper-wrap"><ol class="lp-stepper" style="--n:' + p.stages.length + '">' + p.stages.map((x, i) => {
        const sid = x.topics.map((t) => t.id);
        const d = doneIn(sid);
        const hits = state.area ? x.topics.filter((t) => t.a === state.area).length : 0;
        const cls = (i === state.stage ? " active" : "") + (d === sid.length ? " complete" : "") + (i < state.stage ? " past" : "");
        return '<li class="lp-step' + cls + '"><button type="button" class="lp-node" data-stage="' + i + '"' + (i === state.stage ? ' aria-current="step"' : "") + ">" +
          '<span class="lp-orb"><span>' + (d === sid.length ? "✓" : i + 1) + "</span></span>" +
          '<span class="lp-node-txt"><b>' + esc(x.title) + "</b><small>" + esc(x.level) + " · " + d + "/" + sid.length + "</small></span>" +
          (hits ? '<span class="lp-hit" title="' + hits + ' matching topics">' + hits + "</span>" : "") +
          "</button></li>";
      }).join("") + "</ol></div>" +

      '<section class="lp-stage" aria-labelledby="lp-stage-h">' +
        '<div class="lp-stage-head"><div><span class="lp-stage-kicker">Stage ' + (state.stage + 1) + " of " + p.stages.length + " · " + esc(s.level) + "</span>" +
          '<h3 id="lp-stage-h">' + esc(s.title) + "</h3><p>🎯 " + esc(s.goal) + "</p></div>" +
          (before.length ? '<div class="lp-before"><span>Before this stage</span>' + before.map((id) => {
            const x = TOPIC[id];
            return '<button type="button" class="lp-chip' + (done.has(id) ? " is-done" : "") + '" data-topic="' + esc(id) + '">' + logoImg(x.p, "lp-mini") + esc(x.t.t) + "</button>";
          }).join("") + "</div>" : '<div class="lp-before lp-before-none"><span>✓ You can start this stage now</span></div>') +
        "</div>" +
        '<div class="lp-topics">' + s.topics.map(topicCard).join("") + "</div>" +
        '<nav class="lp-pager" aria-label="Stages">' +
          (state.stage > 0 ? '<button type="button" class="lp-pg prev" data-stage="' + (state.stage - 1) + '"><small>← Previous stage</small><b>' + esc(p.stages[state.stage - 1].title) + "</b></button>" : "<span></span>") +
          (state.stage < p.stages.length - 1 ? '<button type="button" class="lp-pg next" data-stage="' + (state.stage + 1) + '"><small>Next stage →</small><b>' + esc(p.stages[state.stage + 1].title) + "</b></button>" :
            '<a class="lp-pg next" href="certifications.html#' + esc(p.certTrack) + '"><small>Finished the path? →</small><b>Plan your certification</b></a>') +
        "</nav>" +
      "</section>";
  }

  function scrollToView() {
    const top = view.getBoundingClientRect().top + window.scrollY - 90;
    window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });
  }
  function selectPath(id, stage, scroll) {
    state.path = id;
    state.stage = stage || 0;
    state.area = "";
    renderCards();
    render();
    writeUrl();
    if (scroll) scrollToView();
  }
  function selectStage(i, focus) {
    state.stage = i;
    render();
    writeUrl();
    if (focus) {
      const n = view.querySelector('.lp-node[data-stage="' + i + '"]');
      if (n) n.focus({ preventScroll: true });
      const sh = view.querySelector(".lp-stage");
      if (sh && sh.getBoundingClientRect().top < 70) sh.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
  }
  function goToTopic(id, trigger) {
    const x = TOPIC[id];
    if (!x) return;
    if (x.p.id !== state.path || x.si !== state.stage) {
      state.path = x.p.id;
      state.stage = x.si;
      state.area = "";
      renderCards();
      render();
    }
    openDrawer(id, trigger);
  }

  view.addEventListener("click", (e) => {
    const mod = e.target.closest(".lp-mod");
    if (mod) { selectPath(mod.dataset.path, 0, false); return; }
    const node = e.target.closest("[data-stage]");
    if (node) { selectStage(parseInt(node.dataset.stage, 10), true); return; }
    const area = e.target.closest("[data-area]");
    if (area && area.tagName === "BUTTON") {
      state.area = state.area === area.dataset.area ? "" : area.dataset.area;
      if (state.area) {
        const p = PATH[state.path];
        if (!p.stages[state.stage].topics.some((t) => t.a === state.area)) {
          const i = p.stages.findIndex((s) => s.topics.some((t) => t.a === state.area));
          if (i >= 0) state.stage = i;
        }
      }
      render();
      writeUrl();
      const again = view.querySelector('.lp-life [data-area="' + state.area + '"]') || view.querySelector(".lp-life-chip");
      if (again) again.focus({ preventScroll: true });
      return;
    }
    const tb = e.target.closest("[data-topic]");
    if (tb) { goToTopic(tb.dataset.topic, tb); return; }
    const card = e.target.closest(".lp-topic");
    if (card && !e.target.closest(".lp-check")) {
      const open = card.querySelector(".lp-open");
      goToTopic(open.dataset.topic, open);
    }
  });
  view.addEventListener("keydown", (e) => {
    const node = e.target.closest(".lp-node");
    if (!node || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
    const n = PATH[state.path].stages.length;
    const i = parseInt(node.dataset.stage, 10) + (e.key === "ArrowRight" ? 1 : -1);
    if (i >= 0 && i < n) { e.preventDefault(); selectStage(i, true); }
  });
  view.addEventListener("change", (e) => {
    const cb = e.target.closest("[data-done]");
    if (!cb) return;
    toggleDone(cb.dataset.done, cb.checked);
    const id = cb.dataset.done;
    render();
    const again = view.querySelector('[data-done="' + id + '"]');
    if (again) again.focus({ preventScroll: true });
  });

  function toggleDone(id, on) {
    if (on) done.add(id); else done.delete(id);
    saveDone();
    renderCards();
    renderRoles();
  }

  /* ---------- topic drawer ---------- */
  function chipList(ids, empty) {
    if (!ids.length) return '<p class="lp-none">' + empty + "</p>";
    return '<div class="lp-chips">' + ids.map((id) => {
      const x = TOPIC[id];
      return '<button type="button" class="lp-chip' + (done.has(id) ? " is-done" : "") + '" data-topic="' + esc(id) + '">' + logoImg(x.p, "lp-mini") +
        '<span><b>' + esc(x.t.t) + "</b><small>" + esc(shortName(x.p)) + " · " + esc(x.s.title) + "</small></span></button>";
    }).join("") + "</div>";
  }
  function drawerHtml(id) {
    const x = TOPIC[id];
    const t = x.t, p = x.p;
    const a = AREA[t.a] || { label: t.a, icon: "•" };
    const order = ORDER[p.id];
    const k = order.indexOf(id);
    const prev = order[k - 1], next = order[k + 1];
    const isDone = done.has(id);
    return '<header class="lp-d-head" style="' + accentStyle(p.accent) + '">' +
        '<div class="lp-d-path">' + logoImg(p, "lp-mini") + esc(shortName(p)) + " · Stage " + (x.si + 1) + ": " + esc(x.s.title) + "</div>" +
        '<button type="button" class="lp-d-close" data-close aria-label="Close">✕</button>' +
        '<h2 id="lp-d-title" tabindex="-1">' + esc(t.t) + "</h2>" +
        '<div class="lp-d-tags"><span class="lp-area"><span aria-hidden="true">' + a.icon + "</span>" + esc(a.label) + '</span><span class="lp-lvl">' + esc(x.s.level) + "</span>" + (isDone ? '<span class="lp-lvl lp-lvl-done">✓ Done</span>' : "") + "</div>" +
        "<p>" + esc(t.d) + "</p>" +
      "</header>" +
      '<div class="lp-d-scroll">' +
        '<section class="lp-d-sec"><h3>What you will learn</h3><ul class="lp-learn">' + t.learn.map((l) => "<li>" + esc(l) + "</li>").join("") + "</ul></section>" +
        '<div class="lp-d-flow">' +
          '<section class="lp-d-sec"><h3>↩ Learn before this</h3>' + chipList(t.pre, "Nothing. You can start here.") + "</section>" +
          '<section class="lp-d-sec"><h3>Next steps ↪</h3>' + chipList(t.next, "This is the end of this path. Pick another roadmap or plan your exam.") + "</section>" +
        "</div>" +
        '<section class="lp-d-sec lp-lab"><h3>🧪 Hands-on lab</h3><p>' + esc(t.lab) + "</p></section>" +
        (t.tools && t.tools.length ? '<section class="lp-d-sec"><h3>Tools</h3><div class="lp-tools">' + t.tools.map((x2) => '<span class="pill">' + esc(x2) + "</span>").join("") + "</div></section>" : "") +
        '<section class="lp-d-sec"><h3>Keep going</h3><div class="lp-links">' +
          '<a class="lp-link" href="' + LEARN + encodeURIComponent(t.q || t.t) + '" target="_blank" rel="noopener"><span aria-hidden="true">📘</span><span><b>Microsoft Learn</b><small>Training modules on this topic ↗</small></span></a>' +
          (t.qa ? '<a class="lp-link" href="interview-questions.html?topic=' + encodeURIComponent(t.qa) + '"><span aria-hidden="true">💬</span><span><b>Interview questions</b><small>Practise this topic →</small></span></a>' : "") +
          (t.cert ? '<a class="lp-link" href="' + EXAM + esc(t.cert.toLowerCase()) + '/" target="_blank" rel="noopener"><span aria-hidden="true">🏅</span><span><b>Exam ' + esc(t.cert) + "</b><small>Related certification ↗</small></span></a>" : "") +
        "</div></section>" +
      "</div>" +
      '<footer class="lp-d-foot">' +
        '<button type="button" class="lp-d-nav" data-topic="' + esc(prev || "") + '"' + (prev ? "" : " disabled") + ' aria-label="Previous topic">←</button>' +
        '<button type="button" class="btn ' + (isDone ? "btn-ghost" : "btn-primary") + ' btn-sm lp-d-done" data-toggle="' + esc(id) + '" aria-pressed="' + isDone + '">' + (isDone ? "✓ Done · undo" : "Mark as done") + "</button>" +
        '<button type="button" class="lp-d-nav" data-topic="' + esc(next || "") + '"' + (next ? "" : " disabled") + ' aria-label="Next topic">→</button>' +
      "</footer>";
  }
  function openDrawer(id, trigger) {
    if (!drawerWrap.classList.contains("open")) lastFocus = trigger || document.activeElement;
    openTopic = id;
    drawer.style.cssText = accentStyle(TOPIC[id].p.accent);
    drawerBody.innerHTML = drawerHtml(id);
    drawerWrap.hidden = false;
    document.body.classList.add("lp-lock");
    requestAnimationFrame(() => drawerWrap.classList.add("open"));
    const h = document.getElementById("lp-d-title");
    if (h) h.focus({ preventScroll: true });
    const sc = drawerBody.querySelector(".lp-d-scroll");
    if (sc) sc.scrollTop = 0;
    writeUrl();
  }
  function closeDrawer() {
    if (drawerWrap.hidden) return;
    const was = openTopic;
    drawerWrap.classList.remove("open");
    document.body.classList.remove("lp-lock");
    openTopic = "";
    writeUrl();
    setTimeout(() => { drawerWrap.hidden = true; }, reduceMotion ? 0 : 260);
    const back = lastFocus && document.contains(lastFocus) ? lastFocus : (view.querySelector('.lp-open[data-topic="' + was + '"]') || view.querySelector(".lp-open"));
    if (back) back.focus({ preventScroll: true });
  }
  drawerWrap.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) { closeDrawer(); return; }
    const tg = e.target.closest("[data-toggle]");
    if (tg) {
      const id = tg.dataset.toggle;
      toggleDone(id, !done.has(id));
      render();
      drawerBody.innerHTML = drawerHtml(id);
      const again = drawerBody.querySelector(".lp-d-done");
      if (again) again.focus({ preventScroll: true });
      return;
    }
    const tb = e.target.closest("[data-topic]");
    if (tb && tb.dataset.topic) goToTopic(tb.dataset.topic, lastFocus);
  });
  document.addEventListener("keydown", (e) => {
    if (drawerWrap.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); closeDrawer(); return; }
    if (e.key !== "Tab") return;
    const f = [...drawer.querySelectorAll("button:not([disabled]), a[href], [tabindex='-1']")].filter((el) => el.offsetParent !== null || el === document.activeElement);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ---------- start ---------- */
  renderCards();
  renderRoles();
  render();
  const deep = params.get("topic");
  if (deep && TOPIC[deep]) goToTopic(deep, null);
  else if (asked) setTimeout(scrollToView, 80);
})();
