/* ==========================================================================
   INTERVIEW TOPICS
   --------------------------------------------------------------------------
   id = file name in data/questions/ (data/questions/<id>.md)
   part = group on the Interview Questions page (see LWA_PARTS)
   short = label in the topic menu, featured = shown on the home page
   To add a topic: add an entry below and create data/questions/<id>.md
   (copy any existing file as a template). The order here is the order on the site.
   ========================================================================== */
window.LWA_PARTS = [
  { id: "core", title: "Core Dynamics 365 development" },
  { id: "integration", title: "Azure & integrations" },
  { id: "data", title: "Data, reporting & documents" },
  { id: "governance", title: "Security, governance & tools" },
  { id: "platform", title: "Power Platform advanced" },
  { id: "devops", title: "DevOps & delivery" },
  { id: "senior", title: "Senior & architect level" }
];

window.LWA_TOPICS = [
  {
    id: "dynamics-365-ce", part: "core", short: "Dynamics 365",
    title: "Dynamics 365 CE Fundamentals",
    icon: "🧭", logo: "assets/img/logos/dynamics-365.png", featured: true,
    description: "Core CRM concepts, CE vs F&O, activities, workflows vs flows and real troubleshooting scenarios."
  },
  {
    id: "plugins", part: "core", short: "Plugins",
    title: "Plugins & Event Pipeline (C#)",
    icon: "🧩", featured: true,
    description: "Pipeline stages, images, depth, transactions, impersonation, Custom APIs, testing and performance."
  },
  {
    id: "javascript", part: "core", short: "JavaScript",
    title: "JavaScript & Client API",
    icon: "⚡", logo: "assets/img/logos/javascript.png", featured: true,
    description: "Form events, formContext, Web API calls, async OnLoad/OnSave, lookups, command bar and dialogs."
  },
  {
    id: "csharp-dotnet", part: "core", short: "C# & .NET",
    title: "C# & .NET for Dynamics 365",
    icon: "💻", logo: "assets/img/logos/dotnet.png",
    description: "OOP and SOLID, LINQ, early vs late bound, IOrganizationService, QueryExpression vs FetchXML and paging."
  },
  {
    id: "power-automate", part: "core", short: "Power Automate",
    title: "Power Automate",
    icon: "🔄", logo: "assets/img/logos/power-automate.png", featured: true,
    description: "Cloud flows, Dataverse triggers, approvals, error handling, custom connectors, limits and performance."
  },
  {
    id: "power-apps", part: "core", short: "Power Apps",
    title: "Power Apps (Canvas & Model-Driven)",
    icon: "📱", logo: "assets/img/logos/power-apps.png", featured: true,
    description: "Canvas vs model-driven, Power Fx, delegation, forms, custom pages, offline and security."
  },
  {
    id: "dataverse-security", part: "core", short: "Dataverse",
    title: "Dataverse & Security Model",
    icon: "🔐", logo: "assets/img/logos/dataverse.png", featured: true,
    description: "Tables, relationships, alternate keys, calculated and rollup columns, auditing and the security model."
  },
  {
    id: "integrations", part: "integration", short: "Azure integration",
    title: "Azure Integration & Web API",
    icon: "🔗", logo: "assets/img/logos/azure.png", featured: true,
    description: "Integration options, OAuth, Azure Functions, Service Bus, webhooks, Custom APIs, retries and monitoring."
  },
  {
    id: "azure-app-registration", part: "integration", short: "App registration",
    title: "Azure App Registration",
    icon: "🪪", logo: "assets/img/logos/azure.png",
    description: "Client ID and tenant, secrets vs certificates, application users, admin consent and secret rotation."
  },
  {
    id: "business-central", part: "integration", short: "Business Central",
    title: "Business Central Integration",
    icon: "📊", logo: "assets/img/logos/business-central.png",
    description: "Syncing accounts, customers and orders, BC APIs, duplicates, ID mapping and conflict resolution."
  },
  {
    id: "sap-integration", part: "integration", short: "SAP",
    title: "SAP Integration",
    icon: "🏭",
    description: "SAP OData and REST, middleware, order and invoice sync, high volumes and failed transactions."
  },
  {
    id: "hmrc-integration", part: "integration", short: "HMRC",
    title: "HMRC Integration",
    icon: "🧾",
    description: "HMRC APIs, OAuth, sandbox vs production, VAT obligations, fraud prevention headers and Gift Aid."
  },
  {
    id: "whatsapp-integration", part: "integration", short: "WhatsApp",
    title: "WhatsApp Integration",
    icon: "💬",
    description: "WhatsApp Business and Cloud API, templates, webhooks, linking chats to contacts and cases, consent."
  },
  {
    id: "sms-integration", part: "integration", short: "SMS",
    title: "SMS Integration",
    icon: "📲",
    description: "Twilio and Azure Communication Services, automated and bulk SMS, replies, OTP and opt-out."
  },
  {
    id: "data-migration", part: "data", short: "Data migration",
    title: "Data Migration",
    icon: "🚚",
    description: "Tools, mapping, lookups, validation, dataflows, incremental loads, cutover, rollback and large volumes."
  },
  {
    id: "ssrs-ssis", part: "data", short: "SSRS & SSIS",
    title: "SSRS & SSIS",
    icon: "📈",
    description: "Reports, parameters and subreports, SSIS and KingswaySoft ETL, incremental loads and error handling."
  },
  {
    id: "sharepoint-spfx", part: "data", short: "SharePoint",
    title: "SharePoint & SPFx",
    icon: "📁", logo: "assets/img/logos/sharepoint.png",
    description: "Document management with Dynamics 365, folders, permissions, SPFx and tenant migrations."
  },
  {
    id: "security-governance", part: "governance", short: "Governance",
    title: "Security & Governance",
    icon: "🛡️", logo: "assets/img/logos/power-platform.png",
    description: "Environment vs record security, DLP, Managed Environments, auditing, Purview, backup and least privilege."
  },
  {
    id: "xrmtoolbox", part: "governance", short: "XrmToolBox",
    title: "XrmToolBox",
    icon: "🧰",
    description: "FetchXML Builder, Early Bound Generator, Bulk Data Updater, User Security Manager and safe production use."
  },
  {
    id: "code-quality", part: "governance", short: "Code quality",
    title: "SonarQube & Code Quality",
    icon: "✅",
    description: "Code smells, vulnerabilities, complexity, quality gates, pipelines and clean plugin code."
  },
  {
    id: "power-pages", part: "platform", short: "Power Pages",
    title: "Power Pages & Liquid",
    icon: "🌐", logo: "assets/img/logos/power-pages.png",
    description: "Site set-up, web roles, page and table permissions, forms, Liquid, Web API and portal security."
  },
  {
    id: "pcf-controls", part: "platform", short: "PCF",
    title: "PCF Controls",
    icon: "🧱",
    description: "Field vs dataset controls, manifest, lifecycle, React controls, deployment and a real control."
  },
  {
    id: "copilot-studio-ai", part: "platform", short: "Copilot & AI",
    title: "Copilot, Copilot Studio & AI",
    icon: "🤖", logo: "assets/img/logos/copilot.png", featured: true,
    description: "Copilot in Dynamics 365, Copilot Studio agents, AI Builder, prompts, governance and responsible AI."
  },
  {
    id: "alm-deployment", part: "devops", short: "ALM & DevOps",
    title: "ALM, DevOps & Deployment",
    icon: "🚀", logo: "assets/img/logos/azure-devops.png", featured: true,
    description: "Solutions and layering, CI/CD, pac CLI, environment variables, branching, releases and rollback."
  },
  {
    id: "real-world-scenarios", part: "senior", short: "Scenarios",
    title: "Real-World Scenarios",
    icon: "🔥", featured: true,
    description: "Senior-level troubleshooting and design: plugins, performance, integrations, migration and incidents."
  },
  {
    id: "solution-architect", part: "senior", short: "Architect",
    title: "Solution Architect & Leadership",
    icon: "🏛️",
    description: "Architecture, feasibility, HLD vs LLD, design patterns, technical debt, estimation and leadership."
  }
];
