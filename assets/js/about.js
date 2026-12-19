/* About page: everything is rendered from data/profile.js */
(function () {
  "use strict";
  const L = window.LWA;
  const esc = L.esc;
  const P = window.LWA_PROFILE || {};
  const $ = (id) => document.getElementById(id);

  // stats strip
  $("about-stats").innerHTML = (P.stats || []).map((s) =>
    `<div class="stat"><span class="stat-ico ${esc(s.tone || "warm")}" aria-hidden="true">${esc(s.icon)}</span><div><b>${esc(s.value)}</b><span>${esc(s.label)} · ${esc(s.note)}</span></div></div>`
  ).join("");

  // experience timeline
  $("timeline").innerHTML = (P.experience || []).map((x) => `
    <div class="t-item reveal">
      <article class="card t-card">
        <div class="t-head">
          <div class="t-id">
            ${x.logo ? `<span class="t-logo"><img src="${esc(x.logo)}" alt="${esc(x.company)} logo" loading="lazy" decoding="async"></span>` : ""}
            <div>
              <h3>${esc(x.role)}</h3>
              <div class="t-company">${esc(x.company)}</div>
              <div class="t-loc">${esc(x.location)}</div>
            </div>
          </div>
          <span class="t-period">${esc(x.period)}</span>
        </div>
        <ul>${(x.points || []).map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        <div class="tags">${(x.tags || []).map((t) => `<span class="tag-s">${esc(t)}</span>`).join("")}</div>
      </article>
    </div>`).join("");

  // projects: the first six here, all of them on the Implementations page
  const projects = P.projects || [];
  const SHOW = 6;
  $("project-grid").innerHTML = projects.slice(0, SHOW).map((p) => `
    <article class="card project-card${p.caseStudy ? " card-link has-case" : ""} reveal">
      <div class="p-top"><span class="p-platform">${esc(p.platform)}</span><span class="p-company">${L.iconMark({ logo: L.companyLogo(p.company) })}${esc(p.company)}</span></div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.description)}</p>
      <div class="tags">${(p.tech || []).map((t) => `<span class="tag-s">${esc(t)}</span>`).join("")}</div>
      ${p.caseStudy ? `<a class="tc-go stretched p-case" href="implementation.html?id=${encodeURIComponent(p.id)}" aria-label="Read the case study: ${esc(p.title)}">Read the case study →</a>` : ""}
    </article>`).join("");
  $("project-more").innerHTML = `<a class="btn btn-ghost" href="implementations.html">See all ${projects.length} implementations <span class="arr">→</span></a>`;

  // skills
  $("skill-groups").innerHTML = (P.expertise || []).map((g) => `
    <article class="card skill-group reveal">
      <h3>${L.iconTile(g, "", "span")}${esc(g.title)}</h3>
      <div class="pill-row">${(g.skills || []).map((s) => `<span class="pill">${esc(s)}</span>`).join("")}</div>
    </article>`).join("");

  // education + publication + learning
  const certCount = (window.LWA_CERTS || []).length;
  const pub = P.publication;
  $("edu-grid").innerHTML = `
    <div class="edu-col reveal">
      <h3 class="col-title">🎓 Education</h3>
      <div class="edu-list">${(P.education || []).map((e) => `
        <article class="card edu-item">
          ${L.iconTile({ logo: e.logo, icon: "📘" }, "", "span")}
          <div><h4>${esc(e.degree)}</h4><div class="sub">${esc(e.school)}${e.period ? " · " + esc(e.period) : ""}</div></div>
        </article>`).join("")}
      </div>
    </div>
    <div class="edu-col reveal">
      <h3 class="col-title">📄 Publication &amp; research</h3>
      ${pub ? `<article class="card pub-card">
        <span class="tag applied">Published paper</span>
        <h4>${esc(pub.title)}</h4>
        <p><strong>${esc(pub.publisher)}</strong></p>
        <p style="margin-top:8px">${esc(pub.description)}</p>
        <a class="btn btn-ghost btn-sm" href="${esc(pub.link)}" target="_blank" rel="noopener">Read the paper (PDF) ↗</a>
      </article>` : ""}
      <article class="card pub-card" style="margin-top:16px">
        <span class="tag microsoft">Continuous learning</span>
        <h4>${certCount} certifications &amp; badges</h4>
        <p>Microsoft Applied Skills in Copilot Studio, model-driven apps, Power Automate, PCF and Power Platform security, plus security and agile training.</p>
        <div class="actions" style="margin-top:14px"><a class="btn btn-ghost btn-sm" href="#certifications">My certifications <span class="arr">↑</span></a><a class="btn btn-ghost btn-sm" href="certifications.html">Certification roadmaps <span class="arr">→</span></a></div>
      </article>
    </div>`;

  // contact
  const links = P.links || {};
  const contact = [
    { icon: "✉️", label: "Email", value: P.email, href: P.email ? "mailto:" + P.email : "" },
    { icon: "📞", label: "Phone", value: P.phone, href: P.phone ? "tel:" + P.phone.replace(/\s+/g, "") : "" },
    { icon: "📍", label: "Location", value: P.location },
    { icon: "✅", label: "Availability", value: P.availability },
    { icon: "💼", logo: "assets/img/logos/linkedin.png", label: "LinkedIn", value: "in/ranaansshahzad", href: links.linkedin },
    { icon: "🐙", logo: "assets/img/logos/github.png", label: "GitHub", value: "github.com/ranaansshahzad", href: links.github },
    { icon: "🌐", label: "Portfolio", value: "Personal portfolio", href: links.portfolio },
    { icon: "🔗", logo: "assets/img/logos/linktree.png", label: "Linktree", value: "linktr.ee/RanaAnsShahzad", href: links.linktree }
  ].filter((c) => c.value);
  $("contact-grid").innerHTML = contact.map((c) => {
    const external = c.href && /^https?:/.test(c.href);
    const inner = `${L.iconTile(c, "", "span")}<div class="c-text"><span>${esc(c.label)}</span><b>${esc(c.value)}${external ? " ↗" : ""}</b></div>`;
    return c.href
      ? `<a class="card card-link contact-card reveal" href="${esc(c.href)}"${external ? ' target="_blank" rel="noopener"' : ""}>${inner}</a>`
      : `<div class="card contact-card reveal">${inner}</div>`;
  }).join("");

  L.reveal();
})();
