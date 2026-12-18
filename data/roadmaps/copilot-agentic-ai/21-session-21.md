# Session 21: Microsoft Copilot and Copilot Studio — Deep Dive

![3D sketch · Copilot Studio harnesses](assets/img/roadmap/image28.png)

3D sketch · Copilot Studio harnesses

In 2026 the most important concept in Copilot Studio is the **harness**: with the Standard harness you write the topics, triggers and branching yourself; with the Microsoft Copilot harness you provide instructions, skills and tools, and the orchestrator chooses the path itself. Keep this difference in mind for every answer in this session. The basic introduction is in Sessions 1, 3 and 6; this session goes deep into the mechanics.

## 1. What is Microsoft Copilot, and how does it work?

Microsoft Copilot is an AI assistant and work platform that answers and does work on your organization's data, within your permissions.

**The journey of one request:**

1.  The user types a prompt in the Copilot app, Teams or Outlook.

2.  The **Auto** router decides which model and how much reasoning effort to use; for complex work it suggests moving from Chat to Cowork.

3.  **Grounding:** Work IQ pulls only the context the user has permission to see from their emails, meetings, files and business data.

4.  The LLM uses that context to write an answer or a plan for the work; when needed, it runs plugins and agent tools.

5.  After responsible AI checks (harmful content, prompt injection), the answer is returned with citations.

6.  The data stays within Microsoft 365's enterprise data protection boundary.

## 2. What is Copilot Studio, and what is its main purpose?

Copilot Studio is Microsoft's agent platform, where you build, test, publish, monitor and govern custom agents and workflows. Its purpose: extend Copilot to your own business processes, data and systems — the work that out-of-the-box Copilot doesn't know.

**Choosing a harness (when you create an agent):**

| Harness               | What it's for                                                          | How you build with it                                            |
|-----------------------|------------------------------------------------------------------------|------------------------------------------------------------------|
| Standard              | Rule-based, predictable conversations and agent flows                  | Topics, trigger phrases, nodes, variables, conditions            |
| Microsoft Copilot     | Reasoning-heavy, multi-step business processes, files                  | Natural-language instructions, knowledge, tools, skills, memory  |
| Customer Conversation | Customer-facing conversations                                          | Tools, knowledge, MCP, connected agents, skills, memory          |
| Copilot Chat          | Extending Microsoft 365 Copilot Chat with the organization's knowledge | For internal teams                                               |

An agent on the Microsoft Copilot harness can't be switched back to Standard; from a Standard agent you can create a new Copilot harness agent (upgrade, preview).

## 3. How are custom copilots and custom AI agents built?

**Standard harness (topic-based):**

1.  New agent → Standard → name, description, instructions.

2.  Add knowledge; keep generative orchestration on.

3.  Custom topics: trigger, questions, conditions, tools.

4.  Add tools (connectors, agent flows, prompts, REST, MCP).

5.  Test pane, activity map, evaluation; then publish.

**Microsoft Copilot harness (instruction-based):**

1.  New agent → Microsoft Copilot harness; describe the agent in natural language (preview).

2.  **Build** tab: instructions, knowledge, tools, skills, model, memory, connected agents.

3.  Test in the **Preview** tab, and use test sets in the **Evaluate** tab.

4.  Publish, then review sessions, outcomes and credit usage in the **Monitor** tab.

## 4. Topics, triggers, actions (tools) and variables

**Topics (Standard harness):** a piece of the conversation that handles one intent — such as "Order status". A topic is built from nodes: Message, Question, Condition, Variable management, Tool call, Generative answers, Adaptive card, HTTP request, Topic redirect, End conversation.

| System topic            | When it runs                            |
|-------------------------|-----------------------------------------|
| Conversation Start      | A greeting when the conversation starts |
| Fallback                | The agent doesn't understand the question |
| Conversational boosting | A generative answer from knowledge      |
| Escalate                | The user wants to talk to a person      |
| On Error                | A step fails                            |
| End of Conversation     | A survey or the end                     |

**Hooks instead of topics on the Microsoft Copilot harness:** hooks run workflows at specific points in the lifecycle, such as at session start or before a tool runs (for example, a compliance check before every write tool).

**Triggers:**

- **Topic trigger:** with generative orchestration, the topic's *description* ("Gives the status of an order") tells the orchestrator when to run it; in classic mode, trigger phrases.

- **System triggers:** events such as message received, conversation start, inactivity.

- **Event (autonomous) triggers:** Dataverse row added/modified, a new email, a SharePoint item, a schedule — the agent runs without a user prompt. On the Copilot harness: triggers (preview) or the Agent Node in Workflows.

**Actions = now "Tools":** connectors (Dataverse, Outlook, 1,000+), agent flows/workflows, prompts (Standard) or skills (Copilot harness), REST APIs, MCP servers, computer use (Standard; planned for the Copilot harness), code interpreter.

**Variables (the Standard harness's four-scope model):**

| Scope       | How long it lives                      | Example                                          |
|-------------|----------------------------------------|--------------------------------------------------|
| Topic       | Only inside that topic                 | Topic.OrderNumber                                |
| Global      | The whole conversation                 | Global.CustomerId after sign-in                  |
| System      | Values provided by the platform        | System.User.DisplayName, System.Activity.Text    |
| Environment | The solution's environment variables   | An API URL that changes across DEV/UAT/PROD      |

Formulas over variables use Power Fx: If(Topic.Amount \> 5000, "Manager approval", "Auto"). The Copilot harness has a different variable model; Workflows have their own Variable block.

## 5. Generative answers and knowledge sources

**Generative answers:** the agent finds relevant content in its knowledge sources and has the LLM write the answer, with citations. On the Standard harness this happens through the Conversational boosting topic or a Generative answers node inside a topic; on the Copilot harness the orchestrator uses knowledge by itself.

| Knowledge source           | Standard | Copilot harness | Note                                     |
|----------------------------|----------|-----------------|------------------------------------------|
| Public websites            | Yes      | Yes             | Trusted domains only                     |
| File upload                | Yes      | Yes             | Small docs that rarely change            |
| SharePoint                 | Yes      | Yes             | With the user's permissions              |
| Graph (Copilot) connectors | Yes      | Yes             | Systems such as ServiceNow, Confluence   |
| Dataverse tables           | Yes      | Yes             | Q&A over CRM data                        |
| Azure AI Search            | Yes      | No              | Custom indexes                           |
| Foundry IQ knowledge base  | —        | Preview         | A knowledge base built in Foundry        |
| Memory                     | No       | Yes             | Context from earlier interactions        |

**Best practices:** "answer only from knowledge" in the instructions, a clear description for every source, and remove outdated documents.

## 6. Agent flows and Power Automate integration

- **Agent flows (Standard harness):** deterministic flows built inside Copilot Studio; the agent calls them as tools, or they run by themselves on an event; billed in Copilot Credits (13 credits per 100 actions).

- **Workflows (Copilot harness):** a new design with an Agent Node — calling the agent in the middle of a workflow for reasoning.

- **Making a Power Automate cloud flow a tool:** the flow's trigger is "When an agent calls the flow" and it ends with "Respond to the agent"; define the inputs/outputs; the flow must be in the agent's solution and environment.

- **The reverse route:** calling a Copilot Studio agent from a Power Automate flow (Session 3).

- **Rule:** fixed steps, approvals, data writes → a flow; judgement → the agent.

## 7. Multi-agent architecture (in Copilot Studio)

| Option                         | What it is                                       | Harness         |
|--------------------------------|--------------------------------------------------|-----------------|
| Child agent                    | A specialist part inside the parent              | Standard        |
| Skill                          | Reusable structured behavior                     | Copilot harness |
| Connected Copilot Studio agent | A separately published agent, same environment   | Both            |
| Foundry agent                  | A pro-code agent (Session 15)                    | Both            |
| A2A agent                      | An A2A-compliant agent on any platform           | Both            |
| Microsoft 365 Agents SDK agent | An agent built by a developer                    | Both            |

## 8. How do you publish and deploy agents?

| Channel                       | Standard | Copilot harness |
|-------------------------------|----------|-----------------|
| Microsoft 365 Copilot + Teams | Yes      | Yes             |
| Website (embed)               | Yes      | Yes             |
| SharePoint                    | Yes      | No              |
| WhatsApp                      | Yes      | No              |
| Dynamics 365 Contact Center   | Yes      | No              |

**Deployment steps:** the agent in a solution → test and evaluate in DEV → a pipeline to UAT/PROD (managed) → connection references and environment variables → Publish → configure the channel → share with security groups → Monitor/analytics.

If you need a customer-facing Dynamics 365 Contact Center or WhatsApp agent, choose the Standard harness (or the Customer Conversation harness).

## 9. Authentication, security and governance

**Authentication options:**

| Option                                 | When                                          | Harness        |
|----------------------------------------|-----------------------------------------------|----------------|
| No authentication                      | A public website FAQ                          | Both           |
| Authenticate with Microsoft (Entra ID) | Internal users, Teams/Microsoft 365           | Both           |
| Manual (OAuth, custom IdP)             | External identity providers, custom scopes    | Standard only  |

**Security:**

- Tool connections: end-user credentials (security trimming) vs maker credentials (risky).

- An Entra Agent ID for every agent; agent accounts with least privilege for autonomous agents.

- Confirmation/approval for sensitive actions; instructions and content filters against prompt injection.

**Governance:**

- **DLP policies:** which connectors, knowledge sources, channels and HTTP calls are allowed.

- **Environments:** DEV/UAT/PROD, environment routing (makers in their own dev environment), sharing limits in Managed Environments.

- **Maker access:** a security group for Copilot Studio authors; tenant settings.

- **Audit and monitoring:** Purview audit logs, analytics, Agent 365 inventory, risk and cost.

- **Cost control:** environment-level Copilot Credits allocation and spending policies.

**Sources and official links**

- [About agents powered by the Microsoft Copilot harness](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/overview) (updated Nov 2026) — Standard vs Copilot harness feature table

- [Harnesses in Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview)

- [What's new in Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/whats-new)

- [Copilot Studio billing rates](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)

- [Introducing the new Copilot with Home, Code and Autopilot](https://blogs.microsoft.com/blog/2026/09/25/introducing-the-new-copilot-with-home-code-and-autopilot/)
