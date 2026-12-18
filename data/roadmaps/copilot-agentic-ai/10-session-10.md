# Session 10: Interview Preparation

![3D khaaka · 8 interview categories](assets/img/roadmap/image15.png)

3D khaaka · 8 interview categories

41 sawal, 8 categories, har ek par level likha hai (Beginner, Intermediate, Advanced). Senior aur architect interviews mein jawab ka dhancha yeh rakhein: concept ek line mein → kab use karein → trade-off → aap ke project ki misaal.

**Interview tips**

- 2026 ke naam use karein: Microsoft Foundry (Azure AI Foundry nahi), Copilot Credits (messages nahi), Microsoft Copilot harness, AB-620 — is se pata chalta hai aap current hain.

- Har jawab mein business outcome batayein: time saved, response time, cost per case.

- Apna QA aur ALM experience zaroor jorein: evaluation, test sets, DEV → UAT → Prod.

- "Build vs configure" ka sawal har D365 interview mein aata hai: pehle OOB agents dekhein, phir custom.

## 1. Basic conceptual questions

**Q1. Copilot aur AI agent mein kya farq hai? (Beginner)**

Copilot user ke saath kaam karta hai: user prompt deta hai, Copilot jawab ya draft deta hai (assist). Agent goal leta hai, khud multi-step plan banata hai aur tools se actions leta hai (act). Farq autonomy aur actions ka hai.

**Q2. Generative AI aur Agentic AI mein kya farq hai? (Beginner)**

Generative AI content banata hai (text, code, image). Agentic AI woh system hai jo generative model ko planning, tools, memory aur guardrails ke saath use kar ke kaam mukammal karta hai. Case summary likhna GenAI hai; case ko classify, route aur reply karna agentic hai.

**Q3. Hallucination kya hai aur kaise kam karte hain? (Beginner)**

Model ka confident magar ghalat jawab. Kam karne ke tareeqe: grounding/RAG, instructions ("na pata ho to batao"), citations, structured output, aur evaluation test sets se regular checking.

**Q4. Grounding kya hai? (Beginner)**

Model ke jawab ko organization ke trusted data (SharePoint, Dataverse, Microsoft Graph) se jorna, taa ke jawab us data par based ho, model ki general memory par nahi.

**Q5. Prompt aur agent instructions mein kya farq hai? (Beginner)**

Prompt user ka har baar ka input hai. Instructions agent ka permanent system prompt hain — role, tone, rules aur boundaries — jo har conversation par lagte hain.

## 2. Technical questions

**Q6. Tool calling (function calling) kaise kaam karta hai? (Intermediate)**

Har tool ka naam, description aur input/output schema model ko diya jata hai. Model intent se tool chunta hai, parameters bharta hai (slot filling), platform tool chalata hai, aur result model ko wapas jata hai. Is liye tool descriptions saaf aur ek dusre se alag honi chahiye.

**Q7. RAG ke steps batayein. (Intermediate)**

Ingest (chunking) → embeddings aur index → retrieve (hybrid keyword + vector, semantic ranking) → prompt augment → citations ke saath generate. Aam masle: purana content, kharab chunking, permissions ka khayal na rakhna, aur scope se bahar sawal.

**Q8. MCP kya hai aur kyun important hai? (Intermediate)**

Model Context Protocol tools aur data ko agents se jorne ka open standard hai. Ek MCP server ek baar banta hai aur Copilot Studio, Foundry, GitHub Copilot jaise clients use kar sakte hain. Dataverse aur D365 Sales ke MCP servers maujood hain; governance Agent 365 aur Entra se.

**Q9. Prompt injection kya hai aur agent ko kaise bachayein? (Intermediate)**

Jab user ya external content (email, web page, document) mein chhupi instructions agent ka behaviour badalne ki koshish karein. Bachao: least-privilege tools, sensitive actions par confirmation/approval, bahar ke content ko sirf data samajhna, content filters, aur red-team tests.

**Q10. Agent ki quality kaise measure karte hain? (Intermediate)**

Golden evaluation set ke saath: task success rate, groundedness, sahi tool selection, escalation rate, latency, cost per resolved task aur CSAT. Har change ke baad regression run; Foundry mein multi-turn evaluations aur agent optimizer bhi hain.

## 3. Copilot Studio questions

**Q11. Copilot Studio agent ke main components kya hain? (Beginner)**

Instructions, knowledge, tools (connectors, workflows, prompts, REST, MCP, computer use), topics, triggers, variables, channels, aur settings (authentication, harness, model).

**Q12. Topics aur generative orchestration mein farq; topic kab banayein? (Intermediate)**

Generative orchestration mein model khud chunta hai kaunsa tool, knowledge ya topic use ho. Topic ek fixed, authored raasta hai. Topic tab banayein jab compliance-critical flow ho (refund, identity verification), exact wording chahiye, ya escalation ka pakka raasta.

**Q13. Harness kya hai; Standard vs Microsoft Copilot harness kab? (Intermediate)**

Harness orchestration engine hai: reasoning, planning, tool use, retries. Standard harness predictable aur sasta hai, aur billing publish ke baad. Microsoft Copilot harness complex aur long-running kaam mein zyada capable hai aur tool fail hone par dobara koshish karta hai, magar Sept 1, 2026 se Dev/Trial mein bhi authoring aur runtime billed hain.

**Q14. Agent authentication ke options kya hain? (Intermediate)**

No auth (public FAQ), Entra ID user authentication (user ke context mein, security trimming), aur manual/custom OAuth. Tool connections end-user credentials ya maker credentials se. Autonomous agents ke liye apni identity (Entra Agent ID, agent accounts) least privilege ke saath.

**Q15. Child agent aur connected agent mein farq? (Advanced)**

Child agent parent ke andar hi define hota hai — simple aur same lifecycle. Connected agent alag publish hota hai, reuse hota hai, aur apni ownership rakhta hai. Doosre platforms ke liye A2A ya Foundry connected agents. Har agent ka scope narrow rakhein.

**Q16. Copilot Studio agent ki ALM kaise karte hain? (Intermediate)**

Agent, workflows, environment variables aur connection references ek solution mein; pipelines ya PAC CLI se DEV → UAT → PROD managed solutions; deploy ke baad connections, variables, publish aur channels. Naya raasta: Copilot Studio CLI + GitHub version control.

## 4. Power Platform integration questions

**Q17. Agent Power Automate flow ko kaise call karta hai? (Beginner)**

Flow (workflow) ko tool ki tarah add karte hain, inputs aur outputs define karte hain. Agent conversation se parameters bhejta hai, flow fixed steps chala kar result lautata hai. Ulta bhi mumkin hai: flow se agent call karna.

**Q18. Dataverse knowledge aur Dataverse tools mein farq? (Intermediate)**

Knowledge = selected tables par read-only natural language Q&A. Tools = actions (create, update, related records). Complex business logic ke liye Custom API/plugin ko connector action se tool banayein.

**Q19. Power Pages par agent lagate waqt security kaise sambhalenge? (Intermediate)**

Web roles se agent ki visibility; anonymous users ko sirf public knowledge; signed-in users ke tools Dataverse table permissions follow karein; Copilot Studio authentication; PII masking aur cost limits.

**Q20. Agent feed kya hai? (Intermediate)**

Model-driven apps ka experience (GA May 2026) jahan users agents ke actions dekhte, approve aur theek karte hain — app ke andar human-in-the-loop. Power Apps MCP Server app ki capabilities agents ko tools ke taur par deta hai.

**Q21. AI Builder credits ke khatme ka kya asar hai? (Intermediate)**

Features chalte rehte hain, magar capacity ab Copilot Credits se aati hai. Jin flows mein AI prompts ya document processing hai, un ke liye capacity planning, environment allocation aur monitoring zaroori hai.

## 5. Dynamics 365 CRM scenario-based questions

**Q22. Client chahta hai sellers CRM data natural language mein poochein. Design? (Intermediate)**

Pehle dekhein OOB Copilot in D365 Sales ya Sales agent in Microsoft 365 Copilot kaafi hai ya nahi. Custom ho to: Copilot Studio agent, Entra user auth, Account/Opportunity/Activity par Dataverse knowledge, Teams/Microsoft 365 Copilot + model-driven app channels, aur security tests wala evaluation set.

**Q23. Lead qualification: OOB Sales Qualification Agent ya custom? (Intermediate)**

OOB jab standard ICP/BANT research aur outreach kaafi ho aur jaldi value chahiye. Custom jab scoring rules, external data ya approvals mukhtalif hon. Hybrid bhi: SQA research-only mode + custom follow-up agent.

**Q24. Agent ne ghalat Opportunity update kar di. Prevent aur handle kaise karenge? (Advanced)**

Prevention: confirmation topic, high-impact fields par approval, least-privilege role, plugin/Custom API validations, field-level security. Detection: audit logs, transcripts, Agent 365. Recovery: Dataverse audit history se revert, root cause (instructions ya tool description) theek karein, aur regression test add karein.

**Q25. Customer service mein kaun se OOB agents use karenge? (Intermediate)**

Customer Intent Agent (intent aur routing), Case Management Agent (case lifecycle), Customer Knowledge Management Agent (cases se KB articles), Quality Evaluation Agent (QA scoring). Front door par Copilot Studio customer-facing agent, Contact Center handoff ke saath.

**Q26. Data residency ka sawal aaye to? (Advanced)**

Kuch Copilot/agent features data ko primary region se bahar process kar sakte hain (admin center mein "move data across regions" setting). Region availability, admin settings aur compliance requirements check karein; sensitive data par Purview DLP.

## 6. Real-world implementation scenarios

**Q27. Agent production mein slow aur mehnga ho gaya. Kya karenge? (Intermediate)**

Analytics dekhein: model calls, tools, tenant graph grounding, reasoning models. Fix: knowledge scope chhota, tools kam aur saaf, deterministic hisse workflows mein, harness/model review, aur environment credit limits + budgets.

**Q28. Users kehte hain agent andaze lagata hai. Diagnose kaise karenge? (Intermediate)**

Knowledge coverage aur purane documents, instructions ("sirf sources se"), citations, retrieval quality (chunking) aur out-of-scope handling check karein. Failing sawal eval set mein dalein; critical jawabon ke liye topic.

**Q29. Shadow mode rollout kya hai? (Advanced)**

Agent asal data par chalta hai magar sirf suggest karta hai; faisla insaan leta hai aur dono compare hote hain. Accuracy threshold mile to autonomy dheere dheere barhayein (assist → approval → guardrails ke andar autonomous).

**Q30. Agent ke solution design/FDD mein kya likhenge? (Intermediate)**

Business goal aur KPIs, use cases (Ask/Act/Watch), personas, channels, knowledge sources, tools aur integrations, identity aur security model, human-in-the-loop points, error handling aur escalation, ALM, testing/evaluation plan, cost estimate, governance aur risks.

**Q31. Client "ChatGPT jaisa" chahta hai magar data sensitive hai. Recommendation? (Advanced)**

Tenant ke andar Microsoft 365 Copilot/Copilot Studio (enterprise data protection), Entra auth, Purview DLP aur sensitivity labels, Dataverse security, maker credentials se parhez, aur audit. Custom models chahiye hon to client ke Azure mein Microsoft Foundry, private networking ke saath.

## 7. Agentic AI architecture questions

**Q32. Single agent vs multi-agent kab? (Advanced)**

Single: narrow domain, kam tools, kam latency aur cost. Multi: alag domains, alag teams/ownership, reuse, ya ek agent mein tools ka bojh. Trade-off: latency, cost, debugging aur context passing ki complexity.

**Q33. Copilot Studio vs Microsoft Foundry: kab kya? (Advanced)**

Copilot Studio: business process agents, Power Platform/D365 integration, low-code, managed hosting, PPAC governance. Foundry: custom models, fine-tuning, heavy RAG, complex code, evaluations aur agent optimizer. Aksar dono: Copilot Studio front door, peeche Foundry agent (A2A/MCP).

**Q34. Agent identity aur governance ka architecture? (Advanced)**

Har agent ki Entra Agent ID; autonomous agents ke liye least-privilege agent accounts; Agent 365 se inventory, risk aur cost; Conditional Access aur MCP controls; Purview DLP; har agent ka owner/sponsor; inactive aur ownerless agents ki cleanup.

**Q35. Human-in-the-loop kaise design karenge? (Advanced)**

Risk ke hisaab se: high-impact (paisa, customer communication, data delete) par approval; medium par notify + undo; low par autonomous. Channels: Teams approvals, agent feed, D365 tasks; timeouts aur escalation paths pehle se tay.

**Q36. Long-running agent ka state aur memory kaise sambhalenge? (Advanced)**

Business state Dataverse mein (system of record), conversation context agent memory mein, idempotent tools, backoff ke saath retries, aur checkpoints. Sensitive data memory mein na rakhein; persistent agents ke liye triggers, memory aur agent accounts.

## 8. Licensing aur deployment questions

**Q37. Copilot Credits kya hain aur kaise khareedte hain? (Beginner)**

Microsoft ki usage-based currency. Packs (\$200 per 25,000/month, tenant-wide, no rollover), pay-as-you-go (\$0.01/credit Azure ke zariye), ya Pre-Purchase Plan (20% tak discount). Microsoft 365 Copilot licensed users ke internal agents ka standard usage Microsoft 365 surfaces par zero-rated hai.

**Q38. Customer-facing agent ka cost estimate kaise nikalenge? (Intermediate)**

Conversations/month × har conversation ke events × rates (classic 1, generative 2, action 5, tenant graph 10) = credits; phir PAYG vs pack (20,000 credits breakeven) + Power Pages aur D365 rep licenses. Microsoft agent usage estimator use karein aur pilot data se dobara hisaab.

**Q39. Dev/Trial environment mein cost ka kya dhyan rakhna hai? (Intermediate)**

Standard harness mein authoring aur testing aam taur par free, billing publish ke baad. Microsoft Copilot harness Sept 1, 2026 se Dev/Trial mein bhi authoring aur runtime par credits leta hai. Environment allocation aur Azure budgets lagayein.

**Q40. Production deployment checklist kya hogi? (Intermediate)**

Pipeline se managed solution, connection references aur environment variables, authentication, DLP compliance, credits allocation + budgets, channels publish aur security groups ko share, analytics/monitoring, support runbook, rollback plan, aur Agent 365 mein owner.

**Q41. Microsoft 365 E7 vs alag licenses — client ko kya advice? (Advanced)**

E7 (\$99/user/month) = E5 + Microsoft 365 Copilot + Agent 365 + Entra Suite; alag lein to zyada banta hai. Client ko yeh sab chahiye to E7 behtar; warna \$30 Copilot add-on + PAYG credits. E7 credits nahi deta — Cowork aur agents ka usage alag bill hota hai.
