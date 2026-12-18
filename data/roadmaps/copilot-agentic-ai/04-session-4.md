# Session 4: Dynamics 365 CRM mein Copilot

![3D khaaka · D365 mein AI ki manzilein](assets/img/roadmap/image7.png)

3D khaaka · D365 mein AI ki manzilein

D365 mein AI teen layers mein milta hai: built-in Copilot (rep ki madad), prebuilt agents (poora kaam khud), aur aap ke custom Copilot Studio agents (jo OOB agents nahi karte). Aap ki value teesri layer mein sab se zyada hai.

## 1. Dynamics 365 Sales Copilot

Copilot in D365 Sales seller ka assistant hai, aur Sales agents us ka autonomous hissa.

- **Copilot in D365 Sales:** lead/opportunity summaries, meeting prep summaries, email summaries aur reply drafts, recent changes, aur natural language chat. Outlook aur Teams mein bhi D365 record create/read/update.

- **Sales agents:** Sales Qualification Agent, Sales Opportunity Agent, Sales Research Agent (data se natural language analysis), Recommended Actions Agent, AI-powered Data Enrichment, aur Sales agent in Microsoft 365 Copilot.

- **Copilot ke andar D365:** Dynamics 365 Sales plugin (Ignite 2026 par GA) se seller Copilot mein account plans, meeting prep, deal insights aur PowerPoint decks banata hai. Sales MCP tools Work IQ ke zariye dusre agents ko bhi milte hain.

- **Licensing (US list price, yearly):** Sales Professional \$65, Enterprise \$105, Premium \$150 per user/month. Premium mein har user ko 1,000 Copilot Credits mahana milte hain; agents Copilot Credits consume karte hain (Session 7).

## 2. Customer Service Copilot

Service rep ke liye Copilot jawab dhoondta aur likhta hai; service agents case lifecycle ka bara hissa khud chalate hain.

- **Copilot for reps:** case aur conversation summaries, email reply drafts, knowledge base se "ask a question", aur next-best actions.

- **Case Management Agent:** case create, update, follow-up, resolve aur close; admin rules se behaviour control.

- **Customer Intent Agent:** past aur live conversations se intents khud discover karta hai; self-service aur routing behtar.

- **Customer Knowledge Management Agent:** closed cases, emails aur notes se naye knowledge articles banata ya update karta hai.

- **Quality Evaluation Agent:** supervisor ke criteria par AI aur human dono interactions ko score karta hai.

- **Contact Center:** Customer Assist Agent aur Service Operations Agent (preview); voice channel par real-time agents.

## 3. Customer Insights mein AI ka use

Customer Insights do hisson mein hai, aur dono ab agents ke liye kaam karte hain.

- **Customer Insights – Journeys:** Copilot se email content aur segments; **Journey Creation Agent** (May 2026 GA) natural language se poori journey banata hai; **Conversational Journeys** marketing journeys mein Copilot Studio agents ke saath do-tarfa AI conversations jorta hai; **Dynamics 365 AI Hub** se sab agents aur Copilot features ek jagah manage hote hain.

- **Customer Insights – Data:** customer data platform (CDP) jo unified profiles, segments aur predictions banata hai, aur CRM copilots aur agents ke liye grounding knowledge source ban sakta hai.

- **Example:** "Pichle 90 din mein webinar attend karne wale, magar opportunity na rakhne wale contacts" → segment → journey → interested reply par lead create → Sales Qualification Agent aage le jata hai.

## 4. Dataverse ke saath AI Agents integration

Dataverse agent ka "system of record" hai: wahan se padhna, wahan likhna, aur wahan ki security follow karna.

| Integration                        | Kya karta hai                                                        | Kab use karein                                 |
|------------------------------------|----------------------------------------------------------------------|------------------------------------------------|
| Dataverse as knowledge             | Selected tables par agent natural language sawalon ka jawab deta hai | Read-only Q&A: "meri open opportunities?"      |
| Dataverse connector actions        | Create, update, list rows, related records                           | Agent ko records likhne hon                    |
| Dataverse MCP server               | Dataverse ko MCP tools ke taur par expose karta hai                  | Copilot Studio ya kisi bhi MCP client se       |
| Custom API (C# plugin)             | Connector ke "perform action" se aap ki business logic call          | Complex validation ya multi-table transactions |
| Prompt columns aur business skills | Dataverse ke andar reusable AI logic aur skills                      | Har record par AI summary, standard skills     |
| Business apps in Work IQ (preview) | D365 data Copilot aur agents ke context mein                         | Copilot mein CRM-grounded jawab                |

**Security ka asal sawal: agent kis ki identity se data padhta hai?**

- **User authentication:** agent user ke naam par chalta hai, Dataverse security roles khud apply hote hain. CRM data ke liye default yahi rakhein.

- **Maker/shared credentials:** sab users ko maker wala access mil jata hai — CRM data par risky.

- **Agent ki apni identity:** autonomous agents ke liye Entra Agent ID aur agent accounts (preview); is identity ko least-privilege security role dein.

## 5. CRM data par based custom AI Agents

Teen patterns par zyada tar CRM agents bante hain:

1.  **Ask (Q&A):** "Contoso ke saath last 3 meetings mein kya tay hua?" — Dataverse knowledge + activities.

2.  **Act (action agent):** "Is lead ko qualify karo aur follow-up task banao" — Dataverse tools + workflows.

3.  **Watch (autonomous):** naye record ya schedule par khud chalna — trigger + tools + approval.

**Design tips:**

- Agent ko poora database na dein; sirf zaroori tables aur columns.

- Business logic plugins/Custom APIs mein rakhein, agent ko sirf call karne dein — testing aur reuse aasaan.

- Har write action ke liye confirmation topic ya approval rakhein.

- Aap ke current Dataverse-based CRM assistant project par yahi teen patterns map hote hain; FDD mein har use case ko Ask, Act ya Watch mein classify karna design ko saaf kar deta hai.

## 6. Customer support automation

End-to-end support flow, jahan har step par alag AI piece kaam karta hai:

1.  Customer website, Power Pages portal ya email par aata hai.

2.  Copilot Studio customer-facing agent KB se jawab deta hai; order status jaise sawal Dataverse se.

3.  Masla hal na ho to agent case create karta hai aur Contact Center/Omnichannel se human rep ko handoff.

4.  Customer Intent Agent intent pehchan kar sahi queue mein route karta hai.

5.  Rep ke liye Copilot summary aur reply draft; Case Management Agent case fields aur follow-ups sambhalta hai.

6.  Case close hone par Customer Knowledge Management Agent naya article draft karta hai.

7.  Quality Evaluation Agent interaction ko score kar ke coaching suggest karta hai.

## 7. Sales process automation

| Stage        | Kya automate hota hai                   | Tool                             |
|--------------|-----------------------------------------|----------------------------------|
| Lead         | Research, ICP fit, outreach             | Sales Qualification Agent        |
| Opportunity  | Risks, promising deals, research        | Sales Opportunity Agent          |
| Daily focus  | Prioritized next actions                | Recommended Actions Agent        |
| Data quality | Emails se opportunity fields update     | AI-powered Data Enrichment       |
| Leadership   | Pipeline aur performance analysis       | Sales Research Agent             |
| Custom steps | Quote approval, ERP sync, notifications | Copilot Studio agent + workflows |

Note: Sales Close Agent ke naye instances Sept 30, 2026 se ban nahi sakte; Microsoft docs us ki jagah Sales Development agent batate hain.

## 8. Lead qualification aur follow-up automation

Do raaste hain, aur interview mein dono ka farq batana aana chahiye.

**Option A — OOB Sales Qualification Agent (configure):**

1.  Products aur Ideal Customer Profile (ICP) define karein, custom criteria bhi.

2.  Mode chunein: sirf research, ya research + outreach emails.

3.  Agent activate karein; yeh sab se naye 100 leads se shuru karta hai.

4.  Test karein, phir Agent insights dashboard aur Copilot Studio capacity monitor karein.

**Option B — Custom agent (Copilot Studio):** jab scoring rules, data sources ya approval process OOB se mukhtalif hon.

1.  Trigger: Dataverse mein Lead create.

2.  Tools: company research (web/connector), Dataverse se history, BANT scoring prompt.

3.  Action: lead score aur rating update, owner assign, intro email draft.

4.  Human-in-the-loop: email seller approve kare, phir bheja jaye.

5.  Follow-up: X din jawab na aaye to agent reminder draft kare aur task banaye.

6.  Monitoring: kitne leads qualify hue, response time, false positives.

**Sources aur aage padhne ke liye**

- [AI agents in Dynamics 365 Sales](https://learn.microsoft.com/en-us/dynamics365/sales/ai-agent-overview) (updated Nov 2026)

- [Configure the Sales Qualification Agent](https://learn.microsoft.com/en-us/dynamics365/sales/configure-sales-qualification-agent)

- [Dynamics 365 Sales pricing](https://www.microsoft.com/en-us/dynamics-365/products/sales/pricing)

- [Autonomous agents in Customer Service aur Contact Center](https://learn.microsoft.com/dynamics365/contact-center/administer/autonomous-agents-overview)

- [AI Hub in Customer Insights – Journeys](https://learn.microsoft.com/en-gb/dynamics365/customer-insights/journeys/ai-hub)

- [Sales Close Agent overview](https://learn.microsoft.com/dynamics365/sales/sales-close-agent) — retirement note
