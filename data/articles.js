/* ==========================================================================
   ARTICLES — news and updates: new features, changes and retirements in
   Power Platform, Dynamics 365, Copilot and agents.
   --------------------------------------------------------------------------
   To add an article:
   1. Write it in Markdown in data/articles/<id>.md
   2. (Optional) put its image in assets/img/articles/
   3. Copy one { ... } block below, paste it at the TOP of LWA_ARTICLES and
      change the values. The newest article should be first.
   type: "New feature" | "Update" | "Retirement" | "Licensing" | "Guide"
   category: one of the ids in LWA_ARTICLE_CATEGORIES
   ========================================================================== */
window.LWA_ARTICLE_CATEGORIES = [
  { id: "power-platform", title: "Power Platform", icon: "⚡", logo: "assets/img/logos/power-platform.png" },
  { id: "dynamics-365", title: "Dynamics 365", icon: "🧭", logo: "assets/img/logos/dynamics-365.png" },
  { id: "copilot-agents", title: "Copilot & Agents", icon: "🤖", logo: "assets/img/logos/copilot.png" },
  { id: "azure-ai", title: "Azure & AI", icon: "☁️", logo: "assets/img/logos/azure.png" }
];

window.LWA_ARTICLES = [
  {
    id: "unmanaged-developer-environments-retiring",
    title: "Power Platform update: unmanaged developer environments are being retired",
    date: "December 2026",
    category: "power-platform",
    type: "Retirement",
    summary: "No new unmanaged developer environments from 15 November 2026, suspension from 15 December and deletion from 15 January 2027. What it means for Power Apps, Power Automate and Dataverse developers, and what to do.",
    image: "assets/img/articles/unmanaged-developer-environments.jpg",
    cardImage: "assets/img/articles/unmanaged-developer-environments-card.jpg",
    imageAlt: "Infographic: unmanaged developer environments are retiring — timeline from 15 Nov 2026 to 15 Jan 2027 and three steps to take now",
    tags: ["Power Apps", "Power Automate", "Dataverse", "Managed Environments", "Developer Plan"],
    file: "data/articles/unmanaged-developer-environments-retiring.md",
    sources: [
      { label: "Microsoft Learn: Deprecation of unmanaged developer environments and the Power Apps Developer Plan", url: "https://learn.microsoft.com/en-us/power-platform/important-changes-coming#deprecation-of-unmanaged-developer-environments-and-the-power-apps-developer-plan" },
      { label: "Microsoft Learn: Power Apps Developer Plan FAQ", url: "https://learn.microsoft.com/en-us/powerapps/dev-community-plan" }
    ],
    linkedin: "https://www.linkedin.com/in/ranaansshahzad/recent-activity/all/"
  }
];
