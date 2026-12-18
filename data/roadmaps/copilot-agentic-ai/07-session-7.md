# Session 7: Free and Paid Tools, and Licensing

![3D sketch · the parts of the cost](assets/img/roadmap/image12.png)

3D sketch · the parts of the cost

In 2026, Microsoft AI is sold in two parts: **per-user licences** (everyday Copilot) and **Copilot Credits** (the meter for agents and agentic work). An agent's real cost is decided by credits, so think about cost while you design.

## Price table (US list price, Nov 2026)

| Product                                        | Price                                                                | Note                                                                  |
|------------------------------------------------|----------------------------------------------------------------------|-----------------------------------------------------------------------|
| Microsoft 365 Copilot Chat                     | Free                                                                 | With eligible Microsoft 365 work plans; custom agents are metered     |
| Microsoft 365 Copilot (enterprise)             | \$30/user/month (yearly)                                             | Monthly billing \$31.50; Cowork, Code and Autopilot run on credits    |
| Microsoft 365 Copilot Business                 | \$21/user/month                                                      | Up to 300 users; \$18 promo until Dec 31, 2026                        |
| Microsoft 365 E7                               | \$99/user/month                                                      | E5 + Copilot + Agent 365 + Entra Suite (from May 1, 2026)             |
| Agent 365 (standalone)                         | \$15/user/month                                                      | Governance, security and cost management for agents                   |
| Copilot Studio capacity pack                   | \$200/month per 25,000 credits                                       | Tenant-wide, billed annually; unused credits don't roll over          |
| Copilot Studio pay-as-you-go                   | \$0.01 per credit                                                    | Through an Azure subscription                                         |
| Copilot Credit Pre-Purchase Plan               | 1 year in advance, discount up to 20%                                | For high usage                                                        |
| Power Apps Developer Plan                      | Free                                                                 | Build/test only (non-production)                                      |
| Power Apps Premium                             | \$20/user/month                                                      | \$22 from Jan 1, 2027; \$12 at 2,000+ seats                           |
| Power Automate Premium                         | \$15/user/month                                                      | Process: \$150/bot/month                                              |
| D365 Sales Professional / Enterprise / Premium | \$65 / \$105 / \$150 per user/month                                  | Premium includes 1,000 Copilot Credits/user/month                     |
| GitHub Copilot                                 | Free; Pro \$10; Pro+ \$39; Max \$100; Business \$19; Enterprise \$39 | AI Credits (usage-based) from June 1, 2026                            |
| Security Copilot                               | Included in E5/E7                                                    | 400 SCU/month for every 1,000 paid users, max 10,000                  |

Prices vary by region and agreement; always confirm with the official links below before a client proposal.

## 1. Which Copilot tools are free?

- **Microsoft 365 Copilot Chat:** free, web-grounded chat with an eligible Microsoft 365 work account.

- **Consumer Copilot:** free for personal use.

- **GitHub Copilot Free:** limited completions and chat; Copilot Student is free for verified students.

- **Power Apps Developer Plan:** free; 3 developer environments, 2 GB Dataverse, 750 flow runs/month, premium connectors. (Update: from 15 November 2026 the Developer Plan no longer comes with a free unmanaged developer environment, and each user can create only one managed developer environment — see the Articles section.)

- **Copilot Studio trial:** individual sign-up; when the trial ends it can be extended by 30 days.

- **Learning:** Microsoft Learn, Agent Academy and Power CAT's Power Series labs (20 hands-on labs) are free.

## 2. Which AI agents can you build for free?

| What                                    | Where                                 | Limit                                                                                         |
|-----------------------------------------|---------------------------------------|-----------------------------------------------------------------------------------------------|
| Copilot Studio agent (Standard harness) | Trial licence + Developer environment | Building and testing in the test pane are free; you can't publish with a trial licence        |
| Agent Builder agent                     | Copilot Chat                          | Simple agents; no charge for generative answers without tenant graph grounding                |
| Power Automate flow + AI prompt         | Developer environment                 | Testing in the prompt builder is free; running in a flow uses credits                         |
| Coding agent work                       | GitHub Copilot Free                   | Up to the monthly allowance                                                                   |

**Important warning (from Sept 1, 2026):** agents and workflows on the Microsoft Copilot harness (formerly the GitHub Copilot harness) consume Copilot Credits **even in Dev and Trial environments** — for both authoring and testing. The Standard and Copilot Chat harnesses are not affected. So do your free practice on the Standard harness, and keep a small PAYG budget for learning the new harness.

## 3. How is Copilot Studio licensed?

- **Maker access:** the Copilot Studio user licence is free for makers (an admin assigns it); the real cost is the credits.

- **Where credits come from:** a capacity pack (\$200/25,000), pay-as-you-go (\$0.01), the Pre-Purchase Plan, or the Microsoft 365 Copilot licence.

- **Microsoft 365 Copilot users:** when they use agents in Teams, SharePoint or Copilot Chat, classic answers, generative answers and tenant graph grounding are zero-rated (fair use). Usage by external users on a website or Power Pages is billed.

- **Standard harness billing rates:**

| Event                                               | Copilot Credits       |
|-----------------------------------------------------|-----------------------|
| Classic answer                                      | 1                     |
| Generative answer                                   | 2                     |
| Agent action (trigger, tool call, topic transition) | 5                     |
| Tenant graph grounding                              | 10                    |
| Agent flow actions                                  | 13 per 100 actions    |
| Voice (per minute)                                  | 10 classic / 35 GenAI |

- **Microsoft Copilot harness:** usage-based (tokens + actions), and maker authoring is billed too. Exact rates are on the official billing page.

- **Reasoning models:** both the feature rate and the premium AI tools rate apply.

- **Control:** allocate credits to environments, limit access to the tenant pool, review usage in the Power Platform admin center, and set spending policies in Agent 365.

## 4. How is Power Platform licensed?

- **Power Apps Premium** (\$20/user/month): unlimited apps and Power Pages for that user, premium connectors, Dataverse. \$22 from Jan 1, 2027.

- **Power Apps per app:** closed to new customers in most channels (Jan 2026); Microsoft is now steering customers to Premium or pay-as-you-go.

- **Power Automate Premium** (\$15/user/month): cloud flows, attended RPA, premium connectors, process mining. **Process** (\$150/bot/month) is for unattended RPA or a single process.

- **Microsoft 365 rights:** basic flows and apps with standard connectors are included in Microsoft 365 licences; as soon as you use a premium connector or Dataverse, you need Premium.

- **AI Builder:** credits are being retired and replaced by Copilot Credits; the features stay the same.

- **Pay-as-you-go:** \$10 per active user per app per month (Power Apps), \$0.60 per premium flow run, \$3 per unattended run.

## 5. How is Dynamics 365 licensed?

- **Dynamics 365 Sales:** Professional \$65, Enterprise \$105, Premium \$150 per user/month. Enterprise and Premium include the full Copilot capabilities; Professional includes the core ones.

- **Agents:** the plans include access to the Sales Qualification, Opportunity and Research agents, but running them needs Copilot Credits. Premium gives each user 1,000 credits/month; the rest comes from packs or PAYG.

- **Customer Service and Contact Center agents:** also run on Copilot Credits; Microsoft's AI Credit Estimator helps you estimate them.

- **Customer Insights – Journeys:** the Journey Creation Agent consumes Copilot Credits.

- **Team Members/attach licences:** Dynamics 365 offers cheaper attach licensing; confirm with the licensing guide in your proposal.

## 6. What is the pay-as-you-go model?

PAYG has no upfront commitment: you're billed at the end of the month for what you used, through an Azure subscription.

1.  Create an Azure subscription (or use an existing one).

2.  In the Power Platform admin center, link the environment to the subscription through a billing plan.

3.  Usage meters (Copilot Credits, flow runs, app users) appear on the Azure bill.

4.  Set Azure budgets and alerts; set environment-level credit limits.

**When PAYG and when a pack?** A 25,000-credit pack at \$200 = \$0.008/credit. So below 20,000 credits/month PAYG is cheaper; above that, the pack is. Start new, unpredictable agents on PAYG.

## 7. What is Agent as a Service (AaaS)?

AaaS isn't a Microsoft SKU but a business model: you build a ready-made agent and offer it to customers as a subscription or a managed service.

- **Pricing models:** a monthly fee per agent, per resolved case, per qualified lead, or a setup fee + monthly fee + credits passed through.

- **Microsoft's own model follows the same thinking:** agents aren't sold per seat but by usage (Copilot Credits) — like "digital labor".

- **Example:** a "Lead Qualification Agent" managed service for SMB clients: setup (ICP, Dynamics 365 integration), monthly monitoring and tuning, and Copilot Credits in the client's tenant.

- **Essentials:** an SLA, data ownership, a separate tenant/environment per client, and cost controls.

## 8. How much does it cost to run agents in production?

Below are three illustrative estimates, using the official Standard harness rates. Build your own estimate with Microsoft's agent usage estimator.

**A) Internal CRM Assistant — 50 sellers, without Microsoft 365 Copilot licences**

- Per session: 3 generative answers (6) + 2 agent actions (10) = 16 credits.

- 50 users × 4 sessions/day × 22 days = 4,400 sessions → 70,400 credits/month.

- PAYG \$704/month; 3 packs (75,000 credits) \$600/month → the packs are cheaper.

- If every seller has Microsoft 365 Copilot and uses the agent in Teams/Copilot, most usage is zero-rated — but the licences cost 50 × \$30 = \$1,500/month.

**B) Customer Support Agent (Power Pages) — 3,000 conversations/month**

- Per conversation: 1 classic (1) + 3 generative (6) + 1 agent action (5) = 12 credits → 36,000 credits.

- 1 pack + 11,000 PAYG = \$200 + \$110 = \$310/month (the cheapest combination).

- On top of this: Power Pages capacity and Dynamics 365 Customer Service licences for the human reps.

**C) Autonomous Lead Qualification — 600 leads/month**

- Per lead: 4 agent actions (20) + 2 generative answers (4) = 24 credits → 14,400 credits.

- PAYG \$144/month.

These estimates change with the choice of model, reasoning models, voice, and the Copilot harness's token usage. Recalculate with the real numbers from the first 2 weeks of a pilot.

**Official links**

- [Copilot Studio pricing](https://www.microsoft.com/en-us/microsoft-365/copilot/pricing/copilot-studio)

- [Copilot Studio billing rates and management](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)

- [Copilot Studio licensing and trial](https://learn.microsoft.com/microsoft-copilot-studio/requirements-licensing-subscriptions)

- [Microsoft Copilot business plans](https://www.microsoft.com/en-us/copilot/pricing/business)

- [Power Apps pricing](https://www.microsoft.com/en-us/power-platform/products/power-apps/pricing) and [Power Apps Premium price update (Jan 2027)](https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update)

- [Power Platform licensing FAQ](https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq)

- [Dynamics 365 Sales pricing](https://www.microsoft.com/en-us/dynamics-365/products/sales/pricing)

- [GitHub Copilot plans](https://docs.github.com/en/copilot/get-started/plans)

- [Security Copilot in Microsoft 365 E5 and E7](https://learn.microsoft.com/en-us/copilot/security/security-copilot-inclusion)

- [MC1461678: Copilot harness billing from Sept 1, 2026](https://mc.merill.net/message/MC1461678)

- [End of AI Builder credits](https://learn.microsoft.com/en-us/ai-builder/endofaibcredits)
