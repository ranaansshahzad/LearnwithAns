# Copilot, Copilot Studio & AI

<!--
  HOW TO ADD A QUESTION (same format in every file in this folder)

  ## Your question goes here?
  Level: Basic            <- Basic | Intermediate | Advanced | Scenario

  Your answer in normal Markdown: paragraphs, - bullets, 1. numbered lists,
  **bold**, *italic*, `code`, tables, images and code blocks between ``` lines.
  Questions are shown in level order: Basic, Intermediate, Advanced, Scenario.
-->

## What Copilot features exist in Dynamics 365, and what is your role as a consultant?
Level: Basic

**Simple Answer:** In Sales, Copilot summarizes leads, opportunities and accounts, shows recent changes, prepares meetings and drafts emails with record context; users ask questions about CRM data in the Copilot pane. In Customer Service, it summarizes cases and conversations, drafts responses and answers from knowledge. Microsoft has also added autonomous agents, such as lead research and qualification. My role: enable it per environment and app, check regional and data movement settings, control access by roles, configure summary fields, and prepare clean data.

**In simple words:** Copilot summarizes records, drafts emails and answers questions. The consultant's job is to enable it, set up security and keep the data clean, because Copilot is only as good as the data.
**Practical Implementation:** A pilot group, feedback loop and adoption metrics come before a full rollout.

**Real-World Scenario:** Opportunity summaries cut manager pipeline-review prep from an hour to fifteen minutes in a pilot.

**Best Practices:**

- Pilot first
- Clean data before Copilot
- Train users on verifying AI output

**Follow-up Questions:**

- How do you configure which fields appear in summaries?
- What licenses are involved?

## Microsoft 365 Copilot, Copilot Studio or Microsoft Foundry — when do you use which?
Level: Basic

- **Microsoft 365 Copilot** — a ready-made assistant inside Word, Excel, Outlook and Teams that works over your Microsoft 365 data.
- **Copilot Studio** — a low-code tool to **build your own agents** with your knowledge, topics and tools; it can also extend Microsoft 365 Copilot.
- **Microsoft Foundry** (formerly Azure AI Foundry) — a pro-code platform for developers to build custom AI apps and agents with model choice, evaluations and full control.

Real solutions often combine them, for example a Copilot Studio agent that calls a model or service hosted in Foundry.

## What is Copilot Studio? Explain agents, topics, knowledge, tools and generative orchestration.
Level: Intermediate

**Simple Answer:** Copilot Studio (formerly Power Virtual Agents) builds custom agents: conversational or autonomous (triggered by events or schedules). Topics are conversation paths with message, question, condition and tool nodes. Knowledge (websites, SharePoint, files, Dataverse tables) grounds answers. Tools, previously called actions or plugins, let agents act: connectors, agent flows, prompts, REST APIs and MCP servers. Generative orchestration, the default for new agents, picks topics, tools and knowledge from their descriptions and can chain steps.

**In simple words:** Agents are built in Copilot Studio. Knowledge gives the agent something to read, and tools let it take actions. Generative orchestration reads the descriptions and decides by itself which tool or topic to run.
**Practical Implementation:** Agents are solution-aware and move through ALM; descriptions are written carefully because they drive orchestration.

**Real-World Scenario:** An internal HR agent answered policy questions from SharePoint and created leave requests through a tool.

**Best Practices:**

- Write clear tool and topic descriptions
- Ground answers in trusted knowledge
- Test with real user questions

**Follow-up Questions:**

- What is classic orchestration?
- What is an agent flow?

## What is AI Builder, and how is it used with Dataverse?
Level: Intermediate

**Simple Answer:** AI Builder adds prebuilt models (invoice and receipt processing, text recognition, sentiment, entity extraction) and custom models (document processing, prediction on Dataverse history, category classification, object detection) to Power Apps and Power Automate. Prompts are reusable generative AI instructions with inputs and Dataverse grounding, usable in flows, apps and Copilot Studio.

**In simple words:** AI Builder offers ready-made and custom AI models, such as pulling data out of invoices. Prompts are reusable AI instructions that you can use in flows and apps.
**Code Example (JSON):**

```json
{
  "prompt": "Summarize this case for a supervisor in 3 bullet points and suggest the next action.",
  "inputs": { "CaseTitle": "Router keeps disconnecting", "Description": "...", "LastNotes": "..." },
  "output": "text"
}
```

**Real-World Scenario:** Vendor invoices from a shared mailbox were extracted by AI Builder and created as Dataverse records, with low-confidence results routed to a person.

**Best Practices:**

- Human review for low confidence
- Measure accuracy before rollout
- Watch credit consumption

**Follow-up Questions:**

- How do you train a custom document model?
- How do confidence scores affect your flow?

## What is an AI prompt and how can you use it in Power Automate?
Level: Intermediate

An AI prompt (built in AI Builder / Copilot Studio) is a reusable instruction for a language model with **input variables** and an optional **structured JSON output**.

Example: a prompt receives a Teams meeting transcript and returns JSON with a `summary` and a list of `actionItems` (owner, due date). A Power Automate flow then creates the Dataverse records from that JSON.

Prompts can be used from **Power Automate, Power Apps and Copilot Studio**. Check your tenant's AI licensing and capacity before going to production.

## How has agent building changed in Copilot Studio — topic-based bots vs instruction-driven agents?
Level: Intermediate

| Area | Earlier (topic-based) | Now (agent-first) |
|---|---|---|
| Design | Topics with trigger phrases, branches and rules | Natural-language instructions plus topics where control is needed |
| Triggers | Explicit phrases and conditions | The model plans from intent and context (generative orchestration) |
| Actions | Flows and custom connectors | Tools: connectors, agent flows, prompts, REST APIs and MCP servers |
| Knowledge | Limited, mostly authored answers | Grounded answers from SharePoint, Dataverse, websites and files |
| Collaboration | One bot | Multi-agent: child and connected agents |
| Conversation | Fixed paths | Dynamic multi-step plans that ask for missing inputs |

In practice I still keep critical, regulated steps (payments, approvals) in explicit topics, and let the orchestrator handle open-ended questions.

## How would you build a custom agent integrated with Dataverse for sales reps?
Level: Advanced

**Simple Answer:** In Copilot Studio inside a solution: Dataverse tables (accounts, opportunities, activities) and the sales playbook SharePoint site as knowledge; tools for creating tasks (Dataverse connector) and building pipeline summaries (agent flow or prompt). Microsoft Entra ID authentication so the agent respects each user's Dataverse permissions. Publish to Teams and the model-driven app, confirm before changing data, and use analytics to improve unanswered questions.

**In simple words:** The agent answers from Dataverse and SharePoint and creates tasks through tools. Because users sign in with Microsoft Entra ID, each user only sees the data they are allowed to see.
**Practical Implementation:** Each tool has a precise description and input definitions; destructive actions require confirmation.

**Real-World Scenario:** Reps asked "which of my deals close this month without a next step?" in Teams and got a list plus one-click task creation.

**Best Practices:**

- User authentication, never a shared service identity for data access
- Confirm before writes
- Track failed questions

**Follow-up Questions:**

- How do you test an agent before release?
- How do you move an agent between environments?

## How do you handle security, governance and responsible AI for Copilot and agents?
Level: Advanced

**Simple Answer:** Copilot respects users' Dataverse permissions, works within the tenant's compliance boundary, and customer data isn't used to train foundation models. Admins control Copilot per environment and app and whether data can move across regions. For agents: data policies on connectors and knowledge, Managed Environments, solutions with ALM, Entra authentication, human confirmation for data changes, grounding to reduce wrong answers, prompt injection testing and usage monitoring.

**In simple words:** Copilot follows the user's permissions. Agents need DLP policies, Managed Environments, sign-in and testing, plus human confirmation before any data is changed.
**Practical Implementation:** An AI governance checklist covers data sources, permissions, testing, monitoring, and an owner for each agent.

**Real-World Scenario:** A test showed an agent could be tricked into summarizing data from the wrong account; tightening tool inputs and user authentication closed it.

**Best Practices:**

- Least-privilege tools
- Test adversarial prompts
- Owner and review cycle per agent

**Follow-up Questions:**

- What is prompt injection?
- How do data policies apply to agents?

## How do you reduce hallucinations in AI agents and prompts?
Level: Advanced

- **Ground** the model: pass the real data (transcript, record, document) or use knowledge sources.
- Write clear instructions: the role, the steps, and what to do when information is missing ("return null — don't guess").
- Ask for **structured JSON output** and validate it before saving anything.
- Keep each prompt focused; split big tasks into smaller prompts.
- Test with a **set of real examples**, including tricky ones, and re-test after every change.
- Show **citations**, and keep a human in the loop for important actions.

## What are enterprise AI use cases and AI-powered automation scenarios in Dynamics 365?
Level: Scenario

**Simple Answer:** Case summarization and suggested replies in service; opportunity summaries and email drafting in sales; lead research and qualification agents; document processing for invoices, orders and claims; sentiment-based escalation; knowledge-grounded self-service agents on websites; and autonomous agents that triage emails into cases. Each should have a measurable goal, human oversight and a fallback.

**In simple words:** Good AI use cases: case summaries, email drafts, lead research, document processing and self-service agents. Each use case should have a measurable goal and human oversight.
**Practical Implementation:** I prioritize use cases by value and risk: start with read-only assistance, then low-risk automation, then actions with approval.

**Real-World Scenario:** An insurer's claim-intake agent extracted data from emailed forms and created claims for human review, cutting intake time by half.

**Best Practices:**

- Start read-only
- Measure value
- Keep humans in the loop for decisions

**Follow-up Questions:**

- How do you calculate ROI for an AI use case?
- Which use case would you not automate?
