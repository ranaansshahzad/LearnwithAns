# Session 10: Interview Preparation

![3D sketch · 8 interview categories](assets/img/roadmap/image15.png)

3D sketch · 8 interview categories

41 questions in 8 categories, each marked with a level (Beginner, Intermediate, Advanced). In senior and architect interviews, structure your answer like this: the concept in one line → when to use it → the trade-off → an example from your project.

**Interview tips**

- Use the 2026 names: Microsoft Foundry (not Azure AI Foundry), Copilot Credits (not messages), the Microsoft Copilot harness, AB-620 — it shows you're current.

- Mention a business outcome in every answer: time saved, response time, cost per case.

- Always bring in QA and ALM experience: evaluation, test sets, DEV → UAT → Prod.

- The "build vs configure" question comes up in every Dynamics 365 interview: look at the out-of-the-box agents first, then custom.

## 1. Basic conceptual questions

**Q1. What is the difference between Copilot and an AI agent? (Beginner)**

Copilot works with the user: the user gives a prompt and Copilot returns an answer or a draft (assist). An agent takes a goal, makes its own multi-step plan and takes actions with tools (act). The difference is autonomy and actions.

**Q2. What is the difference between generative AI and agentic AI? (Beginner)**

Generative AI creates content (text, code, images). Agentic AI is a system that uses a generative model together with planning, tools, memory and guardrails to complete work. Writing a case summary is generative AI; classifying, routing and replying to the case is agentic.

**Q3. What is hallucination, and how do you reduce it? (Beginner)**

A confident but wrong answer from the model. Ways to reduce it: grounding/RAG, instructions ("say so if you don't know"), citations, structured output, and regular checks with evaluation test sets.

**Q4. What is grounding? (Beginner)**

Connecting the model's answer to the organization's trusted data (SharePoint, Dataverse, Microsoft Graph), so the answer is based on that data and not on the model's general memory.

**Q5. What is the difference between a prompt and agent instructions? (Beginner)**

A prompt is the user's input each time. Instructions are the agent's permanent system prompt — role, tone, rules and boundaries — that apply to every conversation.

## 2. Technical questions

**Q6. How does tool calling (function calling) work? (Intermediate)**

The model is given each tool's name, description and input/output schema. The model chooses a tool from the intent, fills in the parameters (slot filling), the platform runs the tool, and the result goes back to the model. That's why tool descriptions must be clear and distinct from each other.

**Q7. Explain the steps of RAG. (Intermediate)**

Ingest (chunking) → embeddings and index → retrieve (hybrid keyword + vector search, semantic ranking) → augment the prompt → generate with citations. Common problems: outdated content, poor chunking, ignoring permissions, and out-of-scope questions.

**Q8. What is MCP, and why is it important? (Intermediate)**

The Model Context Protocol is an open standard for connecting tools and data to agents. An MCP server is built once and can be used by clients such as Copilot Studio, Foundry and GitHub Copilot. MCP servers exist for Dataverse and Dynamics 365 Sales; governance comes through Agent 365 and Entra.

**Q9. What is prompt injection, and how do you protect an agent? (Intermediate)**

When hidden instructions from a user or external content (an email, web page or document) try to change the agent's behavior. Protection: least-privilege tools, confirmation/approval for sensitive actions, treating external content as data only, content filters, and red-team tests.

**Q10. How do you measure an agent's quality? (Intermediate)**

With a golden evaluation set: task success rate, groundedness, correct tool selection, escalation rate, latency, cost per resolved task and CSAT. Run regression after every change; Foundry also has multi-turn evaluations and an agent optimizer.

## 3. Copilot Studio questions

**Q11. What are the main components of a Copilot Studio agent? (Beginner)**

Instructions, knowledge, tools (connectors, workflows, prompts, REST, MCP, computer use), topics, triggers, variables, channels, and settings (authentication, harness, model).

**Q12. What's the difference between topics and generative orchestration, and when do you build a topic? (Intermediate)**

With generative orchestration, the model chooses which tool, knowledge or topic to use. A topic is a fixed, authored path. Build a topic for compliance-critical flows (refunds, identity verification), when you need exact wording, or for a guaranteed escalation path.

**Q13. What is a harness, and when do you use Standard vs the Microsoft Copilot harness? (Intermediate)**

The harness is the orchestration engine: reasoning, planning, tool use and retries. The Standard harness is predictable and cheaper, with billing after publishing. The Microsoft Copilot harness is more capable for complex and long-running work and retries when a tool fails, but from Sept 1, 2026 authoring and runtime are billed even in Dev/Trial.

**Q14. What are the agent authentication options? (Intermediate)**

No authentication (public FAQ), Microsoft Entra ID user authentication (in the user's context, with security trimming), and manual/custom OAuth. Tool connections use end-user credentials or maker credentials. Autonomous agents get their own identity (Entra Agent ID, agent accounts) with least privilege.

**Q15. What is the difference between a child agent and a connected agent? (Advanced)**

A child agent is defined inside the parent — simple, with the same lifecycle. A connected agent is published separately, is reused, and has its own ownership. For other platforms, use A2A or Foundry connected agents. Keep each agent's scope narrow.

**Q16. How do you do ALM for a Copilot Studio agent? (Intermediate)**

The agent, workflows, environment variables and connection references go in one solution; managed solutions move DEV → UAT → PROD through pipelines or the PAC CLI; after deployment, set connections, variables, publishing and channels. The new route: the Copilot Studio CLI + GitHub version control.

## 4. Power Platform integration questions

**Q17. How does an agent call a Power Automate flow? (Beginner)**

Add the flow (workflow) as a tool and define its inputs and outputs. The agent sends parameters from the conversation, and the flow runs its fixed steps and returns the result. The reverse also works: a flow can call an agent.

**Q18. What's the difference between Dataverse knowledge and Dataverse tools? (Intermediate)**

Knowledge = read-only natural-language Q&A over selected tables. Tools = actions (create, update, related records). For complex business logic, turn a Custom API/plugin into a tool through a connector action.

**Q19. How do you handle security when adding an agent to Power Pages? (Intermediate)**

Web roles control the agent's visibility; anonymous users get only public knowledge; signed-in users' tools follow Dataverse table permissions; Copilot Studio authentication; PII masking and cost limits.

**Q20. What is the agent feed? (Intermediate)**

An experience in model-driven apps (GA May 2026) where users see, approve and correct agents' actions — human-in-the-loop inside the app. The Power Apps MCP Server gives the app's capabilities to agents as tools.

**Q21. What is the impact of AI Builder credits ending? (Intermediate)**

The features keep working, but capacity now comes from Copilot Credits. Flows with AI prompts or document processing need capacity planning, environment allocation and monitoring.

## 5. Dynamics 365 CRM scenario-based questions

**Q22. A client wants sellers to query CRM data in natural language. What's your design? (Intermediate)**

First check whether the out-of-the-box Copilot in Dynamics 365 Sales or the Sales agent in Microsoft 365 Copilot is enough. If custom is needed: a Copilot Studio agent, Entra user authentication, Dataverse knowledge on Account/Opportunity/Activity, Teams/Microsoft 365 Copilot + model-driven app channels, and an evaluation set that includes security tests.

**Q23. Lead qualification: the out-of-the-box Sales Qualification Agent or custom? (Intermediate)**

Out of the box when standard ICP/BANT research and outreach are enough and you need value quickly. Custom when the scoring rules, external data or approvals are different. Hybrid is possible too: SQA in research-only mode + a custom follow-up agent.

**Q24. The agent updated the wrong Opportunity. How do you prevent and handle it? (Advanced)**

Prevention: a confirmation topic, approval on high-impact fields, a least-privilege role, plugin/Custom API validations, field-level security. Detection: audit logs, transcripts, Agent 365. Recovery: revert from the Dataverse audit history, fix the root cause (instructions or tool description), and add a regression test.

**Q25. Which out-of-the-box agents would you use in customer service? (Intermediate)**

The Customer Intent Agent (intent and routing), the Case Management Agent (case lifecycle), the Customer Knowledge Management Agent (knowledge articles from cases) and the Quality Evaluation Agent (QA scoring). At the front door, a Copilot Studio customer-facing agent with Contact Center handoff.

**Q26. What if the question of data residency comes up? (Advanced)**

Some Copilot/agent features can process data outside the primary region (the "move data across regions" setting in the admin center). Check region availability, admin settings and compliance requirements; use Purview DLP for sensitive data.

## 6. Real-world implementation scenarios

**Q27. The agent became slow and expensive in production. What do you do? (Intermediate)**

Look at the analytics: model calls, tools, tenant graph grounding, reasoning models. Fixes: a smaller knowledge scope, fewer and clearer tools, deterministic parts moved into workflows, a review of the harness/model, and environment credit limits + budgets.

**Q28. Users say the agent guesses. How do you diagnose it? (Intermediate)**

Check knowledge coverage and outdated documents, the instructions ("only from sources"), citations, retrieval quality (chunking) and out-of-scope handling. Add the failing questions to the eval set; use topics for critical answers.

**Q29. What is a shadow-mode rollout? (Advanced)**

The agent runs on real data but only suggests; a person makes the decision and the two are compared. When the accuracy threshold is met, increase autonomy step by step (assist → approval → autonomous within guardrails).

**Q30. What goes into the agent's solution design/FDD? (Intermediate)**

The business goal and KPIs, use cases (Ask/Act/Watch), personas, channels, knowledge sources, tools and integrations, the identity and security model, human-in-the-loop points, error handling and escalation, ALM, the testing/evaluation plan, a cost estimate, governance and risks.

**Q31. A client wants "something like ChatGPT", but the data is sensitive. What do you recommend? (Advanced)**

Microsoft 365 Copilot/Copilot Studio inside the tenant (enterprise data protection), Entra authentication, Purview DLP and sensitivity labels, Dataverse security, avoiding maker credentials, and auditing. If custom models are needed, Microsoft Foundry in the client's Azure with private networking.

## 7. Agentic AI architecture questions

**Q32. When single agent vs multi-agent? (Advanced)**

Single: a narrow domain, few tools, lower latency and cost. Multi: different domains, different teams/ownership, reuse, or too many tools for one agent. The trade-off: latency, cost, debugging and the complexity of passing context.

**Q33. Copilot Studio vs Microsoft Foundry: when to use which? (Advanced)**

Copilot Studio: business process agents, Power Platform/Dynamics 365 integration, low-code, managed hosting, governance in the Power Platform admin center. Foundry: custom models, fine-tuning, heavy RAG, complex code, evaluations and the agent optimizer. Often both: Copilot Studio as the front door with a Foundry agent behind it (A2A/MCP).

**Q34. What does the architecture for agent identity and governance look like? (Advanced)**

An Entra Agent ID for every agent; least-privilege agent accounts for autonomous agents; inventory, risk and cost through Agent 365; Conditional Access and MCP controls; Purview DLP; an owner/sponsor for every agent; and cleanup of inactive and ownerless agents.

**Q35. How do you design human-in-the-loop? (Advanced)**

Based on risk: approval for high-impact actions (money, customer communication, deleting data); notify + undo for medium; autonomous for low. Channels: Teams approvals, the agent feed, Dynamics 365 tasks; timeouts and escalation paths agreed in advance.

**Q36. How do you handle state and memory for a long-running agent? (Advanced)**

Business state in Dataverse (the system of record), conversation context in agent memory, idempotent tools, retries with backoff, and checkpoints. Don't keep sensitive data in memory; for persistent agents use triggers, memory and agent accounts.

## 8. Licensing and deployment questions

**Q37. What are Copilot Credits, and how do you buy them? (Beginner)**

Microsoft's usage-based currency. Packs (\$200 per 25,000/month, tenant-wide, no rollover), pay-as-you-go (\$0.01/credit through Azure), or the Pre-Purchase Plan (up to 20% discount). Standard usage of internal agents by Microsoft 365 Copilot licensed users on Microsoft 365 surfaces is zero-rated.

**Q38. How do you estimate the cost of a customer-facing agent? (Intermediate)**

Conversations/month × events per conversation × rates (classic 1, generative 2, action 5, tenant graph 10) = credits; then PAYG vs pack (break-even at 20,000 credits) + Power Pages and Dynamics 365 rep licences. Use Microsoft's agent usage estimator and recalculate with pilot data.

**Q39. What do you need to watch for cost in Dev/Trial environments? (Intermediate)**

On the Standard harness, authoring and testing are usually free, with billing after publishing. From Sept 1, 2026 the Microsoft Copilot harness uses credits for authoring and runtime even in Dev/Trial. Set environment allocation and Azure budgets.

**Q40. What is the production deployment checklist? (Intermediate)**

A managed solution through a pipeline, connection references and environment variables, authentication, DLP compliance, credit allocation + budgets, publishing the channels and sharing with security groups, analytics/monitoring, a support runbook, a rollback plan, and an owner in Agent 365.

**Q41. Microsoft 365 E7 vs separate licences — what do you advise the client? (Advanced)**

E7 (\$99/user/month) = E5 + Microsoft 365 Copilot + Agent 365 + Entra Suite; buying them separately costs more. If the client needs all of these, E7 is better; otherwise the \$30 Copilot add-on + PAYG credits. E7 doesn't include credits — usage of Cowork and agents is billed separately.
