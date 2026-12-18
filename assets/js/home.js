/* Home page: featured topic cards, latest certifications and live counts */
(function () {
  "use strict";
  const L = window.LWA;
  const topics = window.LWA_TOPICS || [];
  const certs = L.sortedCerts();

  const setStat = (key, value) =>
    document.querySelectorAll(`[data-stat="${key}"]`).forEach((el) => { el.textContent = value; });

  // topics marked "featured: true" in data/topics.js (or the first eight)
  const featured = topics.filter((t) => t.featured);
  const shown = (featured.length ? featured : topics).slice(0, 8);
  const grid = document.getElementById("topic-grid");
  if (grid) grid.innerHTML = shown.map((t, i) => L.topicCard(t, i)).join("");

  const latest = document.getElementById("latest-certs");
  if (latest) latest.innerHTML = certs.slice(0, 3).map((c) => L.certCard(c)).join("");

  setStat("topics", topics.length);
  setStat("certs", certs.length);
  L.reveal();

  L.loadQuestions().then((loaded) => {
    let total = 0;
    loaded.forEach((t) => {
      total += t.questions.length;
      const el = document.querySelector(`[data-count-for="${t.id}"]`);
      if (el) el.textContent = t.error ? "Coming soon" : L.plural(t.questions.length, "question");
    });
    if (total) setStat("questions", total);
  });
})();
