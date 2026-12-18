# Session 18: Real-World Foundry Projects and Industry Solutions

![3D sketch · 8 industries](assets/img/roadmap/image24.png)

3D sketch · 8 industries

Most solutions on Foundry today are built around four kinds of work: customer service agents, document processing, knowledge (RAG) assistants, and multi-agent business processes. Below are an industry map, a few official customer examples, and 6 Foundry projects for your portfolio.

## 1. Industry-level solutions

| Industry                      | Solution                                                                                     | Azure/Foundry components                                          |
|-------------------------------|----------------------------------------------------------------------------------------------|-------------------------------------------------------------------|
| Banking                       | Customer service agent, dispute resolution, KYC documents, risk monitoring                   | Agent Service, Document Intelligence, Foundry IQ, Content Safety  |
| Insurance                     | Claims intake, underwriting assistant, fraud signals                                         | Content Understanding, agents, Azure ML                           |
| Healthcare                    | Documentation and prior-authorization paperwork, patient FAQ (with strict compliance)        | Speech, Language (PII), Foundry IQ, private networking            |
| Retail                        | Shopping assistant, store operations agents, demand insights                                 | Agents, Foundry Models, Fabric IQ                                 |
| Manufacturing                 | Field service knowledge agent, quality incident analysis, R&D code generation                | Foundry IQ, Vision, coding models                                 |
| Public sector                 | Citizen services portal, form processing                                                     | Power Pages + Foundry agent, Document Intelligence                |
| Legal / professional services | Contract risk analysis, RFP/proposal drafting                                                | Foundry IQ, reasoning models, multi-agent                         |
| IT operations                 | Incident triage and root cause                                                               | Azure SRE Agent, agents + monitoring data                         |

## 2. Official customer examples

- **Commerzbank:** the "Ava" agent built on Foundry Agent Service handles about 30,000 customer conversations a month (Microsoft story, Nov 2025).

- **Banco Popular Dominicano:** operational risk monitoring coverage went from about 40% to 100% through specialized agents (AURA) on Copilot Studio and Power Platform (Microsoft FY26 blog).

- **Canadian Tire:** the MOSaiC retail intelligence platform on Azure, which predicts customer needs from loyalty, sales, weather and local events.

- **Microsoft itself:** in August 2026, the Customer Service and Support resolution agent (Copilot harness) was resolving more than 35% of cases without human help.

These are customer-reported numbers; in an interview, quote them as "according to a Microsoft case study".

## 3. 6 Foundry projects for your portfolio

### F1 (Beginner): Email Intelligence API

- **Purpose:** return the intent, priority and summary of any email as JSON.

- **Business problem:** AI logic is scattered across Power Automate flows; a reusable, governed API is needed.

- **Azure tools:** an Azure OpenAI deployment (mini model), Azure Function (C#), API Management, Key Vault.

- **Architecture:** Power Automate (custom connector) → API Management → Function → Foundry model → JSON.

- **Steps:** deploy the model → a structured-output prompt in the Function → managed identity → publish through APIM → custom connector → use it in a Dynamics 365 Case flow → test on 30 emails.

- **Dynamics 365 integration:** Case/Lead creation flows call this API.

### F2 (Beginner): Invoice-to-Dataverse

- **Purpose:** fields and line items from supplier invoices go into Dataverse automatically.

- **Business problem:** manual data entry and errors.

- **Azure tools:** Document Intelligence (prebuilt invoice), Blob Storage, Azure Function, Power Automate approvals.

- **Architecture:** shared mailbox → Blob → Function → Document Intelligence → Dataverse Vendor Invoice + lines → approval on a mismatch.

- **Steps:** test the prebuilt model → Dataverse tables → mapping in the Function → a confidence threshold → an approval flow → test on 20 realistic invoices.

### F3 (Intermediate): Product Knowledge Agent with Foundry IQ

- **Purpose:** cited answers from product manuals for the sales and service teams.

- **Business problem:** manuals run to thousands of pages; finding an answer takes hours.

- **Azure tools:** Blob/SharePoint, Azure AI Search, a Foundry IQ knowledge base, a prompt agent.

- **Architecture:** sources → Foundry IQ → Foundry agent → published to Teams → a Copilot Studio connected agent.

- **Steps:** knowledge source → knowledge base (Low effort) → agent → evaluation set → publish to Teams → connect in Copilot Studio.

### F4 (Intermediate): Dynamics 365 Case Triage Service

- **Purpose:** the intent, priority, summary and suggested queue for every new case.

- **Business problem:** slow triage; SLA breaches.

- **Azure tools:** Service Bus, Azure Function, a Foundry prompt agent, Application Insights.

- **Architecture:** the async pattern from Session 15: Case created → Service Bus → Function → Foundry agent → Dataverse update.

- **Steps:** register the service endpoint → Function → agent + golden set → retries and a dead-letter queue → a dashboard → 2 weeks in shadow mode.

### F5 (Advanced): Multi-Agent Deal Desk

- **Purpose:** pricing, legal and credit checks on large deals at the same time, then a recommendation.

- **Business problem:** deal desk reviews take days.

- **Azure tools:** a Microsoft Agent Framework (concurrent pattern) hosted agent, Foundry IQ (contracts), Dataverse MCP, a Copilot Studio front door.

- **Architecture:** seller → Copilot Studio → Foundry hosted orchestrator → Pricing, Legal and Credit agents in parallel → a combined recommendation → manager approval → Dataverse.

- **Steps:** build and evaluate each agent separately → the orchestration workflow → a human approval step → deploy the hosted agent (azd) → connect Copilot Studio → end-to-end tests.

### F6 (Advanced): Voice Customer Service Agent

- **Purpose:** order status and basic support over the phone, with case creation.

- **Business problem:** high call volume; reps spend time on simple calls.

- **Azure tools:** a Foundry voice-based prompt agent (Voice Live), a Teams Phone or Twilio channel, Dataverse MCP, Application Insights.

- **Architecture:** caller → phone channel → voice agent → Dataverse (order lookup, case creation) → transfer to a human when needed.

- **Steps:** configure the voice agent (model, voice, turn detection) → Dataverse tools → the telephony channel → latency and accuracy tests → full-conversation evaluation.

## 4. Which projects first?

For a CRM-centric goal: **F2** (quick, visible business value), **F4** (an architect-level async pattern) and **F5** (multi-agent depth). Combine them with Project 4 from Session 5 and your portfolio shows skills on both the Power Platform and the Azure side.

**Sources and official links**

- [Commerzbank story (Microsoft)](https://labs.ai.azure.com/?p=834)

- [Looking back on Microsoft's FY26](https://blogs.microsoft.com/blog/2026/07/28/looking-back-on-microsofts-fy26-from-ai-experimentation-to-frontier-transformation/) — Banco Popular and other stories

- [Microsoft AI in action (customer stories)](https://news.microsoft.com/ai-in-action)

- [Microsoft agent factory: industry scenarios](https://www.microsoft.com/en-us/ai/agent-factory)

- [Foundry Agent Service: voice agents](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)
