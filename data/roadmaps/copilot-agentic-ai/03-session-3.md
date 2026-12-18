# Session 3: Power Platform mein Copilot aur AI Agents

![3D khaaka · Power Platform aur Copilot Studio](assets/img/roadmap/image5.png)

3D khaaka · Power Platform aur Copilot Studio

Power Platform mein AI do tarah kaam karta hai: maker ke liye (banane mein madad) aur user ke liye (app ke andar madad). Copilot Studio in dono ko agents ke zariye jorta hai.

## 1. Power Apps mein Copilot kahan use hota hai?

| Kahan                     | Kaun use karta hai | Kya hota hai                                                                                                                                         |
|---------------------------|--------------------|------------------------------------------------------------------------------------------------------------------------------------------------------|
| App banana (studio)       | Maker              | Natural language se tables aur app; Plans (plan designer) se poore solution ka plan                                                                  |
| AI coding tools           | Pro developer      | Model-driven **app-builder skill** aur **canvas authoring agent plugin** (dono GA, Sept 2026) — GitHub Copilot CLI ya Claude Code se apps build/edit |
| Model-driven app ke andar | End user           | Microsoft 365 Copilot chat, row summaries, generative pages                                                                                          |
| Agent supervision         | End user           | **Agent feed** (GA, May 2026): agents ka kaam app ke andar dekhna, approve ya theek karna                                                            |
| Data layer                | Maker              | Dataverse prompt columns, business skills, Dataverse MCP server                                                                                      |

## 2. Canvas Apps aur Model-Driven Apps mein Copilot ka role

| Pehlu                | Canvas Apps                                                                                        | Model-Driven Apps                                                                                                                                                                       |
|----------------------|----------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Banana               | App describe karein; canvas authoring agent plugin se coding agent screens aur controls banata hai | App-builder skill plan banata hai, aap approve karte hain, phir tables, forms, views, generative pages, sitemap, JS validation rules, security roles, BPF aur business rules banata hai |
| Users ke liye AI     | Microsoft 365 Copilot chat (preview), app se AI prompts call karna                                 | Microsoft 365 Copilot chat, row summaries, generative pages (ab form ke tab/section mein bhi)                                                                                           |
| Agents               | Flows ya prompts ke zariye                                                                         | Agent feed + app mein agents add karna; Power Apps MCP Server app ke actions agents ko tools ke taur par deta hai                                                                       |
| Aap ke liye best use | Field/mobile scenarios, custom UI                                                                  | D365 jaisa data-heavy kaam — aap ki main field                                                                                                                                          |

App-builder skill jo kuch banata hai woh standard Dataverse artifacts hain, yani aap unhein normal designers mein khol kar review aur theek kar sakte hain. Generated JavaScript validation rules ko aap apne JS web resource experience se QA kar sakte hain.

**Example:** D365 Account form par "Account Health" generative page tab: open cases, last 5 activities aur risk summary. Form khud recordId page ko pass karta hai, is liye page ko pata hota hai kaunsa record khula hai.

## 3. Power Automate mein Copilot kaise use hota hai?

- **Flow banana:** designer mein likhein: "Jab D365 mein Opportunity Won ho, Teams channel mein post karo aur Finance ko email bhejo." Copilot draft flow banata hai, phir chat se edit hota hai.

- **Expressions aur errors:** Copilot se expression likhwana aur failed run ki wajah samajhna.

- **AI prompts (prompt builder):** flow ke andar LLM step — email classify karna, summary, data extract karna.

- **Licensing badlaav:** AI Builder credits retire ho kar Copilot Credits mein badal rahe hain; features wahi rehte hain. Jo flows AI prompts chalate hain (jaise aap ke Teams meeting → Call Log flows), un ki capacity admin se confirm karein.

- **Agent call karna:** Power Automate flow se Copilot Studio agent ko call kar sakte hain — flow ka fixed process, agent ka judgement.

- **Agent ke tools:** Copilot Studio mein agent ke saath bane flows (pehle naam "agent flows", ab workflows) agent ke tools ban jate hain.

- **Desktop flows aur computer use:** Power Automate for desktop mein Copilot; API ke baghair legacy apps ke liye Copilot Studio ke computer-use tools.

**Rule of thumb:** fixed steps aur rules → flow. Unstructured input, judgement, multi-step faisle → agent. Aksar dono mil kar chalte hain.

## 4. Power Pages mein AI Agents kaise implement hote hain?

1.  **Prerequisites:** tenant admin Power Platform admin center mein "Publish Copilots with AI features" on kare; environment mein HTTP connector blocked na ho.

2.  **Site agent:** design studio → Set up workspace → Agents → Site agent on. Copilot Studio mein generative answers wala agent ban jata hai jo site content se jawab deta hai (pehle trial, phir environment ki Copilot Studio capacity).

3.  **Apna agent:** "Add agent" se Copilot Studio mein bana custom agent lagayein; ek site par kai agents ho sakte hain.

4.  **Access control:** web roles se tay karein kaun sa agent kis user ko dikhe (anonymous vs signed-in).

5.  **Extend:** Copilot Studio mein knowledge (KB articles), tools (Dataverse: case create, order status) aur authentication add karein.

6.  **Custom UI:** Agent API for Power Pages se apna chat ya dusra experience bana kar agent se jorein.

7.  **Test aur publish:** Copilot Studio test pane, phir publish aur analytics.

**Example:** customer portal par Support Agent: order status Dataverse se, jawab KB articles se, aur zaroorat par case create kar ke human agent ko handoff.

Pro-code raasta: Power Pages plugin (GitHub Copilot CLI / Claude Code, preview) se agentic coding ke zariye sites aur server logic banana.

## 5. Copilot Studio ko Power Platform ke saath kaise integrate karte hain?

| Integration            | Kaise hota hai                                                     | Example                                         |
|------------------------|--------------------------------------------------------------------|-------------------------------------------------|
| Dataverse as knowledge | Tables ko knowledge source banana                                  | "Is mahine close hone wali meri opportunities?" |
| Dataverse as tools     | Dataverse connector actions ya Dataverse MCP server                | Lead create, case update                        |
| Power Automate         | Workflows agent ke tools; ya flow se agent call                    | Approval, ERP integration                       |
| Connectors             | Standard aur custom connectors                                     | ServiceNow, SAP, apni REST API                  |
| Prompts                | Prompt builder se reusable AI steps                                | Email classification                            |
| Power Apps             | Model-driven app mein agent + agent feed                           | Agent ke updates app ke andar review            |
| Power Pages            | Site agent ya existing agent + web roles                           | Customer self-service portal                    |
| ALM                    | Solutions, environment variables, connection references, pipelines | DEV → UAT → Prod                                |
| Governance             | DLP, managed environments, Entra Agent ID, Agent 365               | Kaunse connectors allowed hain                  |

![Integration map · channels, agent, data aur actions](assets/img/roadmap/image6.png)

Integration map · channels, agent, data aur actions

Users baayen channels se aate hain, agent beech mein faisla karta hai, data aur actions daayen hain, aur governance neeche har layer par lagti hai.

## 6. Custom AI Agents kaise banaye jate hain?

1.  **Problem define karein:** ek job-to-be-done aur success metric, jaise "lead response time 4 ghante se 15 minute".

2.  **Environment aur solution:** DEV environment mein apne publisher prefix ke saath solution banayein.

3.  **Agent create:** Copilot Studio → New agent → natural language mein describe karein; harness chunein.

4.  **Instructions:** role, tone, boundaries, aur kya *nahi* karna.

5.  **Knowledge:** SharePoint, Dataverse tables, websites, files.

6.  **Tools:** Dataverse actions, connectors, workflows, prompts, MCP servers.

7.  **Topics:** jahan fixed raasta chahiye (escalation, sensitive actions, confirmation).

8.  **Triggers:** agent autonomous ho to Dataverse record, email ya schedule par trigger.

9.  **Security:** Entra authentication, least privilege, high-impact actions par human approval.

10. **Testing:** test pane, evaluation test sets, edge cases aur negative tests. Aap ka QA background yahan bara plus hai.

11. **Publish:** Teams, Microsoft 365 Copilot, Power Pages ya website channel.

12. **ALM:** solution export, pipelines se UAT/Prod, environment variables, connection references.

13. **Monitor:** analytics, transcripts, Agent 365, aur Copilot Credits ka kharcha.

**Sources aur aage padhne ke liye**

- [What's new in Power Platform: September 2026](https://www.microsoft.com/en-us/power-platform/blog/power-apps/whats-new-in-power-platform-september-2026-feature-update/) — app-builder skill, canvas authoring agent, generative pages

- [Making business apps smarter with AI, Copilot and agents in Power Apps](https://microsoft.com/en-us/power-platform/blog/2026/04/15/making-business-apps-smarter-with-ai-copilot-and-agents-in-power-apps) — agent feed aur Power Apps MCP Server

- [Add an agent to a Power Pages site](https://learn.microsoft.com/en-us/power-pages/getting-started/enable-agent) (Microsoft Learn)

- [End of AI Builder credits](https://learn.microsoft.com/en-us/ai-builder/endofaibcredits) (Microsoft Learn)

- [Seamlessly embed Copilot Studio agents into Power Pages](https://www.microsoft.com/en-us/power-platform/blog/power-pages/seamlessly-embed-copilot-studio-agents-into-power-pages/) (Mar 2026)
