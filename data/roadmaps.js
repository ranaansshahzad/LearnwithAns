/* ==========================================================================
   LEARNING ROADMAPS
   --------------------------------------------------------------------------
   Two kinds of roadmap:
   - type "sessions": one Markdown file per session in data/roadmaps/<id>/
     (shown on roadmap.html?id=<id>). To add a session, create the .md file
     and add a line to "sessions" below.
   - type "pdf": a PDF in assets/docs/ shown in the browser's PDF viewer,
     with "sections" that jump to a page number.
   ========================================================================== */
window.LWA_ROADMAPS = [
  {
    id: "copilot-agentic-ai",
    type: "sessions",
    icon: "🤖", logo: "assets/img/logos/copilot.png",
    title: "Microsoft Copilot & Agentic AI — Complete Learning Roadmap",
    language: "English",
    description: "From Copilot basics to Microsoft Foundry, RAG, multi-agent systems, Copilot Studio, AI Builder, licensing, certifications and interview preparation, explained session by session.",
    tags: ["Copilot Studio", "Microsoft Foundry", "AI Builder", "Agentic AI", "Interview prep"],
    sessions: [
      { id: "overview", n: 0, short: "Overview", title: "Microsoft Copilot and Agentic AI – Complete Learning Roadmap", file: "data/roadmaps/copilot-agentic-ai/00-overview.md" },
      { id: "session-1", n: 1, short: "Copilot Basics", title: "Session 1: Copilot Basics", file: "data/roadmaps/copilot-agentic-ai/01-session-1.md" },
      { id: "session-2", n: 2, short: "Types of Copilot", title: "Session 2: The Different Types of Microsoft Copilot", file: "data/roadmaps/copilot-agentic-ai/02-session-2.md" },
      { id: "session-3", n: 3, short: "Power Platform + AI", title: "Session 3: Copilot and AI Agents in Power Platform", file: "data/roadmaps/copilot-agentic-ai/03-session-3.md" },
      { id: "session-4", n: 4, short: "Dynamics 365 Copilot", title: "Session 4: Copilot in Dynamics 365 CRM", file: "data/roadmaps/copilot-agentic-ai/04-session-4.md" },
      { id: "session-5", n: 5, short: "Practical Projects", title: "Session 5: Practical Projects – Beginner to Advanced", file: "data/roadmaps/copilot-agentic-ai/05-session-5.md" },
      { id: "session-6", n: 6, short: "Advanced Agentic AI", title: "Session 6: Agentic AI and Advanced Concepts", file: "data/roadmaps/copilot-agentic-ai/06-session-6.md" },
      { id: "session-7", n: 7, short: "Licensing & Pricing", title: "Session 7: Free and Paid Tools, and Licensing", file: "data/roadmaps/copilot-agentic-ai/07-session-7.md" },
      { id: "session-8", n: 8, short: "Certifications", title: "Session 8: Microsoft Certifications and Applied Skills", file: "data/roadmaps/copilot-agentic-ai/08-session-8.md" },
      { id: "session-9", n: 9, short: "Learning Roadmap", title: "Session 9: Learning Roadmap and Implementation", file: "data/roadmaps/copilot-agentic-ai/09-session-9.md" },
      { id: "session-10", n: 10, short: "Interview Prep", title: "Session 10: Interview Preparation", file: "data/roadmaps/copilot-agentic-ai/10-session-10.md" },
      { id: "session-11", n: 11, short: "Azure Basics", title: "Session 11: Microsoft Azure Basics", file: "data/roadmaps/copilot-agentic-ai/11-session-11.md" },
      { id: "session-12", n: 12, short: "Microsoft Foundry", title: "Session 12: Microsoft Foundry (Azure AI Foundry)", file: "data/roadmaps/copilot-agentic-ai/12-session-12.md" },
      { id: "session-13", n: 13, short: "Azure OpenAI & AI Services", title: "Session 13: Azure OpenAI, AI Services, AI Search, Document Intelligence and Azure ML", file: "data/roadmaps/copilot-agentic-ai/13-session-13.md" },
      { id: "session-14", n: 14, short: "Foundry Agents", title: "Session 14: Building and Deploying AI Agents in Foundry", file: "data/roadmaps/copilot-agentic-ai/14-session-14.md" },
      { id: "session-15", n: 15, short: "Foundry + Power Platform + D365", title: "Session 15: Foundry + Power Apps, Power Automate, Dataverse and Dynamics 365", file: "data/roadmaps/copilot-agentic-ai/15-session-15.md" },
      { id: "session-16", n: 16, short: "RAG, Vector Search, Multi-Agent", title: "Session 16: RAG, Vector Search, Knowledge Bases and Multi-Agent Systems in Azure", file: "data/roadmaps/copilot-agentic-ai/16-session-16.md" },
      { id: "session-17", n: 17, short: "Foundry + Copilot Studio", title: "Session 17: Enterprise AI Agents with Foundry + Copilot Studio", file: "data/roadmaps/copilot-agentic-ai/17-session-17.md" },
      { id: "session-18", n: 18, short: "Azure AI Projects", title: "Session 18: Real-World Foundry Projects and Industry Solutions", file: "data/roadmaps/copilot-agentic-ai/18-session-18.md" },
      { id: "session-19", n: 19, short: "Azure Certifications", title: "Session 19: Azure and AI Certifications + Applied Skills", file: "data/roadmaps/copilot-agentic-ai/19-session-19.md" },
      { id: "session-20", n: 20, short: "Azure Roadmap & Pricing", title: "Session 20: Azure + Foundry Practical Roadmap, Pricing and Production", file: "data/roadmaps/copilot-agentic-ai/20-session-20.md" },
      { id: "session-21", n: 21, short: "Copilot Studio Deep Dive", title: "Session 21: Microsoft Copilot and Copilot Studio — Deep Dive", file: "data/roadmaps/copilot-agentic-ai/21-session-21.md" },
      { id: "session-22", n: 22, short: "AI Builder", title: "Session 22: AI Builder", file: "data/roadmaps/copilot-agentic-ai/22-session-22.md" },
      { id: "session-23", n: 23, short: "Generative AI Integrations", title: "Session 23: Generative AI Integrations", file: "data/roadmaps/copilot-agentic-ai/23-session-23.md" },
      { id: "session-24", n: 24, short: "12 AI Projects", title: "Session 24: Practical Real-World Projects (12)", file: "data/roadmaps/copilot-agentic-ai/24-session-24.md" },
      { id: "session-25", n: 25, short: "Studio + AI Builder Certifications", title: "Session 25: Certifications and Applied Skills (Copilot Studio, AI Builder, GenAI)", file: "data/roadmaps/copilot-agentic-ai/25-session-25.md" },
      { id: "session-26", n: 26, short: "AI Builder + Studio Pricing", title: "Session 26: Licensing and Pricing (Copilot Studio, AI Builder, GenAI)", file: "data/roadmaps/copilot-agentic-ai/26-session-26.md" },
      { id: "session-27", n: 27, short: "Interview Prep (Studio, AI Builder, GenAI)", title: "Session 27: Interview Preparation (Copilot Studio, AI Builder, GenAI)", file: "data/roadmaps/copilot-agentic-ai/27-session-27.md" }
    ]
  },
  {
    id: "ai-agent-developer-2026",
    type: "pdf",
    icon: "🚀", logo: "assets/img/logos/microsoft.png",
    title: "Microsoft AI Agent Developer Roadmap 2026",
    language: "Roman Urdu + English",
    description: "A 100-page PDF guide from Dynamics 365 / Power Platform developer to AI Agent Developer and Agentic AI Solution Architect: Copilot Studio, AI Builder, Azure & Foundry, 12 projects, licensing, certifications and 70 interview questions with 10 scenarios. This PDF edition is written in Roman Urdu with English technical terms; the same topics are covered in English in the Copilot & Agentic AI roadmap.",
    tags: ["6-phase plan", "12 projects", "70 interview Qs", "10 scenarios"],
    file: "assets/docs/Microsoft-AI-Agent-Developer-Roadmap-2026.pdf",
    pages: 100,
    size: "2.5 MB",
    sections: [
      { title: "Microsoft AI Agent Developer Roadmap 2026", short: "Start Here", page: 1 },
      { title: "A · Copilot & Agentic AI Basics (Session 1–2)", short: "A · Basics", page: 13 },
      { title: "B · Copilot Studio Deep Dive (Session 3)", short: "B · Copilot Studio", page: 18 },
      { title: "C · AI Builder & Generative AI Integrations (Session 4–5)", short: "C · AI Builder & GenAI", page: 23 },
      { title: "D · Power Platform + Dynamics 365 AI (Session 6–7)", short: "D · Power Platform & D365", page: 30 },
      { title: "E · Microsoft Azure & Microsoft Foundry (Session 8)", short: "E · Azure & Foundry", page: 35 },
      { title: "F · Agentic AI — Advanced Concepts & Architecture (Session 9)", short: "F · Advanced Agentic", page: 42 },
      { title: "G · Real-World Projects — Beginner to Advanced (Session 10)", short: "G · Projects", page: 49 },
      { title: "H · Licensing & Pricing (Session 11)", short: "H · Licensing & Pricing", page: 55 },
      { title: "I · Certifications & Microsoft Applied Skills (Nov 2026)", short: "I · Certifications", page: 59 },
      { title: "J · Interview Prep — Beginner se Agentic AI Architect", short: "J · Interview Prep", page: 64 },
      { title: "J1 · Copilot & Copilot Studio (Q1–Q12)", short: "J1 · Copilot & Copilot Studio", page: 66 },
      { title: "J2 · AI Builder & Generative AI (Q13–Q23)", short: "J2 · AI Builder & GenAI", page: 71 },
      { title: "J3 · Azure & Microsoft Foundry (Q24–Q34)", short: "J3 · Azure & Foundry", page: 75 },
      { title: "J4 · Power Platform & Dynamics 365 Integration (Q35–Q44)", short: "J4 · Power Platform & D365", page: 79 },
      { title: "J5 · Agentic AI — Advanced (Q45–Q55)", short: "J5 · Agentic AI Advanced", page: 83 },
      { title: "J6 · Real-World Scenario Questions (S1–S10)", short: "J6 · Scenarios", page: 87 },
      { title: "J7 · Implementation, Licensing & Certifications (Q56–Q70)", short: "J7 · Implementation & Licensing", page: 91 },
      { title: "K · Official Links Library", short: "K · Official Links", page: 96 }
    ]
  }
];
