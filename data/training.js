/* ==========================================================================
   TRAINING PROGRAMS — training.html, program.html?id=<id> and the Home tiles

   HOW TO EDIT
   - LWA_TRAINING_TRACKS : the three path cards at the top of the Training page.
                           "{n}" in link is replaced by the number of programs.
   - LWA_CERT_PROGRAMS   : the certification programs. The exam name, level and
                           "New 2026" tag come from data/cert-roadmaps.js, so a
                           code must exist there. stage: foundation | specialist.
                           replaces = the old exam code, study = suggested time.
   - LWA_PROGRAMS        : every program and its syllabus (see README.md).
                           track: technical | professional | flagship
   ========================================================================== */

window.LWA_TRAINING_CHECKED = "December 2026";

window.LWA_TRAINING_TRACKS = [
  {
    id: "certification", anchor: "certification-programs", icon: "🏅", tint: "warm",
    title: "Microsoft Certifications", label: "Certification programs",
    short: "Prepare for the Microsoft exams that are live in 2026, from fundamentals through associate to expert level.",
    text: "Prepare for role-based Microsoft exams across Power Platform, Dynamics 365, Microsoft 365 Copilot, Azure and AI, using the exam codes that are live today.",
    points: ["Foundation track: PL-900, AZ-900, AI-901 and AB-900", "Specialist track: AB-400, PL-300, AB-210 and AB-100", "Linked to the full certification roadmaps"],
    link: "See the {n} certification programs"
  },
  {
    id: "technical", anchor: "technical-training", icon: "⚡", tint: "cool",
    title: "Technical Training", label: "Technical training",
    short: "Apps, automation, AI agents, analytics, cloud and web. Every program ends with a project you can show.",
    text: "Build apps, automation, AI agents, reports and cloud solutions step by step, from your first screen to a finished project you can show.",
    points: ["Power Apps, Power Pages and Power Automate", "Copilot Studio, Power BI and SharePoint", "Azure SQL, Functions, Logic Apps, Python and WordPress"],
    link: "See the {n} technical programs"
  },
  {
    id: "professional", anchor: "professional-development", icon: "🌱", tint: "rose",
    title: "Professional Development", label: "Professional development",
    short: "LinkedIn, resume, portfolio, design, publishing and interview skills that help your work get noticed.",
    text: "Present your skills well: a stronger LinkedIn profile and resume, a clear portfolio, better design and publishing skills, plus interview practice.",
    points: ["LinkedIn profile and resume writing", "Portfolio, Canva design and ebook publishing", "Interview preparation and communication"],
    link: "See the {n} career programs"
  }
];

/* Certification programs. Old codes from before the 2026 exam changes are shown as "Replaces". */
window.LWA_CERT_PROGRAMS = [
  /* ---------- Foundation track ---------- */
  { code: "PL-900", stage: "foundation", name: "Power Platform Fundamentals", level: "fundamentals", study: "1–2 weeks part\u2011time",
    summary: "Your first step into low-code: what Power Apps, Power Automate, Power BI, Copilot Studio and Dataverse do, and the business problems they solve." },
  { code: "AZ-900", stage: "foundation", name: "Azure Fundamentals", level: "fundamentals", study: "1–2 weeks part\u2011time",
    summary: "Cloud basics on Azure: core services, identity, pricing, governance and security, explained for people new to the cloud." },
  { code: "AI-901", stage: "foundation", name: "Azure AI Fundamentals", level: "fundamentals", replaces: "AI-900", study: "2–3 weeks part\u2011time",
    summary: "Core AI concepts and the Azure AI services behind them, with your first hands-on steps in building AI solutions. Basic Python helps." },
  { code: "AB-900", stage: "foundation", name: "Copilot and Agent Administration Fundamentals", level: "fundamentals", replaces: "MS-900", study: "1–2 weeks part\u2011time",
    summary: "Microsoft 365 core services, identity, security, data protection and governance, plus how Copilot and agents are set up and managed." },

  /* ---------- Specialist track ---------- */
  { code: "AB-400", stage: "specialist", name: "Power Platform Developer Associate", level: "associate", replaces: "PL-400", study: "6–8 weeks part\u2011time",
    summary: "Pro-code skills for Power Platform: plug-ins, client scripts, PCF components, the Dataverse Web API, custom connectors, Azure integration and ALM." },
  { code: "PL-300", stage: "specialist", name: "Power BI Data Analyst Associate", level: "associate", study: "5–7 weeks part\u2011time",
    summary: "Prepare, model and visualise data in Power BI: Power Query, data models, DAX, reports and sharing in the Power BI service." },
  { code: "AB-210", stage: "specialist", name: "Dynamics 365 Sales AI Consultant Associate", level: "associate", replaces: "MB-210 / MB-280", study: "5–7 weeks part\u2011time",
    summary: "Configure Dynamics 365 Sales for the lead-to-cash process, with Copilot, sales agents, predictive insights and secure data access." },
  { code: "AB-100", stage: "specialist", name: "Agentic AI Business Solutions Architect", level: "expert", replaces: "PL-600", study: "8–10 weeks part\u2011time",
    summary: "Design agent-first business solutions across Dynamics 365, Power Platform, Copilot Studio and Azure. One associate certification is needed first." }
];

window.LWA_PROGRAMS = [
  /* ======================================================= FLAGSHIP: the 90-day program */
  {
    id: "d365-ce-power-platform-90-days", track: "flagship", title: "Dynamics 365 CE & Power Platform in 90 Days", short: "90-day program",
    icon: "🧭", logo: "assets/img/logos/dynamics-365.png", kicker: "CRM and Power Platform",
    summary: "A week-by-week plan to configure Sales and Customer Service, build apps, flows, reports, plug-ins and AI agents on Dataverse, then ship a capstone.",
    duration: "90 days", level: "Beginner → Advanced", format: "Structured weekly plan", outcome: "A deployed capstone solution",
    highlights: ["🏗️ One case study throughout", "🧩 Low-code and pro-code", "🎯 Interview and exam prep"],
    overview: {
      title: "From your first Dataverse table to a solution in production",
      text: "Plan for 12–15 hours a week: you start with Dataverse and standard CRM records, then configure Sales and Customer Service before adding apps, flows, reports, code and AI agents. Every lab uses the same case-study company, so the pieces you build each week add up to one working solution. The last two weeks cover release through a pipeline, a capstone demo, interview practice and a plan for your Microsoft exams."
    },
    stack: [
      { icon: "🤝", logo: "assets/img/logos/dynamics-365.png", title: "Dynamics 365 CE", text: "Work with leads, opportunities and cases in Sales and Customer Service. Tailor each app with business rules, process flows, forms and views.", tags: ["Sales Hub", "Case management", "Business process flows", "Security roles", "Dashboards"] },
      { icon: "📱", logo: "assets/img/logos/power-apps.png", title: "Power Apps", text: "Design model-driven apps on Dataverse and canvas apps in Power Fx. Add custom pages when a standard form cannot do the job.", tags: ["Model-driven apps", "Canvas apps", "Power Fx", "Custom pages"] },
      { icon: "🔄", logo: "assets/img/logos/power-automate.png", title: "Power Automate", text: "Trigger cloud flows from Dataverse events, route approvals through Teams and handle failures with scopes and retries.", tags: ["Dataverse triggers", "Child flows", "Approvals", "Custom connectors", "Error handling"] },
      { icon: "📊", logo: "assets/img/logos/power-bi.png", title: "Power BI", text: "Connect Power BI to Dataverse, build a star schema with DAX measures and embed sales and service reports in your model-driven app.", tags: ["Power Query", "DAX", "Row-level security", "Embedded reports"] },
      { icon: "💻", logo: "assets/img/logos/dotnet.png", title: "Pro-code and integration", text: "Use JavaScript and the Client API for form logic and C# plug-ins or Custom APIs for server rules. Add PCF components to the interface and connect other systems through the Web API, Azure Functions or Service Bus.", tags: ["Client API", "C# plug-ins", "Custom APIs", "PCF", "Azure Functions", "Service Bus"] },
      { icon: "🤖", logo: "assets/img/logos/copilot.png", title: "Copilot Studio", text: "Build agents that answer from Dataverse records and act through agent flows, signed in as the user so security roles still apply.", tags: ["Agents", "Knowledge", "Agent flows", "MCP", "Evaluations"] }
    ],
    modules: [
      { label: "Weeks 1–2 · Days 1–14", title: "Platform and data foundations", points: [
        "Week 1: Dynamics 365 CE apps on Dataverse",
        "Developer Plan, trials and licensing basics",
        "Power Platform admin center and environments",
        "Environment strategy: DEV, TEST and PROD",
        "Case-study brief: requirements and user stories",
        "Accounts, contacts, leads, opportunities and cases",
        "Activities, the timeline and notes",
        "Week 2: Solutions, publishers and prefixes",
        "Dataverse tables, columns and relationships",
        "Choices, formula columns and alternate keys",
        "Cascade behaviour and naming conventions",
        "Lab: the case-study data model in a solution"
      ] },
      { label: "Weeks 3–5 · Days 15–35", title: "Configure Sales and Service", points: [
        "Week 3: Lead-to-cash in Sales Hub",
        "Product catalogue, quotes and orders",
        "Forms, views and charts for each role",
        "Business rules for validation and defaults",
        "Week 4: Cases and queues in Customer Service",
        "SLAs, unified routing and email-to-case",
        "Knowledge articles and the Copilot Service workspace",
        "Business process flows with branching stages",
        "Week 5: Business units, security roles and teams",
        "Column security and hierarchy security",
        "Dashboards, auditing and duplicate detection",
        "Lab: configure Sales and Service for the case study"
      ] },
      { label: "Weeks 6–8 · Days 36–56", title: "Apps, flows and reports", points: [
        "Week 6: Model-driven app designer and site map",
        "Custom pages and Power Fx command buttons",
        "Canvas apps: screens, galleries and forms",
        "Power Fx, `Patch` and delegation limits",
        "Week 7: Cloud flows on Dataverse triggers",
        "Trigger conditions, expressions and child flows",
        "Approvals with adaptive cards in Teams",
        "Standard, premium and custom connectors",
        "Error handling with scopes and retries",
        "Week 8: Power BI Desktop on Dataverse data",
        "Star schema, DAX measures and row-level security",
        "Lab: discount approval and an embedded sales report"
      ] },
      { label: "Weeks 9–10 · Days 57–70", title: "Pro-code and integration", points: [
        "Week 9: JavaScript Client API and form events",
        "`formContext`, `Xrm.WebApi` and filtered lookups",
        "C# plug-ins: pipeline stages, pre and post images",
        "Tracing, depth and plug-in registration",
        "XrmToolBox for everyday developer tasks",
        "Week 10: Custom APIs backed by plug-ins",
        "Web API, FetchXML and service protection limits",
        "App registrations in Microsoft Entra ID",
        "Azure Functions and Service Bus messages",
        "PCF code component with React",
        "Choosing between JavaScript, plug-ins and flows",
        "Lab: plug-in checks and an Azure order sync"
      ] },
      { label: "Week 11 · Days 71–77", title: "Copilot and AI agents", points: [
        "Week 11: Copilot in Sales and Customer Service",
        "Copilot Studio: instructions, knowledge and topics",
        "Generative orchestration and the test pane",
        "Dataverse tables as agent knowledge",
        "Agent flows and Custom APIs as tools",
        "The Dataverse MCP server for CRM data",
        "AI Builder prompts in flows and agents",
        "User sign-in so answers respect security roles",
        "Publishing to Teams and Microsoft 365 Copilot",
        "Evaluations, confirmations and responsible AI",
        "Lab: a sales agent over open opportunities"
      ] },
      { label: "Week 12 · Days 78–84", title: "ALM, testing and release", points: [
        "Week 12: Managed solutions and solution layers",
        "Environment variables and connection references",
        "Power Platform pipelines from DEV to PROD",
        "Git integration and the pac CLI",
        "Deployment settings for each environment",
        "Solution checker and plug-in unit tests",
        "Power Apps Test Engine for canvas apps",
        "Data policies and Managed Environments",
        "Trace logs, run history and Application Insights",
        "Cut-over plan, smoke tests and rollback",
        "Lab: deploy the case study to TEST"
      ] },
      { label: "Week 13 · Days 85–90", title: "Capstone, interviews and exams", points: [
        "Week 13: Capstone requirements and design review",
        "Complete the apps, flows, code, report and agent",
        "UAT scripts written from your user stories",
        "Release to production through the pipeline",
        "Solution design document and demo script",
        "Portfolio write-up of your capstone",
        "Interview practice: functional and technical scenarios",
        "Talking through your design choices clearly",
        "Exam path: PL-900, then AB-410 or AB-400",
        "Next exams: AB-210, MB-230, PL-300 and AB-620"
      ] }
    ],
    realWorld: {
      title: "From the first workshop to production release",
      text: "A typical Dynamics 365 project starts with workshops that turn business needs into user stories and a fit-gap list. Consultants then configure standard features while developers fill the gaps with apps, flows and code. Integrations connect the CRM to ERP, email and Azure services. Each change is tested in a sandbox and reaches production as a managed solution through a pipeline. The labs follow the same order on one case-study company, so in interviews you can explain each stage from your own work."
    },
    result: {
      title: "What you can deliver after 90 days",
      text: "You can take a business requirement, pick the right mix of configuration, low-code and code, then build and release it as a managed solution.",
      items: [
        { icon: "⚙️", title: "Configure", text: "Set up Sales and Customer Service for each role, from security and forms to process flows and dashboards." },
        { icon: "🛠️", title: "Build and extend", text: "Add cloud flows, canvas apps, Power BI reports and Copilot Studio agents, plus JavaScript, plug-ins and PCF." },
        { icon: "🚀", title: "Ship and explain", text: "Release managed solutions through a pipeline and explain every design choice in your capstone and interviews." }
      ]
    },
    related: ["power-apps-model-driven", "power-automate", "copilot-studio"],
    roadmapTopics: ["crm-configuration", "pp-dataverse", "pp-canvas", "pp-automate", "crm-plugins", "crm-javascript", "pp-alm", "crm-copilot"], interviewTopics: ["dynamics-365-ce", "power-apps", "power-automate", "plugins"], certs: ["PL-900", "AB-410", "AB-400"]
  },

  /* ======================================================= TECHNICAL TRAINING */
  {
    id: "power-apps-canvas", track: "technical", title: "Power Apps Canvas App Development", short: "Canvas apps",
    icon: "📱", logo: "assets/img/logos/power-apps.png", kicker: "Low-code apps",
    summary: "Build canvas apps on SharePoint and Dataverse data with Power Fx, then add role-based access, automated tests and a pipeline release to a test environment.",
    duration: "22 hours", level: "Beginner → Intermediate", format: "Hands-on labs", outcome: "A deployed canvas app",
    highlights: ["🧠 Power Fx from zero", "🔎 Delegation-safe formulas", "🚀 Deploy with pipelines"],
    overview: {
      title: "Practise every skill in a lab, then build your own app",
      text: "You begin by generating an app from a SharePoint list and improve it in every lab as you learn Power Fx, layouts, galleries and forms. Later modules add Dataverse, cloud flows, role-based screens and performance tuning. The course ends with an equipment booking app that you plan, build, test with Power Apps Test Engine and release through a pipeline."
    },
    modules: [
      { title: "Where canvas apps fit", points: [
        "Power Platform products and connectors",
        "Canvas, model-driven and code apps compared",
        "When a canvas app is the right choice",
        "Embedded apps in Teams, SharePoint and Power BI",
        "A developer environment and a DEV/TEST/PROD plan",
        "Building every app inside a solution",
        "Licences: Microsoft 365, Power Apps Premium and pay-as-you-go",
        "Starting from blank, data, template or Copilot"
      ] },
      { title: "Your first app in Studio", points: [
        "Generating an app from a SharePoint list",
        "Studio tour: tree view, properties and formula bar",
        "A first draft built with Copilot",
        "Adding screens and setting control properties",
        "`Navigate`, `Back` and screen transitions",
        "`App.StartScreen` and start-up behaviour",
        "Saving, publishing and restoring versions"
      ] },
      { title: "Power Fx building blocks", points: [
        "Records, tables and data types",
        "Global variables with `Set`",
        "Screen variables with `UpdateContext`",
        "Collections with `ClearCollect` and `Collect`",
        "Holding unsaved edits in a collection",
        "Decisions with `If` and `Switch`",
        "Blank checks with `IsBlank` and `Coalesce`",
        "Readable formulas with `With`",
        "Named formulas in `App.Formulas`"
      ] },
      { title: "Layouts, galleries and components", points: [
        "Containers for responsive layouts",
        "Modern controls and app themes",
        "Consistent colours, spacing and fonts",
        "Galleries: templates, nesting and flexible height",
        "Pop-up dialogs built with containers",
        "Edit and display forms with data cards",
        "Reusable components and component libraries",
        "Accessible labels, contrast and tab order"
      ] },
      { title: "Saving and changing data", points: [
        "Choosing a form or `Patch` per screen",
        "`SubmitForm` with `OnSuccess` and `OnFailure`",
        "New records with `Patch` and `Defaults`",
        "Changing a selected record with `Patch`",
        "Input validation before saving",
        "`Remove` behind a confirmation dialog",
        "Error handling with `IfError` and `Notify`",
        "Bulk updates with `ForAll` and `Patch`"
      ] },
      { title: "Finding records at scale", points: [
        "`Filter` with several conditions",
        "Text search with `Search` and `StartsWith`",
        "Ordering with `Sort` and `SortByColumns`",
        "Filters driven by dropdowns and date pickers",
        "`LookUp` for a single record",
        "Delegation warnings and the 500/2000 row limits",
        "Delegable queries on SharePoint and Dataverse"
      ] },
      { title: "Dataverse, connectors and flows", points: [
        "SharePoint lists versus Dataverse tables",
        "Lookup and choice columns in formulas",
        "Related rows with `Relate` and `Unrelate`",
        "User details from Office 365 Users",
        "Running a cloud flow from a button",
        "AI Builder prompts called from Power Fx",
        "Offline-capable apps on Dataverse"
      ] },
      { title: "Sharing, access and app quality", points: [
        "Sharing with users and Microsoft Entra groups",
        "Hidden controls versus real data security",
        "Detecting user roles with `User()` and groups",
        "Role-based screens, buttons and menus",
        "Naming, comments and formula style",
        "App checker findings and fixes",
        "Finding slow calls with Live monitor",
        "Faster start-up: `Concurrent` and a lean `OnStart`"
      ] },
      { title: "Test, package and release", points: [
        "Automated tests with Power Apps Test Engine",
        "Manual test scripts and user sign-off",
        "Environment variables and connection references",
        "Managed versus unmanaged solutions",
        "Deploying with Power Platform pipelines",
        "Data policies (DLP) that affect your app",
        "Usage analytics after go-live"
      ] },
      { title: "Capstone: equipment booking app", points: [
        "Planning screens, data and user roles",
        "Equipment list with delegable search and filters",
        "Create, edit and cancel bookings",
        "Manager-only screen for stock and approvals",
        "Approval flow started from the app",
        "Shared theme and reusable components",
        "A Test Engine test for making a booking",
        "Release to TEST and a short demo"
      ] }
    ],
    result: {
      title: "Your booking app, from plan to release",
      text: "You leave with a finished booking app in a solution and the skills to build similar apps for your own team or clients.",
      items: [
        { icon: "📱", title: "Usable screens", text: "Responsive layouts with modern controls, galleries, forms and components that work on phone and desktop." },
        { icon: "🔎", title: "Reliable data", text: "Delegable searches plus saves through forms or Patch, with validation and clear error messages." },
        { icon: "🚀", title: "Tested releases", text: "Apps packaged in solutions, checked with Test Engine and moved to TEST through a pipeline." }
      ]
    },
    roadmapTopics: ["pp-canvas", "pp-overview", "pp-licensing", "pp-environments", "pp-solutions", "pp-security", "pp-testing", "pp-alm"], interviewTopics: ["power-apps", "alm-deployment", "dataverse-security", "power-automate"], certs: ["AB-410", "PL-900"]
  },
  {
    id: "power-apps-model-driven", track: "technical", title: "Model-Driven Apps & Dataverse Development", short: "Model-driven apps",
    icon: "🗂️", logo: "assets/img/logos/dataverse.png", kicker: "Dataverse apps",
    summary: "Design a Dataverse data model, turn it into a secure model-driven app with forms, process flows and Power Fx commands, then ship it in a managed solution.",
    duration: "24 hours", level: "Beginner → Intermediate", format: "Guided build labs", outcome: "A secure model-driven app",
    highlights: ["🗄️ Data model first", "🔐 Security roles built in", "📦 Solutions and pipelines"],
    overview: {
      title: "Start with the data, then shape the app around it",
      text: "Model-driven apps are only as good as the tables behind them, so the early modules focus on Dataverse modelling. Next you design the forms and views people use, add business rules and process flows that guide their work, then control access with security roles. Later modules cover Power Fx commands, a little JavaScript and solution-based releases, all brought together in a supplier onboarding project."
    },
    modules: [
      { title: "Dataverse and your environment", points: [
        "Dataverse under Power Apps and Dynamics 365",
        "Dataverse or SharePoint lists: how to choose",
        "Environment types and a free developer environment",
        "A DEV, TEST and PROD environment plan",
        "Licences and Dataverse storage capacity",
        "Tour of the Power Apps maker portal",
        "A publisher, prefix and first solution"
      ] },
      { title: "Tables, columns and keys", points: [
        "Standard, activity, virtual and elastic tables",
        "Creating a custom table and primary column",
        "Text, number, date and currency columns",
        "Choice, yes/no and multi-select choice columns",
        "Auto-number, file and image columns",
        "Alternate keys for imports and upserts",
        "Naming standards for tables and columns"
      ] },
      { title: "Relationships and calculated data", points: [
        "Lookup columns and the relationships behind them",
        "One-to-many and many-to-many relationships",
        "Cascade rules for assign, share and delete",
        "Mapping parent values into child records",
        "Formula columns written in Power Fx",
        "Calculated and rollup columns compared",
        "Importing sample data from Excel"
      ] },
      { title: "Forms, views and the app designer", points: [
        "How model-driven apps differ from canvas apps",
        "Building an app in the app designer",
        "Site map areas, groups and pages",
        "Main forms: tabs, sections and columns",
        "Quick create and quick view forms",
        "Subgrids for related records",
        "Public views, filters and sort order",
        "Power Apps grid control with inline editing"
      ] },
      { title: "Rules, processes and automation", points: [
        "Business rules to show, hide and require",
        "Default values, recommendations and errors",
        "Rule scope: one form, all forms or table",
        "Business process flow stages and steps",
        "Branching and role-based process flows",
        "Cloud flows with Dataverse triggers",
        "Trigger conditions to avoid extra runs",
        "Spotting classic workflows and replacing them"
      ] },
      { title: "Dashboards, charts and Copilot", points: [
        "System charts built on views",
        "System and personal dashboards",
        "Interactive dashboards with streams and tiles",
        "Power BI reports inside the app",
        "Modern advanced find and personal views",
        "Excel and Word templates",
        "Copilot in model-driven apps"
      ] },
      { title: "Business units, teams and roles", points: [
        "Business units and record ownership",
        "Privileges and access levels in a role",
        "Owner teams and Microsoft Entra group teams",
        "Sharing records and access teams",
        "Column security for sensitive fields",
        "Apps and forms assigned to security roles",
        "Testing access as a non-admin user"
      ] },
      { title: "Extending with Power Fx and code", points: [
        "Modern commands with Power Fx",
        "Custom pages inside a model-driven app",
        "Form scripts with the JavaScript Client API",
        "`formContext` in OnLoad, OnChange and OnSave",
        "Reading related data with `Xrm.WebApi`",
        "Adding code components to forms",
        "Choosing a plug-in, low-code plug-in or flow"
      ] },
      { title: "Solutions, governance and release", points: [
        "Managed versus unmanaged solutions",
        "Solution layers and the active layer",
        "Organising components into segmented solutions",
        "Environment variables and connection references",
        "Managed Environments and data policies (DLP)",
        "Auditing and change history",
        "Solution checker before each release",
        "Deploying with Power Platform pipelines",
        "Pre-release checklist and sign-off"
      ] },
      { title: "Capstone: supplier onboarding app", points: [
        "Requirements and a data model sketch",
        "Supplier, contact and document tables",
        "Forms, views and an onboarding dashboard",
        "Three-stage onboarding process flow",
        "Procurement and finance security roles",
        "A Power Fx command and a cloud flow",
        "Packaging and deploying the managed solution",
        "Demo and peer review of the build"
      ] }
    ],
    result: {
      title: "A model-driven app ready for real users",
      text: "You can model data in Dataverse, configure an app around it, secure it by role and move it between environments as a managed solution.",
      items: [
        { icon: "🧱", title: "Dataverse design", text: "Tables, columns, keys and relationships chosen for how the business really works." },
        { icon: "🧭", title: "Guided processes", text: "Forms, business rules and process flows that lead users through each step." },
        { icon: "🔐", title: "Role-based access", text: "Security roles, teams and column security, shipped in a managed solution through a pipeline." }
      ]
    },
    roadmapTopics: ["pp-model-driven", "pp-dataverse", "pp-security", "pp-solutions", "crm-configuration", "pp-alm", "pp-governance", "crm-javascript"], interviewTopics: ["power-apps", "dataverse-security", "dynamics-365-ce", "alm-deployment"], certs: ["AB-410", "PL-900", "AB-400"]
  },
  {
    id: "power-pages", track: "technical", title: "Power Pages Development", short: "Power Pages",
    icon: "🌐", logo: "assets/img/logos/power-pages.png", kicker: "External websites",
    summary: "Create a customer or partner website on Dataverse with Power Pages, covering layouts, forms, sign-in, table permissions, Liquid, JavaScript and deployment.",
    duration: "20 hours", level: "Beginner → Intermediate", format: "Project-based labs", outcome: "A secured customer site",
    highlights: ["🎨 Start without code", "🔐 Table permissions explained", "💻 Liquid and Web API"],
    overview: {
      title: "From a template to a secure site customers can use",
      text: "You begin in the design studio, building pages, lists and forms on Dataverse tables without code. Next you add sign-in, web roles and table permissions so each visitor sees only the right records. Later modules cover Liquid, JavaScript and the portal Web API before you test and deploy a customer support site through a pipeline."
    },
    modules: [
      { title: "Planning an external site", points: [
        "Power Pages in the Power Platform family",
        "How sites use Dataverse tables and security",
        "Customer, partner and supplier site examples",
        "Power Pages, canvas apps or SharePoint: choosing",
        "Licensing for anonymous and signed-in users",
        "A developer environment for practice"
      ] },
      { title: "Create your first site", points: [
        "Starting a site from a template",
        "Design studio workspaces and preview",
        "Copilot help for pages, text and forms",
        "Site visibility: private or public",
        "Site name, address and custom domain",
        "Enhanced data model and older standard sites",
        "The Power Pages Management app"
      ] },
      { title: "Designing and branding pages", points: [
        "Pages, subpages and the main menu",
        "Sections and multi-column layouts",
        "Text, media and button components",
        "Site header and footer",
        "Themes, colours and fonts",
        "Custom CSS for brand details",
        "Grouping content by visitor task",
        "Accessible and mobile-friendly pages"
      ] },
      { title: "Lists and forms on Dataverse", points: [
        "Preparing Dataverse tables for the site",
        "Lists that show Dataverse records",
        "Forms to create, edit or view records",
        "Multistep forms for longer journeys",
        "Validation, required fields and success messages",
        "File attachments on forms",
        "Search, filters and paging on lists",
        "CAPTCHA for anonymous submissions"
      ] },
      { title: "Sign-in, roles and permissions", points: [
        "How sign-in, roles and permissions work together",
        "Public pages versus signed-in areas",
        "Microsoft Entra External ID and other providers",
        "Registration, invitations and site contacts",
        "Web roles for groups of users",
        "Table permission scopes: global, account, contact, parent and self",
        "Page permissions for restricted pages",
        "Security scan and web application firewall",
        "Testing access as different users"
      ] },
      { title: "Liquid and web templates", points: [
        "Liquid objects, tags and filters",
        "Web templates and page templates",
        "Querying Dataverse with `fetchxml` in Liquid",
        "Content snippets for reusable text",
        "Showing content by web role",
        "Site settings that change behaviour"
      ] },
      { title: "JavaScript and the portal Web API", points: [
        "Adding JavaScript to pages and forms",
        "Client-side checks before a form submits",
        "Portal Web API for read and write",
        "Web API site settings and permissions",
        "Editing the site in VS Code with `pac pages`",
        "Single-page app (code) sites at a glance"
      ] },
      { title: "Go live and keep improving", points: [
        "Previewing on desktop and mobile",
        "Syncing changes and clearing the cache",
        "Site checker and page speed fixes",
        "Caching and content delivery network (CDN)",
        "Solutions on the enhanced data model",
        "Deploying with Power Platform pipelines",
        "Routine content and menu updates",
        "Adding a Copilot Studio agent to the site"
      ] },
      { title: "Capstone: customer support site", points: [
        "Planning audiences, pages and tables",
        "Branded home page, menu and footer",
        "Anonymous contact form with CAPTCHA",
        "Registration and sign-in for customers",
        "‘My requests’ list limited to the user",
        "Liquid summary and a Web API status update",
        "Security scan, site checker and fixes",
        "Deploy to TEST and present the site"
      ] }
    ],
    result: {
      title: "Launch a customer site and keep it healthy",
      text: "You can plan, build, secure and deploy a Power Pages site on Dataverse, then extend it with Liquid and JavaScript when the designer is not enough.",
      items: [
        { icon: "🎨", title: "Branded pages", text: "Layouts, menus, lists and forms on Dataverse, styled to match the organisation's brand." },
        { icon: "🔐", title: "Visitor access", text: "Sign-in, web roles and table permissions that show each visitor only their records." },
        { icon: "💻", title: "Custom code", text: "Liquid templates, JavaScript and portal Web API calls for behaviour the designer cannot build." }
      ]
    },
    roadmapTopics: ["pages-basics", "pages-security", "pages-develop", "pages-operate", "pp-dataverse", "pp-solutions", "pp-alm", "cp-studio-basics"], interviewTopics: ["power-pages", "dataverse-security", "javascript", "alm-deployment"], certs: ["PL-900"]
  },
  {
    id: "power-automate", track: "technical", title: "Power Automate Cloud Flows", short: "Power Automate",
    icon: "🔄", logo: "assets/img/logos/power-automate.png", kicker: "Process automation",
    summary: "Design cloud flows that route approvals, keep SharePoint and Dataverse data in sync, alert people in Teams and recover cleanly from errors.",
    duration: "25 hours", level: "Beginner → Intermediate", format: "Hands-on labs", outcome: "A deployed approval solution",
    highlights: ["🔗 SharePoint, Dataverse and Teams", "🧯 Error handling built in", "📦 Solution-based releases"],
    overview: {
      title: "Cloud flows that keep working long after go-live",
      text: "You start with triggers, actions and connectors, then add the variables, branches and expressions that real processes need. Labs connect SharePoint, Dataverse, Outlook and Teams, with approvals that escalate, flows called from Power Apps and AI Builder steps that read documents. You finish by adding error handling, packaging the flows in a solution and deploying them to a test environment."
    },
    modules: [
      { title: "Cloud flow foundations", points: [
        "Cloud, desktop and agent flows compared",
        "Automated, instant and scheduled triggers",
        "Actions, connectors and connections",
        "Standard versus premium connectors",
        "Licences: Microsoft 365, Premium and Process",
        "Building in a developer environment, not Default",
        "Building a first flow in the designer",
        "Drafting a flow with Copilot",
        "Testing and reading run history"
      ] },
      { title: "Variables, branches and loops", points: [
        "Variable actions: initialise, set, increment and append",
        "Condition and Switch for branching",
        "Parallel branches for independent steps",
        "Apply to each and Do until loops",
        "Concurrency control in loops",
        "Expressions with `concat`, `if` and `coalesce`",
        "Dates and time zones with `formatDateTime`",
        "Compose, Select and Filter array",
        "Parse JSON from a sample payload"
      ] },
      { title: "SharePoint, Excel and files", points: [
        "SharePoint triggers for new and changed items",
        "Get items with OData filter queries",
        "Choice, person and lookup columns",
        "Trigger conditions that skip unwanted runs",
        "Paging through lists over 5,000 items",
        "Library triggers, file content and folders",
        "Reading and updating Excel tables",
        "Copying list data into Dataverse"
      ] },
      { title: "Dataverse and Dynamics 365", points: [
        "Dataverse trigger: change type, scope and filters",
        "Select columns to avoid needless runs",
        "List rows with OData filters and FetchXML",
        "Adding, updating and relating rows",
        "Setting lookup and choice columns",
        "Run as: flow owner, row owner or modifying user",
        "Calling Custom APIs as unbound actions",
        "Preventing infinite update loops",
        "Replacing legacy classic workflows"
      ] },
      { title: "Approvals, Teams and email", points: [
        "Approval types and custom responses",
        "Sequential approvals up the management chain",
        "Timeouts, reminders and escalation rules",
        "Adaptive cards that wait for a reply",
        "Teams messages in chats and channels",
        "Outlook emails with HTML tables",
        "Shared mailbox triggers and attachments",
        "Approvals in the Teams Approvals app",
        "Writing decisions back to the record"
      ] },
      { title: "Flows behind apps and APIs", points: [
        "Power Apps V2 trigger and typed inputs",
        "Calling a flow from Power Fx with `Run()`",
        "Returning results to the app",
        "When a flow beats `Patch` in the app",
        "Child flows for shared logic",
        "HTTP requests to external REST APIs",
        "Webhook flows with the HTTP request trigger",
        "Custom connectors and when to build one"
      ] },
      { title: "AI actions and agent flows", points: [
        "AI Builder prompts with JSON output",
        "Grounding prompts on Dataverse data",
        "Extracting invoice data with document processing",
        "Classifying emails by urgency",
        "Human review for low-confidence results",
        "Testing prompts with sample data",
        "Agent flows as tools for Copilot Studio"
      ] },
      { title: "Error handling and flow health", points: [
        "Configure run after for failures and timeouts",
        "Try, Catch and Finally scopes",
        "Error details with `result()` and `workflow()`",
        "Failure alerts to a Teams channel",
        "Retry policies on connector actions",
        "Request limits and throttling",
        "Resubmitting runs and using flow checker",
        "Faster flows with fewer actions and loops"
      ] },
      { title: "Solutions, sharing and release", points: [
        "Solution-aware flows and publishers",
        "Connection references for each environment",
        "Environment variables for URLs and IDs",
        "Co-owners, run-only users and service accounts",
        "Manual export and import as managed",
        "Power Platform pipelines from DEV to PROD",
        "Turning flows on after deployment",
        "Documentation and handover notes"
      ] },
      { title: "Final project: purchase request automation", points: [
        "Mapping the process before building",
        "Request intake from a canvas app",
        "Manager approval with escalation after two days",
        "Dataverse updates and requester notifications",
        "Try/Catch scopes and failure alerts",
        "Solution with connection references and environment variables",
        "Deploying as managed to a test environment",
        "Demo, test evidence and handover"
      ] }
    ],
    result: {
      title: "What you can build when you finish",
      text: "You can turn a manual process into tested cloud flows, connect them to the systems your team already uses and move them safely between environments.",
      items: [
        { icon: "🧩", title: "Flow logic", text: "Use variables, expressions and parallel branches to handle real, messy data correctly." },
        { icon: "🔗", title: "Connected systems", text: "Sync SharePoint and Dataverse records, then reach people through Outlook, Teams and approvals." },
        { icon: "🚀", title: "Safe releases", text: "Ship flows in managed solutions, with error handling that keeps them running after go-live." }
      ]
    },
    roadmapTopics: ["pp-automate", "crm-automation", "pp-connectors", "pp-solutions", "pp-alm", "pp-operate", "aib-prompts", "cp-tools"], interviewTopics: ["power-automate", "alm-deployment", "power-apps", "integrations"], certs: ["AB-410", "PL-900"]
  },
  {
    id: "copilot-studio", track: "technical", title: "Microsoft Copilot Studio & AI Agents", short: "Copilot Studio",
    icon: "🤖", logo: "assets/img/logos/copilot.png", kicker: "Copilot and agents",
    summary: "Build Copilot Studio agents that answer from your content and act through flows, connectors and MCP, then publish them safely to Teams and Microsoft 365 Copilot.",
    duration: "26 hours", level: "Beginner → Advanced", format: "Build-along labs", outcome: "A deployed service desk agent",
    highlights: ["🧠 Generative orchestration", "🔌 Agent flows and MCP", "🛡️ Governance and ALM"],
    overview: {
      title: "From grounded answers to agents that act on your behalf",
      text: "You begin with how language models, grounding and generative orchestration work, then build a declarative agent in Microsoft 365 Copilot and a full agent in Copilot Studio. Labs add knowledge sources, topics, variables and tools such as agent flows, connectors and MCP servers, followed by autonomous triggers and multi-agent designs. The final modules cover publishing, security, evaluations, analytics and moving agents between environments inside solutions."
    },
    modules: [
      { title: "How AI agents work", points: [
        "Chat assistants versus agents that act",
        "Agent building blocks: instructions, knowledge, tools and triggers",
        "Good and poor use cases for agents",
        "How language models work and their limits",
        "Retrieval augmented generation (RAG) step by step",
        "Grounding answers with citations",
        "Agent Builder, Copilot Studio or Microsoft Foundry",
        "The agent lifecycle from idea to retirement",
        "Licences, Copilot Credits and pay-as-you-go"
      ] },
      { title: "Agent Builder and declarative agents", points: [
        "Declarative agents versus full Copilot Studio agents",
        "Creating an agent in Microsoft 365 Copilot",
        "Instructions with goal, context and expectations",
        "Starter prompts that show users what to ask",
        "Knowledge from SharePoint, files and the web",
        "Testing answers and tightening instructions",
        "Limits of Agent Builder agents",
        "Sharing the agent and controlling who uses it",
        "Copying a growing agent to Copilot Studio"
      ] },
      { title: "Copilot Studio agents and knowledge", points: [
        "Environments, maker roles and permissions",
        "Working in a solution from day one",
        "Describing an agent versus configuring it manually",
        "Instructions, model choice and response settings",
        "Knowledge sources: websites, SharePoint, files and Dataverse",
        "How generative orchestration chooses what to use",
        "General knowledge, web search and moderation settings",
        "Turning support articles into knowledge",
        "Test pane, activity map and transcripts"
      ] },
      { title: "Topics and conversation paths", points: [
        "When a topic beats a generative answer",
        "Topic descriptions versus trigger phrases",
        "Message, question and condition nodes",
        "Branching on user answers",
        "Redirecting to reusable topics",
        "System topics: fallback, escalate and on error",
        "Adaptive cards for richer replies",
        "Creating topics with Copilot from a description",
        "Organising, naming and disabling topics"
      ] },
      { title: "Slot filling, variables and Power Fx", points: [
        "Slot filling and answer validation",
        "Prebuilt entities for dates, numbers and emails",
        "Custom entities: closed lists and regex",
        "Topic, global and system variables",
        "Power Fx formulas in nodes",
        "Naming and scope rules that prevent bugs",
        "Topic inputs and outputs for orchestration",
        "Passing values between topics",
        "Keeping user context across the conversation"
      ] },
      { title: "Tools that let agents act", points: [
        "Tool descriptions that guide orchestration",
        "Agent flows built in Copilot Studio",
        "Connector tools for Outlook, SharePoint and Dataverse",
        "Prompt tools with inputs and JSON output",
        "REST API tools and custom connectors",
        "MCP servers, including the Dataverse MCP server",
        "Computer use for apps without APIs",
        "Confirmation steps before write actions",
        "End-user versus maker credentials on tools"
      ] },
      { title: "Autonomous and multi-agent designs", points: [
        "Event triggers that start autonomous agents",
        "User-started versus event-started work",
        "Guardrails for actions without a human",
        "Child agents for focused sub-tasks",
        "Connected agents: Copilot Studio, Foundry and A2A",
        "When to split one large agent",
        "Bot Framework skills and Microsoft 365 Agents SDK",
        "Hand-off to live agents in Dynamics 365",
        "Deep reasoning models for harder tasks"
      ] },
      { title: "Publishing, access and governance", points: [
        "Teams and Microsoft 365 Copilot channel",
        "Website embedding and the demo site",
        "Authentication with Microsoft Entra ID",
        "Sharing with editors, viewers and groups",
        "Admin approval before company-wide rollout",
        "Data policies for knowledge, connectors and channels",
        "Agent identities with Microsoft Entra Agent ID",
        "Sensitivity labels and Microsoft Purview",
        "Prompt injection defences and responsible AI"
      ] },
      { title: "Testing, analytics and ALM", points: [
        "Test sets and automated evaluations",
        "Regression checks after knowledge or model changes",
        "Analytics: sessions, resolution and satisfaction",
        "Copilot Credits used per agent",
        "Publishers, prefixes and solution layers",
        "Environment variables and connection references",
        "Moving managed solutions by export and import",
        "Power Platform pipelines from DEV to PROD",
        "Application Insights and an improvement loop"
      ] },
      { title: "Final project: service desk agent", points: [
        "Scope, users and success measures",
        "Solution, publisher and environment variables",
        "Instructions and a SharePoint knowledge base",
        "Ticket topics with entities and variables",
        "Agent flow that logs a Dataverse ticket",
        "Escalation to a person with full context",
        "Publishing to Teams and Microsoft 365 Copilot",
        "Evaluation run and analytics review",
        "Pipeline release to a test environment"
      ] }
    ],
    result: {
      title: "Ready to build and run agents at work",
      text: "You can plan an agent around a real business need, build it with knowledge and tools in Copilot Studio, then release it through solutions with security and analytics in place.",
      items: [
        { icon: "🧭", title: "Agent design", text: "Pick Agent Builder or Copilot Studio, then shape instructions, knowledge and topics for the job." },
        { icon: "🔧", title: "Real actions", text: "Connect agent flows, connectors and MCP servers, with confirmation before anything is changed." },
        { icon: "📊", title: "Safe operations", text: "Secure, evaluate and monitor agents, then move them between environments in solutions." }
      ]
    },
    roadmapTopics: ["cp-studio-basics", "cp-agent-builder", "cp-tools", "cp-prompting", "cp-multi-agent", "cp-security", "cp-testing", "cp-alm"], interviewTopics: ["copilot-studio-ai", "power-automate", "security-governance", "alm-deployment"], certs: ["AB-620", "AB-730"]
  },
  {
    id: "power-bi", track: "technical", title: "Power BI Development", short: "Power BI",
    icon: "📈", logo: "assets/img/logos/power-bi.png", kicker: "Data and reporting",
    summary: "Turn raw Excel, SharePoint and Dataverse data into clean models, accurate DAX measures and interactive reports you can publish and share securely.",
    duration: "22 hours", level: "Beginner → Intermediate", format: "Guided report labs", outcome: "A published sales report",
    highlights: ["⭐ Star schema modelling", "🧮 DAX you can explain", "🔐 Secure sharing and refresh"],
    overview: {
      title: "From messy source data to reports your team uses",
      text: "You start in Power BI Desktop with real business data, cleaning it in Power Query and building a star schema with a proper date table. Then you write DAX measures, design visuals that answer clear questions and add slicers, drill-through and bookmarks. The last modules cover publishing to the Power BI service, refresh, row-level security, Copilot, embedding and deployment pipelines before you build a complete sales report."
    },
    modules: [
      { title: "Power BI building blocks", points: [
        "Turning business questions into report needs",
        "Power BI Desktop, service and mobile",
        "Semantic models, reports and dashboards explained",
        "Where Power BI fits in Microsoft Fabric",
        "Licences: Free, Pro, Premium Per User and Fabric capacity",
        "Touring Report, Table and Model views",
        "Building a quick report from sample data"
      ] },
      { title: "Data sources and Power Query", points: [
        "Excel workbooks and CSV files as sources",
        "SharePoint lists, SQL databases and web sources",
        "Connecting to Dataverse and Dynamics 365",
        "Applied steps in the Power Query editor",
        "Column data types and naming",
        "Cleaning blanks, errors and duplicates",
        "Splitting, unpivoting and conditional columns",
        "Appending and merging queries",
        "Query folding and refresh speed"
      ] },
      { title: "Star schema modelling", points: [
        "Fact and dimension tables in practice",
        "Relationships, cardinality and filter direction",
        "Building and marking a date table",
        "Import, DirectQuery and Direct Lake modes",
        "Inactive relationships for role-playing dates",
        "Avoiding bidirectional and many-to-many traps",
        "Hiding keys and technical columns",
        "Display folders, names and descriptions"
      ] },
      { title: "Writing DAX measures", points: [
        "Measures versus calculated columns",
        "Aggregations with `SUM`, `COUNTROWS` and `DISTINCTCOUNT`",
        "`DIVIDE` for safe ratios",
        "Row context and filter context",
        "Changing filters with `CALCULATE`",
        "Time intelligence with `TOTALYTD` and `SAMEPERIODLASTYEAR`",
        "Readable DAX with `VAR` and `RETURN`",
        "`IF`, `SWITCH` and `RELATED` basics",
        "Testing measures in DAX query view"
      ] },
      { title: "Choosing and formatting visuals", points: [
        "Cards, tables and matrix visuals",
        "Bar, column and line charts",
        "Maps, scatter charts and KPI visuals",
        "When pie and donut charts mislead",
        "Conditional formatting and data bars",
        "Themes, colour and layout grids",
        "Tooltip pages for extra detail",
        "Accessibility: alt text, contrast and tab order",
        "Mobile layouts for phone users"
      ] },
      { title: "Letting users explore the data", points: [
        "Visual, page and report filters",
        "Slicers synced across pages",
        "Editing interactions between visuals",
        "Drill down through hierarchies",
        "Drill-through pages for record detail",
        "Bookmarks and buttons for navigation",
        "Field parameters for user-chosen measures",
        "Page navigators and a clear report flow"
      ] },
      { title: "Publishing, sharing and refresh", points: [
        "Publishing from Desktop to a workspace",
        "Workspace roles: Admin, Member, Contributor and Viewer",
        "Power BI apps for report consumers",
        "Dashboards with pinned tiles",
        "Scheduled refresh and the on-premises data gateway",
        "Row-level security roles and testing",
        "Subscriptions, alerts and Analyze in Excel",
        "Sensitivity labels and endorsed content"
      ] },
      { title: "Copilot, embedding and deployment", points: [
        "Copilot for summaries and report pages",
        "Preparing a model so Copilot answers well",
        "Embedding in Teams and SharePoint Online",
        "Reports inside model-driven apps",
        "Power BI project (PBIP) files in Git",
        "Deployment pipelines from development to production",
        "Parameters for switching data sources",
        "Performance analyzer and slow visuals",
        "Paginated reports for print-ready output"
      ] },
      { title: "Final project: sales performance report", points: [
        "Agreeing KPIs and questions with a stakeholder",
        "Shaping sales and target data",
        "Star schema with a marked date table",
        "Revenue, growth and win rate measures",
        "Overview page with drill-through detail",
        "Row-level security by region",
        "Publishing to a workspace and app",
        "Scheduled refresh and a stakeholder review"
      ] }
    ],
    result: {
      title: "Ready to take a report from data to users",
      text: "You can connect and shape data, model it well, write the measures a business asks for and publish a secure report that refreshes on its own.",
      items: [
        { icon: "🧹", title: "Clean data", text: "Load Excel, SharePoint and Dataverse data, then shape it with repeatable Power Query steps." },
        { icon: "🧮", title: "Sound models", text: "Build star schemas with a date table and DAX measures that return correct totals." },
        { icon: "📤", title: "Shared reports", text: "Publish to a workspace and app, set refresh and limit data with row-level security." }
      ]
    },
    roadmapTopics: ["bi-basics", "bi-model", "bi-embed"], interviewTopics: ["ssrs-ssis"], certs: ["PL-300", "PL-900"]
  },
  {
    id: "sharepoint", track: "technical", title: "SharePoint Development", short: "SharePoint",
    icon: "📁", logo: "assets/img/logos/sharepoint.png", kicker: "Intranets and documents",
    summary: "Build a team intranet in SharePoint: lists and libraries for your content, permissions for each audience, Power Platform automation and SPFx web parts.",
    duration: "22 hours", level: "Beginner → Intermediate", format: "Hands-on labs", outcome: "A working team intranet",
    highlights: ["🗂️ Lists, libraries and metadata", "🔐 Permissions and sharing", "🧩 Custom SPFx web parts"],
    overview: {
      title: "Turn an empty site into an intranet your team uses",
      text: "You start with SharePoint's place in Microsoft 365 and how to hold content in lists and libraries, then make that content easy to find and safe to share. Next you connect it to Power Automate, Power Apps and Dynamics 365 before writing your first SPFx web part. Every module ends with a lab on your own practice site, which grows into the team intranet you finish in the final project."
    },
    modules: [
      { title: "SharePoint in Microsoft 365", points: [
        "How SharePoint works with Teams and OneDrive",
        "Team sites versus communication sites",
        "Hub sites that connect related sites",
        "Sites, lists, libraries and pages explained",
        "Typical uses: intranet, project and department sites",
        "Site contents, settings and the recycle bin",
        "Creating a practice site from a template"
      ] },
      { title: "Lists for structured data", points: [
        "Lists versus spreadsheets: when to switch",
        "Items, columns and views in a list",
        "New lists from blank, templates or Excel",
        "Choice and Yes/No columns for fixed options",
        "Text, number, date and hyperlink columns",
        "Person columns and lookups to other lists",
        "Calculated columns and default values",
        "Adding and bulk-editing items in grid view",
        "Worked examples: assets, leave and issue tracking"
      ] },
      { title: "Document libraries and metadata", points: [
        "Setting up a library and uploading files",
        "Co-authoring, check-out and file previews",
        "Version history, restore and version limits",
        "Metadata columns instead of deep folders",
        "Content types and site columns for reuse",
        "Managed metadata and the term store",
        "Sharing links and file requests",
        "Moving file shares with the SharePoint Migration Tool"
      ] },
      { title: "Views and formatting", points: [
        "List, gallery, calendar and board layouts",
        "Choosing and ordering visible columns",
        "Sorting, filtering and grouping items",
        "Filters with `[Me]` and `[Today]`",
        "Saving personal and public views",
        "Column totals for counts and sums",
        "Conditional formatting rules without code",
        "Column and view formatting with JSON",
        "Indexed columns and the 5,000-item view threshold"
      ] },
      { title: "Forms, validation and rules", points: [
        "How new, edit and display forms differ",
        "Clearer column names and helper text",
        "Required columns and enforced unique values",
        "Column validation for dates and text",
        "List validation that compares two columns",
        "Custom error messages users understand",
        "Reordering and hiding fields on forms",
        "Conditional formulas to show or hide fields",
        "Rules that notify people about changes"
      ] },
      { title: "Permissions, sharing and governance", points: [
        "Permission levels from Full Control to Read",
        "Owners, Members and Visitors groups",
        "Microsoft 365 group membership on team sites",
        "Inheritance across sites, libraries, folders and items",
        "Breaking inheritance only when needed",
        "Testing a user's access with Check Permissions",
        "External sharing and guest access settings",
        "Sensitivity labels and retention labels",
        "Checking for oversharing before Copilot rollout"
      ] },
      { title: "Pages, news and intranet hubs", points: [
        "Modern pages with sections and web parts",
        "News posts and audience targeting",
        "Quick links, highlighted content and list web parts",
        "Site and hub navigation menus",
        "Themes, headers and footers for branding",
        "Page templates for consistent layouts",
        "SharePoint agents that answer from site content"
      ] },
      { title: "Power Platform and Dynamics 365", points: [
        "Cloud flows on new or changed items",
        "Approval flows for documents in Teams",
        "The Send an HTTP request to SharePoint action",
        "Canvas apps built on a SharePoint list",
        "Delegation limits with SharePoint data",
        "Custom list forms with Power Apps",
        "SharePoint or Dataverse: choosing the right store",
        "Server-based SharePoint integration for Dynamics 365",
        "Document locations on CRM records"
      ] },
      { title: "SPFx and developer tools", points: [
        "SPFx toolchain: Node.js, scaffolding and workbench",
        "React web parts with Fluent UI",
        "Property pane settings for page authors",
        "List data with PnPjs and the REST API",
        "Microsoft Graph calls with `MSGraphClientV3`",
        "Application Customizers and ListView Command Sets",
        "Deploying via the app catalog to sites and Teams",
        "Approving API access in the SharePoint admin center",
        "Site provisioning scripts with PnP PowerShell"
      ] },
      { title: "Capstone: a team intranet", points: [
        "Planning sites, navigation and audiences",
        "Building request and document lists",
        "Views, forms and validation for each list",
        "Permissions for owners, staff and guests",
        "An approval flow for new requests",
        "A custom SPFx web part on the home page",
        "Demo and handover checklist"
      ] }
    ],
    result: {
      title: "A SharePoint intranet you designed, secured and extended",
      text: "By the end you can plan a SharePoint site, organise its content, control who sees what and add automation or code where it helps.",
      items: [
        { icon: "🗂️", title: "Information design", text: "Sites, content types and metadata planned so people find what they need quickly." },
        { icon: "🔐", title: "Secure access", text: "Permissions, sharing settings and labels applied at the right level for each audience." },
        { icon: "⚙️", title: "Automation and code", text: "Flows, Power Apps forms and SPFx web parts that solve real business needs." }
      ]
    },
    roadmapTopics: ["sp-basics", "sp-spfx", "sp-govern", "sp-integrate", "pp-automate", "pp-canvas"], interviewTopics: ["sharepoint-spfx", "power-automate", "power-apps", "security-governance"], certs: ["AB-900", "PL-900"]
  },
  {
    id: "azure-sql", track: "technical", title: "Azure SQL", short: "Azure SQL",
    icon: "🗄️", logo: "assets/img/logos/azure.png", kicker: "Relational data on Azure",
    summary: "Design, query, secure and tune Azure SQL databases, then make them the data layer for Power Apps, Power Automate and Power BI solutions.",
    duration: "26 hours", level: "Beginner → Intermediate", format: "Hands-on labs", outcome: "A secured, tuned database",
    highlights: ["🧮 T-SQL from scratch", "🔐 Entra ID security", "🔗 Power Platform integration"],
    overview: {
      title: "Build, protect and tune the database behind your apps",
      text: "You begin by comparing Azure SQL Database, Managed Instance and SQL Server on Azure VMs, then create a database and write T-SQL against a realistic schema. Each later module adds a skill that live systems need: Microsoft Entra ID security, query tuning, purchasing models, scaling, backups and failover. You finish with a project that puts a canvas app, a cloud flow and a Power BI report on the same database."
    },
    modules: [
      { title: "The Azure SQL family", points: [
        "Relational databases as a managed service",
        "Azure SQL Database, Managed Instance and SQL VMs",
        "Single databases versus elastic pools",
        "Logical servers, regions and resource groups",
        "What changes from on-premises SQL Server",
        "Choosing an option for a business app",
        "Migration paths from existing SQL Server"
      ] },
      { title: "Your first cloud database", points: [
        "Free and low-cost options for practice",
        "Creating a database with sample data",
        "Portal query editor for quick checks",
        "Connecting with SSMS and VS Code",
        "Server firewall rules for client access",
        "Connection strings for applications",
        "Scripted setup with Azure CLI and Bicep"
      ] },
      { title: "T-SQL essentials", points: [
        "Table design and normalisation basics",
        "Data types, keys and constraints",
        "`SELECT` with filters, sorting and paging",
        "Joins across related tables",
        "Aggregates with `GROUP BY` and `HAVING`",
        "`INSERT`, `UPDATE`, `DELETE` and `MERGE`",
        "Views that hide complex joins"
      ] },
      { title: "T-SQL for application logic", points: [
        "Subqueries and common table expressions",
        "Window functions for rankings and running totals",
        "Stored procedures with parameters",
        "Transactions and `TRY...CATCH` error handling",
        "Scalar and table-valued functions",
        "JSON with `OPENJSON` and `FOR JSON`",
        "Temporal tables for row history",
        "Vector columns for AI similarity search"
      ] },
      { title: "Entra ID security and data protection", points: [
        "Microsoft Entra admin for the logical server",
        "Database users from Entra users and groups",
        "Microsoft Entra-only authentication",
        "Managed identities for passwordless app access",
        "Database roles and least privilege",
        "Private endpoints and public network access",
        "Row-level security and dynamic data masking",
        "TDE, Always Encrypted and customer-managed keys",
        "Auditing, ledger and Microsoft Defender for SQL"
      ] },
      { title: "Query performance tuning", points: [
        "Execution plans and the query optimiser",
        "Clustered, nonclustered and covering indexes",
        "Columnstore indexes for reporting queries",
        "Statistics and parameter-sensitive plans",
        "Query Store for regressed queries",
        "Automatic tuning and index recommendations",
        "Blocking, deadlocks and wait statistics",
        "DMVs and Azure Monitor metrics"
      ] },
      { title: "Purchasing models and scaling", points: [
        "vCore versus DTU purchasing models",
        "General Purpose, Business Critical and Hyperscale",
        "Serverless compute and auto-pause",
        "Sizing elastic pools and per-database limits",
        "Scaling compute up and down",
        "Read scale-out and Hyperscale replicas",
        "Reservations and Azure Hybrid Benefit",
        "Budgets and cost alerts"
      ] },
      { title: "High availability and recovery", points: [
        "Built-in availability and zone redundancy",
        "Automated backups and retention settings",
        "Point-in-time and deleted database restore",
        "Long-term retention for compliance",
        "Geo-restore and backup storage redundancy",
        "Active geo-replication versus failover groups",
        "Setting RPO and RTO targets",
        "BACPAC exports and database copies"
      ] },
      { title: "Power Platform and Power BI", points: [
        "SQL Server connector in canvas apps",
        "Delegation with SQL tables and views",
        "Entra ID connections for user-level security",
        "Flow triggers on new and changed rows",
        "Running stored procedures from flows",
        "Power BI: Import versus DirectQuery",
        "Dataverse virtual tables over SQL",
        "Mirroring Azure SQL into Microsoft Fabric",
        "VNet data gateway for private databases"
      ] },
      { title: "Capstone: order management database", points: [
        "Schema for customers, orders and products",
        "Stored procedures the app will call",
        "Entra ID users, roles and row-level security",
        "Query Store review of slow queries",
        "Backup policy and a failover group",
        "Canvas app and cloud flow on the data",
        "Power BI report for order trends",
        "Short review of cost and recovery choices"
      ] }
    ],
    result: {
      title: "Own the database layer of your solutions",
      text: "You can design and query an Azure SQL database, keep it secure, fast and recoverable, then connect it to Power Platform and Power BI.",
      items: [
        { icon: "🧮", title: "Query with T-SQL", text: "Create tables and write joins, views and stored procedures that apps and reports rely on." },
        { icon: "🔐", title: "Protect the data", text: "Use Entra ID, least privilege, backups and failover groups to keep business data safe." },
        { icon: "🔗", title: "Serve your apps", text: "Feed canvas apps, cloud flows and Power BI reports from one well-tuned database." }
      ]
    },
    roadmapTopics: ["az-data", "az-entra", "az-security", "az-network", "dv-integrate", "pp-canvas", "bi-basics", "az-billing"], interviewTopics: ["ssrs-ssis", "data-migration", "power-apps", "azure-app-registration"], certs: ["DP-900", "AZ-305"]
  },
  {
    id: "azure-functions", track: "technical", title: "Azure Functions", short: "Azure Functions",
    icon: "⚙️", logo: "assets/img/logos/azure.png", kicker: "Event-driven code",
    summary: "Write HTTP APIs, scheduled jobs and queue workers with Azure Functions, then secure, monitor and deploy them as integration code for Dynamics 365 and Power Platform.",
    duration: "26 hours", level: "Beginner → Intermediate", format: "Code-along labs", outcome: "A deployed Dataverse sync service",
    highlights: ["⚡ Triggers and bindings", "🔐 Managed identity first", "🔗 Dataverse integration labs"],
    overview: {
      title: "Write small pieces of cloud code that react to events",
      text: "You start with serverless basics and a local setup in VS Code, then build HTTP APIs, scheduled jobs and queue workers in C# with the isolated worker model. Later modules add bindings, Durable Functions, managed identities, Application Insights and pipeline deployment. The examples come from real Dynamics 365 work: Dataverse webhooks, Service Bus messages and record updates made with a managed identity."
    },
    modules: [
      { title: "Serverless foundations", points: [
        "What serverless changes for your code",
        "Function apps, functions and the host",
        "Event-driven design in business systems",
        "Functions, Logic Apps or Power Automate",
        "Hosting plans, including Flex Consumption",
        "Cold starts, timeouts and scale limits",
        "How executions and memory are billed"
      ] },
      { title: "Local setup and first deploy", points: [
        "VS Code, Core Tools and Azurite",
        "C# isolated worker model project layout",
        "Anatomy of a function: trigger, inputs and outputs",
        "`host.json` and `local.settings.json`",
        "Running and debugging on your machine",
        "Function app resources in the Azure portal",
        "Publishing your first function to Azure",
        "Moving in-process apps to the isolated model"
      ] },
      { title: "Build HTTP APIs", points: [
        "Reading requests and shaping responses",
        "Routes, methods and query strings",
        "Validating JSON request bodies",
        "Status codes and consistent error messages",
        "`AuthorizationLevel` and function keys",
        "CORS for browser and app clients",
        "OpenAPI definitions for connectors"
      ] },
      { title: "Timers, queues and events", points: [
        "Timer triggers with NCRONTAB schedules",
        "Queue Storage triggers for background work",
        "Blob triggers through Event Grid",
        "Service Bus queues, topics and sessions",
        "Event Grid triggers for Azure events",
        "Retries, poison messages and dead-lettering",
        "Idempotent handlers for repeat deliveries"
      ] },
      { title: "Bindings and data services", points: [
        "How bindings read and write data",
        "Binding expressions for dynamic names",
        "Blob, Queue and Table Storage bindings",
        "Reading and writing Azure SQL with bindings",
        "Cosmos DB bindings for JSON documents",
        "Several outputs from one function",
        "Identity-based connections instead of keys"
      ] },
      { title: "Durable Functions workflows", points: [
        "Orchestrator, activity and entity functions",
        "Function chaining for step-by-step work",
        "Fan-out and fan-in for parallel jobs",
        "Async HTTP APIs with status endpoints",
        "Human approval with timers and external events",
        "Deterministic code and replay rules",
        "Managing and monitoring orchestration instances"
      ] },
      { title: "Security and configuration", points: [
        "App settings for each environment",
        "Key Vault references for secrets",
        "System and user-assigned managed identities",
        "Built-in authentication with Microsoft Entra ID",
        "Azure RBAC and least privilege",
        "VNet integration and private endpoints",
        "API Management in front of functions"
      ] },
      { title: "Connect Dynamics 365 and Power Platform", points: [
        "Calling Dataverse with a managed identity",
        "Application users and least-privilege roles",
        "Dataverse webhooks to an HTTP function",
        "Service Bus service endpoints from Dataverse",
        "Custom connectors for apps and flows",
        "Calling functions from Power Automate",
        "Hosting an MCP server for Copilot Studio",
        "Function or plug-in: choosing the right place"
      ] },
      { title: "Testing, telemetry and CI/CD", points: [
        "Application Insights logs and traces",
        "KQL queries for failed executions",
        "Alerts on errors and slow responses",
        "Unit tests for function logic",
        "Bicep templates for the function app",
        "CI/CD with GitHub Actions or Azure Pipelines",
        "Deployment slots on Premium and Dedicated plans",
        "Production readiness checklist"
      ] },
      { title: "Capstone: Dataverse sync service", points: [
        "Webhook receiver for Dataverse order events",
        "Service Bus queue for reliable hand-off",
        "Durable orchestration calling an external API",
        "Managed identity and Key Vault throughout",
        "Writing results back to Dataverse",
        "Dashboards and alerts in Application Insights",
        "Pipeline deployment to a test environment",
        "Demo and design review"
      ] }
    ],
    result: {
      title: "Ship serverless code that runs reliably in production",
      text: "You can build, secure and operate Azure Functions that link Dynamics 365 and Power Platform to Service Bus, storage and external APIs.",
      items: [
        { icon: "⚡", title: "Build functions", text: "Write HTTP, timer and queue functions with bindings, retries and clear error responses." },
        { icon: "🔐", title: "Secure access", text: "Replace stored secrets with managed identities, Key Vault references and Entra ID sign-in." },
        { icon: "🚀", title: "Run in production", text: "Deploy through pipelines, watch Application Insights and fix failures using real telemetry." }
      ]
    },
    roadmapTopics: ["az-functions", "az-integration", "crm-integration", "az-entra", "az-keyvault", "pp-connectors", "az-monitor", "az-devops"], interviewTopics: ["integrations", "azure-app-registration", "csharp-dotnet", "alm-deployment"], certs: ["AI-200", "AB-400"]
  },
  {
    id: "azure-logic-apps", track: "technical", title: "Azure Logic Apps", short: "Logic Apps",
    icon: "🔗", logo: "assets/img/logos/azure.png", kicker: "Low-code integration",
    summary: "Design Logic Apps workflows that connect Dynamics 365, ERP systems and Microsoft 365, with approvals, data mapping, error handling and pipeline deployment.",
    duration: "25 hours", level: "Beginner → Intermediate", format: "Guided workflow labs", outcome: "A deployed CRM-to-ERP workflow",
    highlights: ["🧩 Consumption and Standard", "✅ Approvals and notifications", "🛡️ Production error handling"],
    overview: {
      title: "Connect business systems with workflows your team can support",
      text: "You learn when to choose Logic Apps over Power Automate or Azure Functions, then build Consumption and Standard workflows in the designer and in VS Code. Modules cover connectors, expressions, approvals, data mapping, retries and run monitoring, with Dataverse, Service Bus and Microsoft 365 as the main examples. You finish by deploying a CRM-to-ERP workflow through a pipeline and tracking its runs."
    },
    modules: [
      { title: "Logic Apps foundations", points: [
        "Azure Integration Services at a glance",
        "Logic Apps, Power Automate or Functions",
        "Consumption versus Standard hosting",
        "Stateful and stateless workflows",
        "How each option is billed",
        "Typical CRM and ERP integration scenarios"
      ] },
      { title: "Your first workflow", points: [
        "Consumption logic app setup in the portal",
        "Designer tour: triggers, actions and outputs",
        "Recurrence and HTTP request triggers",
        "Polling versus push triggers",
        "Passing outputs with dynamic content",
        "Code view and the JSON definition",
        "Test runs with sample payloads",
        "Run history and trigger history"
      ] },
      { title: "Working with connectors", points: [
        "Built-in versus managed connectors",
        "API connections and how they sign in",
        "Outlook, Teams and SharePoint connectors",
        "Dataverse row events and record updates",
        "Service Bus and Event Grid triggers",
        "SQL and Blob Storage operations",
        "On-premises data gateway for SAP and local SQL",
        "HTTP action and custom connectors"
      ] },
      { title: "Branching, loops and expressions", points: [
        "Conditions and switch cases",
        "For each loops and concurrency settings",
        "Until loops and parallel branches",
        "Variables for counters and arrays",
        "Expressions for strings, dates and nulls",
        "Scopes to group related steps",
        "Terminate with a clear run status"
      ] },
      { title: "Approvals and notifications", points: [
        "Approval emails with Outlook",
        "Teams adaptive cards that wait for answers",
        "Timeouts, reminders and escalation",
        "Message templates with dynamic content",
        "Writing decisions back to the source system",
        "Avoiding noisy, repeated alerts"
      ] },
      { title: "Shape and transform data", points: [
        "Parse JSON with a schema",
        "Compose, Select and Filter array",
        "CSV and HTML tables from arrays",
        "Pagination and large result sets",
        "Liquid templates for JSON and XML",
        "XSLT maps, schemas and integration accounts",
        "B2B messages: AS2, X12 and EDIFACT",
        "Inline JavaScript for small gaps"
      ] },
      { title: "Reliable error handling", points: [
        "Retry policies and when to change them",
        "Run after settings for failures and timeouts",
        "Try, catch and finally with scopes",
        "Reading failed actions with `result()`",
        "Idempotent updates for repeated messages",
        "Resubmitting failed runs safely",
        "Service Bus queues and dead-letter review"
      ] },
      { title: "Logic Apps Standard in depth", points: [
        "Single-tenant runtime and hosting options",
        "Building workflows locally in VS Code",
        "Built-in connectors that run in-process",
        "Many workflows in one logic app",
        "VNet integration and private endpoints",
        "Parameters and app settings per environment",
        "Agent workflows that call AI models"
      ] },
      { title: "Secure, monitor and deploy", points: [
        "Managed identities for connectors and HTTP",
        "Entra ID authorisation on request triggers",
        "Secure inputs and outputs in run history",
        "Key Vault for secrets and certificates",
        "Log Analytics, alerts and tracked properties",
        "Application Insights for Standard workflows",
        "Bicep templates with environment parameters",
        "CI/CD with GitHub Actions or Azure DevOps"
      ] },
      { title: "Capstone: CRM to ERP sync", points: [
        "Dataverse order events through Service Bus",
        "Mapping the payload to an ERP API",
        "Approval step for high-value orders",
        "Teams and email status updates",
        "Scopes, retries and dead-letter handling",
        "Pipeline deployment to a test environment",
        "Run monitoring and a short design review"
      ] }
    ],
    result: {
      title: "Build integrations that people can follow and support",
      text: "You can design, secure and deploy Logic Apps workflows that move data reliably between Dynamics 365, ERP systems and Microsoft 365.",
      items: [
        { icon: "🔗", title: "Connect systems", text: "Use connectors, HTTP calls and Service Bus to link CRM, ERP and Microsoft 365." },
        { icon: "🛡️", title: "Handle failures", text: "Add retries, scopes and dead-letter checks so failed runs are visible and recoverable." },
        { icon: "🚀", title: "Deploy and monitor", text: "Ship workflows with Bicep and pipelines, then track runs with Log Analytics alerts." }
      ]
    },
    roadmapTopics: ["az-integration", "crm-integration", "pp-connectors", "pp-automate", "az-entra", "az-keyvault", "az-monitor", "az-devops"], interviewTopics: ["integrations", "power-automate", "sap-integration", "azure-app-registration"], certs: ["AI-200", "AZ-305"]
  },
  {
    id: "data-analytics", track: "technical", title: "Data Analytics", short: "Data Analytics",
    icon: "📊", kicker: "Data and reporting",
    summary: "Go from spreadsheets to dashboards: clean data in Excel, query it with SQL, explore it in Python and present it in Power BI with DAX measures.",
    duration: "30 hours", level: "Beginner → Advanced", format: "Project-based labs", outcome: "A published Power BI dashboard",
    highlights: ["📊 Excel to Power BI", "🧮 SQL and DAX", "🐍 Python for analysis"],
    overview: {
      title: "Four tools that turn raw data into clear decisions",
      text: "Excel comes first with formulas, PivotTables and Power Query, followed by SQL Server for table design and queries that answer business questions. Python with pandas then adds repeatable cleaning and charts before Power BI brings it together with a star schema, DAX measures and row-level security. The capstone takes one raw dataset through every tool to a published dashboard."
    },
    modules: [
      { title: "Excel formulas and clean data", points: [
        "Workbook layout, shortcuts and number formats",
        "Data types, entry rules and dropdowns",
        "Tidying text with `TRIM`, `PROPER`, `TEXTSPLIT`",
        "Date maths with `EOMONTH` and `NETWORKDAYS`",
        "Logic with `IF`, `IFS`, `AND`, `OR`",
        "Conditional totals with `SUMIFS` and `COUNTIFS`",
        "Lookups with `XLOOKUP` and `INDEX`/`MATCH`",
        "`IFERROR` and `IFNA` for clean results",
        "Dynamic arrays: `FILTER`, `SORT`, `UNIQUE`"
      ] },
      { title: "Excel analysis and dashboards", points: [
        "Repeatable imports with Power Query",
        "Excel tables, named ranges and structured references",
        "Removing duplicates without losing data",
        "Multi-level sorts and Advanced Filter criteria",
        "Conditional formatting to flag exceptions",
        "Goal Seek, scenarios and what-if data tables",
        "PivotTables and PivotCharts for quick summaries",
        "A one-page dashboard with slicers and sparklines",
        "Sheet protection and print-ready layouts"
      ] },
      { title: "SQL queries for analysis", points: [
        "How relational databases organise data",
        "Setting up SQL Server Developer edition and SSMS",
        "`SELECT` basics: `DISTINCT`, `TOP`, aliases, sorting",
        "Row filters: `BETWEEN`, `IN`, `LIKE`, `NULL` checks",
        "`CASE`, string and date functions",
        "Summaries with `GROUP BY` and `HAVING`",
        "Inner, outer, self and cross joins",
        "Nested queries, including correlated ones",
        "Turning business questions into queries"
      ] },
      { title: "Database design and advanced SQL", points: [
        "Normalising tables and drawing ER diagrams",
        "Data types, keys and constraints",
        "Building a database with schemas and tables",
        "Import and Export Wizard for CSV and Excel",
        "Inserts, updates, deletes and `MERGE` upserts",
        "CTEs and window functions like `RANK`",
        "Views, stored procedures and user-defined functions",
        "Faster queries with indexes and execution plans",
        "Backups, restores and role-based access"
      ] },
      { title: "Python basics for analysts", points: [
        "Setting up Python, VS Code and notebooks",
        "Values, variables and basic operations",
        "String handling and f-strings",
        "Built-in collections and when to use each",
        "Branching and looping over rows of data",
        "Writing reusable functions",
        "Catching errors with `try` and `except`",
        "Opening, reading and saving files",
        "Practice: totals from a sales CSV file"
      ] },
      { title: "NumPy, pandas and Python charts", points: [
        "Series and DataFrames from CSV, Excel and JSON",
        "NumPy arrays, slicing and vectorised maths",
        "Cleaning types, text and missing values",
        "Combining tables with `merge` and `concat`",
        "Row selection, ordering and `groupby` totals",
        "Time series: parsing dates and resampling",
        "Plotting trends and comparisons with Matplotlib",
        "Labels, styles and Seaborn distribution plots",
        "EDA walkthrough on a sample sales dataset"
      ] },
      { title: "Your first Power BI report", points: [
        "Power BI Desktop, the service and licences",
        "Desktop views, including the DAX query view",
        "Getting data from files and SQL Server",
        "Applied steps in the Power Query Editor",
        "Card, bar, line and matrix visuals",
        "Linking tables in model view",
        "Calculated columns versus measures",
        "Starter DAX: `SUM`, `COUNTROWS`, `AVERAGE`, `DIVIDE`",
        "A first dashboard with KPIs, slicers and filters"
      ] },
      { title: "Data modelling and DAX in depth", points: [
        "Custom M code, functions and parameters",
        "Facts, dimensions and star versus snowflake",
        "Cardinality, filter direction and inactive relationships",
        "Crossing tables with `RELATED` and `RELATEDTABLE`",
        "Filter context, `CALCULATE` and `FILTER`",
        "Removing filters with `ALL` and `ALLEXCEPT`",
        "Leaderboards with `RANKX` and `TOPN`",
        "Date table plus YTD, QTD and MTD measures",
        "Swappable measures with field parameters"
      ] },
      { title: "Report design, security and sharing", points: [
        "Page layout, colour and visual hierarchy",
        "Conditional formatting by rules and field values",
        "Drill-through pages and report tooltips",
        "Visual interactions, bookmarks and buttons",
        "Performance Analyzer for slow visuals",
        "Publishing to workspaces and Power BI apps",
        "Refresh schedules and on-premises gateways",
        "Row-level security roles and testing",
        "Copilot in Power BI and where Fabric fits"
      ] },
      { title: "Capstone: raw data to dashboard", points: [
        "Choosing a business question and dataset",
        "First clean-up in Excel and Power Query",
        "Designing tables and queries in SQL Server",
        "Exploring patterns in a Python notebook",
        "Star schema and DAX measures in Power BI",
        "Securing, publishing and scheduling refresh",
        "Presenting findings and recommendations"
      ] }
    ],
    result: {
      title: "An analysis workflow you can repeat on any dataset",
      text: "At the end you can take messy data, clean and model it, find what matters and share a dashboard people can trust.",
      items: [
        { icon: "🧹", title: "Prepare", text: "Turn messy exports into tidy tables with Power Query, SQL and pandas." },
        { icon: "🔎", title: "Analyse", text: "Answer business questions with SQL joins, PivotTables, pandas groupings and DAX measures." },
        { icon: "📊", title: "Present", text: "Publish secure Power BI reports with clear visuals, navigation and scheduled refresh." }
      ]
    },
    roadmapTopics: ["bi-basics", "bi-model", "bi-embed", "az-data"], interviewTopics: ["ssrs-ssis"], certs: ["PL-300", "DP-900"]
  },
  {
    id: "python", track: "technical", title: "Python Programming", short: "Python",
    icon: "🐍", kicker: "Coding and automation",
    summary: "Learn Python from your first line of code to useful scripts that tidy files, build reports and call REST APIs such as the Dataverse Web API.",
    duration: "26 hours", level: "Beginner → Intermediate", format: "Code-along labs", outcome: "A working data import tool",
    highlights: ["🐍 Python from zero", "🤖 Automate real tasks", "🔗 Dataverse Web API"],
    overview: {
      title: "Write clear Python first, then put it to work",
      text: "The first half builds the core language step by step: types, decisions, loops, collections, functions, files and classes, with small exercises after each topic. The second half applies it to work you would actually do: automating files and Excel reports, calling REST APIs and working with Dataverse rows through an app registration. You finish by building and testing a data import tool from start to finish."
    },
    modules: [
      { title: "Getting started with Python", points: [
        "Installing Python and VS Code",
        "Running scripts from the terminal",
        "Trying ideas in the interactive shell",
        "Variables and dynamic typing",
        "Numbers, strings and type conversion",
        "Arithmetic operators and expressions",
        "`print`, `input` and f-strings",
        "Comments, naming and PEP 8 style"
      ] },
      { title: "Decisions and loops", points: [
        "`if`, `elif` and `else` branches",
        "Comparison and logical operators",
        "`for` loops with `range` and `enumerate`",
        "`while` loops, `break` and `continue`",
        "Pattern matching with `match` and `case`",
        "Breaking problems into small steps",
        "Practice: a number-guessing game"
      ] },
      { title: "Working with collections", points: [
        "Lists: indexing, slicing and methods",
        "Tuples and unpacking",
        "Dictionaries for named data",
        "Sets for unique values",
        "List and dictionary comprehensions",
        "String methods: `split`, `join`, `strip`, `replace`",
        "Sorting with `sorted` and a `key` function"
      ] },
      { title: "Functions, modules and packages", points: [
        "Defining functions that return values",
        "Positional, keyword and default arguments",
        "Variable scope and avoiding globals",
        "Type hints and docstrings",
        "Splitting code into your own modules",
        "Standard library tools: `datetime`, `math`, `random`",
        "Virtual environments and installing packages with `pip`"
      ] },
      { title: "Files, errors and logging", points: [
        "Reading and writing text files with `with`",
        "Paths and folders with `pathlib`",
        "CSV files with the `csv` module",
        "JSON for settings and data exchange",
        "Handling exceptions with `try`, `except`, `finally`",
        "Raising errors with helpful messages",
        "Logging to a file instead of `print`"
      ] },
      { title: "Classes and code quality", points: [
        "Classes, objects and `__init__`",
        "Methods, attributes and inheritance",
        "`@dataclass` for simple records",
        "Debugging with breakpoints in VS Code",
        "Unit tests with `pytest`",
        "Linting and formatting with Ruff",
        "Version control with Git and GitHub",
        "Reviewing GitHub Copilot suggestions with care"
      ] },
      { title: "Automating everyday tasks", points: [
        "Renaming and sorting files in bulk",
        "Archiving old files with `shutil`",
        "Reading and writing Excel with `openpyxl`",
        "Merging monthly reports with pandas",
        "Command-line options with `argparse`",
        "Settings and secrets in environment variables",
        "Scheduling with Task Scheduler or cron"
      ] },
      { title: "Working with REST APIs", points: [
        "HTTP methods, status codes and headers",
        "GET and POST requests with `requests`",
        "Query parameters and JSON responses",
        "Paging through large result sets",
        "API keys, bearer tokens and OAuth 2.0",
        "Timeouts, retries and 429 throttling",
        "Testing calls first in Postman or Bruno"
      ] },
      { title: "Dataverse Web API from Python", points: [
        "A free developer environment for practice",
        "App registration in Microsoft Entra ID",
        "Application user with a least-privilege role",
        "Access tokens with MSAL client credentials",
        "Queries with `$select`, `$filter` and `$expand`",
        "Creating and updating rows with `POST` and `PATCH`",
        "Upserts using alternate keys",
        "Following `@odata.nextLink` across pages",
        "Service protection limits and `Retry-After`"
      ] },
      { title: "Final project: a data import tool", points: [
        "Planning the script and test data",
        "Reading rows from an Excel file",
        "Validating and cleaning each row",
        "Upserting records through the Dataverse Web API",
        "Logging results and a bad-rows report",
        "Unit tests for the cleaning rules",
        "Scheduling the job and writing a README",
        "Presenting your code in a short review"
      ] }
    ],
    result: {
      title: "Python skills that save time at work",
      text: "By the end you can write readable, tested Python, automate repetitive tasks and connect securely to business systems such as Dataverse through REST APIs.",
      items: [
        { icon: "🧠", title: "Core Python", text: "Variables, loops, collections, functions and classes used to solve problems step by step." },
        { icon: "⚙️", title: "Automation", text: "Scripts that rename files, merge reports and run on a schedule without supervision." },
        { icon: "🔗", title: "API integration", text: "Authenticated REST calls, including reading and writing Dataverse rows with an app registration." }
      ]
    },
    roadmapTopics: ["crm-webapi", "az-entra", "pp-extend-dataverse", "dv-performance"], interviewTopics: ["azure-app-registration", "integrations", "data-migration"], certs: []
  },
  {
    id: "wordpress", track: "technical", title: "WordPress Website Design, Development & Hosting", short: "WordPress",
    icon: "🌐", kicker: "Web design & hosting",
    summary: "Build a mobile-friendly WordPress site for a real business with block themes, the right plugins, security and backups, then put it live on your own domain.",
    duration: "20 hours", level: "Beginner → Intermediate", format: "Project-based labs", outcome: "A client-ready WordPress site",
    highlights: ["🧱 Modern block themes", "🔒 Secure and fast", "🌍 Live on your domain"],
    overview: {
      title: "From a one-page brief to a live website",
      text: "You work on one website from the first lesson to the last. You plan the pages, style a block theme in the Site Editor and add content, forms and SEO before you secure, speed up and back up the site. By the end the site runs on a real domain with HTTPS and you can repeat the process for clients or your own projects."
    },
    modules: [
      { title: "How WordPress works", points: [
        "What people build with WordPress",
        "WordPress.org versus WordPress.com",
        "Core, themes, plugins and the database",
        "Block themes versus classic themes",
        "Domains, DNS and hosting in plain terms",
        "Sitemaps and page hierarchy",
        "Writing a one-page website brief"
      ] },
      { title: "Install and configure WordPress", points: [
        "Practice sites in WordPress Playground",
        "Local install or one-click host install",
        "Dashboard, admin toolbar and Screen Options",
        "Site title, tagline and site icon",
        "Permalinks, time zone and reading settings",
        "User roles and a safe admin account",
        "Discussion settings and comment spam"
      ] },
      { title: "Design with the Site Editor", points: [
        "Choosing a block theme for the brief",
        "Styles: colours, fonts and spacing",
        "Templates and template parts",
        "Building the header and footer",
        "Menus with the Navigation block",
        "Group, Row, Stack and Grid layouts",
        "Classic themes and the Customizer"
      ] },
      { title: "Content with the block editor", points: [
        "Pages versus posts, categories and tags",
        "Blocks, List View and the block inserter",
        "Images, alt text and the Media Library",
        "Embedding video, maps and social posts",
        "Patterns and synced patterns for reuse",
        "Blog listings with the Query Loop block",
        "Drafts, revisions and scheduled posts",
        "AI-assisted drafts you review and edit"
      ] },
      { title: "Pages that work on every screen", points: [
        "Homepage sections and calls to action",
        "About, Services and Contact pages",
        "Privacy policy and cookie consent",
        "A helpful custom 404 page",
        "Previewing desktop, tablet and mobile",
        "Fluid type, spacing and mobile menus",
        "Colour contrast and heading order",
        "Keyboard access and clear link text"
      ] },
      { title: "Plugins for real features", points: [
        "Vetting a plugin before you install it",
        "Installing, updating and removing plugins",
        "Contact forms with spam protection",
        "SMTP so form emails get delivered",
        "SEO titles, meta descriptions and XML sitemaps",
        "Analytics and Google Search Console",
        "When WooCommerce or a page builder fits"
      ] },
      { title: "Custom CSS and light code", points: [
        "Additional CSS for small style fixes",
        "`theme.json` settings and styles",
        "Saving changes with Create Block Theme",
        "Child themes for classic themes",
        "Actions and filters: how hooks work",
        "Safe snippets instead of editing core files",
        "Custom post types for structured content"
      ] },
      { title: "Security, backups and speed", points: [
        "HTTPS and SSL certificates",
        "Strong logins and two-factor authentication",
        "Firewall and login protection plugins",
        "Scheduled off-site backups and test restores",
        "Caching, CDN and image compression",
        "Modern image formats: WebP and AVIF",
        "Core Web Vitals and PageSpeed Insights",
        "Site Health and a safe update routine"
      ] },
      { title: "Hosting, domains and going live", points: [
        "Shared, managed WordPress, VPS and cloud hosting",
        "What to check in a hosting plan",
        "Registering a domain and pointing DNS",
        "Nameservers, A and CNAME records",
        "Staging sites and moving to live",
        "Search engine visibility and redirects",
        "Pre-launch checklist and final backup",
        "Uptime monitoring and a maintenance plan"
      ] },
      { title: "Capstone: a live business website", points: [
        "Brief, sitemap and content plan",
        "Block theme styled to a brand",
        "Core pages, blog and navigation",
        "Contact form, SEO and analytics",
        "Mobile, speed and accessibility checks",
        "Launch on your domain with HTTPS",
        "Handover guide and maintenance checklist"
      ] }
    ],
    result: {
      title: "Ready to build and run WordPress sites",
      text: "You can turn a brief into a secure, fast WordPress site, put it live on a domain and keep it healthy after launch.",
      items: [
        { icon: "🎨", title: "Branded design", text: "Style a block theme with your colours, fonts, header, footer and page layouts." },
        { icon: "🧩", title: "Working features", text: "Add forms, SEO, analytics and small CSS or code changes without breaking the site." },
        { icon: "🚀", title: "Safe launches", text: "Move a site to live hosting with HTTPS, backups and a clear update routine." }
      ]
    },
    roadmapTopics: [], interviewTopics: [], certs: []
  },

  /* ======================================================= PROFESSIONAL DEVELOPMENT */
  {
    id: "linkedin-profile", track: "professional", title: "LinkedIn Profile Optimization", short: "LinkedIn profile",
    icon: "🔗", logo: "assets/img/logos/linkedin.png", kicker: "LinkedIn and networking",
    summary: "Rebuild your LinkedIn profile around one target role, with the keywords, proof of work and network that help Dynamics 365 and Power Platform recruiters find you.",
    duration: "14 hours", level: "Beginner → Intermediate", format: "Hands-on profile labs", outcome: "A profile recruiters can find",
    highlights: ["🔎 Keywords recruiters search", "✍️ Every section rewritten", "🤝 Targeted networking"],
    overview: {
      title: "Get found by the right people on LinkedIn",
      text: "You start by choosing one target role and collecting the keywords employers use for it, then rewrite each part of your profile from the headline to your certifications. Next you learn to post, network and search for jobs with a clear aim. Examples come from Dynamics 365, Power Platform and Azure roles, but the method works in any field."
    },
    modules: [
      { title: "Goal, audience and keywords", points: [
        "Choosing one target role and market",
        "Developer, consultant or architect positioning",
        "Recruiter searches, filters and shortlists",
        "What a complete profile includes",
        "Collecting keywords from ten job ads",
        "Current names: Copilot Studio, Microsoft Entra ID",
        "A one-line value statement",
        "Consistent brand across profile, resume and GitHub",
        "Baseline: profile views and search appearances"
      ] },
      { title: "The top of your profile", points: [
        "Profile photo: light, framing and background",
        "A banner image that shows your focus",
        "Headline pattern: role, stack and proof",
        "Headlines for Dynamics 365 and Power Platform roles",
        "Custom public profile URL",
        "Name pronunciation, pronouns and contact info",
        "Profile verification options",
        "Public profile and visibility settings"
      ] },
      { title: "An About section with proof", points: [
        "Opening lines that make people read on",
        "Structure: who you help and how",
        "Short proof points from real projects",
        "Describing client work under NDA",
        "Choosing your five top skills",
        "Featured: demos, repos and articles",
        "A clear call to action",
        "Editing AI-suggested text into your voice"
      ] },
      { title: "Experience written as results", points: [
        "Turning duties into measurable outcomes",
        "Result bullets for plug-ins, flows and apps",
        "Numbers you can share safely",
        "Old product names beside current ones",
        "Linking skills and media to each role",
        "Projects section for demo builds",
        "Career breaks, freelance and contract work",
        "Services page for freelancers"
      ] },
      { title: "Skills, credentials and recommendations", points: [
        "Ordering skills for your target role",
        "Balancing technical and business skills",
        "Endorsements: who to ask and when",
        "Licenses & certifications with credential links",
        "Microsoft certification names, IDs and dates",
        "Sharing your Microsoft Learn transcript",
        "Asking for specific recommendations",
        "Writing recommendations for others",
        "Education, courses, languages and volunteering"
      ] },
      { title: "Posting and commenting with purpose", points: [
        "A weekly content rhythm you can keep",
        "Post ideas from your daily work",
        "Release wave and new feature posts",
        "Text, image, document and video formats",
        "Hooks, short paragraphs and readable posts",
        "Comments that add something useful",
        "Hiding client data in screenshots",
        "Reading post and profile analytics"
      ] },
      { title: "Connections and outreach", points: [
        "Who to connect with and why",
        "Connection notes people accept",
        "Recruiters and Microsoft partner companies",
        "Power Platform and Dynamics 365 user groups",
        "Following versus connecting",
        "Follow-up messages without spamming",
        "Asking for a referral politely",
        "Managing invitations and your feed"
      ] },
      { title: "Finding and applying for roles", points: [
        "Job preferences and Open to Work options",
        "Job alerts for Dynamics 365 and Azure roles",
        "Boolean search with AND, OR and quotes",
        "Remote roles across countries and time zones",
        "Easy Apply or the company site",
        "Messaging the recruiter after applying",
        "Spotting fake jobs and recruitment scams",
        "A monthly profile check routine"
      ] },
      { title: "Capstone: rebuild your profile", points: [
        "Before-and-after audit of your profile",
        "New photo, headline and About section",
        "Two roles rewritten as results",
        "Keyword match against three job ads",
        "Featured section with one project",
        "One post published, two drafted",
        "Twenty targeted connection requests",
        "Peer review and a 30-day plan"
      ] }
    ],
    result: {
      title: "A complete profile and a weekly routine",
      text: "Your profile is complete, uses the words recruiters search for and shows proof of your work. You also leave with a weekly routine for posting and networking.",
      items: [
        { icon: "🔎", title: "Found in search", text: "Use the right keywords and current product names so recruiters and clients find your profile." },
        { icon: "🧾", title: "Proof of work", text: "Show outcomes, projects, certifications and recommendations instead of a list of duties." },
        { icon: "🤝", title: "Steady network", text: "Post, comment and connect each week with a plan you can keep." }
      ]
    },
    roadmapTopics: ["pp-overview", "crm-overview", "cp-landscape", "az-fundamentals"], interviewTopics: [], certs: []
  },
  {
    id: "resume-writing", track: "professional", title: "Resume Writing & Professional Profiles", short: "Resume writing",
    icon: "📄", kicker: "Resumes and CVs",
    summary: "Write a resume that applicant tracking systems can read and hiring managers remember, with examples for Dynamics 365, Power Platform and Azure roles.",
    duration: "12 hours", level: "Beginner → Intermediate", format: "Drafting and review", outcome: "Tailored resume and cover letter",
    highlights: ["🎯 Tailored to each job", "🤖 Built for ATS parsing", "📈 Results, not duties"],
    overview: {
      title: "A resume built around results and the right keywords",
      text: "You start by learning how recruiters, hiring managers and applicant tracking systems read a resume, then study real job ads to decide what yours must show. Next you write result-focused experience bullets, a short summary, grouped skills and your certifications, with examples from Dynamics 365, Power Platform and Azure roles. Finally you match your LinkedIn profile, write a cover letter and build an application pack you can adapt for each new job."
    },
    modules: [
      { title: "How resumes get read", points: [
        "Recruiter, hiring manager and ATS readers",
        "What gets noticed in the first scan",
        "Sections and their best order",
        "Reverse-chronological, hybrid or skills-based layouts",
        "One page or two: when each fits",
        "Resume versus CV across regions",
        "Photos and personal details by country"
      ] },
      { title: "Target the job first", points: [
        "Breaking down a job description",
        "Must-have versus nice-to-have requirements",
        "Developer, consultant and architect role differences",
        "Building a keyword map from three ads",
        "One master resume, many tailored versions",
        "Pitching your level: junior, mid or senior"
      ] },
      { title: "Experience that shows impact", points: [
        "Action, context and result bullets",
        "Strong verbs instead of duty lists",
        "Finding numbers: time, volume, cost, users",
        "Project-based layout for consultancy roles",
        "Naming clients safely under NDA",
        "A tech stack line per project",
        "Promotions, gaps and short contracts",
        "Internships, freelance and community work"
      ] },
      { title: "Summary, skills and credentials", points: [
        "A three-line summary, written last",
        "Summaries for developer, consultant and architect roles",
        "Skill groups: platform, code, integration, ALM",
        "Current product names, not retired ones",
        "Only skills you can discuss in depth",
        "Certifications with dates and credential IDs",
        "Exam code changes: PL-400 to AB-400",
        "Microsoft Learn transcript and Applied Skills",
        "Side projects, GitHub and demo links"
      ] },
      { title: "Layouts ATS software can read", points: [
        "How applicant tracking systems read files",
        "Single-column layouts and standard headings",
        "Word or PDF: choosing the file",
        "Keywords in context, not stuffing",
        "Tables, icons and skill bars to avoid",
        "Plain-text test for parsing problems",
        "Dates, file names and contact details"
      ] },
      { title: "Profiles, bios and cover letters", points: [
        "Same titles and dates on LinkedIn",
        "Headline and About that echo your resume",
        "Consultant profiles for client proposals",
        "Short and long professional bios",
        "A cover letter in four paragraphs",
        "Application emails and referral requests",
        "Choosing and briefing your referees"
      ] },
      { title: "Review, AI help and tracking", points: [
        "Proofreading checklist: spelling, tense, dates",
        "Consistent fonts, spacing and alignment",
        "Drafting with AI, then fact-checking",
        "Keeping client data out of AI tools",
        "Mistakes that cost interviews",
        "Peer and mentor review",
        "Tracking applications and follow-ups"
      ] },
      { title: "Capstone: your application pack", points: [
        "Master resume with full project history",
        "Two resumes tailored to real job ads",
        "Plain-text parse check on both",
        "LinkedIn headline and About updated to match",
        "One cover letter and a short bio",
        "Peer review and final corrections",
        "PDF and Word files, clearly named"
      ] }
    ],
    result: {
      title: "A tested resume, profile and cover letter",
      text: "By the end you have a master resume, tailored versions that read well for people and software, a matching LinkedIn profile and a cover letter you can reuse.",
      items: [
        { icon: "📄", title: "Clear resume", text: "Results-led bullets, grouped skills and current certifications in a layout that parses cleanly." },
        { icon: "🎯", title: "Fast tailoring", text: "Adapt your master resume to a new job ad using your keyword map." },
        { icon: "🔗", title: "One story", text: "Resume, LinkedIn, bio and cover letter tell the same story with the same facts." }
      ]
    },
    roadmapTopics: ["pp-overview", "crm-overview", "cp-landscape", "az-fundamentals"], interviewTopics: [], certs: []
  },
  {
    id: "portfolio-design", track: "professional", title: "Portfolio Design & Creation", short: "Portfolio",
    icon: "🎨", kicker: "Project showcase",
    summary: "Build a portfolio site that proves your skills, with case studies of Power Platform and Dynamics 365 projects that show results without exposing client data.",
    duration: "20 hours", level: "Beginner → Intermediate", format: "Project-based labs", outcome: "A live portfolio site",
    highlights: ["🗂️ Client-safe case studies", "🎨 Clean, consistent design", "🌐 Published and shareable"],
    overview: {
      title: "Turn your best projects into clear, safe case studies",
      text: "You begin with the purpose of your portfolio and the projects to include, then write case studies that explain the problem, your approach and the result. You learn to present Dynamics 365 and Power Platform work safely, with anonymised details, sample data and redrawn diagrams. Design, page structure, accessibility and publishing follow, ending with a live site you can link from your resume and LinkedIn."
    },
    modules: [
      { title: "What your portfolio must do", points: [
        "Portfolio, resume and LinkedIn: different jobs",
        "Job, freelance and consulting portfolios",
        "Who will read it and why",
        "Goals: job offers, client work or talks",
        "Studying portfolios in your target field",
        "Measures of success for your site"
      ] },
      { title: "Choosing and preparing projects", points: [
        "Picking three to five strong projects",
        "Balance: apps, flows, agents and integrations",
        "Matching projects to your target role",
        "Filling gaps with self-initiated builds",
        "Checking your NDA and asking permission",
        "Rebuilding client patterns with sample data",
        "A free Developer environment for demos"
      ] },
      { title: "Case studies without client data", points: [
        "Problem, approach, solution and result",
        "Describing clients by industry and region",
        "Removing tenant URLs, names and record data",
        "Blurring and redrawing screenshots",
        "Generic architecture and data model diagrams",
        "Showing your part in team projects",
        "Results as percentages and ranges",
        "Example: a Dynamics 365 Sales case study",
        "Example: a Copilot Studio agent case study"
      ] },
      { title: "Demos, code and visual proof", points: [
        "Two-minute demo videos with captions",
        "Consistent screenshots and short GIFs",
        "Diagrams with diagrams.net or Visio",
        "GitHub repos with a clear README",
        "Sharing PCF controls and plug-in samples",
        "Downloadable solution files for reviewers",
        "Power BI reports with sample data",
        "Alt text and captions for every visual"
      ] },
      { title: "Colour, type and layout", points: [
        "A small colour palette with good contrast",
        "Two fonts and a type scale",
        "Spacing, grids and white space",
        "A simple logo or monogram",
        "Consistent icons, buttons and image styles",
        "Light and dark themes",
        "Learning from examples without copying"
      ] },
      { title: "Pages, navigation and content", points: [
        "Sitemap: home, work, about, contact",
        "A home page that states your focus",
        "An about page with your story",
        "Project cards and a case study template",
        "Skills grouped by platform and level",
        "Certifications linked to verification pages",
        "Achievements, talks and community work",
        "Quotes from managers, with permission",
        "Contact options and resume download"
      ] },
      { title: "Build it responsive and accessible", points: [
        "Static site, WordPress or a site builder",
        "Mobile-first layout and breakpoints",
        "Navigation that works on phones",
        "Compressed images in modern formats",
        "Headings, contrast and keyboard access",
        "Page titles, descriptions and link previews",
        "Testing on real devices and browsers"
      ] },
      { title: "Publishing, sharing and upkeep", points: [
        "Free hosting on GitHub Pages",
        "Custom domain and HTTPS",
        "Simple, privacy-friendly analytics",
        "Linking from LinkedIn, resume and GitHub",
        "Picking projects to send with each application",
        "A PDF version for client proposals",
        "Quarterly review: add, refresh, remove"
      ] },
      { title: "Capstone: publish your portfolio", points: [
        "Sitemap, wireframe and mini style guide",
        "Three project pages with cards",
        "Two case studies, one from client work",
        "A demo video and an architecture diagram",
        "Pages for skills, credentials and contact",
        "Accessibility and mobile checks",
        "Live on GitHub Pages or your host",
        "Peer review and a confidentiality check"
      ] }
    ],
    result: {
      title: "A live site with work worth showing",
      text: "At the end you have a published, mobile-friendly portfolio, client-safe case studies and a routine for keeping it up to date.",
      items: [
        { icon: "🗂️", title: "Case studies", text: "Explain problem, approach and results for each project without revealing any client details." },
        { icon: "🎨", title: "Consistent design", text: "Apply a colour palette, type scale and layout that work on any screen." },
        { icon: "🌐", title: "Ready to share", text: "Publish, update and link your portfolio from LinkedIn, your resume and every application." }
      ]
    },
    roadmapTopics: ["pp-environments", "pp-solutions", "pp-canvas", "pp-automate", "cp-studio-basics", "bi-basics", "pp-pcf"], interviewTopics: [], certs: []
  },
  {
    id: "canva-design", track: "professional", title: "Canva Design Mastery", short: "Canva design",
    icon: "🖌️", kicker: "Graphic design",
    summary: "Understand what makes a design work, then use Canva to create on-brand social posts, LinkedIn carousels, slide decks and technical diagrams.",
    duration: "17 hours", level: "Beginner → Intermediate", format: "Practical design labs", outcome: "A branded content pack",
    highlights: ["🎨 Design principles first", "💼 LinkedIn-ready visuals", "🤖 AI with human judgement"],
    overview: {
      title: "Good design habits that carry into every Canva project",
      text: "You begin with the principles that make any design readable: hierarchy, alignment, colour and type. Then you apply them in Canva to brand kits, social posts, LinkedIn carousels, slide decks, infographics and technical diagrams, with examples for small businesses, creators and tech professionals. You practise in every module, use Canva AI where it saves time and end with a branded content pack for your own channels."
    },
    modules: [
      { title: "Find your way around Canva", points: [
        "Home, Projects, folders and search",
        "The editor: side panel, toolbar and pages",
        "Choosing a design type or custom size",
        "Adapting templates so they look your own",
        "Undo, version history and autosave",
        "Free versus paid plan features",
        "Downloading a first design as PNG or PDF"
      ] },
      { title: "Design principles in practice", points: [
        "Starting from goal, audience and message",
        "Visual hierarchy: what people read first",
        "Alignment, proximity and white space",
        "Grids, margins, rulers and guides",
        "Colour wheel, harmony and mood",
        "Contrast that stays readable on any screen",
        "Pairing fonts and setting text sizes",
        "Matching layout to the message"
      ] },
      { title: "Images, elements and layers", points: [
        "Uploading photos, logos and icons",
        "Cropping, adjusting and filtering photos",
        "Background Remover for clean cut-outs",
        "Frames and grids for photo layouts",
        "Page backgrounds: colours, gradients and photos",
        "Shapes, lines and graphic elements",
        "Transparency, layer order and the Position panel",
        "Grouping, locking and aligning elements",
        "Shadows, outlines and photo effects"
      ] },
      { title: "Build a simple brand kit", points: [
        "Brand personality, audience and tone",
        "Logo versions: full, icon and one colour",
        "A colour palette with hex codes",
        "Brand fonts for titles, headings and body",
        "Setting up Brand Kit in Canva",
        "Brand templates for repeat designs",
        "Licence limits for logos and stock media",
        "A one-page brand style guide"
      ] },
      { title: "Social posts and LinkedIn carousels", points: [
        "Feed and story sizes, ratios and safe zones",
        "Profile banners and cover images",
        "Opening slides that earn a second look",
        "LinkedIn carousels as PDF document posts",
        "Explaining a technical topic slide by slide",
        "Thumbnails that work at small sizes",
        "Simple animation and short video clips",
        "Planning posts with Content Planner"
      ] },
      { title: "Clear presentation decks", points: [
        "Story first: outline before slides",
        "One main message per slide",
        "Charts and tables from real data",
        "Visuals instead of long bullet lists",
        "Title, section and closing slide layouts",
        "Presenter view, speaker notes and recording",
        "Exporting to PowerPoint and PDF",
        "Fixing fonts and spacing after export"
      ] },
      { title: "Infographics, diagrams and documents", points: [
        "Infographic types: process, comparison, timeline",
        "Flowcharts with shapes and connector lines",
        "Architecture diagrams with official product icons",
        "Project roadmaps and milestone charts",
        "Reports and one-pagers in Canva Docs",
        "Whiteboards for workshops and mind maps",
        "Print PDFs with bleed and crop marks",
        "Alt text, contrast and readable sizes"
      ] },
      { title: "Canva AI and team workflow", points: [
        "Prompting Canva AI for first drafts",
        "Checking AI text and images before use",
        "Editing photos with AI tools",
        "Resizing one design for many formats",
        "Bulk Create from a spreadsheet",
        "Review and sign-off before publishing",
        "Sharing, comments and edit permissions",
        "Choosing PNG, JPG, PDF, SVG or MP4"
      ] },
      { title: "Capstone: a branded content pack", points: [
        "Short brief and mini brand kit",
        "Three social posts in one style",
        "A LinkedIn carousel on a topic you know",
        "A short presentation deck",
        "One process or architecture diagram",
        "Review against a design checklist",
        "Final exports in the right formats"
      ] }
    ],
    result: {
      title: "Consistent, on-brand visuals for every channel",
      text: "You can plan, design and export posts, carousels, decks and diagrams that clearly belong to one brand.",
      items: [
        { icon: "🧠", title: "Design judgement", text: "Explain why a layout works and quickly fix spacing, colour and type problems." },
        { icon: "🧰", title: "Reusable brand kit", text: "Apply saved logos, templates, fonts and colours so every design matches the brand." },
        { icon: "📤", title: "Right file formats", text: "Export carousels, decks and diagrams in the format and size each platform expects." }
      ]
    },
    roadmapTopics: [], interviewTopics: [], certs: []
  },
  {
    id: "ebook-publishing", track: "professional", title: "Ebook Creation & Kindle Publishing", short: "Ebook publishing",
    icon: "📚", kicker: "Ebook self-publishing",
    summary: "Plan and write your ebook, format it for Kindle, design a cover that fits the genre, then publish on Kindle Direct Publishing with a simple launch plan.",
    duration: "19 hours", level: "Beginner → Intermediate", format: "Guided writing workshops", outcome: "An ebook ready for Kindle",
    highlights: ["✍️ Outline to final draft", "📱 Kindle-ready formatting", "🚀 Simple launch plan"],
    overview: {
      title: "Every step from a blank page to your Amazon book page",
      text: "You start by deciding what to write about and who it is for, then shape the idea into an outline that keeps the writing manageable. Next you draft, edit and format the manuscript so it reads well on any Kindle device or app. Then you design a cover that suits your genre, set up the KDP listing, choose pricing options and plan a launch that helps the book find readers."
    },
    modules: [
      { title: "How ebook publishing works", points: [
        "Reflowable versus fixed-layout ebooks",
        "Self-publishing versus traditional publishing",
        "Stages of a self-published book",
        "How Kindle Direct Publishing works",
        "Reading habits on Kindle devices and apps",
        "Ebook first, print editions later",
        "Copyright, permissions and your rights",
        "A realistic timeline and goals"
      ] },
      { title: "Niche, reader and promise", points: [
        "Topics that match your knowledge or interests",
        "Describing your ideal reader",
        "Researching demand in the Kindle Store",
        "Learning from reviews of similar books",
        "Fiction, non-fiction, guide or lead magnet",
        "A working title and a clear promise"
      ] },
      { title: "Outline before you write", points: [
        "From mind map to chapter list",
        "Chapter patterns for non-fiction and fiction",
        "Front matter and back matter",
        "A repeatable chapter template",
        "Word count targets per chapter",
        "A writing schedule you can keep"
      ] },
      { title: "Draft, edit and polish", points: [
        "Drafting first, editing later",
        "Plain language and a consistent voice",
        "Short paragraphs, subheadings and lists",
        "Editing passes: structure, line, proofread",
        "Spelling, grammar and read-aloud checks",
        "Beta readers and useful feedback",
        "AI as a helper, not the author",
        "Fact-checking, quotes and citations"
      ] },
      { title: "Format for Kindle", points: [
        "Styles for headings and body text, not manual spacing",
        "Page breaks and chapter openings",
        "A clickable table of contents",
        "Images, captions and alt text",
        "Title, copyright and about-the-author pages",
        "Formatting in Kindle Create",
        "Testing in Kindle Previewer",
        "EPUB, DOCX or KPF: which to upload"
      ] },
      { title: "Design your book cover", points: [
        "What readers expect from covers in your genre",
        "Title text readable as a small thumbnail",
        "Images and fonts you are licensed to use",
        "Building the cover in Canva",
        "KDP Cover Creator as a quick option",
        "Cover size, resolution and file type",
        "Testing two cover options with readers"
      ] },
      { title: "Set up your KDP listing", points: [
        "KDP account, tax and payment details",
        "Title, subtitle, series and contributors",
        "Writing a description that hooks readers",
        "Keywords and categories readers browse",
        "Disclosing AI-generated content",
        "Uploading manuscript and cover files",
        "Final checks in the online previewer",
        "ASIN, ISBN and publishing rights"
      ] },
      { title: "Price, launch and promote", points: [
        "List price and royalty options",
        "KDP Select and Kindle Unlimited trade-offs",
        "Pre-orders and a launch-week plan",
        "Author page and A+ Content",
        "Honest reviews within Amazon's rules",
        "LinkedIn, email and social promotion",
        "Amazon Ads: a small test campaign",
        "Sales reports and updating your book"
      ] },
      { title: "Capstone: your first ebook", points: [
        "Topic, reader and promise statement",
        "Outline and a short edited manuscript",
        "File tested on phone, tablet and e-reader",
        "Final cover chosen from two drafts",
        "Description, keywords and categories written",
        "A 30-day launch and promotion plan",
        "Publish live or keep as a KDP draft"
      ] }
    ],
    result: {
      title: "Your ebook, listed and ready for readers",
      text: "You can take a book from first outline to a live KDP listing, then promote it with a plan instead of guesswork.",
      items: [
        { icon: "🗂️", title: "Clear structure", text: "Plan chapters around one reader and one promise, then write to a schedule." },
        { icon: "📖", title: "Clean ebook files", text: "Format, preview and fix a manuscript so it reads well on phones, tablets and e-readers." },
        { icon: "📣", title: "Listing and launch", text: "Write the description, pick keywords and categories, then run a simple launch." }
      ]
    },
    roadmapTopics: [], interviewTopics: [], certs: []
  },
  {
    id: "interview-preparation", track: "professional", title: "Interview Preparation & Communication Skills", short: "Interview prep",
    icon: "🎯", kicker: "Job interviews",
    summary: "Prepare for HR, technical and client interviews with a story bank, clear communication and mock rounds using Dynamics 365 and Power Platform questions.",
    duration: "20 hours", level: "Beginner → Advanced", format: "Mock interview drills", outcome: "Clear answers under pressure",
    highlights: ["🎤 Recorded mock interviews", "🧩 Dynamics 365 technical drills", "⭐ STAR story bank"],
    overview: {
      title: "From the first recruiter call to the final round",
      text: "You learn how interviews run today, research each employer and build a bank of short, structured stories from your own work. Then you practise clear speech and camera presence before tackling HR, technical and scenario questions for Dynamics 365 and Power Platform roles, using the Interview Q&A on this site. The course ends with a recorded mock interview, feedback and a second attempt."
    },
    modules: [
      { title: "How hiring works today", points: [
        "Recruiter screen to final round",
        "HR, technical and panel interviews",
        "Live tasks, take-homes and case exercises",
        "Recorded one-way video interviews",
        "What each interviewer is checking",
        "Consultancy roles: partner and client interviews",
        "Honest use of AI tools"
      ] },
      { title: "Research and preparation plan", points: [
        "Researching the company, product and clients",
        "Mapping the job ad to your evidence",
        "Looking up interviewers on LinkedIn",
        "A two-week preparation schedule",
        "Questions to ask the interviewer",
        "Logistics checklist for remote and on-site"
      ] },
      { title: "Your story and self-introduction", points: [
        "A 90-second introduction: present, past, next",
        "Versions for HR, technical and client rounds",
        "The STAR structure for examples",
        "Building a bank of ten stories",
        "Stories about incidents, deadlines and conflict",
        "Showing your part in team results",
        "Keeping answers under two minutes"
      ] },
      { title: "Behavioural and HR rounds", points: [
        "Strengths and weaknesses, answered honestly",
        "Why this role, why you, why now",
        "Career goals that fit the role",
        "Explaining gaps, job changes and layoffs",
        "Notice period, remote work and relocation",
        "Salary expectations and simple negotiation",
        "Teamwork, values and culture questions"
      ] },
      { title: "Clear speech and active listening", points: [
        "Answer first, then the detail",
        "Pace, pauses and filler words",
        "Listening fully before you answer",
        "Clarifying questions that show thinking",
        "Talking to non-technical interviewers",
        "Professional tone in speech and email",
        "The first two minutes of an interview",
        "Thank-you and follow-up emails"
      ] },
      { title: "Presence on camera and in person", points: [
        "Camera height, light and sound",
        "Eye contact through the camera",
        "Posture, gestures and facial expression",
        "Voice: volume, tone and energy",
        "What to wear for video and on-site",
        "Grooming and a tidy background",
        "Screen sharing without surprises"
      ] },
      { title: "Dynamics 365 and Power Platform questions", points: [
        "Practice plan with the Interview Q&A topics",
        "Dynamics 365 CE and Dataverse fundamentals",
        "Canvas versus model-driven app questions",
        "Plug-ins, JavaScript and Power Automate drills",
        "Answer shape: concept, example, trade-off",
        "Explaining a past project end to end",
        "Live configuration or coding tasks",
        "When you do not know the answer"
      ] },
      { title: "Scenario and architect questions", points: [
        "Production incident scenarios, step by step",
        "Plug-in or flow: justifying a choice",
        "Performance, limits and integration failures",
        "Whiteboarding a solution on screen",
        "High-level versus low-level design questions",
        "Estimation, risks and trade-offs",
        "Copilot Studio and AI agent questions",
        "Presenting a solution in ten minutes",
        "Handling follow-ups and pushback"
      ] },
      { title: "Nerves, pressure and recovery", points: [
        "Why nerves happen and what helps",
        "Breathing and pausing before answering",
        "Daily two-minute speaking drills",
        "A pre-interview warm-up routine",
        "Recovering after a weak answer",
        "Staying calm with a difficult interviewer",
        "Rejection, feedback and the next attempt"
      ] },
      { title: "Capstone: full mock interview", points: [
        "Finished preparation plan and story bank",
        "Recorded self-introduction, reviewed and redone",
        "HR round with a peer",
        "Technical round from the Interview Q&A",
        "One scenario or design question",
        "Feedback scored against a rubric",
        "Second attempt after feedback",
        "Next-step plan for real interviews"
      ] }
    ],
    result: {
      title: "Clear, structured answers in every interview round",
      text: "You leave with a preparation plan, a tested story bank and the habits to answer any round clearly, even under pressure.",
      items: [
        { icon: "📚", title: "Story bank", text: "Ten STAR stories from your own work, ready for behavioural and scenario questions." },
        { icon: "🧠", title: "Technical depth", text: "Explain Dynamics 365 and Power Platform concepts, choices and trade-offs with real examples." },
        { icon: "🎤", title: "Confident delivery", text: "Speak clearly on camera, stay calm with tough questions and recover quickly from weak answers." }
      ]
    },
    roadmapTopics: ["crm-overview", "crm-core-entities", "pp-model-driven", "pp-canvas", "crm-plugins", "pp-automate", "crm-operate", "az-architecture"], interviewTopics: ["real-world-scenarios", "dynamics-365-ce", "power-apps", "solution-architect"], certs: []
  }
];
