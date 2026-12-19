/* ==========================================================================
   MICROSOFT CERTIFICATION ROADMAPS  (certifications.html)
   --------------------------------------------------------------------------
   Checked against Microsoft Learn in December 2026. Microsoft changes exams
   often, so check https://learn.microsoft.com/credentials before you book.

   Each track is one road:
     stops    the stages along the road, in order (Beginner → Advanced)
     goal     the destination at the end of the road
     retired  exams that retired recently, and what replaced them

   Each certification:
     code     exam code, e.g. "PL-900" (the badge and the Microsoft Learn link use it)
     name     certification name (without "Microsoft Certified:")
     level    "fundamentals" | "associate" | "expert" | "business"
     status   optional: "new" (new in 2026) | "beta" | "renamed" (new exam code)
     note     one short line
     earned   true if Ans has earned it (shows "Earned by Ans")
     type     "learn" for a free learning path instead of an exam (needs url)
     url      optional, replaces the Microsoft Learn exam link
   ========================================================================== */
window.LWA_CERT_LEVELS = {
  fundamentals: { label: "Fundamentals", stage: "Beginner" },
  associate: { label: "Associate", stage: "Intermediate" },
  expert: { label: "Expert", stage: "Advanced" },
  business: { label: "Business", stage: "Business roles" }
};

window.LWA_CERT_CHECKED = "December 2026";

window.LWA_CERT_TRACKS = [
  {
    id: "power-platform",
    title: "Power Platform",
    icon: "⚡",
    logo: "assets/img/logos/power-platform.png",
    tagline: "Low-code apps, automation, data and agents",
    summary: "From your first app to architecting AI-first business solutions. In 2026 the AB-series exams replaced PL-200 and the PL-600 architect exam.",
    stops: [
      {
        title: "Foundation", stage: "Beginner",
        text: "Learn what Power Apps, Power Automate, Power BI, Dataverse and Copilot Studio do, and how they fit together.",
        certs: [
          { code: "PL-900", name: "Power Platform Fundamentals", level: "fundamentals", note: "Start here. Fundamentals certifications don't expire.", earned: true }
        ]
      },
      {
        title: "Build intelligent apps", stage: "Intermediate",
        text: "Build model-driven and canvas apps, Dataverse data models, flows and Copilot features, without code.",
        certs: [
          { code: "AB-410", name: "Intelligent Applications Builder Associate", level: "associate", status: "new", note: "Replaced PL-200, which retired on August 31, 2026." }
        ]
      },
      {
        title: "Extend with code", stage: "Intermediate",
        text: "Plug-ins, JavaScript, PCF controls, custom connectors, the Web API and ALM.",
        certs: [
          { code: "AB-400", name: "Power Platform Developer Associate", level: "associate", status: "renamed", note: "The PL-400 exam became AB-400 on October 16, 2026. Same certification." }
        ]
      },
      {
        title: "Specialize", stage: "Advanced",
        text: "Pick the area you want to lead in: data and reporting, or AI agents.",
        certs: [
          { code: "PL-300", name: "Power BI Data Analyst Associate", level: "associate", note: "Data models, DAX and reports." },
          { code: "AB-620", name: "AI Agent Builder Associate", level: "associate", status: "new", note: "Enterprise agents in Copilot Studio." }
        ]
      }
    ],
    goal: {
      title: "Agentic AI Business Solutions Architect",
      text: "Design AI-first solutions across Power Platform, Dynamics 365, Copilot Studio and Azure.",
      certs: [
        { code: "AB-100", name: "Agentic AI Business Solutions Architect", level: "expert", status: "new", note: "Needs one associate certification first, such as AB-410, AB-400 or AB-620." }
      ]
    },
    retired: [
      { code: "PL-600", name: "Power Platform Solution Architect Expert", date: "June 30, 2026", next: "AB-100" },
      { code: "PL-500", name: "Power Automate RPA Developer Associate", date: "June 30, 2026", next: "" },
      { code: "PL-200", name: "Power Platform Functional Consultant Associate", date: "August 31, 2026", next: "AB-410" }
    ]
  },
  {
    id: "dynamics-365-ce",
    title: "Dynamics 365 CE (CRM)",
    icon: "🧭",
    logo: "assets/img/logos/dynamics-365.png",
    tagline: "Sales, Customer Service and Contact Center",
    summary: "The customer engagement path for CRM consultants and developers. The CRM fundamentals exam (MB-910) is gone, so the journey now starts with Power Platform.",
    stops: [
      {
        title: "Foundation", stage: "Beginner",
        text: "Dynamics 365 CE runs on Power Platform and Dataverse, so start with the platform basics.",
        certs: [
          { code: "PL-900", name: "Power Platform Fundamentals", level: "fundamentals", note: "The old MB-910 CRM fundamentals exam retired on December 31, 2025.", earned: true }
        ]
      },
      {
        title: "Platform skills", stage: "Intermediate",
        text: "Model-driven apps, Dataverse, security, business rules and flows: the base of every CE project.",
        certs: [
          { code: "AB-410", name: "Intelligent Applications Builder Associate", level: "associate", status: "new", note: "Replaced PL-200 on August 31, 2026." }
        ]
      },
      {
        title: "Choose your app", stage: "Intermediate",
        text: "Become the go-to consultant for one Dynamics 365 app.",
        certs: [
          { code: "AB-210", name: "Dynamics 365 Sales AI Consultant Associate", level: "associate", status: "new", note: "Replaced MB-280, which retired on July 31, 2026." },
          { code: "MB-230", name: "Dynamics 365 Customer Service Functional Consultant Associate", level: "associate", note: "Cases, queues, routing and knowledge." },
          { code: "AB-250", name: "Dynamics 365 Contact Center AI Engineer Associate", level: "associate", status: "new", note: "Voice and digital channels with AI." }
        ]
      },
      {
        title: "Go technical", stage: "Advanced",
        text: "Plug-ins, JavaScript, PCF, the Web API and integrations: the CE developer's toolkit.",
        certs: [
          { code: "AB-400", name: "Power Platform Developer Associate", level: "associate", status: "renamed", note: "The developer exam for CE. PL-400 became AB-400 in October 2026." }
        ]
      }
    ],
    goal: {
      title: "Agentic AI Business Solutions Architect",
      text: "Lead CRM projects that combine Dynamics 365 apps, Copilot and agents.",
      certs: [
        { code: "AB-100", name: "Agentic AI Business Solutions Architect", level: "expert", status: "new", note: "AB-210, MB-230, AB-250, AB-410 or AB-400 counts as the prerequisite." }
      ]
    },
    retired: [
      { code: "MB-910", name: "Dynamics 365 Fundamentals (CRM)", date: "December 31, 2025", next: "" },
      { code: "MB-240", name: "Dynamics 365 Field Service Functional Consultant Associate", date: "June 30, 2026", next: "" },
      { code: "MB-280", name: "Dynamics 365 Customer Experience Analyst Associate", date: "July 31, 2026", next: "AB-210" }
    ]
  },
  {
    id: "copilot",
    title: "Copilot & AI agents",
    icon: "🤖",
    logo: "assets/img/logos/copilot.png",
    tagline: "Microsoft 365 Copilot, Copilot Studio and agents",
    summary: "From using Copilot every day to building, running and architecting AI agents. Every certification on this road is new in 2026.",
    stops: [
      {
        title: "AI basics", stage: "Beginner",
        text: "Use Copilot well, and learn how Copilot and agents are set up, secured and governed.",
        certs: [
          { code: "AB-730", name: "AI Business Professional", level: "business", status: "new", note: "Everyday work with Microsoft 365 Copilot. No coding." },
          { code: "AB-900", name: "Copilot and Agent Administration Fundamentals", level: "fundamentals", status: "new", note: "Replaced MS-900, which retired on March 31, 2026." },
          { code: "AB-731", name: "AI Transformation Leader", level: "business", status: "new", note: "For managers who lead AI adoption." }
        ]
      },
      {
        title: "Build agents", stage: "Intermediate",
        text: "Design, build and integrate enterprise agents in Copilot Studio, with knowledge, tools and agent flows.",
        certs: [
          { code: "AB-620", name: "AI Agent Builder Associate", level: "associate", status: "new", note: "The Copilot Studio certification." }
        ]
      },
      {
        title: "Run Copilot at scale", stage: "Intermediate",
        text: "Deploy, secure and manage Copilot and agents across Microsoft 365.",
        certs: [
          { code: "AB-650", name: "AI Services Administrator Associate", level: "associate", status: "new", note: "A Microsoft 365 certification. Takes over from MS-102, which retired on November 30, 2026." }
        ]
      },
      {
        title: "Pro-code agents", stage: "Advanced",
        text: "Build AI apps and agents in code with Microsoft Foundry and Azure.",
        certs: [
          { code: "AI-103", name: "Azure AI Apps and Agents Developer Associate", level: "associate", status: "new", note: "Replaced AI-102, which retired on June 30, 2026." }
        ]
      }
    ],
    goal: {
      title: "Architect AI agent solutions",
      text: "Design multi-agent, AI-first solutions for the whole business.",
      certs: [
        { code: "AB-100", name: "Agentic AI Business Solutions Architect", level: "expert", status: "new", note: "Business apps route. AB-620 or AI-103 counts as the prerequisite." },
        { code: "AI-500", name: "Multi-Agent AI Solutions Expert", level: "expert", status: "beta", note: "Pro-code route on Azure. Needs AI-103." }
      ]
    },
    retired: [
      { code: "MS-900", name: "Microsoft 365 Fundamentals", date: "March 31, 2026", next: "AB-900" },
      { code: "AI-102", name: "Azure AI Engineer Associate", date: "June 30, 2026", next: "AI-103" },
      { code: "MS-102", name: "Microsoft 365 Administrator Expert", date: "November 30, 2026", next: "AB-650" }
    ]
  },
  {
    id: "azure",
    title: "Azure",
    icon: "☁️",
    logo: "assets/img/logos/azure.png",
    tagline: "Cloud, AI, data and security",
    summary: "The Azure road changed a lot in 2026: AZ-204, AI-102, AZ-500 and DP-100 were replaced by new AI-focused exams.",
    stops: [
      {
        title: "Foundation", stage: "Beginner",
        text: "Cloud concepts and the basics of Azure, AI, data and security. Take one or more.",
        certs: [
          { code: "AZ-900", name: "Azure Fundamentals", level: "fundamentals", note: "The usual first step." },
          { code: "AI-901", name: "Azure AI Fundamentals", level: "fundamentals", status: "new", note: "AI-901 replaced the AI-900 exam on June 30, 2026." },
          { code: "DP-900", name: "Azure Data Fundamentals", level: "fundamentals", note: "Core data concepts on Azure." },
          { code: "SC-900", name: "Security, Compliance, and Identity Fundamentals", level: "fundamentals", note: "Identity and security basics." }
        ]
      },
      {
        title: "Core cloud skills", stage: "Intermediate",
        text: "Run Azure: identities, networking, storage, compute and monitoring.",
        certs: [
          { code: "AZ-104", name: "Azure Administrator Associate", level: "associate", note: "The prerequisite for AZ-305." }
        ]
      },
      {
        title: "Build apps & AI", stage: "Intermediate",
        text: "Build cloud apps, AI apps and agents on Azure and Microsoft Foundry.",
        certs: [
          { code: "AI-200", name: "Azure AI Cloud Developer Associate", level: "associate", status: "new", note: "Replaced AZ-204, which retired on July 31, 2026." },
          { code: "AI-103", name: "Azure AI Apps and Agents Developer Associate", level: "associate", status: "new", note: "Replaced AI-102. The prerequisite for AI-500." }
        ]
      },
      {
        title: "Specialize", stage: "Advanced",
        text: "Go deep in security, MLOps or data engineering.",
        certs: [
          { code: "SC-500", name: "Cloud and AI Security Engineer Associate", level: "associate", status: "new", note: "Replaced AZ-500, which retired on August 31, 2026." },
          { code: "AI-300", name: "Machine Learning Operations Engineer Associate", level: "associate", status: "new", note: "Replaced DP-100, which retired on June 1, 2026." },
          { code: "DP-700", name: "Fabric Data Engineer Associate", level: "associate", note: "Data engineering with Microsoft Fabric." }
        ]
      }
    ],
    goal: {
      title: "Azure expert",
      text: "Design, automate and secure solutions at enterprise scale.",
      certs: [
        { code: "AZ-305", name: "Azure Solutions Architect Expert", level: "expert", note: "Needs AZ-104." },
        { code: "AZ-400", name: "DevOps Engineer Expert", level: "expert", note: "Needs an associate prerequisite such as AZ-104." },
        { code: "AI-500", name: "Multi-Agent AI Solutions Expert", level: "expert", status: "beta", note: "Needs AI-103." }
      ]
    },
    retired: [
      { code: "DP-100", name: "Azure Data Scientist Associate", date: "June 1, 2026", next: "AI-300" },
      { code: "AI-102", name: "Azure AI Engineer Associate", date: "June 30, 2026", next: "AI-103" },
      { code: "AZ-204", name: "Azure Developer Associate", date: "July 31, 2026", next: "AI-200" },
      { code: "AZ-500", name: "Azure Security Engineer Associate", date: "August 31, 2026", next: "SC-500" }
    ]
  },
  {
    id: "business-central",
    title: "Business Central",
    icon: "📊",
    logo: "assets/img/logos/business-central.png",
    tagline: "ERP for small and medium businesses",
    summary: "Two associate certifications: functional and developer. There is no fundamentals exam any more, because MB-920 retired on December 31, 2025.",
    stops: [
      {
        title: "Foundation", stage: "Beginner",
        text: "Learn finance, sales, purchasing and inventory in Business Central with free learning paths and a trial company.",
        certs: [
          { type: "learn", code: "Learn", name: "Business Central learning paths", note: "Free on Microsoft Learn. No exam.", url: "https://learn.microsoft.com/en-us/training/browse/?terms=Dynamics%20365%20Business%20Central" }
        ]
      },
      {
        title: "Functional consultant", stage: "Intermediate",
        text: "Set up companies, financials, sales, purchasing and inventory, migrate data and use the Copilot features.",
        certs: [
          { code: "MB-800", name: "Business Central Functional Consultant Associate", level: "associate", note: "Includes the Copilot features in Business Central." }
        ]
      },
      {
        title: "Developer", stage: "Advanced",
        text: "Build extensions in AL with Visual Studio Code, plus APIs and integrations.",
        certs: [
          { code: "MB-820", name: "Business Central Developer Associate", level: "associate", note: "AL development and extensions." }
        ]
      },
      {
        title: "Add AI & automation", stage: "Advanced",
        text: "Connect Business Central with Power Apps, Power Automate and Copilot Studio agents. Optional, but in demand.",
        certs: [
          { code: "AB-620", name: "AI Agent Builder Associate", level: "associate", status: "new", note: "Agents in Copilot Studio." }
        ]
      }
    ],
    goal: {
      title: "Agentic AI Business Solutions Architect",
      text: "Lead ERP projects that bring in Copilot and agents.",
      certs: [
        { code: "AB-100", name: "Agentic AI Business Solutions Architect", level: "expert", status: "new", note: "MB-800 or MB-820 counts as the prerequisite." }
      ]
    },
    retired: [
      { code: "MB-920", name: "Dynamics 365 Fundamentals (ERP)", date: "December 31, 2025", next: "" }
    ]
  },
  {
    id: "finance-operations",
    title: "Finance & Operations",
    icon: "🏭",
    logo: "assets/img/logos/dynamics-365.png",
    tagline: "Finance, supply chain and X++ development",
    summary: "Functional and developer certifications for Dynamics 365 Finance and Supply Chain Management. The F&O architect (MB-700) and supply chain expert (MB-335) exams retired on June 30, 2026.",
    stops: [
      {
        title: "Foundation", stage: "Beginner",
        text: "Learn navigation, legal entities, common data and the core processes of finance and operations apps.",
        certs: [
          { type: "learn", code: "Learn", name: "Finance and operations learning paths", note: "Free on Microsoft Learn. No exam.", url: "https://learn.microsoft.com/en-us/training/browse/?terms=Dynamics%20365%20Finance" }
        ]
      },
      {
        title: "Finance", stage: "Intermediate",
        text: "General ledger, payables, receivables, budgeting, fixed assets and tax.",
        certs: [
          { code: "MB-310", name: "Dynamics 365 Finance Functional Consultant Associate", level: "associate", note: "For finance consultants." }
        ]
      },
      {
        title: "Supply chain", stage: "Intermediate",
        text: "Products, inventory, procurement, sales orders, warehouse and planning.",
        certs: [
          { code: "MB-330", name: "Dynamics 365 Supply Chain Management Functional Consultant Associate", level: "associate", note: "For supply chain consultants." },
          { code: "AB-330", name: "Supply Chain Management AI Consultant Associate", level: "associate", status: "beta", note: "New AI-focused supply chain exam, in beta since October 2026." }
        ]
      },
      {
        title: "Developer", stage: "Advanced",
        text: "X++, extensions, data entities, integrations, dual-write and Power Platform.",
        certs: [
          { code: "MB-500", name: "Finance and Operations Apps Developer Associate", level: "associate", note: "For F&O technical consultants." }
        ]
      }
    ],
    goal: {
      title: "Agentic AI Business Solutions Architect",
      text: "Architect ERP solutions with Copilot, agents and Power Platform.",
      certs: [
        { code: "AB-100", name: "Agentic AI Business Solutions Architect", level: "expert", status: "new", note: "MB-310, MB-330 or MB-500 counts as the prerequisite." }
      ]
    },
    retired: [
      { code: "MB-920", name: "Dynamics 365 Fundamentals (ERP)", date: "December 31, 2025", next: "" },
      { code: "MB-700", name: "Finance and Operations Apps Solution Architect Expert", date: "June 30, 2026", next: "AB-100" },
      { code: "MB-335", name: "Supply Chain Management Functional Consultant Expert", date: "June 30, 2026", next: "" }
    ]
  }
];
