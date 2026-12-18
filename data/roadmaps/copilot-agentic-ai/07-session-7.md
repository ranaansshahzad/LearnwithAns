# Session 7: Free aur Paid Tools aur Licensing

![3D khaaka · kharche ke hisse](assets/img/roadmap/image12.png)

3D khaaka · kharche ke hisse

2026 mein Microsoft AI do hisson mein bikta hai: **per-user license** (rozana ka Copilot) aur **Copilot Credits** (agents aur agentic kaam ka meter). Agent ka asal kharcha credits se tay hota hai, is liye design ke waqt hi cost sochein.

## Price table (US list price, Nov 2026)

| Product                                        | Price                                                                | Note                                                             |
|------------------------------------------------|----------------------------------------------------------------------|------------------------------------------------------------------|
| Microsoft 365 Copilot Chat                     | Free                                                                 | Eligible M365 work plans ke saath; custom agents metered         |
| Microsoft 365 Copilot (enterprise)             | \$30/user/month (yearly)                                             | Monthly billing \$31.50; Cowork, Code, Autopilot credits par     |
| Microsoft 365 Copilot Business                 | \$21/user/month                                                      | 300 users tak; \$18 promo Dec 31, 2026 tak                       |
| Microsoft 365 E7                               | \$99/user/month                                                      | E5 + Copilot + Agent 365 + Entra Suite (May 1, 2026 se)          |
| Agent 365 (standalone)                         | \$15/user/month                                                      | Agents ki governance, security, cost management                  |
| Copilot Studio capacity pack                   | \$200/month per 25,000 credits                                       | Tenant-wide, billed annually, unused credits roll over nahi hote |
| Copilot Studio pay-as-you-go                   | \$0.01 per credit                                                    | Azure subscription ke zariye                                     |
| Copilot Credit Pre-Purchase Plan               | 1 saal advance, discount up to 20%                                   | Bara usage ho to                                                 |
| Power Apps Developer Plan                      | Free                                                                 | Sirf build/test (non-production)                                 |
| Power Apps Premium                             | \$20/user/month                                                      | Jan 1, 2027 se \$22; 2,000+ seats par \$12                       |
| Power Automate Premium                         | \$15/user/month                                                      | Process: \$150/bot/month                                         |
| D365 Sales Professional / Enterprise / Premium | \$65 / \$105 / \$150 per user/month                                  | Premium mein 1,000 Copilot Credits/user/month                    |
| GitHub Copilot                                 | Free; Pro \$10; Pro+ \$39; Max \$100; Business \$19; Enterprise \$39 | June 1, 2026 se AI Credits (usage-based)                         |
| Security Copilot                               | E5/E7 mein included                                                  | Har 1,000 paid users par 400 SCU/month, max 10,000               |

Prices region aur agreement ke hisaab se badalte hain; client proposal se pehle hamesha neeche diye official links se confirm karein.

## 1. Kaun se Copilot tools free hain?

- **Microsoft 365 Copilot Chat:** eligible Microsoft 365 work account ke saath free, web-grounded chat.

- **Consumer Copilot:** personal use ke liye free.

- **GitHub Copilot Free:** limited completions aur chat; Copilot Student verified students ke liye free.

- **Power Apps Developer Plan:** free; 3 developer environments, 2 GB Dataverse, 750 flow runs/month, premium connectors.

- **Copilot Studio trial:** individual sign-up; trial khatam hone par 30 din extend ho sakta hai.

- **Learning:** Microsoft Learn, Agent Academy aur Power CAT ki Power Series labs (20 hands-on labs) free hain.

## 2. Free mein kaun se AI Agents bana sakte hain?

| Kya                                     | Kahan                                 | Limit                                                                               |
|-----------------------------------------|---------------------------------------|-------------------------------------------------------------------------------------|
| Copilot Studio agent (Standard harness) | Trial license + Developer environment | Build aur test pane mein test free; trial license se publish nahi hota              |
| Agent Builder agent                     | Copilot Chat                          | Simple agents; tenant graph grounding ke baghair generative answers par charge nahi |
| Power Automate flow + AI prompt         | Developer environment                 | Prompt builder mein testing free; flow mein run credits leta hai                    |
| Coding agent kaam                       | GitHub Copilot Free                   | Mahana allowance tak                                                                |

**Aham warning (Sept 1, 2026 se):** Microsoft Copilot harness (pehle GitHub Copilot harness) wale agents aur workflows **Dev aur Trial environments mein bhi** Copilot Credits consume karte hain — authoring aur testing dono mein. Standard aur Copilot Chat harness par yeh asar nahi. Is liye free practice Standard harness par karein; naya harness seekhne ke liye chhota PAYG budget rakhein.

## 3. Copilot Studio ki licensing kya hai?

- **Maker access:** Copilot Studio user license makers ke liye free hai (admin assign karta hai); asal kharcha credits ka hai.

- **Credits kahan se:** capacity pack (\$200/25,000), pay-as-you-go (\$0.01), Pre-Purchase Plan, ya Microsoft 365 Copilot license.

- **Microsoft 365 Copilot users:** Teams, SharePoint ya Copilot Chat mein agents use karein to classic answers, generative answers aur tenant graph grounding zero-rated hain (fair use). Website ya Power Pages par external users ka usage billed hota hai.

- **Standard harness billing rates:**

| Event                                               | Copilot Credits       |
|-----------------------------------------------------|-----------------------|
| Classic answer                                      | 1                     |
| Generative answer                                   | 2                     |
| Agent action (trigger, tool call, topic transition) | 5                     |
| Tenant graph grounding                              | 10                    |
| Agent flow actions                                  | 13 per 100 actions    |
| Voice (per minute)                                  | 10 classic / 35 GenAI |

- **Microsoft Copilot harness:** usage-based (tokens + actions), maker authoring bhi billed. Exact rates official billing page par.

- **Reasoning models:** feature rate + premium AI tools rate dono lagte hain.

- **Control:** environments ko credits allocate karein, tenant pool ka access limit karein, PPAC mein usage dekhein, Agent 365 mein spending policies.

## 4. Power Platform ki licensing kya hai?

- **Power Apps Premium** (\$20/user/month): unlimited apps aur Power Pages us user ke liye, premium connectors, Dataverse. Jan 1, 2027 se \$22.

- **Power Apps per app:** naye customers ke liye zyada tar channels mein band (Jan 2026); Microsoft ab Premium ya pay-as-you-go ki taraf le ja raha hai.

- **Power Automate Premium** (\$15/user/month): cloud flows, attended RPA, premium connectors, process mining. **Process** (\$150/bot/month) unattended ya kisi ek process ke liye.

- **Microsoft 365 rights:** standard connectors wale basic flows aur apps Microsoft 365 license mein; premium connector ya Dataverse aate hi Premium chahiye.

- **AI Builder:** credits retire ho kar Copilot Credits mein; features wahi.

- **Pay-as-you-go:** \$10 per active user per app per month (Power Apps), \$0.60 per premium flow run, \$3 per unattended run.

## 5. Dynamics 365 ki licensing kya hai?

- **D365 Sales:** Professional \$65, Enterprise \$105, Premium \$150 per user/month. Copilot capabilities Enterprise aur Premium mein poori; Professional mein core.

- **Agents:** Sales Qualification, Opportunity aur Research agents ka access plans mein hai, magar chalane ke liye Copilot Credits chahiye. Premium har user ko 1,000 credits/month deta hai; baqi packs ya PAYG se.

- **Customer Service aur Contact Center agents:** bhi Copilot Credits par; Microsoft ka AI Credit Estimator in ka andaza lagata hai.

- **Customer Insights – Journeys:** Journey Creation Agent Copilot Credits consume karta hai.

- **Team Members/attach licenses:** D365 ke saath sasti attach licensing hoti hai; proposal mein licensing guide se confirm karein.

## 6. Pay-as-you-go model kya hota hai?

PAYG mein koi advance commitment nahi: jitna use, mahine ke aakhir mein utna bill, Azure subscription ke zariye.

1.  Azure subscription banayein (ya existing use karein).

2.  Power Platform admin center mein environment ko billing plan ke zariye subscription se link karein.

3.  Usage meters (Copilot Credits, flow runs, app users) Azure bill mein aate hain.

4.  Azure budgets aur alerts lagayein; environment-level credit limits rakhein.

**Kab PAYG, kab pack?** 25,000 credits ka pack \$200 = \$0.008/credit. Is liye 20,000 credits/month se kam par PAYG sasta, us se zyada par pack. Naye, unpredictable agents ke liye PAYG se shuru karein.

## 7. Agent as a Service (AaaS) kya hai?

AaaS Microsoft ka SKU nahi, ek business model hai: aap ek tayyar agent bana kar customers ko subscription ya managed service ki tarah dete hain.

- **Pricing models:** monthly fee per agent, per resolved case, per qualified lead, ya setup fee + monthly fee + credits pass-through.

- **Microsoft ka apna model bhi yahi soch hai:** agents per-seat nahi, use (Copilot Credits) par bikte hain — "digital labor" ki tarah.

- **Aap ke liye misaal:** SMB clients ko "Lead Qualification Agent" managed service: setup (ICP, D365 integration), mahana monitoring aur tuning, aur client ke tenant mein Copilot Credits.

- **Zaroori cheezein:** SLA, data ownership, har client ka alag tenant/environment, aur cost controls.

## 8. Production mein agents deploy karne ka cost kitna hota hai?

Neeche teen illustrative estimates hain, Standard harness ke official rates par. Apna estimate Microsoft ke agent usage estimator se banayein.

**A) Internal CRM Assistant — 50 sellers, Microsoft 365 Copilot license ke baghair**

- Har session: 3 generative answers (6) + 2 agent actions (10) = 16 credits.

- 50 users × 4 sessions/day × 22 din = 4,400 sessions → 70,400 credits/month.

- PAYG \$704/month; 3 packs (75,000 credits) \$600/month → packs sastay.

- Agar sab sellers ke paas Microsoft 365 Copilot ho aur woh Teams/Copilot mein use karein, to zyada tar usage zero-rated — magar 50 × \$30 = \$1,500/month license.

**B) Customer Support Agent (Power Pages) — 3,000 conversations/month**

- Har conversation: 1 classic (1) + 3 generative (6) + 1 agent action (5) = 12 credits → 36,000 credits.

- 1 pack + 11,000 PAYG = \$200 + \$110 = \$310/month (sab se sasta combination).

- Is ke ilawa Power Pages capacity aur human reps ke D365 Customer Service licenses.

**C) Autonomous Lead Qualification — 600 leads/month**

- Har lead: 4 agent actions (20) + 2 generative answers (4) = 24 credits → 14,400 credits.

- PAYG \$144/month.

Yeh estimates model ki choice, reasoning models, voice aur Copilot harness ke token usage ke saath badal jate hain. Pilot ke pehle 2 hafton ke asal numbers se dobara hisaab lagayein.

**Official links**

- [Copilot Studio pricing](https://www.microsoft.com/en-us/microsoft-365/copilot/pricing/copilot-studio)

- [Copilot Studio billing rates and management](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)

- [Copilot Studio licensing aur trial](https://learn.microsoft.com/microsoft-copilot-studio/requirements-licensing-subscriptions)

- [Microsoft Copilot business plans](https://www.microsoft.com/en-us/copilot/pricing/business)

- [Power Apps pricing](https://www.microsoft.com/en-us/power-platform/products/power-apps/pricing) aur [Power Apps Premium price update (Jan 2027)](https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update)

- [Power Platform licensing FAQ](https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq)

- [Dynamics 365 Sales pricing](https://www.microsoft.com/en-us/dynamics-365/products/sales/pricing)

- [GitHub Copilot plans](https://docs.github.com/en/copilot/get-started/plans)

- [Security Copilot in Microsoft 365 E5 aur E7](https://learn.microsoft.com/en-us/copilot/security/security-copilot-inclusion)

- [MC1461678: Copilot harness billing Sept 1, 2026 se](https://mc.merill.net/message/MC1461678)

- [End of AI Builder credits](https://learn.microsoft.com/en-us/ai-builder/endofaibcredits)
