# Session 27: Interview Preparation (Copilot Studio, AI Builder, GenAI)

32 new questions in 4 categories (basic, technical, advanced, scenario-based), only on Copilot Studio, AI Builder and GenAI integrations. Read them together with the 41 questions in Session 10; that session leans more on concepts and architecture, this one on mechanics and scenarios.

## 1. Basic questions

**Q1. What is a harness in Copilot Studio, and how many are there?**

The harness is the agent's orchestration engine. There are four: Standard (topics, rule-based), Microsoft Copilot (reasoning, skills, memory, files), Customer Conversation (customer-facing) and Copilot Chat (extending Microsoft 365 Copilot Chat). The harness is chosen when the agent is created.

**Q2. What are topics and triggers?**

A topic is a piece of the conversation that handles one intent, built from nodes (message, question, condition, tool). With generative orchestration, the topic's description acts as the trigger; in classic mode, trigger phrases do.

**Q3. What are the scopes of Copilot Studio variables?**

On the Standard harness there are four: Topic (within one topic), Global (the whole conversation), System (platform values such as the user's name) and Environment (the solution's environment variables). The Copilot harness has a different variable model.

**Q4. What are generative answers and knowledge sources?**

With generative answers, the agent finds relevant content in its knowledge and writes an answer with citations (managed RAG). Sources: public websites, files, SharePoint, Graph connectors, Dataverse tables; on Standard, Azure AI Search too.

**Q5. What is AI Builder, and what's the difference between prebuilt and custom models?**

AI Builder is Power Platform's low-code AI. Prebuilt models (invoice, receipt, OCR, sentiment) run without training; custom models (document processing, object detection, prediction) are trained on your data.

**Q6. What's the difference between document processing and text recognition?**

Text recognition (OCR) only extracts lines of text. Document processing structures that text into meaningful fields and tables (invoice number, total), with confidence scores.

**Q7. What is a prompt (prompt builder), and where is it used?**

A reusable GenAI instruction with defined inputs, a model and an output format (text or JSON). It's used in Power Apps, Power Automate, Copilot Studio agents and Dataverse prompt columns.

**Q8. What are Copilot Credits, and what happened to AI Builder credits?**

Copilot Credits are Microsoft's usage currency (\$0.01 PAYG). AI Builder credits are being retired and replaced by Copilot Credits; the features are the same, only the billing changed.

## 2. Technical questions

**Q9. What replaces topics and prompts on the Microsoft Copilot harness?**

**Hooks** replace topics (running workflows at lifecycle points, such as at session start or before a tool), and **Skills** replace the prompt tool (reusable structured behavior). Authoring is done with natural-language instructions.

**Q10. What's the difference between an agent flow and a Power Automate cloud flow, and how do you make a flow a tool?**

An agent flow is built inside Copilot Studio and uses Copilot Credits (13 per 100 actions); a cloud flow runs on Power Automate licensing. To make a cloud flow a tool, use the trigger "When an agent calls the flow" and end with "Respond to the agent", with inputs/outputs.

**Q11. How is an autonomous event trigger set up, and with which identity does it run?**

Add a trigger to the agent (a Dataverse row, a new email, a schedule); the trigger uses a connection that belongs to the maker or a configured identity. In production, use a least-privilege identity (agent account/Entra Agent ID) and approval steps.

**Q12. What are the authentication options, and when do you use manual authentication?**

No authentication (public), Authenticate with Microsoft (Entra), and Manual (OAuth/custom IdP). Manual is for external identity providers or custom scopes, and it's available only on the Standard harness.

**Q13. How do you design confidence handling and human-in-the-loop for invoice processing?**

Compare each field's confidence score with a threshold (such as 0.8); if it's lower, or there's a mismatch with the PO, send it to an approval/review screen. Use the reviewed corrections to improve the custom model.

**Q14. How do you prepare data for a prediction model, and what is leakage?**

Historical Dataverse records whose real outcome is known, and clean input columns. Leakage happens when a column is filled after the outcome (such as "Close reason") — the model looks good in training but fails in production; remove such columns.

**Q15. How do AI Builder models and prompts move through ALM?**

Models and prompts live in Dataverse, so add them to a solution and send it to UAT/PROD through a pipeline. In the target, check the model status, connection references and environment variables, then turn the flows on.

**Q16. Custom connector security: OAuth or an API key?**

OAuth 2.0 (Microsoft Entra) is better: user/app identity, revocable, auditable. If an API key is unavoidable, keep it in an environment variable backed by a Key Vault secret, never in code or the app; classify the connector in DLP.

## 3. Advanced questions

**Q17. How do you choose between the Standard and Microsoft Copilot harness?**

Standard: predictable flows, Dynamics 365 Contact Center, WhatsApp or SharePoint channels, Azure AI Search knowledge, manual authentication, custom entities. Copilot harness: reasoning-heavy, multi-tool work, files, skills and memory. Consider cost too: the Copilot harness uses credits from authoring onwards.

**Q18. How do you decide between AI Builder and Azure Document Intelligence?**

Standard documents and moderate volume inside Power Automate → AI Builder (low-code, Dataverse-native, \$0.08/page). High volume, a custom pipeline, a VNet or app integration → Document Intelligence/Content Understanding, on Azure pricing.

**Q19. How do you protect document summarization from prompt injection (XPIA)?**

Treat the document as data only; state in the instructions that instructions inside the document must not be followed. Actions on the output (sending an email) only after human approval, content filters on, and least-privilege tools for the agent.

**Q20. Multi-agent in Copilot Studio: child agent, connected agent, skill — when to use which?**

Child agent: a specialist inside the parent on the Standard harness. Skill: reusable behavior on the Copilot harness. Connected agent: an agent with its own lifecycle (Copilot Studio, Foundry, A2A, Microsoft 365 Agents SDK) that several agents can reuse.

**Q21. How do you evaluate agents?**

Test sets in the Evaluate tab (expected answers/behavior), run after every change. Metrics: task success, groundedness, correct tool selection, escalation rate, latency, credits per conversation.

**Q22. How do you reduce the cost of AI Builder prompts?**

Start with the basic model (0.1 credits per 1K tokens) and move to standard/premium only when the accuracy gain is proven. Put only the necessary fields in the input, use JSON output and batch processing, and use caching or pre-computed prompt columns for repeated content.

**Q23. What about privacy and residency of Dynamics 365 data with GenAI?**

The data-movement-across-regions setting in the admin center and the compliance requirements; PII masking (Language), Purview DLP, sensitivity labels. Give the model only the columns it needs and respect the user's security roles.

**Q24. How do you govern at scale?**

DLP (connectors, knowledge, channels), environment routing and Managed Environments, a security group for Copilot Studio authors, Purview audit, Agent 365 inventory/risk/cost, and environment-level credit allocation.

## 4. Scenario-based questions

**Q25. A client has 50,000 invoices a month from many vendors. What's your design?**

An ingestion queue (Blob/Service Bus) → Document Intelligence (prebuilt invoice; custom for special vendors) → validation rules → Dataverse/ERP → a review app on low confidence. At this volume, compare AI Builder's \$0.08/page (about \$8,000 for 100K pages) with Azure; use Power Automate only for orchestration.

**Q26. The sales team wants email drafts with CRM context. What are the design and guardrails?**

A button in the model-driven app → a prompt (stage, last activity, products, tone) → an editable draft. No auto-send, limited PII, tone guidelines, and an A/B test of the basic vs standard model.

**Q27. A support agent is needed on WhatsApp and Dynamics 365 Contact Center. Which harness?**

The Standard harness (or the Customer Conversation harness), because the WhatsApp and Dynamics 365 Contact Center channels aren't supported on the Microsoft Copilot harness. Predictable flows through topics, and human handoff through escalation.

**Q28. A case classification agent gives the wrong category for 20% of cases. What do you do?**

Look for the error pattern with the golden set (overlapping categories, missing definitions). Add category definitions and examples to the prompt, a confidence threshold and manual review, and re-evaluate weekly; if needed, a standard model or custom classification.

**Q29. The cost of a Copilot harness agent in a Dev environment suddenly rose. What do you do?**

Check per-agent usage in the Power Platform admin center; on the Copilot harness, authoring and testing are billed too. Set environment credit allocation and Azure budget alerts, keep test sets small, and use the Standard harness for simple scenarios.

**Q30. The legal team wants contract summaries, and the data is sensitive. What's your design?**

A SharePoint library (sensitivity labels) → a prompt or a Copilot Studio agent with user authentication → summaries only for authorized users. Purview DLP, external sharing turned off, and for high volume/complex analysis a Foundry agent with private networking (Session 17).

**Q31. A manager says "AI Builder credits ran out and flows are failing". How do you diagnose and fix it?**

Check the AI Builder and Copilot Credits capacity in the Power Platform admin center; when legacy AI Builder credits run out, usage falls back to Copilot Credits, and if there are none, it's blocked. Allocate Copilot Credits to the environment or link PAYG, and add monitoring alerts for the future.

**Q32. Lead scoring: AI Builder prediction, a prompt, or the out-of-the-box Sales Qualification Agent?**

Lots of historical data and a numeric score needed → a prediction model. Unstructured signals (notes, website) to understand → a prompt. Standard research + outreach needed quickly, with Dynamics 365 Sales licensing → the out-of-the-box SQA. A hybrid is often best (Session 24, Project 6).

**Sources and official links**

- [Copilot Studio: Standard vs Microsoft Copilot harness](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/overview)

- [AI Builder capability rate table](https://learn.microsoft.com/en-us/ai-builder/administer-licensing)

- [Copilot Studio billing rates](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)

- [End of AI Builder credits](https://learn.microsoft.com/en-us/ai-builder/endofaibcredits)
