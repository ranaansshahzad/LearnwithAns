/* ==========================================================================
   CERTIFICATIONS & BADGES
   --------------------------------------------------------------------------
   To add a certification, copy one block { ... }, paste it in the list and
   change the values. The newest "issued" date is shown first automatically.

   id            unique, lowercase-with-dashes (used in the page link)
   title         certification name
   issuer        who issued it
   type          small label on the card, e.g. "Microsoft Applied Skills"
   group         "applied" | "microsoft" | "other"   (used by the filter)
   logo          "microsoft" | "google" | an image path | an emoji like "🏅"
   issued        "Mon YYYY", e.g. "Jan 2026"  (leave "" if unknown)
   status        "Earned" or "In progress"
   credentialId  optional
   credentialUrl optional link to verify the credential
   summary       one or two sentences
   skills        short skill tags
   modules       what it covers: [{ title: "...", points: ["...", "..."] }]
   relatedTopics interview topic ids from data/topics.js

   Example of a certification you are preparing for:
   {
     id: "pl-400",
     title: "Microsoft Certified: Power Platform Developer Associate",
     issuer: "Microsoft", type: "Microsoft Certification", group: "microsoft",
     logo: "microsoft", issued: "", status: "In progress",
     summary: "Preparing for this certification.",
     skills: ["Plugins", "PCF", "Web API"], modules: [], relatedTopics: ["plugins"]
   },
   ========================================================================== */
window.LWA_LINKS_CERTS = "https://www.linkedin.com/in/ranaansshahzad/details/certifications/";

window.LWA_CERTS = [
  {
    id: "extend-d365-sales-ai-power-platform",
    title: "Extend Dynamics 365 Sales with AI and Power Platform tools",
    issuer: "Microsoft",
    type: "Microsoft Applied Skills",
    group: "applied",
    logo: "assets/img/badges/applied-skill.png",
    issued: "Dec 2026",
    status: "Earned",
    summary: "A Microsoft Applied Skills achievement for extending Dynamics 365 Sales with Copilot, AI prompts and Power Platform tools such as Power Automate, Power Apps and Copilot Studio.",
    skills: ["Dynamics 365 Sales", "Copilot Studio", "Power Automate", "AI prompts", "Power Apps"],
    modules: [
      { title: "Automate the sales process", points: ["Cloud flows triggered by Dataverse sales records", "Approvals and notifications for deals and quotes", "Solution-aware flows with connection references"] },
      { title: "AI in apps and flows", points: ["Prompts that summarise and draft from sales data", "Using prompt output inside flows and apps", "Reviewing AI output before it is saved"] },
      { title: "Agents for sellers", points: ["Copilot Studio agents grounded in Dataverse records", "Agent flows that act on leads and opportunities", "Security roles still apply with user authentication"] },
      { title: "Extend the Sales app", points: ["Custom pages and model-driven app changes", "Business rules and process flows for sales stages", "Package and move the changes in a solution"] }
    ],
    relatedTopics: ["dynamics-365-ce", "copilot-studio-ai", "power-automate", "power-apps"]
  },
  {
    id: "configure-d365-sales-ai-selling",
    title: "Configure Dynamics 365 Sales for AI-powered selling",
    issuer: "Microsoft",
    type: "Microsoft Applied Skills",
    group: "applied",
    logo: "assets/img/badges/applied-skill.png",
    issued: "Dec 2026",
    status: "Earned",
    summary: "A Microsoft Applied Skills achievement for setting up Dynamics 365 Sales so sellers can use Copilot and AI insights across the lead-to-opportunity process.",
    skills: ["Dynamics 365 Sales", "Copilot in Sales", "Predictive scoring", "Sales accelerator", "Lead to opportunity"],
    modules: [
      { title: "Set up the Sales app", points: ["Leads, opportunities, accounts and contacts", "The lead-to-opportunity sales process", "Security roles and access for sales teams"] },
      { title: "Copilot for sellers", points: ["Turn on Copilot in Dynamics 365 Sales", "Record summaries and what's new on a deal", "Draft emails and prepare for meetings"] },
      { title: "AI insights", points: ["Predictive lead and opportunity scoring", "Scoring models and the data they need", "Using scores to prioritise work"] },
      { title: "Guided selling", points: ["Sales accelerator work list", "Sequences for follow-up steps", "Forecasts to track the pipeline"] }
    ],
    relatedTopics: ["dynamics-365-ce", "copilot-studio-ai", "dataverse-security"]
  },
  {
    id: "power-platform-security-governance",
    title: "Microsoft Power Platform security and governance",
    issuer: "Microsoft",
    type: "Microsoft Applied Skills",
    group: "applied",
    logo: "assets/img/badges/applied-skill.png",
    issued: "Jul 2026",
    status: "Earned",
    summary: "A Microsoft Applied Skills credential, earned through a hands-on lab assessment, for securing and governing Microsoft Power Platform environments.",
    skills: ["Environment strategy", "Data policies (DLP)", "Managed Environments", "Security roles", "Admin center"],
    modules: [
      { title: "Environment strategy", points: ["Plan Dev, Test and Production environments", "Choose environment types: sandbox, production, developer", "Group environments and apply rules"] },
      { title: "Data policies (DLP)", points: ["Business, non-business and blocked connector groups", "Tenant-level vs environment-level policies", "Connector endpoint filtering"] },
      { title: "Managed Environments", points: ["Limit sharing of apps and agents", "Enforce solution checker rules", "Usage insights and maker guidance"] },
      { title: "Security & monitoring", points: ["Security roles and Entra ID security groups", "Tenant settings in the admin center", "Monitor activity with analytics and audit logs"] }
    ],
    relatedTopics: ["security-governance", "dataverse-security", "alm-deployment"]
  },
  {
    id: "m365-copilot-business-processes",
    title: "Optimize business processes with Microsoft 365 Copilot",
    issuer: "Microsoft",
    type: "Microsoft Applied Skills",
    group: "applied",
    logo: "assets/img/badges/applied-skill.png",
    issued: "Feb 2026",
    status: "Earned",
    summary: "A Microsoft Applied Skills credential for using Microsoft 365 Copilot to speed up everyday business work across the Microsoft 365 apps.",
    skills: ["Microsoft 365 Copilot", "Prompting", "Copilot Chat", "Productivity"],
    modules: [
      { title: "Prompting basics", points: ["Give a goal, context, sources and expectations", "Refine answers step by step", "Reuse good prompts"] },
      { title: "Word & PowerPoint", points: ["Draft and rewrite documents", "Summarise long files", "Create a presentation from a document"] },
      { title: "Outlook & Teams", points: ["Summarise long email threads", "Draft replies in the right tone", "Meeting recaps and action items"] },
      { title: "Excel & Copilot Chat", points: ["Analyse data and create formulas", "Work-grounded chat over Microsoft 365 data", "Responsible use and data privacy"] }
    ],
    relatedTopics: ["copilot-studio-ai"]
  },
  {
    id: "copilot-studio-agents",
    title: "Create agents in Microsoft Copilot Studio",
    issuer: "Microsoft",
    type: "Microsoft Applied Skills",
    group: "applied",
    logo: "assets/img/badges/applied-skill.png",
    issued: "Jan 2026",
    status: "Earned",
    summary: "A Microsoft Applied Skills credential for building, testing and publishing an AI agent with Microsoft Copilot Studio.",
    skills: ["Copilot Studio", "AI agents", "Topics", "Knowledge", "Generative AI"],
    modules: [
      { title: "Agent set-up", points: ["Create an agent with clear instructions", "Pick the environment and solution", "Configure orchestration"] },
      { title: "Topics & conversation", points: ["Trigger phrases and topic nodes", "Questions, variables and conditions", "System topics: greeting, fallback, escalation"] },
      { title: "Knowledge & generative answers", points: ["Add websites, SharePoint and files", "Grounded answers with citations", "Content moderation settings"] },
      { title: "Tools & publishing", points: ["Call connectors and Power Automate flows", "Test in the test pane", "Publish to Teams and other channels"] }
    ],
    relatedTopics: ["copilot-studio-ai", "power-automate"]
  },
  {
    id: "model-driven-apps-dataverse",
    title: "Create and manage model-driven apps with Power Apps and Dataverse",
    issuer: "Microsoft",
    type: "Microsoft Applied Skills",
    group: "applied",
    logo: "assets/img/badges/applied-skill.png",
    issued: "Jan 2026",
    status: "Earned",
    summary: "A Microsoft Applied Skills credential for designing a Dataverse data model and building a secure model-driven app on top of it.",
    skills: ["Model-driven apps", "Dataverse", "Forms & views", "Security roles"],
    modules: [
      { title: "Dataverse data model", points: ["Tables, columns and choices", "Relationships and lookups", "Business rules"] },
      { title: "Forms & views", points: ["Main, quick create and quick view forms", "Public views and charts", "Dashboards"] },
      { title: "Build the app", points: ["App designer and navigation", "Add tables, pages and business process flows", "Publish and share the app"] },
      { title: "Security", points: ["Security roles and privileges", "Business units and teams", "Test as different users"] }
    ],
    relatedTopics: ["dynamics-365-ce", "dataverse-security", "power-apps"]
  },
  {
    id: "agile-management",
    title: "Agile Management",
    issuer: "MindLuster",
    type: "Course certificate",
    group: "other",
    logo: "assets/img/certs/mindluster.png",
    issued: "Mar 2025",
    status: "Earned",
    credentialId: "0cf39858",
    summary: "A course certificate on agile project management principles and the Scrum way of working.",
    skills: ["Agile", "Scrum", "Project management"],
    modules: [
      { title: "Agile principles", points: ["Agile values and principles", "Iterative and incremental delivery", "Working closely with stakeholders"] },
      { title: "Scrum roles & events", points: ["Product Owner, Scrum Master and developers", "Sprint planning, daily scrum, review and retrospective"] },
      { title: "Artifacts & planning", points: ["Product backlog and sprint backlog", "User stories and estimation", "Tracking progress"] }
    ],
    relatedTopics: ["solution-architect"]
  },
  {
    id: "git-github-fundamentals",
    title: "Git and GitHub Fundamentals",
    issuer: "Microsoft Imagine Cup",
    type: "Training",
    group: "microsoft",
    logo: "microsoft",
    issued: "Feb 2025",
    status: "Earned",
    summary: "Training on version control with Git and collaboration on GitHub.",
    skills: ["Git", "GitHub", "Version control"],
    modules: [
      { title: "Git basics", points: ["Repositories, commits and history", "Staging and committing changes", "Ignoring files with .gitignore"] },
      { title: "Branching", points: ["Create and merge branches", "Resolve merge conflicts"] },
      { title: "Collaborating on GitHub", points: ["Remotes, push and pull", "Pull requests and code reviews", "Hosting a static site with GitHub Pages"] }
    ],
    relatedTopics: ["alm-deployment"]
  },
  {
    id: "level-3-leadership",
    title: "Level 3 Leadership: A Path Towards Transcendence",
    issuer: "Microsoft Imagine Cup",
    type: "Session certificate",
    group: "microsoft",
    logo: "microsoft",
    issued: "Dec 2024",
    status: "Earned",
    summary: "A leadership session organised by the Microsoft Learn Student Ambassadors programme and hosted by Shahbaz Aftab (Human Excellence Consultant).",
    skills: ["Leadership", "Personal growth", "Community building"],
    modules: [
      { title: "Key takeaways", points: ["Leadership that goes beyond boundaries", "Ways to inspire and uplift others in personal and professional life", "Unlocking human excellence through purpose-driven action"] }
    ],
    relatedTopics: ["solution-architect"]
  },
  {
    id: "google-foundations-of-cybersecurity",
    title: "Foundations of Cybersecurity",
    issuer: "Google",
    type: "Course certificate",
    group: "other",
    logo: "google",
    issued: "Aug 2023",
    status: "Earned",
    credentialId: "NBES32K3AUNL",
    summary: "Google's introductory cybersecurity course covering core security concepts, frameworks, common threats and the role of a security analyst.",
    skills: ["Cybersecurity", "CIA triad", "Security frameworks", "Threats"],
    modules: [
      { title: "Security basics", points: ["Core security concepts", "Roles and skills of a security analyst"] },
      { title: "Frameworks & controls", points: ["The CIA triad: confidentiality, integrity, availability", "The NIST Cybersecurity Framework", "Security ethics"] },
      { title: "Threats & tools", points: ["Phishing, malware and social engineering", "Threat actors and well-known attacks", "SIEM tools and playbooks"] }
    ],
    relatedTopics: ["security-governance"]
  },
  {
    id: "microsoft-learn-ai-skills-challenge",
    title: "Microsoft Learn AI Skills Challenge",
    issuer: "Microsoft",
    type: "Challenge",
    group: "microsoft",
    logo: "microsoft",
    issued: "Aug 2023",
    status: "Earned",
    summary: "A Microsoft Learn challenge for building AI skills through guided learning paths.",
    skills: ["AI", "Microsoft Learn"],
    modules: [],
    relatedTopics: ["copilot-studio-ai"]
  },
  {
    id: "pcf-components",
    title: "Create components with Power Apps Component Framework",
    issuer: "Microsoft",
    type: "Microsoft Applied Skills",
    group: "applied",
    logo: "assets/img/badges/applied-skill.png",
    issued: "Jun 2023",
    status: "Earned",
    summary: "A Microsoft Applied Skills credential for building and deploying code components with the Power Apps Component Framework (PCF).",
    skills: ["PCF", "TypeScript", "Power Platform CLI", "Code components"],
    modules: [
      { title: "Project set-up", points: ["Install Power Platform CLI", "Create a project with `pac pcf init`", "Field vs dataset templates"] },
      { title: "Manifest & properties", points: ["ControlManifest.Input.xml", "Bound and input properties", "Resources: code, CSS and strings"] },
      { title: "Component lifecycle", points: ["`init` and `updateView`", "`getOutputs` and `notifyOutputChanged`", "`destroy` for clean-up"] },
      { title: "Build & deploy", points: ["Build and test in the test harness", "Package the component in a solution", "Use it on a form or in a canvas app"] }
    ],
    relatedTopics: ["pcf-controls", "power-apps", "javascript"]
  },
  {
    id: "power-automate-business-process",
    title: "Automate a business process using Power Automate",
    issuer: "Microsoft",
    type: "Microsoft Applied Skills",
    group: "applied",
    logo: "assets/img/badges/applied-skill.png",
    issued: "Jun 2023",
    status: "Earned",
    summary: "A Microsoft Applied Skills credential for designing and building cloud flows that automate a business process end to end.",
    skills: ["Power Automate", "Cloud flows", "Approvals", "Expressions"],
    modules: [
      { title: "Flow design", points: ["Automated, instant and scheduled triggers", "Dataverse and SharePoint connectors", "Variables and expressions"] },
      { title: "Logic & approvals", points: ["Conditions, switch and loops", "Approvals and their outcomes", "Notifications"] },
      { title: "Reliability", points: ["Configure run after and scopes", "Retry policies", "Run history and troubleshooting"] },
      { title: "ALM", points: ["Solution-aware flows", "Connection references", "Environment variables"] }
    ],
    relatedTopics: ["power-automate", "alm-deployment"]
  },
  {
    id: "pl-900-power-platform-fundamentals",
    title: "Microsoft Certified: Power Platform Fundamentals (PL-900)",
    issuer: "Microsoft",
    type: "Microsoft Certification",
    group: "microsoft",
    logo: "assets/img/certs/pl-900.png",
    issued: "May 2023",
    status: "Earned",
    credentialId: "I777-6320",
    summary: "Microsoft's fundamentals certification on the business value and core components of Microsoft Power Platform.",
    skills: ["Power Platform", "Power Apps", "Power Automate", "Power BI", "Dataverse"],
    modules: [
      { title: "Business value", points: ["Low-code development and citizen developers", "Dataverse and connectors", "Security and governance basics"] },
      { title: "Power Apps", points: ["Canvas vs model-driven apps", "Building a basic app", "Sharing apps"] },
      { title: "Power Automate", points: ["Cloud, desktop and business process flows", "Building a simple flow"] },
      { title: "Power BI & AI", points: ["Reports and dashboards", "Copilot and AI capabilities across Power Platform"] }
    ],
    relatedTopics: ["power-apps", "power-automate", "dynamics-365-ce"]
  },
  {
    id: "visionet-infosec-module-1",
    title: "Information Security Fundamentals – Module 1",
    issuer: "Visionet Systems Inc.",
    type: "Training",
    group: "other",
    logo: "assets/img/certs/visionet.png",
    issued: "Nov 2022",
    status: "Earned",
    summary: "Part 1 of Visionet Systems' Information Security Fundamentals training series.",
    skills: ["Information security"],
    modules: [],
    relatedTopics: ["security-governance"]
  },
  {
    id: "visionet-infosec-module-2",
    title: "Information Security Fundamentals – Module 2",
    issuer: "Visionet Systems Inc.",
    type: "Training",
    group: "other",
    logo: "assets/img/certs/visionet.png",
    issued: "Nov 2022",
    status: "Earned",
    summary: "Part 2 of Visionet Systems' Information Security Fundamentals training series.",
    skills: ["Information security"],
    modules: [],
    relatedTopics: ["security-governance"]
  },
  {
    id: "visionet-infosec-module-3",
    title: "Information Security Fundamentals – Module 3",
    issuer: "Visionet Systems Inc.",
    type: "Training",
    group: "other",
    logo: "assets/img/certs/visionet.png",
    issued: "Nov 2022",
    status: "Earned",
    summary: "Part 3 of Visionet Systems' Information Security Fundamentals training series.",
    skills: ["Information security"],
    modules: [],
    relatedTopics: ["security-governance"]
  },
  {
    id: "lund-ai-and-law",
    title: "Artificial Intelligence & Law",
    issuer: "Lund University",
    type: "Course",
    group: "other",
    logo: "assets/img/logos/lund.png",
    issued: "",
    status: "Earned",
    summary: "A Lund University course on how artificial intelligence and the law interact.",
    skills: ["AI", "Law", "Ethics"],
    modules: [],
    relatedTopics: []
  }
];
