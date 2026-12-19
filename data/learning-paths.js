/* ==========================================================================
   Learn with Ans — interactive learning roadmaps (roadmaps.html)

   HOW TO EDIT
   - LWA_LP_AREAS   : the delivery lifecycle tags (licensing → production).
   - LWA_LP_PATHS   : every learning path. A path has stages; a stage has topics.
   - LWA_LP_GROUPS  : the cards on top of the page. A group with "paths" shows
                      module chips (for example the Dynamics 365 apps).
   - LWA_LP_ROUTES  : the "Where do I start?" picker. Steps are topic ids.

   A topic:
     { id, t: title, a: area id, d: one-line summary,
       learn: [what to learn], pre: [topic ids], next: [topic ids],
       lab: "hands-on task", tools: [..], cert: "EXAM-CODE", qa: "interview topic id",
       q: "search words for Microsoft Learn (optional, defaults to the title)" }
   Topic ids must be unique across all paths (pre/next can point to any path).
   ========================================================================== */

window.LWA_LP_CHECKED = "December 2026";

window.LWA_LP_AREAS = [
  { id: "licensing", label: "Licensing", icon: "🪪" },
  { id: "setup", label: "Environment setup", icon: "🧱" },
  { id: "config", label: "Configuration", icon: "⚙️" },
  { id: "customize", label: "Customization", icon: "🎨" },
  { id: "develop", label: "Development", icon: "💻" },
  { id: "integrate", label: "Integration", icon: "🔗" },
  { id: "security", label: "Security", icon: "🔐" },
  { id: "testing", label: "Testing", icon: "🧪" },
  { id: "deploy", label: "Deployment & ALM", icon: "🚀" },
  { id: "operate", label: "Production", icon: "📈" },
  { id: "functional", label: "Business process", icon: "🧭" },
  { id: "data", label: "Data & reporting", icon: "📊" },
  { id: "ai", label: "AI & agents", icon: "🤖" }
];

window.LWA_LP_PATHS = [
  /* ======================================================= POWER PLATFORM */
  {
    id: "power-platform", group: "core", title: "Power Platform", logo: "assets/img/logos/power-platform.png",
    accent: ["#0e8a7e", "#2563eb"], level: "Beginner → Expert", pace: "14–18 weeks at 6–8 hours a week",
    audience: "New makers, developers moving to low-code, Dynamics 365 consultants",
    tagline: "Licensing to production: apps, automation, data and governance",
    summary: "The base for everything else on this page. Learn how Power Apps, Power Automate, Power Pages, Copilot Studio and Dataverse fit together, then build, secure, test and ship real solutions through DEV, TEST and PROD.",
    start: "Start with “What Power Platform is” and “Licensing basics”, then create a free Developer environment. Do not skip Dataverse: every later stage builds on it.",
    certTrack: "power-platform",
    stages: [
      { id: "foundations", title: "Foundations", level: "Beginner", goal: "Understand the products, how they are licensed and where you build.",
        topics: [
          { id: "pp-overview", t: "What Power Platform is", a: "functional", d: "The products, connectors and how they fit with Microsoft 365 and Dynamics 365.",
            learn: ["Power Apps: canvas apps, model-driven apps and code apps", "Power Automate: cloud flows, desktop flows and agent flows", "Power Pages for external websites, Copilot Studio for agents, Power BI for reports", "Dataverse as the shared data platform under Dynamics 365", "Standard, premium and custom connectors", "Where Copilot appears in each product"],
            pre: [], next: ["pp-licensing", "pp-environments"], cert: "PL-900", qa: "power-apps",
            lab: "Sign up for the free Power Apps Developer Plan, then open make.powerapps.com, Power Automate and the Power Platform admin center and note what each one does.",
            tools: ["make.powerapps.com", "make.powerautomate.com", "admin.powerplatform.microsoft.com"] },
          { id: "pp-licensing", t: "Licensing basics", a: "licensing", d: "Which licence each user, app, flow and agent needs, and what capacity you buy.",
            learn: ["Power Apps Premium (per user) versus the per-app pay-as-you-go meter", "What Microsoft 365 licences include: standard connectors only, no Dataverse", "Power Automate Premium versus Power Automate Process (per bot or flow)", "Copilot Studio capacity (Copilot Credits) and pay-as-you-go billing", "Dataverse capacity: database, file and log storage", "Managed Environments need premium licences for every active user", "The free Developer Plan is for building and testing, not production"],
            pre: ["pp-overview"], next: ["pp-environments", "pp-governance"], q: "Power Platform licensing",
            lab: "Write a one-page licensing plan for a 60-user company: 50 users run one Dataverse app, 8 makers build flows, 1 unattended bot runs nightly.",
            tools: ["Power Platform Licensing Guide", "Power Platform admin center → Billing"] },
          { id: "pp-environments", t: "Environments & tenant setup", a: "setup", d: "Environment types, regions, Dataverse and a DEV/TEST/PROD strategy.",
            learn: ["Environment types: default, developer, sandbox, production, trial", "Creating an environment with Dataverse and choosing the region", "Securing an environment with a Microsoft Entra security group", "Environment strategy: DEV → TEST/UAT → PROD, and why not to build in Default", "Environment groups and rules", "Copy, reset and backup/restore of sandboxes"],
            pre: ["pp-licensing"], next: ["pp-dataverse", "pp-governance"], qa: "alm-deployment", q: "Power Platform environments",
            lab: "Create one developer environment and one sandbox, restrict the sandbox to a security group, and write down the URL and region of each.",
            tools: ["Power Platform admin center", "pac admin"] }
        ] },
      { id: "dataverse", title: "Data foundation: Dataverse", level: "Beginner", goal: "Model business data properly and package everything in solutions.",
        topics: [
          { id: "pp-dataverse", t: "Dataverse data modelling", a: "customize", d: "Tables, columns, relationships and keys: the data model every app depends on.",
            learn: ["Table types: standard, activity, virtual and elastic", "Column data types, choices and formula columns", "1:N and N:N relationships and their cascade behaviour", "Alternate keys for integrations and upserts", "Business rules, views and forms basics", "Naming conventions and the publisher prefix"],
            pre: ["pp-environments"], next: ["pp-solutions", "pp-model-driven", "pp-security"], cert: "AB-410", qa: "dataverse-security", q: "Dataverse tables relationships",
            lab: "Model a simple service desk: Customer, Ticket and Ticket Comment tables with a 1:N relationship, an alternate key and a status choice.",
            tools: ["Power Apps maker portal", "Dataverse table designer"] },
          { id: "pp-solutions", t: "Solutions & publishers", a: "deploy", d: "How customizations are packaged, layered and moved between environments.",
            learn: ["Unmanaged versus managed solutions", "Publishers, prefixes and why the default publisher is a bad idea", "Solution layers and the active layer", "Segmented solutions: add only what you changed", "Environment variables and connection references", "Solution checker results"],
            pre: ["pp-dataverse"], next: ["pp-alm"], qa: "alm-deployment", q: "Power Platform solutions",
            lab: "Create a publisher and a solution, add your tables, an environment variable and a flow, then export it as managed and import it into the sandbox.",
            tools: ["Solution explorer", "pac solution"] }
        ] },
      { id: "build", title: "Build apps & automation", level: "Intermediate", goal: "Build the three things clients ask for most: model-driven apps, canvas apps and flows.",
        topics: [
          { id: "pp-model-driven", t: "Model-driven apps", a: "config", d: "Data-first apps built from forms, views, dashboards and process flows.",
            learn: ["App designer and site map", "Main, quick create and quick view forms", "Views, charts and dashboards", "Business process flows", "Custom pages inside model-driven apps", "Modern commanding with Power Fx"],
            pre: ["pp-dataverse"], next: ["crm-configuration", "crm-javascript", "pp-pcf"], cert: "AB-410", qa: "power-apps", q: "model-driven apps",
            lab: "Build a Service Desk model-driven app with a ticket form, an ‘My open tickets’ view, a dashboard and a 3-stage business process flow.",
            tools: ["App designer", "Form designer"] },
          { id: "pp-canvas", t: "Canvas apps & Power Fx", a: "develop", d: "Pixel-perfect apps for any data source, written in Power Fx.",
            learn: ["Screens, containers and responsive layout", "Power Fx formulas, variables and collections", "Delegation and the 500/2000 row limits", "Components and component libraries", "Modern controls and theming", "Offline-capable apps and performance tips"],
            pre: ["pp-dataverse"], next: ["pp-testing", "pp-pcf"], cert: "AB-410", qa: "power-apps", q: "canvas apps Power Fx",
            lab: "Build a phone layout app that lists tickets, filters by status with a delegable formula and creates a ticket with Patch().",
            tools: ["Power Apps Studio", "Monitor"] },
          { id: "pp-automate", t: "Power Automate cloud flows", a: "config", d: "Automated, instant and scheduled flows with proper error handling.",
            learn: ["Triggers: automated, instant and scheduled", "The Dataverse connector and trigger conditions", "Expressions, variables and Apply to each", "Approvals and adaptive cards in Teams", "Error handling: scopes, Configure run after, retries", "Child flows, concurrency and API limits"],
            pre: ["pp-dataverse"], next: ["pp-connectors", "crm-automation", "rpa-basics"], cert: "AB-410", qa: "power-automate", q: "Power Automate cloud flows",
            lab: "When a high-priority ticket is created, post an adaptive card to Teams, wait for approval and update the ticket; wrap it in Try/Catch scopes.",
            tools: ["Power Automate designer", "Flow run history"] }
        ] },
      { id: "pro-code", title: "Pro-code & integration", level: "Intermediate", goal: "Extend the platform with code and connect it to other systems.",
        topics: [
          { id: "pp-pcf", t: "PCF code components", a: "develop", d: "Reusable TypeScript/React controls for model-driven and canvas apps.",
            learn: ["Power Platform CLI: pac pcf init, build and push", "Field versus dataset components", "React and Fluent UI (virtual controls)", "The manifest: properties, resources and features", "Testing in the harness and debugging in the browser", "Packaging components in a solution"],
            pre: ["pp-model-driven"], next: ["pp-alm"], cert: "AB-400", qa: "pcf-controls", q: "Power Apps component framework",
            lab: "Build a star-rating field component in React, bind it to a whole-number column and add it to the ticket form.",
            tools: ["VS Code", "Node.js", "pac CLI"] },
          { id: "pp-extend-dataverse", t: "Dataverse extensibility with code", a: "develop", d: "Plug-ins, Custom APIs and the Web API from a Power Platform point of view.",
            learn: ["When to choose a plug-in, a flow or a low-code plug-in", "Custom APIs as reusable messages for apps, flows and agents", "Dataverse Web API and the .NET Dataverse client", "Application users and app registrations", "Service protection API limits"],
            pre: ["pp-dataverse"], next: ["crm-plugins", "crm-webapi"], cert: "AB-400", qa: "plugins", q: "Dataverse plug-ins Custom API",
            lab: "Create a Custom API ‘CloseTicket’ backed by a C# plug-in and call it from a cloud flow.",
            tools: ["Visual Studio", "Plug-in Registration Tool"] },
          { id: "pp-connectors", t: "Custom connectors & integration", a: "integrate", d: "Connect apps, flows and agents to any REST API, cloud or on-premises.",
            learn: ["Building a custom connector from an OpenAPI definition", "Authentication: OAuth 2.0, API key, Entra ID", "Policies and code in custom connectors", "On-premises data gateway and VNet data gateway", "Webhooks and Dataverse service endpoints", "Choosing between connector, Azure Function and Logic App"],
            pre: ["pp-automate"], next: ["az-integration", "crm-integration"], cert: "AB-400", qa: "integrations", q: "custom connectors",
            lab: "Wrap a public REST API (for example a currency API) in a custom connector and use it in a flow and a canvas app.",
            tools: ["Custom connector wizard", "Postman or Bruno"] }
        ] },
      { id: "secure", title: "Security & governance", level: "Advanced", goal: "Protect data and keep a growing platform under control.",
        topics: [
          { id: "pp-security", t: "Dataverse security model", a: "security", d: "Who can see and change which records, columns and apps.",
            learn: ["Business units and security roles (privileges and depth)", "Owner teams, access teams and Entra group teams", "Column-level security profiles", "Record sharing and hierarchy security", "Sharing canvas apps and model-driven apps", "Least privilege for application users"],
            pre: ["pp-dataverse"], next: ["pp-governance", "crm-security"], qa: "dataverse-security", q: "Dataverse security roles",
            lab: "Create ‘Agent’ and ‘Manager’ roles so agents see only their business unit's tickets and managers also see the cost column.",
            tools: ["Security roles editor", "Power Platform admin center"] },
          { id: "pp-governance", t: "Governance: DLP, Managed Environments, CoE", a: "security", d: "Rules that stop data leaks and give admins visibility.",
            learn: ["Data policies (DLP): business, non-business and blocked connectors", "Connector endpoint filtering", "Managed Environments: sharing limits, solution checker enforcement, usage insights", "Tenant isolation", "CoE Starter Kit and Power Platform inventory", "Governance for agents built in Copilot Studio"],
            pre: ["pp-environments", "pp-licensing"], next: ["pp-operate", "cp-security"], qa: "security-governance", q: "Power Platform governance DLP",
            lab: "Write a DLP policy for the Default environment that blocks social connectors and keeps SharePoint and Dataverse in the business group.",
            tools: ["Power Platform admin center", "CoE Starter Kit"] }
        ] },
      { id: "ship", title: "ALM, testing & production", level: "Expert", goal: "Ship changes safely and keep production healthy.",
        topics: [
          { id: "pp-alm", t: "ALM & deployment pipelines", a: "deploy", d: "Move managed solutions from DEV to PROD automatically and repeatably.",
            learn: ["Power Platform pipelines (in-product)", "Azure DevOps or GitHub Actions with Power Platform Build Tools", "Source control: unpacking solutions, Git integration for Dataverse", "Deployment settings files for connection references and environment variables", "Approvals and pre-deployment checks", "Upgrade versus update versus patch"],
            pre: ["pp-solutions"], next: ["pp-testing", "pp-operate", "az-devops"], cert: "AB-400", qa: "alm-deployment", q: "Power Platform ALM pipelines",
            lab: "Set up a pipeline that exports your solution from DEV, runs solution checker and deploys it as managed to TEST with a deployment settings file.",
            tools: ["Power Platform pipelines", "Azure DevOps", "GitHub Actions", "pac CLI"] },
          { id: "pp-testing", t: "Testing Power Platform solutions", a: "testing", d: "Automated and manual tests so releases don't break users.",
            learn: ["Solution checker and App checker", "Power Apps Test Engine (tests written in YAML and Power Fx)", "Testing flows with static results and test runs", "Unit tests for plug-ins (for example FakeXrmEasy)", "UAT scripts and sign-off", "Performance with Monitor and accessibility checks"],
            pre: ["pp-canvas", "pp-automate"], next: ["pp-alm"], qa: "code-quality", q: "Power Apps Test Engine",
            lab: "Write a Test Engine test that opens your canvas app, creates a ticket and checks it appears in the gallery.",
            tools: ["Power Apps Test Engine", "Monitor", "Solution checker"] },
          { id: "pp-operate", t: "Production management", a: "operate", d: "Monitoring, capacity, updates and support once users rely on it.",
            learn: ["Monitoring apps, flows and Dataverse with Application Insights", "Flow failure alerts and run history", "Capacity and storage reports", "Backup, restore and copying environments", "Release waves and early access testing", "A hotfix process: DEV → TEST → PROD"],
            pre: ["pp-alm"], next: ["crm-operate"], qa: "real-world-scenarios", q: "Power Platform monitoring Application Insights",
            lab: "Export Dataverse and flow telemetry to Application Insights and build an alert for failed flows in the last hour.",
            tools: ["Power Platform admin center", "Application Insights"] }
        ] }
    ]
  },

  /* ======================================================= DYNAMICS 365 CRM */
  {
    id: "dynamics-crm", group: "core", title: "Dynamics 365 CRM (Customer Engagement)", short: "Dynamics 365 CRM", logo: "assets/img/logos/dynamics-365.png",
    accent: ["#3b5bdb", "#7c3aed"], level: "Beginner → Expert", pace: "16–20 weeks at 6–8 hours a week",
    audience: "Functional consultants, CRM developers, solution architects",
    tagline: "Platform, configuration, development, integration and support",
    summary: "The Customer Engagement platform end to end: the core data model, administration, configuration, JavaScript and C# development, integrations, security, testing, deployment and production support. Module-specific paths (Sales, Customer Service and more) are under ‘Dynamics 365 apps’.",
    start: "If you are new, finish the Power Platform ‘Foundations’ and ‘Dataverse’ stages first, then start here with “What Dynamics 365 CE is”.",
    certTrack: "dynamics-365-ce",
    stages: [
      { id: "foundations", title: "Foundations", level: "Beginner", goal: "Know the apps, the licences and the core records every CRM uses.",
        topics: [
          { id: "crm-overview", t: "What Dynamics 365 CE is", a: "functional", d: "The customer engagement apps, how they sit on Dataverse and how they differ from ERP.",
            learn: ["Sales, Customer Service, Contact Center, Field Service, Customer Insights and Project Operations", "Model-driven apps on Dataverse: the shared platform", "CE versus Finance & Operations versus Business Central", "Apps, environments and how features arrive in release waves", "Where Copilot and agents appear in each app"],
            pre: ["pp-overview"], next: ["crm-licensing", "crm-core-entities"], qa: "dynamics-365-ce", q: "Dynamics 365 customer engagement",
            lab: "Start a Dynamics 365 Sales trial and walk through Sales Hub: create an account, contact, lead and opportunity.",
            tools: ["Dynamics 365 trial", "Sales Hub"] },
          { id: "crm-licensing", t: "Dynamics 365 licensing", a: "licensing", d: "Base and attach licences, plan tiers and what users really need.",
            learn: ["Professional, Enterprise and Premium plans per app", "Base and attach licences when users need more than one app", "Team Members licences and their limits", "Power Apps use rights included with Dynamics 365", "Tenant capacity that comes with Dynamics 365 licences", "Licensing for Copilot features and agents (check each app)"],
            pre: ["crm-overview", "pp-licensing"], next: ["crm-admin"], q: "Dynamics 365 licensing",
            lab: "Licence a sample team: 20 sellers, 10 service agents who also open opportunities, and 30 read-only managers.",
            tools: ["Dynamics 365 Licensing Guide"] },
          { id: "crm-core-entities", t: "Core data model", a: "functional", d: "Accounts, contacts, leads, opportunities, activities and the timeline.",
            learn: ["Account, Contact, Lead and Opportunity and how they relate", "Activities: email, phone call, task, appointment", "The timeline, notes and attachments", "Users, teams, queues and connections", "Products, price lists and currencies", "Out-of-the-box processes: lead qualification and case resolution"],
            pre: ["crm-overview"], next: ["crm-admin", "sales-process", "cs-basics"], qa: "dynamics-365-ce", q: "Dynamics 365 Sales lead opportunity",
            lab: "Qualify a lead and trace which account, contact and opportunity records were created and how they link.",
            tools: ["Sales Hub", "Advanced find"] }
        ] },
      { id: "admin-config", title: "Administration & configuration", level: "Beginner", goal: "Set up an environment the right way and configure without code.",
        topics: [
          { id: "crm-admin", t: "Environment & app administration", a: "setup", d: "Install apps, add users and connect email, Outlook and Teams.",
            learn: ["Installing Dynamics 365 apps in an environment", "Adding users, assigning licences and security roles", "Server-side synchronization with Exchange Online and mailbox approval", "Dynamics 365 App for Outlook and Teams integration", "Auditing, duplicate detection rules and system settings", "Currencies, languages and fiscal year"],
            pre: ["crm-licensing", "pp-environments"], next: ["crm-configuration", "crm-security"], qa: "dynamics-365-ce", q: "Dynamics 365 administration server-side synchronization",
            lab: "Enable server-side sync for two test mailboxes, track an email and turn on auditing for the Account table.",
            tools: ["Power Platform admin center", "Advanced settings"] },
          { id: "crm-configuration", t: "No-code configuration", a: "config", d: "Forms, views, business rules, process flows, dashboards and templates.",
            learn: ["Form and view design for each role", "Business rules for show/hide, required and default values", "Business process flows with branching", "Dashboards and charts", "Email, Word and Excel templates", "Quick create forms and app site maps"],
            pre: ["crm-admin", "pp-model-driven"], next: ["crm-customize", "crm-automation"], cert: "AB-210", qa: "dynamics-365-ce", q: "Dynamics 365 configure forms business rules",
            lab: "Add a business rule that makes ‘Budget’ required when an opportunity's rating is Hot, and a branching process flow for new versus existing customers.",
            tools: ["Form designer", "Process designer"] }
        ] },
      { id: "customize", title: "Customization & automation", level: "Intermediate", goal: "Extend the data model and automate processes with low-code.",
        topics: [
          { id: "crm-customize", t: "Solution-based customization", a: "customize", d: "Custom tables, columns, relationships and UI inside proper solutions.",
            learn: ["Extending out-of-the-box tables without breaking upgrades", "Calculated, rollup and formula columns", "Auto-number columns and alternate keys", "Custom pages and the modern command bar", "Solution layering with Microsoft's managed solutions", "Documenting every customization"],
            pre: ["crm-configuration", "pp-solutions"], next: ["crm-javascript", "crm-plugins"], qa: "dynamics-365-ce", q: "customize Dynamics 365 solutions",
            lab: "Add a custom ‘Contract’ table linked to Account, with an auto-number column and a rollup of total contract value on the account.",
            tools: ["Solution explorer", "Maker portal"] },
          { id: "crm-automation", t: "Process automation in CRM", a: "config", d: "Flows, classic workflows, Custom APIs and SLAs in a CRM context.",
            learn: ["Power Automate with Dataverse triggers and filtering", "Classic real-time workflows: when you still meet them and how to replace them", "Custom process actions versus Custom APIs", "Business process flow automation", "SLAs and routing rules (service scenarios)", "Avoiding loops and duplicate triggers"],
            pre: ["crm-configuration", "pp-automate"], next: ["crm-plugins", "crm-integration"], qa: "power-automate", q: "Power Automate Dataverse trigger",
            lab: "Replace a classic workflow that emails the owner on opportunity win with a cloud flow using a trigger condition.",
            tools: ["Power Automate", "Solution explorer"] }
        ] },
      { id: "develop", title: "Development", level: "Intermediate", goal: "Write client-side and server-side code the way senior CRM developers do.",
        topics: [
          { id: "crm-javascript", t: "JavaScript & the Client API", a: "develop", d: "Form scripts, web resources and the Xrm Client API.",
            learn: ["formContext, OnLoad, OnChange and OnSave events", "Xrm.WebApi for create, retrieve, update and FetchXML", "Xrm.Navigation: dialogs, side panes and custom pages", "Lookup filters with addPreSearch and addCustomFilter", "Command bar enable rules and actions", "Writing in TypeScript and debugging in the browser"],
            pre: ["crm-customize"], next: ["crm-plugins", "pp-pcf"], cert: "AB-400", qa: "javascript", q: "Dynamics 365 client API JavaScript",
            lab: "On the opportunity form, hide a section unless the account is a partner, and filter the contact lookup to the selected account's contacts.",
            tools: ["VS Code", "Browser dev tools"] },
          { id: "crm-plugins", t: "C# plug-ins & the event pipeline", a: "develop", d: "Server-side business logic that runs inside Dataverse transactions.",
            learn: ["IPlugin, IPluginExecutionContext and IOrganizationService", "Pipeline stages: pre-validation, pre-operation, post-operation", "Pre and post images, depth and shared variables", "Synchronous versus asynchronous steps and transactions", "Dependent assemblies (plug-in packages) and tracing", "Custom APIs backed by plug-ins"],
            pre: ["crm-customize", "pp-extend-dataverse"], next: ["crm-webapi", "crm-testing"], cert: "AB-400", qa: "plugins", q: "Dataverse plug-ins event pipeline",
            lab: "Write a pre-operation plug-in that blocks closing an opportunity as Won without a signed contract, with a post image for auditing.",
            tools: ["Visual Studio", "Plug-in Registration Tool", "XrmToolBox"] },
          { id: "crm-webapi", t: "Web API, SDK & FetchXML", a: "develop", d: "Read and write Dataverse data from code outside the platform.",
            learn: ["OData queries: $select, $filter, $expand", "FetchXML and aggregate queries", "Batch requests and bulk operations (CreateMultiple, UpdateMultiple)", "The .NET Dataverse ServiceClient", "App registrations, client secrets or certificates and application users", "Handling service protection limits (429 and Retry-After)"],
            pre: ["crm-plugins"], next: ["crm-integration", "az-functions"], cert: "AB-400", qa: "csharp-dotnet", q: "Dataverse Web API",
            lab: "Write a .NET console app that authenticates as an application user and upserts 1,000 contacts with UpdateMultiple and an alternate key.",
            tools: ["Postman", ".NET SDK", "XrmToolBox FetchXML Builder"] }
        ] },
      { id: "integrate", title: "Integration & data", level: "Advanced", goal: "Connect CRM to ERP, websites and other systems, and move data safely.",
        topics: [
          { id: "crm-integration", t: "Integration patterns", a: "integrate", d: "Choosing between flows, Azure, virtual tables and dual-write.",
            learn: ["Real-time versus batch, push versus pull", "Service endpoints to Azure Service Bus and webhooks", "Azure Functions and Logic Apps as integration layers", "Virtual tables for data that stays in another system", "Dual-write with Finance & Operations; Business Central integration", "SAP and other ERPs through connectors or middleware"],
            pre: ["crm-webapi", "pp-connectors"], next: ["az-integration", "crm-data-migration"], qa: "integrations", q: "Dataverse integration patterns",
            lab: "Register a Service Bus service endpoint on account update and process the message in an Azure Function that calls an external API.",
            tools: ["Plug-in Registration Tool", "Azure Service Bus", "Azure Functions"] },
          { id: "crm-data-migration", t: "Data migration", a: "data", d: "Plan, map, load and reconcile data from legacy CRMs.",
            learn: ["Mapping legacy fields to Dataverse tables", "Load order: users, accounts, contacts, then transactions", "Configuration Migration tool for reference data", "Bulk tools: Azure Data Factory, SSIS with KingswaySoft, Excel import", "Alternate keys for upserts and lookups", "Validation, reconciliation and delta loads"],
            pre: ["crm-webapi"], next: ["crm-deploy"], qa: "data-migration", q: "Dataverse data migration",
            lab: "Migrate 5,000 accounts and contacts from CSV with Azure Data Factory, then reconcile counts and owners.",
            tools: ["Configuration Migration tool", "Azure Data Factory", "KingswaySoft"] }
        ] },
      { id: "ship", title: "Security, testing & go-live", level: "Advanced", goal: "Secure, test and deploy a CRM release without surprises.",
        topics: [
          { id: "crm-security", t: "CRM security design", a: "security", d: "Business units, roles, teams and field security for real organisations.",
            learn: ["Designing the business unit structure", "Role design: least privilege and role layering", "Access teams and team templates", "Field security for sensitive data", "Hierarchy security for managers", "Auditing and data privacy (GDPR) requests"],
            pre: ["pp-security", "crm-admin"], next: ["crm-testing"], qa: "dataverse-security", q: "Dynamics 365 security model",
            lab: "Design security for a company with 3 regions: sellers see their region, regional managers see all, finance sees discount fields only.",
            tools: ["Security roles editor", "XrmToolBox Access Checker"] },
          { id: "crm-testing", t: "Testing CRM releases", a: "testing", d: "Unit, integration, UI and user acceptance testing.",
            learn: ["Unit tests for plug-ins with an in-memory context", "Integration tests against a sandbox", "UI tests with Playwright or EasyRepro", "UAT scripts written from user stories", "Regression testing before each release wave", "Performance and load testing"],
            pre: ["crm-plugins"], next: ["crm-deploy"], qa: "code-quality", q: "test Dynamics 365 plug-ins",
            lab: "Write unit tests for your ‘Won requires contract’ plug-in covering pass and fail cases.",
            tools: ["xUnit or MSTest", "FakeXrmEasy", "Playwright"] },
          { id: "crm-deploy", t: "Deployment & release management", a: "deploy", d: "Managed solutions, reference data and rollback plans.",
            learn: ["Managed solution deployment and layering", "Patches versus upgrades and holding solutions", "Moving reference data with the Configuration Migration tool", "Pipelines with approvals: DEV → UAT → PROD", "Release notes, cut-over plans and rollback", "Go-live checklist"],
            pre: ["pp-alm", "crm-testing"], next: ["crm-operate"], qa: "alm-deployment", q: "deploy Dynamics 365 managed solution",
            lab: "Write a cut-over plan for a release: solution order, data steps, smoke tests and how to roll back.",
            tools: ["Power Platform pipelines", "Azure DevOps"] }
        ] },
      { id: "run", title: "Production & Copilot", level: "Expert", goal: "Support production and add AI where it helps users.",
        topics: [
          { id: "crm-operate", t: "Production support", a: "operate", d: "Find and fix problems in a live CRM.",
            learn: ["Plug-in trace logs and system jobs", "Async operation failures and retry", "Application Insights for Dataverse", "API limits, storage and capacity alerts", "Release waves: early access testing", "Incident, problem and change management"],
            pre: ["crm-deploy", "pp-operate"], next: ["crm-copilot"], qa: "real-world-scenarios", q: "Dataverse monitoring plug-in trace log",
            lab: "Simulate a failing async plug-in, find it in system jobs and trace logs, fix it and write the incident report.",
            tools: ["XrmToolBox Plugin Trace Viewer", "Application Insights"] },
          { id: "crm-copilot", t: "Copilot & agents in CRM", a: "ai", d: "Built-in Copilot features and agents in Sales and Service.",
            learn: ["Copilot summaries, email drafting and ‘ask a question’", "Enabling Copilot features and data movement across regions", "Sales and service agents in the current release plan", "Extending Copilot in Dynamics 365 with Copilot Studio", "Responsible AI and user training"],
            pre: ["crm-overview"], next: ["cp-dataverse-crm", "sales-copilot", "cs-ai"], qa: "copilot-studio-ai", q: "Copilot in Dynamics 365",
            lab: "Turn on Copilot in Sales in a trial, generate an opportunity summary and list which data it used.",
            tools: ["Dynamics 365 app settings", "Copilot Studio"] }
        ] }
    ]
  },

  /* ======================================================= COPILOT & AGENTS */
  {
    id: "copilot", group: "core", title: "Copilot & AI agents", logo: "assets/img/logos/copilot.png",
    accent: ["#e1467c", "#7c3aed"], level: "Beginner → Expert", pace: "10–14 weeks at 6–8 hours a week",
    audience: "Makers, CRM developers and consultants moving into AI",
    tagline: "Microsoft 365 Copilot, Copilot Studio, agents and Microsoft Foundry",
    summary: "From using Copilot well to building, securing and running agents. Low-code with Agent Builder and Copilot Studio, then pro-code with Microsoft Foundry, with Dataverse and Dynamics 365 examples.",
    start: "Start with “The Copilot landscape” so you know which tool fits which job, then build your first agent in Copilot Studio.",
    certTrack: "copilot",
    stages: [
      { id: "foundations", title: "Foundations", level: "Beginner", goal: "Know the Copilot family, licensing and how to prompt well.",
        topics: [
          { id: "cp-landscape", t: "The Copilot landscape", a: "functional", d: "Which Copilot or agent tool to use for which job.",
            learn: ["Microsoft 365 Copilot Chat and Microsoft 365 Copilot", "Copilot in Dynamics 365 and Power Platform", "Agent Builder in Microsoft 365 Copilot (lightweight agents)", "Copilot Studio (low-code agents) and Microsoft Foundry (pro-code)", "Assistants versus autonomous agents", "Responsible AI principles"],
            pre: [], next: ["cp-licensing", "cp-prompting"], cert: "AB-730", qa: "copilot-studio-ai", q: "Microsoft 365 Copilot agents overview",
            lab: "Draw a one-page map of your organisation's needs and which Copilot tool covers each one.",
            tools: ["Microsoft 365 Copilot", "Copilot Studio"] },
          { id: "cp-licensing", t: "Copilot & agent licensing", a: "licensing", d: "User licences, Copilot Credits and pay-as-you-go for agents.",
            learn: ["Microsoft 365 Copilot user licences", "Copilot Studio capacity: Copilot Credits", "Pay-as-you-go billing through an Azure subscription", "How agent usage is counted and the usage estimator", "Copilot Studio environments and capacity allocation", "Watching consumption in analytics"],
            pre: ["cp-landscape"], next: ["cp-studio-basics"], cert: "AB-900", q: "Copilot Studio licensing Copilot Credits",
            lab: "Estimate monthly Copilot Credits for an internal HR agent with 400 users asking 5 questions a week.",
            tools: ["Copilot Studio agent usage estimator", "Power Platform admin center"] },
          { id: "cp-prompting", t: "Prompting & grounding", a: "ai", d: "Write prompts that give reliable, grounded answers.",
            learn: ["Goal, context, source and expectations in a prompt", "Grounding on files, SharePoint and business data", "Why models hallucinate and how to reduce it", "Instructions versus prompts in agents", "Prompt libraries and reuse"],
            pre: ["cp-landscape"], next: ["cp-agent-builder"], cert: "AB-730", q: "prompt engineering Copilot",
            lab: "Rewrite three weak prompts into strong ones and compare the answers side by side.",
            tools: ["Microsoft 365 Copilot Chat"] }
        ] },
      { id: "first-agents", title: "Build your first agents", level: "Beginner", goal: "Build and publish a useful agent, low-code.",
        topics: [
          { id: "cp-agent-builder", t: "Agent Builder in Microsoft 365 Copilot", a: "config", d: "Quick agents grounded on your files and sites.",
            learn: ["Creating an agent with instructions and starter prompts", "Knowledge: SharePoint sites, files and web", "Sharing an agent with colleagues", "Limits of Agent Builder", "Copying an agent to Copilot Studio when it grows"],
            pre: ["cp-prompting"], next: ["cp-studio-basics"], cert: "AB-620", q: "Agent Builder Microsoft 365 Copilot",
            lab: "Build a ‘Policy helper’ agent grounded on an HR SharePoint site and share it with two colleagues.",
            tools: ["Microsoft 365 Copilot"] },
          { id: "cp-studio-basics", t: "Copilot Studio fundamentals", a: "config", d: "Agents with instructions, knowledge, topics and channels.",
            learn: ["Environments and solutions in Copilot Studio", "Instructions, knowledge sources and generative orchestration", "Topics, trigger phrases, variables and entities", "The test pane and conversation transcripts", "Publishing to Teams, Microsoft 365 Copilot and websites", "Authentication options for channels"],
            pre: ["cp-agent-builder", "pp-environments"], next: ["cp-tools", "cp-dataverse-crm"], cert: "AB-620", qa: "copilot-studio-ai", q: "Copilot Studio create agent",
            lab: "Build an IT help agent with a knowledge source, one topic that collects a ticket number and a Teams channel.",
            tools: ["Copilot Studio"] }
        ] },
      { id: "tools", title: "Tools, actions & data", level: "Intermediate", goal: "Let agents do work, not just answer questions.",
        topics: [
          { id: "cp-tools", t: "Tools: flows, connectors, MCP and computer use", a: "integrate", d: "Give agents actions they can call safely.",
            learn: ["Agent flows (Power Automate inside Copilot Studio)", "Connectors and REST API tools", "Prompts as tools", "Model Context Protocol (MCP) servers", "Computer use for apps without APIs", "Human-in-the-loop approvals and confirmations"],
            pre: ["cp-studio-basics", "pp-automate"], next: ["cp-dataverse-crm", "cp-multi-agent"], cert: "AB-620", qa: "copilot-studio-ai", q: "Copilot Studio agent flows MCP",
            lab: "Add an agent flow tool that creates a ticket in Dataverse and asks the user to confirm before saving.",
            tools: ["Copilot Studio", "Power Automate"] },
          { id: "cp-dataverse-crm", t: "Agents over Dataverse & CRM", a: "integrate", d: "Answer and act on live Dynamics 365 data.",
            learn: ["Dataverse as knowledge and as a tool", "The Dataverse MCP server and Dynamics 365 MCP servers", "FetchXML queries through agent flows", "User versus maker authentication on data", "Respecting security roles in answers", "Designing confirmations for write actions"],
            pre: ["cp-tools", "crm-webapi"], next: ["cp-multi-agent", "cp-security"], cert: "AB-620", qa: "copilot-studio-ai", q: "Copilot Studio Dataverse",
            lab: "Build a sales agent that finds accounts by part of the name and lists their open opportunities, using the signed-in user's access.",
            tools: ["Copilot Studio", "Dataverse", "FetchXML Builder"] }
        ] },
      { id: "advanced", title: "Advanced & pro-code agents", level: "Advanced", goal: "Build multi-agent and pro-code solutions.",
        topics: [
          { id: "cp-multi-agent", t: "Multi-agent & autonomous agents", a: "ai", d: "Agents that hand work to other agents or act on triggers.",
            learn: ["Child agents and connected agents", "Orchestration patterns and when to split an agent", "Autonomous agents with event triggers", "Choosing models and deep reasoning", "Memory and long-running work", "Guardrails for autonomous actions"],
            pre: ["cp-tools"], next: ["cp-foundry", "cp-testing"], cert: "AI-500", q: "Copilot Studio multi-agent orchestration",
            lab: "Split a large agent into an orchestrator plus a ‘Quotes’ child agent and a ‘Products’ child agent.",
            tools: ["Copilot Studio"] },
          { id: "cp-foundry", t: "Pro-code agents with Microsoft Foundry", a: "develop", d: "Models, Foundry Agent Service and the Microsoft Agent Framework.",
            learn: ["Microsoft Foundry projects and model deployments", "Foundry Agent Service: agents, tools and memory", "Microsoft Agent Framework (Python and .NET)", "Retrieval with Azure AI Search and Foundry IQ", "Evaluations and tracing", "Publishing pro-code agents to Microsoft 365 and Copilot Studio"],
            pre: ["cp-multi-agent", "az-ai"], next: ["cp-security"], cert: "AI-103", q: "Microsoft Foundry Agent Service",
            lab: "Build a Foundry agent in Python that answers from a product catalogue index and call it from Copilot Studio.",
            tools: ["Microsoft Foundry", "VS Code", "Azure AI Search"] }
        ] },
      { id: "govern-ship", title: "Security, testing & operations", level: "Expert", goal: "Run agents safely at scale.",
        topics: [
          { id: "cp-security", t: "Agent security & governance", a: "security", d: "Identity, data policies and admin controls for agents.",
            learn: ["Authentication with Microsoft Entra ID", "Agent identities (Entra Agent ID)", "Data policies (DLP) for agent knowledge, connectors and channels", "Sensitivity labels and Microsoft Purview", "Prompt injection and content moderation", "Managing agents across the tenant"],
            pre: ["cp-studio-basics", "pp-governance"], next: ["cp-alm"], cert: "AB-650", qa: "security-governance", q: "Copilot Studio security governance",
            lab: "Apply a DLP policy that blocks an agent from using HTTP requests and check what the maker sees.",
            tools: ["Power Platform admin center", "Microsoft Purview", "Microsoft 365 admin center"] },
          { id: "cp-testing", t: "Testing & evaluating agents", a: "testing", d: "Prove an agent answers correctly before and after each change.",
            learn: ["Test sets and automated evaluations", "Evaluating multi-turn conversations", "Grading answers: correctness, grounding, tone", "Regression testing after model or knowledge changes", "Copilot Agent Kit for bulk testing"],
            pre: ["cp-studio-basics"], next: ["cp-alm"], q: "Copilot Studio evaluation testing",
            lab: "Create a 20-question evaluation set for your agent and track the score across two versions.",
            tools: ["Copilot Studio evaluations", "Copilot Agent Kit"] },
          { id: "cp-alm", t: "ALM & operations for agents", a: "deploy", d: "Ship agents through environments and watch them in production.",
            learn: ["Agents in solutions with environment variables", "Pipelines from DEV to PROD", "Publishing and versioning per channel", "Analytics: sessions, resolution, satisfaction, credits used", "Application Insights telemetry", "A feedback loop for continuous improvement"],
            pre: ["cp-testing", "pp-alm"], next: [], cert: "AB-100", qa: "alm-deployment", q: "Copilot Studio ALM",
            lab: "Move your agent from DEV to TEST with a pipeline and connect it to Application Insights.",
            tools: ["Power Platform pipelines", "Application Insights"] }
        ] }
    ]
  },

  /* ======================================================= AZURE */
  {
    id: "azure", group: "core", title: "Azure", logo: "assets/img/logos/azure.png",
    accent: ["#0078d4", "#0ea5e9"], level: "Beginner → Expert", pace: "16–20 weeks at 6–8 hours a week",
    audience: "Developers and architects who extend Dynamics 365 and Power Platform",
    tagline: "Cloud basics to integration, DevOps, security, AI and architecture",
    summary: "Azure from the first subscription to architecture, with the services Dynamics 365 and Power Platform projects use most: Entra ID, Functions, Service Bus, Logic Apps, API Management, Key Vault, monitoring and AI.",
    start: "Start with “Cloud & Azure fundamentals”. If you already build CRM plug-ins, jump to “Identity: Microsoft Entra ID” next, because every integration starts with authentication.",
    certTrack: "azure",
    stages: [
      { id: "fundamentals", title: "Cloud fundamentals", level: "Beginner", goal: "Understand Azure's structure, tools and costs.",
        topics: [
          { id: "az-fundamentals", t: "Cloud & Azure fundamentals", a: "functional", d: "Regions, subscriptions, resource groups and the shared responsibility model.",
            learn: ["IaaS, PaaS and SaaS", "Regions, availability zones and region pairs", "Management groups, subscriptions and resource groups", "Azure Resource Manager and tags", "Portal, Azure CLI, PowerShell and Cloud Shell", "Shared responsibility model"],
            pre: [], next: ["az-billing", "az-entra"], cert: "AZ-900", q: "Azure fundamentals",
            lab: "Create a free Azure account, a resource group with tags, and deploy a storage account from the CLI.",
            tools: ["Azure portal", "Azure CLI"] },
          { id: "az-billing", t: "Subscriptions, billing & cost", a: "licensing", d: "How Azure charges and how to keep costs under control.",
            learn: ["Pay-as-you-go, reservations and savings plans", "Pricing calculator and TCO", "Budgets, alerts and Cost Management", "Tagging for cost allocation", "Free tiers and dev/test pricing", "Linking Azure billing to Power Platform pay-as-you-go"],
            pre: ["az-fundamentals"], next: ["az-entra"], cert: "AZ-900", q: "Azure cost management",
            lab: "Set a monthly budget with an 80% alert on your subscription.",
            tools: ["Cost Management", "Pricing calculator"] }
        ] },
      { id: "identity", title: "Identity & secrets", level: "Beginner", goal: "Authenticate apps and protect secrets: the start of every integration.",
        topics: [
          { id: "az-entra", t: "Identity: Microsoft Entra ID", a: "security", d: "Users, groups, app registrations, managed identities and RBAC.",
            learn: ["Users, groups and conditional access", "App registrations and service principals", "OAuth 2.0 client credentials and delegated flows", "Managed identities instead of secrets", "Azure RBAC roles and scopes", "Creating a Dataverse application user"],
            pre: ["az-fundamentals"], next: ["az-keyvault", "az-functions"], cert: "SC-900", qa: "azure-app-registration", q: "Microsoft Entra ID app registration",
            lab: "Register an app, give it a Dataverse application user with a custom role and get a token with Postman.",
            tools: ["Microsoft Entra admin center", "Postman"] },
          { id: "az-keyvault", t: "Key Vault & secret management", a: "security", d: "Store keys, secrets and certificates safely.",
            learn: ["Secrets, keys and certificates", "Access with RBAC and managed identity", "Key Vault references in App Service and Functions", "Secret rotation", "Using Key Vault secrets in Power Platform environment variables"],
            pre: ["az-entra"], next: ["az-functions"], q: "Azure Key Vault",
            lab: "Store an API key in Key Vault and read it from a Power Platform environment variable of type secret.",
            tools: ["Azure Key Vault"] }
        ] },
      { id: "core", title: "Core services", level: "Intermediate", goal: "Host code and store data in Azure.",
        topics: [
          { id: "az-functions", t: "App Service & Azure Functions", a: "develop", d: "Serverless and web hosting for integration code.",
            learn: ["App Service plans and deployment slots", "Functions hosting plans, including Flex Consumption", "Triggers and bindings: HTTP, timer, Service Bus", "Durable Functions for long-running work", "Calling Dataverse from a Function with managed identity", "Container Apps for containers"],
            pre: ["az-entra"], next: ["az-integration", "az-monitor"], cert: "AI-200", qa: "integrations", q: "Azure Functions",
            lab: "Write an HTTP-triggered Function that upserts a Dataverse contact using a managed identity.",
            tools: ["VS Code", "Azure Functions Core Tools"] },
          { id: "az-data", t: "Storage & databases", a: "data", d: "Blob storage, Azure SQL, Cosmos DB and when to use each.",
            learn: ["Storage accounts: blobs, queues and tables", "Azure SQL Database", "Cosmos DB for global, flexible data", "Backups and redundancy options", "Microsoft Fabric and Link to Fabric from Dataverse"],
            pre: ["az-fundamentals"], next: ["az-integration"], cert: "DP-900", q: "Azure storage SQL database",
            lab: "Archive closed tickets from Dataverse to Blob storage as JSON with a scheduled Function.",
            tools: ["Azure Storage Explorer", "SQL Server Management Studio"] },
          { id: "az-network", t: "Networking basics", a: "setup", d: "Virtual networks, private endpoints and the Power Platform VNet gateway.",
            learn: ["Virtual networks, subnets and NSGs", "Private endpoints and private DNS", "Virtual network support for Power Platform", "Application Gateway and Front Door basics", "Hybrid connectivity: VPN and ExpressRoute"],
            pre: ["az-fundamentals"], next: ["az-security"], cert: "AZ-104", q: "Azure virtual network private endpoint",
            lab: "Put a Function behind a private endpoint and reach it from a VNet-integrated app.",
            tools: ["Azure portal"] }
        ] },
      { id: "integration", title: "Integration services", level: "Intermediate", goal: "Build reliable, decoupled integrations with CRM and ERP.",
        topics: [
          { id: "az-integration", t: "Service Bus, Event Grid, Logic Apps & APIM", a: "integrate", d: "Messaging, events, workflows and API gateways.",
            learn: ["Service Bus queues and topics, dead-lettering and sessions", "Event Grid for event routing", "Logic Apps Standard versus Consumption", "API Management: products, policies and keys", "Dataverse service endpoints to Service Bus", "Retry, idempotency and poison messages"],
            pre: ["az-functions"], next: ["az-devops", "crm-integration"], cert: "AI-200", qa: "integrations", q: "Azure Service Bus Logic Apps API Management",
            lab: "Send Dataverse account changes to a Service Bus topic, process them in a Logic App and publish an API through API Management.",
            tools: ["Service Bus Explorer", "Logic Apps designer"] }
        ] },
      { id: "devops", title: "DevOps & testing", level: "Advanced", goal: "Automate builds, infrastructure and tests.",
        topics: [
          { id: "az-devops", t: "DevOps & infrastructure as code", a: "deploy", d: "Pipelines, Bicep and safe releases.",
            learn: ["Azure DevOps Repos, Boards and Pipelines", "GitHub Actions for Azure", "Bicep or Terraform for infrastructure", "Environments, approvals and deployment slots", "Combining Azure and Power Platform deployments in one pipeline"],
            pre: ["az-functions", "pp-alm"], next: ["az-testing", "az-monitor"], cert: "AZ-400", qa: "alm-deployment", q: "Azure DevOps Bicep pipelines",
            lab: "Deploy a Function App and its Service Bus with Bicep from a pipeline, with an approval before production.",
            tools: ["Azure DevOps", "GitHub Actions", "Bicep"] },
          { id: "az-testing", t: "Testing in Azure", a: "testing", d: "Unit, integration and load tests for cloud code.",
            learn: ["Unit tests for Functions", "Integration tests against test resources", "Azure Load Testing", "Testing in staging slots before swap", "Contract tests for APIs"],
            pre: ["az-devops"], next: ["az-monitor"], q: "Azure Load Testing",
            lab: "Run a load test on your API Management endpoint and find the point where throttling starts.",
            tools: ["Azure Load Testing", "xUnit"] }
        ] },
      { id: "operate", title: "Monitor, secure & architect", level: "Expert", goal: "Run Azure solutions in production and design them well.",
        topics: [
          { id: "az-monitor", t: "Monitoring & operations", a: "operate", d: "Telemetry, alerts and dashboards.",
            learn: ["Azure Monitor and Log Analytics", "Application Insights and distributed tracing", "KQL queries", "Alerts and action groups", "Workbooks and dashboards", "Service Health and incident response"],
            pre: ["az-functions"], next: ["az-security"], cert: "AZ-104", q: "Azure Monitor Application Insights KQL",
            lab: "Write a KQL query that shows failed Function calls per hour and alert when it exceeds 5.",
            tools: ["Log Analytics", "Application Insights"] },
          { id: "az-security", t: "Security & resilience", a: "security", d: "Policy, Defender, backup and disaster recovery.",
            learn: ["Azure Policy and governance", "Microsoft Defender for Cloud", "Web Application Firewall", "Backup and site recovery", "Zero trust for integrations"],
            pre: ["az-network", "az-keyvault"], next: ["az-architecture"], cert: "SC-500", q: "Microsoft Defender for Cloud Azure Policy",
            lab: "Assign a policy that denies public storage accounts and review Defender for Cloud recommendations.",
            tools: ["Azure Policy", "Defender for Cloud"] },
          { id: "az-ai", t: "AI on Azure", a: "ai", d: "Microsoft Foundry, models and Azure AI Search.",
            learn: ["Microsoft Foundry and model deployments", "Azure OpenAI in Foundry Models", "Azure AI Search for retrieval", "Foundry Tools: speech, vision and documents", "Responsible AI and content safety"],
            pre: ["az-functions"], next: ["cp-foundry"], cert: "AI-103", q: "Microsoft Foundry Azure AI Search",
            lab: "Index a folder of PDFs in Azure AI Search and query it from a Foundry chat playground.",
            tools: ["Microsoft Foundry", "Azure AI Search"] },
          { id: "az-architecture", t: "Solution architecture", a: "operate", d: "Well-Architected design for business-app solutions.",
            learn: ["The Azure Well-Architected Framework", "Landing zones", "High availability and disaster recovery targets", "Cost, performance and security trade-offs", "Reference architectures for Dynamics 365 integrations"],
            pre: ["az-security", "az-integration"], next: [], cert: "AZ-305", qa: "solution-architect", q: "Azure Well-Architected Framework",
            lab: "Draw the architecture for a Dynamics 365 ↔ ERP integration with Service Bus, Functions and API Management, and list its failure modes.",
            tools: ["Azure Architecture Center"] }
        ] }
    ]
  },

  /* ======================================================= DYNAMICS 365 APPS */
  {
    id: "d365-sales", group: "d365-apps", title: "Dynamics 365 Sales", short: "Sales", logo: "assets/img/logos/dynamics-365.png",
    accent: ["#2563eb", "#7c3aed"], level: "Beginner → Advanced", pace: "6–8 weeks",
    audience: "Sales consultants and CRM developers",
    tagline: "Lead to cash, forecasting and sales agents",
    summary: "The Sales app from leads to invoices: product catalogue, sales acceleration, forecasting, integrations and Copilot.",
    start: "Finish ‘Core data model’ in the Dynamics 365 CRM path, then start with the lead-to-cash process.",
    certTrack: "dynamics-365-ce",
    stages: [
      { id: "fundamentals", title: "Fundamentals", level: "Beginner", goal: "Understand the sales process in the app.",
        topics: [
          { id: "sales-process", t: "Lead-to-cash process", a: "functional", d: "Leads, opportunities, quotes, orders and invoices in Sales Hub.",
            learn: ["Lead capture and qualification", "Opportunities, stages and pipeline", "Quotes, orders and invoices", "Products, price lists and discounts on lines", "Competitors, stakeholders and sales teams"],
            pre: ["crm-core-entities"], next: ["sales-config"], cert: "AB-210", qa: "dynamics-365-ce", q: "Dynamics 365 Sales",
            lab: "Run one deal end to end: lead → opportunity → quote → order → invoice.", tools: ["Sales Hub"] }
        ] },
      { id: "configure", title: "Configure", level: "Intermediate", goal: "Set Sales up for a real company.",
        topics: [
          { id: "sales-config", t: "Configure Sales Hub", a: "config", d: "Catalogue, territories, sales acceleration and process.",
            learn: ["Product families, bundles, units and price lists", "Sales territories and teams", "Sales accelerator: sequences and work list", "Opportunity business process flow", "Sales app settings"],
            pre: ["sales-process", "crm-configuration"], next: ["sales-forecast"], cert: "AB-210", q: "configure Dynamics 365 Sales",
            lab: "Build a product catalogue with one bundle and a regional price list, then create a 3-step sequence for new leads.", tools: ["Sales Hub app settings"] },
          { id: "sales-forecast", t: "Forecasting & goals", a: "data", d: "Predict revenue and measure sellers.",
            learn: ["Forecast configuration and hierarchy", "Pipeline view and deal manager", "Goals and goal metrics", "Sales dashboards and Power BI"],
            pre: ["sales-config"], next: ["sales-extend"], cert: "AB-210", q: "Dynamics 365 Sales forecasting",
            lab: "Configure a quarterly forecast by territory and review it with the deal manager.", tools: ["Forecast settings"] }
        ] },
      { id: "extend", title: "Extend & integrate", level: "Advanced", goal: "Customise pricing and connect Sales to other systems.",
        topics: [
          { id: "sales-extend", t: "Extend & integrate Sales", a: "integrate", d: "Pricing logic, Outlook and Teams, LinkedIn and ERP.",
            learn: ["Custom pricing with plug-ins", "Quote numbering and approvals", "Dynamics 365 App for Outlook and Teams collaboration", "LinkedIn Sales Navigator integration", "Sending orders to Business Central, Finance or SAP"],
            pre: ["sales-config", "crm-plugins"], next: ["sales-copilot"], qa: "plugins", q: "Dynamics 365 Sales integration",
            lab: "Add an approval when a quote discount is over 20%, then send approved orders to an ERP endpoint.", tools: ["Plug-in Registration Tool", "Power Automate"] }
        ] },
      { id: "ai", title: "AI & production", level: "Advanced", goal: "Use Copilot and agents and keep data quality high.",
        topics: [
          { id: "sales-copilot", t: "Copilot & sales agents", a: "ai", d: "Summaries, email help, scoring and sales agents.",
            learn: ["Copilot in Sales: record summaries, email drafts, meeting preparation", "Predictive lead and opportunity scoring", "Sales agents for qualification, research and closing (check the release plan)", "Extending Sales with Copilot Studio"],
            pre: ["crm-copilot"], next: ["sales-ops"], cert: "AB-210", qa: "copilot-studio-ai", q: "Copilot in Dynamics 365 Sales",
            lab: "Enable lead scoring and compare its top 10 leads with your sales team's own list.", tools: ["Sales Insights settings"] },
          { id: "sales-ops", t: "Run Sales in production", a: "operate", d: "Adoption, data quality and release waves.",
            learn: ["Adoption dashboards", "Duplicate detection and data quality", "Territory-based security", "Testing each release wave"],
            pre: ["sales-copilot", "crm-operate"], next: [], q: "Dynamics 365 Sales adoption",
            lab: "Build a ‘data quality’ dashboard: opportunities without close date, accounts without owner.", tools: ["Dashboards"] }
        ] }
    ]
  },
  {
    id: "d365-service", group: "d365-apps", title: "Dynamics 365 Customer Service", short: "Customer Service", logo: "assets/img/logos/dynamics-365.png",
    accent: ["#0d9488", "#2563eb"], level: "Beginner → Advanced", pace: "6–8 weeks",
    audience: "Service consultants and CRM developers",
    tagline: "Cases, routing, SLAs, knowledge and service agents",
    summary: "Case management from first contact to resolution: queues, unified routing, SLAs, knowledge, self-service and Copilot.",
    start: "Finish ‘Core data model’ in the CRM path, then start with case management.",
    certTrack: "dynamics-365-ce",
    stages: [
      { id: "fundamentals", title: "Fundamentals", level: "Beginner", goal: "Understand cases and the service apps.",
        topics: [
          { id: "cs-basics", t: "Case management", a: "functional", d: "Cases, queues, knowledge and the service workspace.",
            learn: ["Case lifecycle and resolution", "Queues and queue items", "Entitlements and SLAs", "Knowledge articles", "Customer Service workspace (multisession) and Customer Service Hub"],
            pre: ["crm-core-entities"], next: ["cs-config"], cert: "MB-230", qa: "dynamics-365-ce", q: "Dynamics 365 Customer Service case management",
            lab: "Create, assign, work and resolve a case from the workspace.", tools: ["Customer Service workspace"] }
        ] },
      { id: "configure", title: "Configure", level: "Intermediate", goal: "Route work and meet service targets.",
        topics: [
          { id: "cs-config", t: "Routing, SLAs & email-to-case", a: "config", d: "Unified routing, SLAs and automatic case creation.",
            learn: ["Customer Service admin center", "Unified routing: workstreams, queues and assignment methods", "SLA KPIs, warnings and pause conditions", "Automatic record creation from email", "Case forms, subjects and categories"],
            pre: ["cs-basics", "crm-configuration"], next: ["cs-knowledge"], cert: "MB-230", q: "Customer Service unified routing SLA",
            lab: "Route billing cases to a ‘Billing’ queue with a 4-hour first-response SLA.", tools: ["Customer Service admin center"] },
          { id: "cs-knowledge", t: "Knowledge management", a: "config", d: "Author, approve and publish articles for agents and customers.",
            learn: ["Article authoring and approval", "Article templates and versions", "Search providers and filters", "Publishing to a self-service portal"],
            pre: ["cs-config"], next: ["cs-extend"], cert: "MB-230", q: "Dynamics 365 knowledge management",
            lab: "Write, approve and publish three articles and find them from a case.", tools: ["Knowledge settings"] }
        ] },
      { id: "extend", title: "Extend & integrate", level: "Advanced", goal: "Self-service, scripts and integrations.",
        topics: [
          { id: "cs-extend", t: "Self-service & agent productivity", a: "integrate", d: "Portals, agent scripts, macros and integrations.",
            learn: ["Power Pages self-service portal for cases", "Agent scripts and macros", "Productivity pane and smart assist", "Teams collaboration on cases", "Customer satisfaction surveys"],
            pre: ["cs-knowledge", "pages-basics"], next: ["cs-ai"], q: "Customer Service agent scripts macros",
            lab: "Add a macro that resolves a case and emails the customer a template.", tools: ["Customer Service admin center", "Power Pages"] }
        ] },
      { id: "ai", title: "AI & production", level: "Advanced", goal: "Use Copilot and agents and measure service quality.",
        topics: [
          { id: "cs-ai", t: "Copilot, agents & analytics", a: "ai", d: "Case summaries, drafted replies, service agents and reports.",
            learn: ["Copilot: case summaries, drafted emails, ask a question", "Customer intent and case management agents", "Knowledge agents that suggest new articles", "Historical and real-time analytics", "Quality evaluation of conversations"],
            pre: ["cs-config", "crm-copilot"], next: ["cc-basics"], cert: "MB-230", qa: "copilot-studio-ai", q: "Copilot in Customer Service",
            lab: "Turn on Copilot for agents and compare handle time for 20 cases with and without it.", tools: ["Customer Service admin center"] }
        ] }
    ]
  },
  {
    id: "d365-contact-center", group: "d365-apps", title: "Dynamics 365 Contact Center", short: "Contact Center", logo: "assets/img/logos/dynamics-365.png",
    accent: ["#7c3aed", "#db2777"], level: "Intermediate → Advanced", pace: "4–6 weeks",
    audience: "Contact center engineers and service consultants",
    tagline: "Voice and digital channels with AI-first routing",
    summary: "An AI-first contact center: voice, chat and messaging channels, intelligent routing, Copilot Studio agents in front and Copilot for human agents.",
    start: "Learn Customer Service case management first, then set up one channel end to end.",
    certTrack: "dynamics-365-ce",
    stages: [
      { id: "fundamentals", title: "Fundamentals", level: "Intermediate", goal: "Understand channels and the contact center model.",
        topics: [
          { id: "cc-basics", t: "Channels & architecture", a: "functional", d: "Voice, chat, SMS, social and email in one workspace.",
            learn: ["Contact Center versus Customer Service", "Channels: voice, chat, SMS, social messaging, email", "Azure Communication Services for voice", "Copilot Studio agents as the first line", "Using Contact Center with Dynamics 365 or another CRM"],
            pre: ["cs-basics"], next: ["cc-config"], cert: "AB-250", q: "Dynamics 365 Contact Center",
            lab: "Map a customer journey from a phone call to a resolved case and mark which component handles each step.", tools: ["Copilot Service admin center"] }
        ] },
      { id: "configure", title: "Configure", level: "Intermediate", goal: "Route conversations to the right agent.",
        topics: [
          { id: "cc-config", t: "Workstreams, routing & voice", a: "config", d: "Workstreams, skills, capacity and phone numbers.",
            learn: ["Workstreams and channel setup", "Intelligent skill-based routing", "Presence and capacity profiles", "Queues, overflow and operating hours", "Phone numbers and IVR with Copilot Studio"],
            pre: ["cc-basics"], next: ["cc-ai"], cert: "AB-250", q: "Contact Center unified routing voice channel",
            lab: "Set up a chat channel with skill-based routing and an overflow rule after 5 minutes.", tools: ["Copilot Service admin center"] }
        ] },
      { id: "ai", title: "AI & operations", level: "Advanced", goal: "Automate with agents and supervise in real time.",
        topics: [
          { id: "cc-ai", t: "AI agents, supervision & analytics", a: "ai", d: "Self-service agents, live assistance and real-time dashboards.",
            learn: ["Copilot Studio agents for self-service and handoff", "Real-time transcription, summaries and suggested replies", "Sentiment and supervisor monitoring", "Real-time and historical analytics", "Containment and quality metrics"],
            pre: ["cc-config", "cp-studio-basics"], next: [], cert: "AB-250", qa: "copilot-studio-ai", q: "Contact Center Copilot real-time analytics",
            lab: "Put a Copilot Studio agent in front of the chat channel that hands off to a human with the conversation summary.", tools: ["Copilot Studio", "Copilot Service admin center"] }
        ] }
    ]
  },
  {
    id: "d365-field-service", group: "d365-apps", title: "Dynamics 365 Field Service", short: "Field Service", logo: "assets/img/logos/dynamics-365.png",
    accent: ["#ea580c", "#db2777"], level: "Beginner → Advanced", pace: "6–8 weeks",
    audience: "Field Service consultants and CRM developers",
    tagline: "Work orders, scheduling, mobile and connected assets",
    summary: "Plan, dispatch and complete on-site work: work orders, Universal Resource Scheduling, the mobile app, inventory and IoT.",
    start: "Finish the CRM ‘Foundations’ stage, then learn the work order lifecycle.",
    certTrack: "dynamics-365-ce",
    stages: [
      { id: "fundamentals", title: "Fundamentals", level: "Beginner", goal: "Understand work orders and resources.",
        topics: [
          { id: "fs-basics", t: "Work order lifecycle", a: "functional", d: "Work orders, incident types, assets and bookings.",
            learn: ["Work orders and their statuses", "Incident types, service tasks and products", "Customer assets and functional locations", "Bookable resources and bookings", "The Field Service mobile app"],
            pre: ["crm-core-entities"], next: ["fs-config"], q: "Dynamics 365 Field Service work orders",
            lab: "Create a work order from a case, book a technician and complete it on the mobile app.", tools: ["Field Service app", "Field Service mobile"] }
        ] },
      { id: "configure", title: "Configure", level: "Intermediate", goal: "Schedule the right technician at the right time.",
        topics: [
          { id: "fs-config", t: "Scheduling & agreements", a: "config", d: "Universal Resource Scheduling, territories, skills and agreements.",
            learn: ["Schedule board and schedule assistant", "Resource characteristics, territories and roles", "Resource requirements and requirement groups", "Agreements for recurring maintenance", "Inventory, warehouses and purchase orders"],
            pre: ["fs-basics"], next: ["fs-extend"], q: "Universal Resource Scheduling",
            lab: "Create a quarterly maintenance agreement that generates work orders, and schedule them with the schedule assistant.", tools: ["Schedule board"] }
        ] },
      { id: "extend", title: "Extend & integrate", level: "Advanced", goal: "Customise the mobile app and connect assets.",
        topics: [
          { id: "fs-extend", t: "Mobile, IoT & ERP integration", a: "integrate", d: "Offline mobile, connected devices and back-office systems.",
            learn: ["Mobile offline profiles and form design", "Connected Field Service with IoT alerts", "Integration with Finance or Business Central for inventory and invoices", "Frontline work in Outlook and Teams"],
            pre: ["fs-config", "crm-integration"], next: ["fs-ai"], q: "Field Service mobile offline",
            lab: "Tune the offline profile so technicians get only their next 7 days of bookings.", tools: ["Mobile offline profile"] }
        ] },
      { id: "ai", title: "AI & operations", level: "Advanced", goal: "Optimise schedules and measure field performance.",
        topics: [
          { id: "fs-ai", t: "Copilot, scheduling optimisation & KPIs", a: "ai", d: "AI-assisted scheduling and work order help.",
            learn: ["Copilot work order summaries and creation from email", "AI-assisted scheduling across the team", "Resource Scheduling Optimization", "KPIs: first-time fix rate, utilisation, travel time"],
            pre: ["fs-config", "crm-copilot"], next: [], q: "Copilot in Field Service",
            lab: "Build a dashboard with first-time fix rate and utilisation per technician.", tools: ["Field Service settings", "Power BI"] }
        ] }
    ]
  },
  {
    id: "d365-customer-insights", group: "d365-apps", title: "Dynamics 365 Customer Insights (Marketing)", short: "Customer Insights", logo: "assets/img/logos/dynamics-365.png",
    accent: ["#c026d3", "#f97316"], level: "Beginner → Advanced", pace: "6–8 weeks",
    audience: "Marketing consultants and data specialists",
    tagline: "Real-time journeys, customer data platform and AI",
    summary: "Marketing in Dynamics 365: Customer Insights – Journeys for real-time journeys, emails, forms and events, and Customer Insights – Data for unified customer profiles.",
    start: "Learn the core data model first, then start with Customer Insights – Journeys.",
    certTrack: "dynamics-365-ce",
    stages: [
      { id: "fundamentals", title: "Fundamentals", level: "Beginner", goal: "Know the two Customer Insights apps.",
        topics: [
          { id: "ci-basics", t: "Journeys versus Data", a: "functional", d: "What each Customer Insights app does and how they connect.",
            learn: ["Customer Insights – Journeys: real-time journeys, emails, forms, events", "Customer Insights – Data: a customer data platform", "Contacts, leads and profiles", "Consent and compliance basics", "The older outbound marketing is retired: use real-time journeys"],
            pre: ["crm-core-entities"], next: ["ci-journeys"], q: "Dynamics 365 Customer Insights",
            lab: "Install Customer Insights – Journeys in a trial and send a test email to a segment.", tools: ["Customer Insights – Journeys"] }
        ] },
      { id: "journeys", title: "Build journeys", level: "Intermediate", goal: "Engage customers at the right moment.",
        topics: [
          { id: "ci-journeys", t: "Real-time journeys", a: "config", d: "Triggers, emails, forms, segments and consent.",
            learn: ["Trigger-based and segment-based journeys", "Email designer, content blocks and personalisation", "Marketing forms and lead capture", "Event management and registrations", "Compliance profiles and consent", "SMS and push channels; A/B testing"],
            pre: ["ci-basics"], next: ["ci-data"], q: "Customer Insights real-time journeys",
            lab: "Build a journey: form submission → welcome email → wait 3 days → follow-up if not opened.", tools: ["Customer Insights – Journeys"] }
        ] },
      { id: "data", title: "Customer data", level: "Advanced", goal: "Unify customer data from many sources.",
        topics: [
          { id: "ci-data", t: "Customer Insights – Data", a: "data", d: "Ingest, unify and segment customer data.",
            learn: ["Data sources: Dataverse, data lakes and Fabric", "Unify: deduplicate, match and merge", "Measures and segments", "Predictions and enrichment", "Using unified segments in journeys"],
            pre: ["ci-journeys"], next: ["ci-ai"], q: "Customer Insights Data unify",
            lab: "Unify contacts from CRM and a webshop CSV and build a ‘high value, inactive 90 days’ segment.", tools: ["Customer Insights – Data"] }
        ] },
      { id: "ai", title: "AI & operations", level: "Advanced", goal: "Use Copilot and measure results.",
        topics: [
          { id: "ci-ai", t: "Copilot, analytics & deliverability", a: "ai", d: "AI-assisted content, attribution and sending health.",
            learn: ["Copilot for content ideas, segments and journeys", "Journey and email analytics", "Domain authentication (SPF, DKIM) and deliverability", "Privacy, consent and data retention"],
            pre: ["ci-journeys"], next: [], q: "Copilot Customer Insights Journeys",
            lab: "Authenticate a sending domain and compare open rates before and after.", tools: ["Customer Insights settings"] }
        ] }
    ]
  },
  {
    id: "d365-project-ops", group: "d365-apps", title: "Dynamics 365 Project Operations", short: "Project Operations", logo: "assets/img/logos/dynamics-365.png",
    accent: ["#0891b2", "#4f46e5"], level: "Intermediate → Advanced", pace: "6–8 weeks",
    audience: "Consultants for project-based service companies",
    tagline: "Quote to cash for project-based services",
    summary: "Run project-based business: sales, planning, resources, time and expenses, billing and project accounting.",
    start: "Learn Dynamics 365 Sales basics first, because projects start from opportunities and quotes.",
    certTrack: "dynamics-365-ce",
    stages: [
      { id: "fundamentals", title: "Fundamentals", level: "Intermediate", goal: "Understand the project lifecycle and deployment options.",
        topics: [
          { id: "po-basics", t: "Project lifecycle", a: "functional", d: "Quote, contract, plan, deliver, bill.",
            learn: ["Project quotes and contracts", "Projects, tasks and the work breakdown structure", "Resource roles and bookings", "Time and expense entries", "Deployment options: on Dataverse only or integrated with Dynamics 365 Finance"],
            pre: ["sales-process"], next: ["po-config"], q: "Dynamics 365 Project Operations",
            lab: "Create a project from a won quote and plan three tasks.", tools: ["Project Operations app"] }
        ] },
      { id: "configure", title: "Configure", level: "Intermediate", goal: "Set up pricing, resourcing and billing.",
        topics: [
          { id: "po-config", t: "Pricing, resourcing & billing", a: "config", d: "Price lists, resource requests, approvals and invoices.",
            learn: ["Role prices and cost prices", "Resource requests and the resource manager", "Time and expense approvals", "Billing: time and material, fixed price, milestones", "Project invoices"],
            pre: ["po-basics"], next: ["po-extend"], q: "Project Operations billing",
            lab: "Bill a T&M project: approve a week of time and create the invoice.", tools: ["Project Operations app"] }
        ] },
      { id: "extend", title: "Extend & AI", level: "Advanced", goal: "Integrate with finance and use Copilot.",
        topics: [
          { id: "po-extend", t: "Integration, APIs & Copilot", a: "integrate", d: "Finance integration, schedule APIs and AI help.",
            learn: ["Integration with Dynamics 365 Finance (project accounting)", "Project schedule APIs for custom code", "Power BI project reporting", "Copilot for status reports and risks"],
            pre: ["po-config", "crm-webapi"], next: [], q: "Project Operations schedule API",
            lab: "Create project tasks through the schedule APIs from a small .NET app.", tools: ["Dataverse SDK"] }
        ] }
    ]
  },
  {
    id: "d365-fno", group: "d365-apps", title: "Dynamics 365 Finance & Operations", short: "Finance & Operations", logo: "assets/img/logos/dynamics-365.png",
    accent: ["#1e40af", "#0d9488"], level: "Beginner → Expert", pace: "12–16 weeks",
    audience: "ERP consultants and X++ developers",
    tagline: "Finance, supply chain, X++ and integration",
    summary: "The ERP side of Dynamics 365: Finance and Supply Chain Management, setup, X++ extensions, data integration, testing and lifecycle.",
    start: "Start with navigation and legal entities. Developers should still learn the finance basics before writing X++.",
    certTrack: "finance-operations",
    stages: [
      { id: "fundamentals", title: "Fundamentals", level: "Beginner", goal: "Know the apps and how to move around.",
        topics: [
          { id: "fo-basics", t: "Finance & SCM fundamentals", a: "functional", d: "The apps, legal entities and core processes.",
            learn: ["Finance, Supply Chain Management, Commerce and Human Resources", "Legal entities, workspaces and navigation", "Procure-to-pay and order-to-cash", "Number sequences and parameters", "Environments in the Power Platform admin center and Lifecycle Services"],
            pre: [], next: ["fo-config"], cert: "MB-310", q: "Dynamics 365 Finance fundamentals",
            lab: "In a demo environment, follow one purchase order from creation to vendor payment.", tools: ["Finance and Operations apps"] }
        ] },
      { id: "configure", title: "Configure", level: "Intermediate", goal: "Set up finance and supply chain.",
        topics: [
          { id: "fo-config", t: "Financial & supply chain setup", a: "config", d: "Chart of accounts, dimensions, products and inventory.",
            learn: ["Chart of accounts, main accounts and financial dimensions", "Fiscal calendars, ledgers, AP and AR", "Products, inventory and warehouses", "Procurement and sales order setup", "Data management framework for data entities"],
            pre: ["fo-basics"], next: ["fo-develop"], cert: "MB-330", q: "Dynamics 365 Finance setup",
            lab: "Set up two financial dimensions and import 50 products with the data management framework.", tools: ["Data management workspace"] }
        ] },
      { id: "develop", title: "Develop", level: "Advanced", goal: "Extend the ERP with X++.",
        topics: [
          { id: "fo-develop", t: "X++ development", a: "develop", d: "Models, extensions, Chain of Command and data entities.",
            learn: ["Visual Studio, models and packages", "Extensions instead of overlayering", "Chain of Command and event handlers", "Tables, forms, classes and data entities", "SSRS reports and batch jobs", "Unified developer experience with Power Platform-hosted environments"],
            pre: ["fo-config"], next: ["fo-integrate"], cert: "MB-500", q: "X++ development Chain of Command",
            lab: "Add a field to sales orders with a table extension and fill it with Chain of Command on insert.", tools: ["Visual Studio", "X++"] }
        ] },
      { id: "integrate", title: "Integrate, test & AI", level: "Expert", goal: "Connect, test and keep the ERP updated.",
        topics: [
          { id: "fo-integrate", t: "Integration & lifecycle", a: "integrate", d: "OData, business events, dual-write and updates.",
            learn: ["OData and custom services", "Business events to Azure", "Dual-write and virtual entities with Dataverse", "Recurring integrations and Link to Fabric", "One Version updates and RSAT regression tests", "Copilot and finance agents"],
            pre: ["fo-develop", "crm-integration"], next: [], cert: "MB-500", qa: "integrations", q: "Dynamics 365 Finance dual-write business events",
            lab: "Send a business event when a sales order is confirmed and receive it in a Logic App.", tools: ["Business events", "Logic Apps"] }
        ] }
    ]
  },
  {
    id: "d365-bc", group: "d365-apps", title: "Dynamics 365 Business Central", short: "Business Central", logo: "assets/img/logos/business-central.png",
    accent: ["#0f766e", "#0284c7"], level: "Beginner → Advanced", pace: "8–10 weeks",
    audience: "Consultants and AL developers for small and medium businesses",
    tagline: "SMB ERP setup, AL development and integration",
    summary: "Business Central end to end: finance and posting setup, AL extensions, APIs, Dataverse integration and Copilot.",
    start: "Start with the business processes and posting groups: they explain everything you will see later in AL.",
    certTrack: "business-central",
    stages: [
      { id: "fundamentals", title: "Fundamentals", level: "Beginner", goal: "Understand BC and its core processes.",
        topics: [
          { id: "bc-basics", t: "Business Central fundamentals", a: "functional", d: "Companies, role centers and sales, purchase and inventory.",
            learn: ["Companies, environments and role centers", "Sales, purchasing and inventory processes", "General ledger and posting", "Licences: Essentials, Premium and Team Members", "Twice-yearly major updates"],
            pre: [], next: ["bc-config"], cert: "MB-800", qa: "business-central", q: "Business Central fundamentals",
            lab: "Create a sales order, ship and invoice it, then follow the ledger entries.", tools: ["Business Central"] }
        ] },
      { id: "configure", title: "Configure", level: "Intermediate", goal: "Set up a company correctly.",
        topics: [
          { id: "bc-config", t: "Setup & posting groups", a: "config", d: "Chart of accounts, posting groups, dimensions and workflows.",
            learn: ["Chart of accounts and number series", "General, customer, vendor and inventory posting groups", "Dimensions", "Approval workflows", "Configuration packages and permission sets", "Admin center: production and sandbox environments"],
            pre: ["bc-basics"], next: ["bc-develop"], cert: "MB-800", qa: "business-central", q: "Business Central posting groups",
            lab: "Set up a new item category with its own inventory posting group and post a purchase.", tools: ["Business Central admin center"] }
        ] },
      { id: "develop", title: "Develop", level: "Advanced", goal: "Build extensions in AL.",
        topics: [
          { id: "bc-develop", t: "AL development", a: "develop", d: "Extensions, events, tests and CI/CD.",
            learn: ["VS Code and the AL Language extension", "Tables, pages, codeunits and reports", "Table and page extensions", "Events: publishers and subscribers", "Test codeunits", "Per-tenant extensions versus AppSource; AL-Go for GitHub"],
            pre: ["bc-config"], next: ["bc-integrate"], cert: "MB-820", qa: "business-central", q: "Business Central AL development",
            lab: "Add a ‘Delivery window’ field to sales orders with an event subscriber that validates it.", tools: ["VS Code", "AL-Go for GitHub"] }
        ] },
      { id: "integrate", title: "Integrate & AI", level: "Advanced", goal: "Connect BC and use Copilot.",
        topics: [
          { id: "bc-integrate", t: "APIs, Dataverse & Copilot", a: "integrate", d: "Standard and custom APIs, webhooks, CRM integration and agents.",
            learn: ["Standard APIs and custom API pages", "Webhooks and the Power Automate connector", "Integration with Dynamics 365 Sales through Dataverse", "Virtual tables", "Copilot features and agents for sales and purchase"],
            pre: ["bc-develop"], next: [], cert: "MB-820", qa: "business-central", q: "Business Central API Dataverse integration",
            lab: "Expose a custom API page for items and read it from Postman with OAuth.", tools: ["Postman", "Business Central"] }
        ] }
    ]
  },

  /* ======================================================= POWER PLATFORM MODULES */
  {
    id: "pp-pages", group: "pp-modules", title: "Power Pages", logo: "assets/img/logos/power-pages.png",
    accent: ["#6d28d9", "#0ea5e9"], level: "Beginner → Advanced", pace: "4–6 weeks",
    audience: "Makers and developers building external websites",
    tagline: "Secure business websites on Dataverse",
    summary: "External and partner websites on Dataverse: design, authentication, table permissions, Liquid and JavaScript, ALM and Copilot.",
    start: "Know Dataverse tables first, then build a site from a template.",
    certTrack: "power-platform",
    stages: [
      { id: "fundamentals", title: "Fundamentals", level: "Beginner", goal: "Build and publish a site.",
        topics: [
          { id: "pages-basics", t: "Build your first site", a: "config", d: "Templates, design studio, lists and forms.",
            learn: ["Site templates and the design studio", "Pages, sections and styling", "Lists and forms on Dataverse tables", "Site visibility (private or public)", "Licensing: authenticated and anonymous users"],
            pre: ["pp-dataverse"], next: ["pages-security"], qa: "power-pages", q: "Power Pages create site",
            lab: "Build a partner site with a list of open tickets and a ‘new ticket’ form.", tools: ["Power Pages design studio"] }
        ] },
      { id: "secure", title: "Secure", level: "Intermediate", goal: "Control who sees what.",
        topics: [
          { id: "pages-security", t: "Authentication & table permissions", a: "security", d: "Identity providers, web roles and record access.",
            learn: ["Identity providers: Microsoft Entra ID, Entra External ID, social and local sign-in", "Web roles", "Table permissions: global, contact, account, parent, self", "Page permissions", "Security scan and web application firewall"],
            pre: ["pages-basics"], next: ["pages-develop"], qa: "power-pages", q: "Power Pages table permissions",
            lab: "Let signed-in contacts see only their own account's tickets.", tools: ["Power Pages security workspace"] }
        ] },
      { id: "develop", title: "Develop", level: "Advanced", goal: "Customise beyond the designer.",
        topics: [
          { id: "pages-develop", t: "Liquid, JavaScript & the portal Web API", a: "develop", d: "Templates and code for custom behaviour.",
            learn: ["Liquid tags, objects and web templates", "JavaScript and the portal Web API", "Site settings", "Editing sites in VS Code with the Power Platform CLI", "Single-page app (code) sites"],
            pre: ["pages-security"], next: ["pages-operate"], qa: "power-pages", q: "Power Pages Liquid Web API",
            lab: "Show a custom ticket dashboard with Liquid and update a ticket with the portal Web API.", tools: ["VS Code", "pac pages"] }
        ] },
      { id: "operate", title: "Ship & operate", level: "Advanced", goal: "Deploy and run sites in production.",
        topics: [
          { id: "pages-operate", t: "ALM, performance & Copilot", a: "deploy", d: "Solutions, caching and AI on sites.",
            learn: ["Enhanced data model and solution-based ALM", "Pipelines for sites", "Caching, CDN and site checker", "Copilot in Power Pages and adding an agent to a site"],
            pre: ["pages-develop", "pp-alm"], next: [], qa: "power-pages", q: "Power Pages ALM",
            lab: "Deploy your site from DEV to TEST with a pipeline and run site checker.", tools: ["Power Platform pipelines"] }
        ] }
    ]
  },
  {
    id: "pp-bi", group: "pp-modules", title: "Power BI", logo: "assets/img/logos/power-bi.png",
    accent: ["#ca8a04", "#ea580c"], level: "Beginner → Advanced", pace: "6–8 weeks",
    audience: "Analysts, consultants and developers who report on CRM data",
    tagline: "Models, DAX, embedded reports and Fabric",
    summary: "Turn Dataverse and ERP data into reports: Power Query, star schemas, DAX, security, embedding in apps and Microsoft Fabric.",
    start: "Start with Power BI Desktop and one Dataverse table.",
    certTrack: "power-platform",
    stages: [
      { id: "fundamentals", title: "Fundamentals", level: "Beginner", goal: "Build your first report.",
        topics: [
          { id: "bi-basics", t: "Power BI fundamentals", a: "data", d: "Desktop, service, Power Query and visuals.",
            learn: ["Power BI Desktop and the Power BI service", "Power Query for cleaning data", "Visuals, slicers and drill-through", "Workspaces and apps", "Licences: Free, Pro, Premium Per User and Fabric capacity"],
            pre: [], next: ["bi-model"], cert: "PL-300", qa: "ssrs-ssis", q: "Power BI fundamentals",
            lab: "Connect to Dataverse opportunities and build a pipeline-by-stage report.", tools: ["Power BI Desktop"] }
        ] },
      { id: "model", title: "Model & DAX", level: "Intermediate", goal: "Model data well and write measures.",
        topics: [
          { id: "bi-model", t: "Data modelling, DAX & security", a: "data", d: "Star schema, measures and row-level security.",
            learn: ["Star schema and relationships", "DAX measures and time intelligence", "Row-level security", "Connecting to Dataverse: connector, TDS endpoint, Fabric link", "Performance analyzer"],
            pre: ["bi-basics"], next: ["bi-embed"], cert: "PL-300", q: "Power BI DAX data modeling",
            lab: "Add ‘Won revenue YTD’ and ‘Win rate’ measures and RLS by sales territory.", tools: ["Power BI Desktop", "DAX Studio"] }
        ] },
      { id: "embed", title: "Embed & deploy", level: "Advanced", goal: "Put reports where users work.",
        topics: [
          { id: "bi-embed", t: "Embedding, deployment & Fabric", a: "deploy", d: "Reports in apps, deployment pipelines and Fabric.",
            learn: ["Embedding reports in model-driven apps and Teams", "Paginated reports", "Deployment pipelines and Git integration (PBIP)", "Microsoft Fabric lakehouses and Link to Fabric", "Copilot in Power BI and governance"],
            pre: ["bi-model", "pp-model-driven"], next: [], cert: "PL-300", q: "Power BI embed model-driven app",
            lab: "Embed your sales report on the account form, filtered to the current account.", tools: ["Power BI service", "Microsoft Fabric"] }
        ] }
    ]
  },
  {
    id: "pp-rpa", group: "pp-modules", title: "Power Automate Desktop & Process Mining", short: "Desktop flows & RPA", logo: "assets/img/logos/power-automate.png",
    accent: ["#1d4ed8", "#06b6d4"], level: "Intermediate → Advanced", pace: "4–6 weeks",
    audience: "Automation developers",
    tagline: "RPA, hosted machines and finding what to automate",
    summary: "Automate desktop and legacy apps with desktop flows, scale them on machines and use process mining to find what is worth automating.",
    start: "Learn cloud flows first; desktop flows are usually started from them.",
    certTrack: "power-platform",
    stages: [
      { id: "fundamentals", title: "Fundamentals", level: "Intermediate", goal: "Build a desktop flow.",
        topics: [
          { id: "rpa-basics", t: "Desktop flows", a: "develop", d: "Recorder, actions, UI elements and variables.",
            learn: ["RPA versus API automation", "Power Automate for desktop, recorder and actions", "UI and web automation", "Excel and file actions", "Error handling and subflows", "Licences for attended and unattended runs"],
            pre: ["pp-automate"], next: ["rpa-scale"], qa: "power-automate", q: "Power Automate desktop flows",
            lab: "Automate copying invoice totals from a desktop app into Excel.", tools: ["Power Automate for desktop"] }
        ] },
      { id: "scale", title: "Scale & optimise", level: "Advanced", goal: "Run bots reliably and find new candidates.",
        topics: [
          { id: "rpa-scale", t: "Machines, queues & process mining", a: "operate", d: "Unattended runs, hosted machines and process insights.",
            learn: ["Machines, machine groups and hosted machines", "Calling desktop flows from cloud flows", "Work queues", "Monitoring desktop flow runs", "Process mining and task mining"],
            pre: ["rpa-basics"], next: ["rpa-ai"], q: "Power Automate hosted machine process mining",
            lab: "Run your desktop flow unattended on a hosted machine from a scheduled cloud flow.", tools: ["Power Automate machines", "Process mining"] }
        ] },
      { id: "ai", title: "AI-powered automation", level: "Advanced", goal: "Combine RPA with AI.",
        topics: [
          { id: "rpa-ai", t: "AI in automation", a: "ai", d: "Copilot, document processing and computer use.",
            learn: ["Copilot in Power Automate", "AI Builder document processing in flows", "Computer use in Copilot Studio as an alternative to scripted RPA", "Automation CoE and the Automation Kit"],
            pre: ["rpa-scale", "aib-basics"], next: [], q: "AI Builder document processing Power Automate",
            lab: "Read invoices with AI Builder and let the desktop flow enter them only when confidence is high.", tools: ["AI Builder", "Power Automate"] }
        ] }
    ]
  },
  {
    id: "pp-aibuilder", group: "pp-modules", title: "AI Builder & prompts", short: "AI Builder", logo: "assets/img/logos/power-platform.png",
    accent: ["#9333ea", "#2563eb"], level: "Beginner → Advanced", pace: "3–4 weeks",
    audience: "Makers adding AI to apps and flows",
    tagline: "Document processing, prediction and prompts",
    summary: "Prebuilt and custom AI models and prompts that you can use in Power Apps, Power Automate and Copilot Studio.",
    start: "Start with a prebuilt model in a flow, then move to prompts.",
    certTrack: "power-platform",
    stages: [
      { id: "fundamentals", title: "Fundamentals", level: "Beginner", goal: "Use prebuilt models.",
        topics: [
          { id: "aib-basics", t: "Prebuilt & custom models", a: "ai", d: "What AI Builder can do and how capacity works.",
            learn: ["Prebuilt models: text recognition, sentiment, invoices, receipts", "Custom models: document processing, prediction, classification", "Training data and confidence scores", "Capacity and credits (check current licensing)"],
            pre: ["pp-automate"], next: ["aib-prompts"], qa: "copilot-studio-ai", q: "AI Builder models",
            lab: "Process receipts from an email attachment and save the totals to Dataverse.", tools: ["AI Builder", "Power Automate"] }
        ] },
      { id: "prompts", title: "Prompts", level: "Intermediate", goal: "Build reusable prompts.",
        topics: [
          { id: "aib-prompts", t: "Prompts in apps, flows and agents", a: "ai", d: "Grounded prompts with structured output.",
            learn: ["Writing prompts with inputs", "Grounding on Dataverse data", "JSON output for flows", "Calling prompts from Power Fx, flows and Copilot Studio", "Choosing a model"],
            pre: ["aib-basics", "cp-prompting"], next: ["aib-govern"], qa: "copilot-studio-ai", q: "AI Builder prompts",
            lab: "Create a prompt that classifies a ticket's urgency from its description and returns JSON.", tools: ["Prompt builder"] }
        ] },
      { id: "govern", title: "Govern", level: "Advanced", goal: "Use AI responsibly in production.",
        topics: [
          { id: "aib-govern", t: "Responsible AI & ALM", a: "security", d: "Testing, monitoring and shipping AI features.",
            learn: ["Human review for low-confidence results", "Testing prompts with sample data", "Prompts and models in solutions", "Monitoring usage and capacity", "Responsible AI checks"],
            pre: ["aib-prompts", "pp-alm"], next: [], qa: "security-governance", q: "AI Builder responsible AI",
            lab: "Add a human-approval step when the model's confidence is under 0.7.", tools: ["Power Automate approvals"] }
        ] }
    ]
  },
  {
    id: "pp-dataverse-deep", group: "pp-modules", title: "Dataverse deep dive", logo: "assets/img/logos/dataverse.png",
    accent: ["#15803d", "#0d9488"], level: "Intermediate → Expert", pace: "4–6 weeks",
    audience: "Developers and architects",
    tagline: "Advanced modelling, performance, data integration and compliance",
    summary: "What architects need to know about Dataverse: advanced tables, limits and performance, Fabric and virtual tables, and data governance.",
    start: "Finish the Power Platform ‘Dataverse’ stage first.",
    certTrack: "power-platform",
    stages: [
      { id: "model", title: "Advanced modelling", level: "Intermediate", goal: "Pick the right table and column types.",
        topics: [
          { id: "dv-model", t: "Advanced table & column types", a: "customize", d: "Elastic, virtual and activity tables, file columns and more.",
            learn: ["Elastic tables for high volume", "Polymorphic lookups", "File and image columns", "Formula columns", "Long-term data retention"],
            pre: ["pp-dataverse"], next: ["dv-performance"], qa: "dataverse-security", q: "Dataverse elastic tables",
            lab: "Store IoT readings in an elastic table and compare insert speed with a standard table.", tools: ["Maker portal"] }
        ] },
      { id: "performance", title: "Performance & limits", level: "Advanced", goal: "Build solutions that scale.",
        topics: [
          { id: "dv-performance", t: "API limits & performance", a: "operate", d: "Service protection limits, bulk APIs and query tuning.",
            learn: ["Service protection and request limits", "Bulk operations and batching", "Efficient FetchXML and column selection", "Dataverse search", "Storage capacity management"],
            pre: ["dv-model", "crm-webapi"], next: ["dv-integrate"], qa: "dataverse-security", q: "Dataverse API limits",
            lab: "Load 50,000 rows with and without CreateMultiple and record the time and throttling.", tools: [".NET SDK"] }
        ] },
      { id: "integrate", title: "Data integration", level: "Advanced", goal: "Share Dataverse data with analytics and agents.",
        topics: [
          { id: "dv-integrate", t: "Fabric, virtual tables & MCP", a: "integrate", d: "Analytics links, external data and agent access.",
            learn: ["Link to Microsoft Fabric and Azure Synapse Link", "Virtual tables over SQL and SharePoint", "Change tracking and webhooks", "The Dataverse MCP server for agents"],
            pre: ["dv-performance"], next: ["dv-govern"], qa: "integrations", q: "Dataverse Link to Fabric virtual tables",
            lab: "Link an environment to Fabric and query account data with SQL.", tools: ["Microsoft Fabric"] }
        ] },
      { id: "govern", title: "Data governance", level: "Expert", goal: "Meet security and compliance needs.",
        topics: [
          { id: "dv-govern", t: "Compliance & data protection", a: "security", d: "Auditing, retention, keys and network controls.",
            learn: ["Auditing and audit retention", "Backup and restore", "Data residency and environment regions", "Customer-managed keys", "IP firewall and Customer Lockbox", "Privacy requests"],
            pre: ["dv-integrate", "pp-security"], next: [], qa: "security-governance", q: "Dataverse auditing customer managed key",
            lab: "Write a data-protection checklist for a healthcare client's Dataverse environment.", tools: ["Power Platform admin center"] }
        ] }
    ]
  },
  {
    id: "pp-sharepoint", group: "pp-modules", title: "SharePoint & SPFx", logo: "assets/img/logos/sharepoint.png",
    accent: ["#0f766e", "#2563eb"], level: "Beginner → Advanced", pace: "4–6 weeks",
    audience: "Makers and developers working with documents and intranets",
    tagline: "Lists, documents, CRM document management and SPFx",
    summary: "SharePoint as a data source and document store for Power Platform and Dynamics 365, plus SPFx development and migrations.",
    start: "Learn lists and libraries first, then when to choose SharePoint over Dataverse.",
    certTrack: "power-platform",
    stages: [
      { id: "fundamentals", title: "Fundamentals", level: "Beginner", goal: "Use SharePoint well with Power Platform.",
        topics: [
          { id: "sp-basics", t: "Sites, lists & libraries", a: "config", d: "SharePoint as data and documents for apps.",
            learn: ["Team and communication sites", "Lists, libraries, columns and content types", "Permissions and sharing", "SharePoint as a Power Apps data source: delegation and limits", "SharePoint versus Dataverse"],
            pre: ["pp-overview"], next: ["sp-integrate"], qa: "sharepoint-spfx", q: "SharePoint lists libraries",
            lab: "Build a canvas app on a SharePoint list and test delegation with 3,000 items.", tools: ["SharePoint", "Power Apps"] }
        ] },
      { id: "integrate", title: "Integrate", level: "Intermediate", goal: "Manage CRM documents in SharePoint.",
        topics: [
          { id: "sp-integrate", t: "Dynamics 365 document management", a: "integrate", d: "Server-based SharePoint integration and document flows.",
            learn: ["Server-based SharePoint integration", "Document locations per table", "OneDrive and Teams files", "Document approvals with Power Automate"],
            pre: ["sp-basics", "crm-admin"], next: ["sp-spfx"], qa: "sharepoint-spfx", q: "Dynamics 365 SharePoint document management",
            lab: "Enable document management for Account and Opportunity and upload a file from the form.", tools: ["Advanced settings"] }
        ] },
      { id: "develop", title: "Develop", level: "Advanced", goal: "Build custom SharePoint experiences.",
        topics: [
          { id: "sp-spfx", t: "SharePoint Framework (SPFx)", a: "develop", d: "Web parts and extensions with React.",
            learn: ["Node, the Yeoman generator and the workbench", "React web parts", "Extensions: application customizers, field customizers, command sets", "PnPjs and Microsoft Graph", "Deploying to the app catalog"],
            pre: ["sp-basics"], next: ["sp-govern"], qa: "sharepoint-spfx", q: "SharePoint Framework SPFx",
            lab: "Build a web part that lists your open CRM tickets through a secured API.", tools: ["VS Code", "Node.js", "PnPjs"] }
        ] },
      { id: "govern", title: "Migrate & govern", level: "Advanced", goal: "Move and protect content.",
        topics: [
          { id: "sp-govern", t: "Migration & governance", a: "operate", d: "Migrations, information architecture and protection.",
            learn: ["SharePoint Migration Tool and ShareGate", "Information architecture and hubs", "Sensitivity labels and retention", "SharePoint agents and Copilot readiness"],
            pre: ["sp-spfx"], next: [], qa: "sharepoint-spfx", q: "SharePoint migration governance",
            lab: "Plan a tenant-to-tenant migration for 3 sites: mapping, permissions and cut-over.", tools: ["ShareGate", "SharePoint admin center"] }
        ] }
    ]
  }
];

window.LWA_LP_GROUPS = [
  { id: "power-platform", path: "power-platform" },
  { id: "dynamics-crm", path: "dynamics-crm" },
  { id: "copilot", path: "copilot" },
  { id: "azure", path: "azure" },
  { id: "d365-apps", title: "Dynamics 365 apps", logo: "assets/img/logos/dynamics-365.png", accent: ["#4f46e5", "#db2777"],
    tagline: "Sales, Customer Service, Contact Center, Field Service, Customer Insights, Project Operations, Finance & Operations, Business Central",
    paths: ["d365-sales", "d365-service", "d365-contact-center", "d365-field-service", "d365-customer-insights", "d365-project-ops", "d365-fno", "d365-bc"] },
  { id: "pp-modules", title: "Power Platform modules", logo: "assets/img/logos/power-apps.png", accent: ["#7c3aed", "#0ea5e9"],
    tagline: "Power Pages, Power BI, desktop flows, AI Builder, Dataverse deep dive, SharePoint & SPFx",
    paths: ["pp-pages", "pp-bi", "pp-rpa", "pp-aibuilder", "pp-dataverse-deep", "pp-sharepoint"] }
];

window.LWA_LP_ROUTES = [
  { id: "new", icon: "🌱", label: "New to Microsoft business apps",
    note: "Learn the platform first, then one CRM app, then AI.",
    steps: ["pp-overview", "pp-licensing", "pp-environments", "pp-dataverse", "pp-model-driven", "pp-automate", "crm-overview", "crm-core-entities", "cp-landscape"] },
  { id: "developer", icon: "💻", label: "Developer (C#, JavaScript)",
    note: "Data model first, then client code, server code, integration and ALM.",
    steps: ["pp-dataverse", "pp-solutions", "crm-javascript", "crm-plugins", "crm-webapi", "pp-pcf", "az-entra", "az-functions", "pp-alm", "cp-tools"] },
  { id: "consultant", icon: "🧭", label: "Functional consultant",
    note: "Processes and configuration first; code only where you need it.",
    steps: ["crm-overview", "crm-licensing", "crm-core-entities", "crm-admin", "crm-configuration", "sales-process", "cs-basics", "crm-security", "crm-testing", "crm-copilot"] },
  { id: "admin", icon: "🛡️", label: "Admin",
    note: "Licensing, environments, security, governance and operations.",
    steps: ["pp-licensing", "pp-environments", "crm-admin", "pp-security", "pp-governance", "pp-alm", "pp-operate", "cp-security"] },
  { id: "ai", icon: "🤖", label: "AI agent builder",
    note: "Copilot basics, Copilot Studio, tools over CRM data, then pro-code.",
    steps: ["cp-landscape", "cp-prompting", "cp-agent-builder", "cp-studio-basics", "cp-tools", "cp-dataverse-crm", "cp-multi-agent", "cp-foundry", "cp-security", "cp-testing"] },
  { id: "architect", icon: "🏛️", label: "Future solution architect",
    note: "Governance, integration, security and architecture across the stack.",
    steps: ["pp-governance", "crm-security", "crm-integration", "az-integration", "dv-performance", "az-security", "az-architecture", "cp-multi-agent", "pp-alm"] }
];
