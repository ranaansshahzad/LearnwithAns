# Session 6: Agentic AI and Advanced Concepts

![3D sketch · the pillars of advanced agents](assets/img/roadmap/image10.png)

3D sketch · the pillars of advanced agents

At the heart of agentic AI is a loop: the model makes a plan, runs a tool, looks at the result, and repeats until the goal is reached. Everything else (RAG, MCP, multi-agent) is a way to give this loop better data and better tools.

## 1. How does agentic AI work?

1.  **Input or trigger:** a user's question, or an event (a new Lead, an email, a schedule).

2.  **Plan:** the orchestrator (the harness in Copilot Studio) looks at the instructions, history and available tools and chooses the next step.

3.  **Act:** a tool call (Dataverse update, API, workflow) or a knowledge search.

4.  **Observe:** it reads the tool's result; if there's an error, it retries or takes another route.

5.  **Repeat or finish:** is the goal reached? Then an answer or summary; otherwise, plan again.

6.  **Guardrails at every step:** permissions, approvals, content safety, cost limits.

![Agent loop · plan, act, observe, repeat](assets/img/roadmap/image11.png)

Agent loop · plan, act, observe, repeat

The Plan → Act → Observe loop runs until the goal is reached; the answer comes with citations, and guardrails apply at every step.

## 2. What are autonomous agents?

An autonomous agent doesn't wait for a human prompt: it starts by itself on an event or schedule and completes the work within guardrails.

| Autonomy level            | What the agent does                              | Example                                       |
|---------------------------|--------------------------------------------------|-----------------------------------------------|
| 1\. Assist                | Only suggests                                    | Drafts a reply, the rep sends it              |
| 2\. Act with approval     | Acts, but only after approval                    | A manager approves a discounted quote         |
| 3\. Act within guardrails | Acts by itself; only exceptions go to a person   | Closes simple password-reset cases by itself |

Essential components: triggers, its own identity (Entra Agent ID, agent accounts), business process memory, audit logs, and an escalation path. In production, start at Level 1 and increase autonomy based on the data.

## 3. What is multi-agent architecture?

Instead of one big "do everything" agent, several specialist agents coordinated by an orchestrator.

- **Orchestrator (parent) agent:** talks to the user, breaks down the work and hands it to the right agent.

- **Child agents:** specialist parts inside the same agent; simple and fast.

- **Connected agents:** separately built and separately published agents that other agents can reuse too (for example, a "Pricing agent" used by both sales and service).

- **Cross-platform:** connecting agents from Foundry or other platforms through A2A (agent-to-agent) or MCP.

**When to use multi-agent?** When the domains are different (pricing vs legal), the teams are different, or one agent has so many tools and instructions that orchestration starts going wrong.

**When not to?** For a small scope, one agent is better: lower latency, lower cost, easier debugging.

## 4. AI agent vs Power Automate flow

| Aspect     | Power Automate flow                            | AI agent                                                |
|------------|------------------------------------------------|---------------------------------------------------------|
| Logic      | Deterministic: the same steps every time       | Probabilistic: the model chooses the route each time    |
| Input      | Structured (fields, events)                    | Unstructured too (email, chat, documents)               |
| Decisions  | If/else rules you wrote in advance             | Judgement from instructions and context                 |
| Testing    | Fixed test cases, predictable output           | Evaluation sets, pass rate, edge cases                  |
| Best for   | Approvals, sync, notifications, data movement  | Triage, research, conversation, multi-step judgement    |
| Cost model | Flow runs / Power Automate licensing           | Copilot Credits (every model call and tool use)         |

The best design combines the two: the agent decides "what to do", and the flow does "how to do it" reliably.

## 5. How does an AI agent execute tools and actions?

1.  Every tool has a **name, a description and an input/output schema** — the model reads these to choose a tool. That's why writing good descriptions is the real "programming".

2.  The model **fills in the parameters** from what the user said (for example, the opportunity's name and the new stage); if something is missing, it asks the user.

3.  The platform runs the tool (connector, workflow, API, MCP tool) and returns the result to the model.

4.  The model decides the next step from the result; on an error, it retries or tries an alternative.

5.  Put **confirmation or approval** on sensitive tools.

**Common mistakes:** two tools with similar names, vague descriptions, too many tools in one agent, and write tools without confirmation.

## 6. What are knowledge sources?

Knowledge is the data the agent grounds its answers in, so the model doesn't guess.

| Source                       | What it's for                                  |
|------------------------------|------------------------------------------------|
| SharePoint / OneDrive        | Policies, product docs, SOPs                   |
| Dataverse tables             | CRM records: accounts, cases, products         |
| Public websites              | Product pages, public FAQs                     |
| Uploaded files               | Small documents that rarely change             |
| Azure AI Search / Foundry IQ | Large document collections, custom indexes     |
| Connectors / Fabric          | ServiceNow, Salesforce, analytics data         |

Knowledge = reading. Tools = doing. Always make this distinction in an interview.

## 7. What is RAG (retrieval-augmented generation)?

RAG means: before writing an answer, find the relevant data, then give that data to the model and have it write the answer.

1.  **Ingest:** split documents into chunks.

2.  **Embed and index:** create vectors for the chunks and store them in a search index.

3.  **Retrieve:** when a question arrives, pull the top chunks using keyword + vector (hybrid) search and semantic ranking.

4.  **Augment:** put those chunks into the prompt.

5.  **Generate:** the model writes the answer only from those chunks, with citations.

**Agentic retrieval:** for a hard question, the agent plans several searches by itself and combines the results (this is what Foundry IQ does; knowledge graphs are in preview).

**Where RAG fails:** outdated documents, poor chunking, ignoring permissions, and questions whose answer simply isn't in the data.

## 8. How do agents integrate through APIs and custom connectors?

| Route              | What it is                                                                            | When to use it                                              |
|--------------------|---------------------------------------------------------------------------------------|-------------------------------------------------------------|
| Prebuilt connector | A ready-made Power Platform connector                                                 | Dataverse, Outlook, SharePoint, ServiceNow                  |
| Custom connector   | An OpenAPI definition of your REST API + authentication                               | An internal ERP/pricing API, reused in both flows and agents |
| REST API tool      | An API tool directly in the agent                                                     | Quick integration for a single agent                        |
| MCP server         | Model Context Protocol: a standard "plug" for tools that any MCP client can use       | Dataverse MCP, Sales MCP, your own MCP servers              |
| A2A                | Agent-to-agent protocol                                                               | Delegating to an agent on another platform                  |

**MCP in one line:** just as USB is a standard port for every device, MCP is a standard for tools — build the server once, and Copilot Studio, Foundry and GitHub Copilot can all use it.

**Security:** OAuth/Entra authentication, least privilege, and protection against instructions hidden in external content (prompt injection). Agent 365 and Entra can now govern and firewall MCP servers.

## 9. The roles of Azure AI Foundry and Copilot Studio

Azure AI Foundry's new name is **Microsoft Foundry**. The two are not competitors; they work together.

| Aspect       | Copilot Studio                              | Microsoft Foundry                                    |
|--------------|---------------------------------------------|------------------------------------------------------|
| Who it's for | Makers, D365/Power Platform developers      | Pro-code AI developers, data scientists              |
| Build style  | Low-code canvas + CLI                       | Code, SDKs, Foundry Agent Service                    |
| Models       | Microsoft-managed choices                   | 11,000+ models, fine-tuning, model router            |
| Data         | Dataverse, SharePoint, connectors           | Foundry IQ, Azure AI Search, custom data             |
| Quality loop | Evaluations, analytics                      | Evaluations, agent optimizer, training               |
| Hosting      | Microsoft-managed (Copilot Managed Runtime) | Managed, or your own AKS clusters                    |
| When to pick | Business process agents, D365 extensions    | Custom models, heavy RAG, complex pro-code logic     |

**The recommended path:** master Copilot Studio first, then learn Foundry so that in advanced cases you can connect a Foundry agent to Copilot Studio (Session 5, Project 9).

**Sources and further reading**

- [Microsoft Ignite 2026 Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/) — Foundry, Microsoft IQ, Agent 365, Entra MCP controls

- [Microsoft Copilot harness blog](https://www.microsoft.com/en-us/copilot/blog/copilot-studio/the-github-copilot-harness-in-copilot-studio-is-now-the-microsoft-copilot-harness/)

- [Copilot Studio documentation](https://learn.microsoft.com/en-us/microsoft-copilot-studio/)

- [Agent Academy (hands-on)](https://microsoft.github.io/agent-academy/)
