# Security & Governance

<!--
  HOW TO ADD A QUESTION (same format in every file in this folder)

  ## Your question goes here?
  Level: Basic            <- Basic | Intermediate | Advanced | Scenario

  Your answer in normal Markdown: paragraphs, - bullets, 1. numbered lists,
  **bold**, *italic*, `code`, tables, images and code blocks between ``` lines.
  Questions are shown in level order: Basic, Intermediate, Advanced, Scenario.
-->

## What is the difference between environment-level and record-level security?
Level: Basic

**Simple Answer:** Think in layers. Tenant: Entra ID identity, MFA and Conditional Access. Environment: a security group decides who can enter, environment roles who can build, data policies which connectors can be used. Record level inside Dataverse: business units, roles, teams, sharing and hierarchy decide which rows users see, and field security covers columns.

**Roman Urdu mein:** *Environment-level security batati hai kaun andar aa sakta hai aur kya bana sakta hai; record-level batati hai andar aa kar kaunsa data dekh sakta hai. Dono zaroori hain.*

**Practical Implementation:** Every environment has an Entra security group assigned, so a user with a license but no group membership can't open it.

**Real-World Scenario:** A contractor with a license opened Production because no security group was assigned; assigning groups to every environment closed the gap.

**Best Practices:**

- Security group on every environment
- Separate admin and maker access
- Review access quarterly

**Follow-up Questions:**

- What happens to users removed from the security group?
- Who can bypass the security group?

## How do security roles, business units and owner vs access teams work together?
Level: Intermediate

**Simple Answer:** Business units separate data; roles grant privileges at user, BU, parent-child BU or org depth. Owner teams own records and hold roles, so members inherit privileges; Entra ID group teams sync membership from Entra. Access teams don't own records or hold roles; they grant record-level access through templates, like a deal team on one opportunity.

**Roman Urdu mein:** *Owner team record own karti hai aur role rakhti hai; access team sirf kisi khaas record par access deti hai. Stable access ke liye owner team, record-by-record collaboration ke liye access team.*

**Practical Implementation:** Entra group teams let IT manage membership through normal joiner-mover-leaver processes.

**Real-World Scenario:** Sales assistants needed temporary access to big deals; access team templates replaced manual sharing and kept the PrincipalObjectAccess table small.

**Best Practices:**

- Teams over individual assignments
- Entra group teams for HR-driven access
- Access teams over mass sharing

**Follow-up Questions:**

- How do roles from teams combine with user roles?
- What does "team member's privilege inheritance" control?

## What are field security profiles and hierarchy security?
Level: Intermediate

**Simple Answer:** Field security protects columns like salary or national ID: enable column security, create profiles granting read, create or update, and assign them to users or teams; everyone else sees the column hidden, including in exports and the API. Hierarchy security gives managers access through the manager hierarchy or position hierarchy with a depth setting: full access to direct reports' records and read-only further down.

**Roman Urdu mein:** *Field security sirf khaas columns chhupati hai, jaise salary. Hierarchy security manager ko apni team ka data dikhati hai baghair org-level role diye.*

**Practical Implementation:** System Administrators always see secured columns, so sensitive data scenarios also limit who holds that role.

**Real-World Scenario:** HR wanted salaries visible only to HR managers; a field security profile did it without separate tables.

**Best Practices:**

- Combine with auditing on secured columns
- Keep profiles few
- Remember admins bypass field security

**Follow-up Questions:**

- Do field security profiles apply to the Web API?
- Manager vs position hierarchy: when do you use each?

## What do Environment Maker, System Administrator and System Customizer do?
Level: Intermediate

**Simple Answer:** Environment Maker creates apps, flows, connections, custom connectors and gateways but gets no data access. System Administrator has full customization, settings and data access. System Customizer has full customization but limited data access, mainly records the user creates. In Production, only a small named admin group exists; nobody has Maker or Customizer, and only the pipeline changes customizations.

**Roman Urdu mein:** *Environment Maker cheezein bana sakta hai lekin data nahi dekh sakta. System Admin sab kuch kar sakta hai. Production mein makers ya customizers nahi hone chahiye.*

**Practical Implementation:** Developers get System Customizer in Dev; makers work in their own developer environments through environment routing.

**Real-World Scenario:** A maker built a flow directly in Production that broke an integration; removing Maker rights and routing makers to developer environments ended it.

**Best Practices:**

- Few admins, named and reviewed
- No building in Production
- Separate admin accounts from daily accounts

**Follow-up Questions:**

- What is the Basic User role?
- What is environment routing?

## What are DLP policies and how do you configure them?
Level: Intermediate

**Simple Answer:** Data loss prevention policies (data policies in the admin center) group connectors into Business, Non-business and Blocked. Apps and flows can't mix Business and Non-business connectors. A tenant-wide baseline plus stricter environment policies apply; the most restrictive wins. New connectors default to Non-business or Blocked; connector action control and endpoint filtering add finer control; custom connectors are classified by URL pattern.

**Roman Urdu mein:** *DLP policy connectors ko groups mein baant ti hai taa ke company data personal Gmail ya Dropbox mein na jaye. Tenant baseline aur production ke liye sakht policy.*

**Practical Implementation:** I keep a policy matrix by environment type: default environment locked down, developer environments moderate, Production strict.

**Real-World Scenario:** Flows copied customer data to personal storage; blocking consumer connectors in Production stopped it immediately.

**Best Practices:**

- Lock down the default environment
- Default new connectors to Blocked
- Review policy impact before applying

**Follow-up Questions:**

- What happens to existing flows when a policy blocks their connector?
- What is endpoint filtering?

## How do Dataverse auditing and Microsoft Purview work together?
Level: Intermediate

**Simple Answer:** Dataverse auditing records data changes (who changed which column, old and new values) per environment, table and column, with retention. Microsoft Purview activity logging records user and admin activities across Power Platform and Dataverse (views, exports, admin actions) in the unified audit log, where security teams search, alert and apply retention. Dataverse auditing answers "what happened to this record"; Purview answers "what did this user do".

**Roman Urdu mein:** *Dataverse auditing record ki tabdeeli dikhata hai, Purview user ki activity poore platform par. Regulated clients ke liye dono on karte hain.*

**Practical Implementation:** Compliance agrees retention; security sets Purview alerts for mass exports and admin changes.

**Real-World Scenario:** A suspected data leak was traced in Purview to a bulk export by a departing employee, with timestamps for HR and legal.

**Best Practices:**

- Agree retention with compliance
- Alert on unusual exports
- Review audit storage

**Follow-up Questions:**

- Is read auditing on by default?
- How long is Purview data retained?

## What are Managed Environments and environment groups, and environment vs tenant settings?
Level: Advanced

**Simple Answer:** Managed Environments add premium governance per environment: sharing limits, solution checker enforcement, usage insights, maker welcome content, IP firewall, longer backup retention, and features like customer-managed keys and Customer Lockbox depend on them; pipelines need managed targets. Environment groups apply rules to many managed environments at once and pair with environment routing. Tenant settings apply everywhere (who can create environments, tenant isolation, AI controls); environment settings apply to one environment (security group, auditing, email, IP firewall).

**Roman Urdu mein:** *Managed Environments governance features deti hain, aur environment groups se kai environments par aik saath rules lagte hain. Tenant setting sab par, environment setting sirf aik par.*

**Practical Implementation:** Production and UAT are managed environments in a "Business Critical" group; developer environments sit in a "Makers" group with routing.

**Real-World Scenario:** Makers kept creating trial environments; a tenant setting restricting creation to admins fixed it in one change.

**Best Practices:**

- Fix tenant problems with tenant settings
- Group environments by purpose
- Enforce solution checker on import

**Follow-up Questions:**

- What is tenant isolation?
- What does IP cookie binding prevent?

## How do you manage backup, restore, disaster recovery and Dev/UAT/Production separation?
Level: Advanced

**Simple Answer:** Dataverse takes automatic system backups; I add on-demand backups before risky changes. Restores go to a sandbox (production must be switched to sandbox first), so I usually restore separately and copy data back. Test refreshes use copy environment plus a post-copy checklist (disable integrations and email, mask personal data, fix application users). Microsoft provides zone and regional redundancy; my part is solutions in Git, exportable config data, replayable integrations and a runbook with RPO and RTO.

**Roman Urdu mein:** *Risky change se pehle on-demand backup. Restore sandbox mein hota hai. Copy ke baad integrations aur emails band, personal data mask, aur app users theek karte hain.*

**Practical Implementation:** Separation: different security groups, app registrations, Key Vaults and external sandbox endpoints per environment; production data never in Dev without masking.

**Real-World Scenario:** A UAT copy sent 2,000 real emails to customers from a test workflow; the post-copy checklist now disables mailboxes first.

**Best Practices:**

- Backup before every major release
- Post-copy checklist always
- Document RPO and RTO with the business

**Follow-up Questions:**

- How long are system backups kept?
- How would you mask data after a copy?

## Scenario: Design least-privilege security architecture with Conditional Access, MFA and service principals for an enterprise.
Level: Scenario

**Simple Answer:** Identity: Conditional Access requiring MFA and compliant devices for Dynamics apps, strictest for admins, blocking legacy authentication. Environments: security groups, managed environments, IP firewall, strict data policies. Data: business units by region, team-based roles, field security for sensitive columns, auditing plus Purview. Non-human identities: managed identities or certificates, one per integration and environment, custom roles, Conditional Access for workload identities where licensed, sign-in monitoring.

**Roman Urdu mein:** *Har layer par kam se kam access: users ke liye MFA aur Conditional Access, environments ke liye security groups, data ke liye roles aur field security, aur integrations ke liye alag identities.*

**Architecture Breakdown:**

- **Components:** Entra ID, Conditional Access, security groups, managed environments, Dataverse roles and teams, Key Vault, Purview
- **Data flow:** user signs in through policies, lands in permitted environments, sees permitted rows
- **Authentication:** MFA for people, certificates and managed identities for services
- **Error handling:** break-glass admin accounts and documented access requests
- **Logging:** Entra sign-ins, Dataverse auditing, Purview alerts
- **Security:** least privilege, quarterly access reviews, no standing admin access where PIM is available

**Real-World Scenario:** An audit found 40 System Administrators; after redesign there were 4 named admins with just-in-time elevation and every finding closed.

**Best Practices:**

- Break-glass accounts excluded from risky policies and monitored
- Just-in-time admin access
- Quarterly access reviews

**Follow-up Questions:**

- What is Privileged Identity Management?
- How do you handle an emergency admin request at night?

## Scenario: A review finds makers built flows in production that copy customer data to personal Gmail and Dropbox. How do you fix it and prevent it?
Level: Scenario

First I contain it: turn off the flows, record what data went where, remove the connections, and involve the security and data protection teams, because this may be a reportable data incident.

Then I fix the root causes. A production data policy puts Dataverse and Office 365 in Business and Gmail and Dropbox in Blocked, with new connectors blocked by default. Environment Maker is removed in production, and makers are routed to developer environments.

Finally I add monitoring: Managed Environment usage insights, Purview alerts for unusual exports, and regular reviews of new flows and connections with the CoE Starter Kit. I also run a short session for makers, because most of them didn't realize they were doing anything wrong.

## Scenario: a client has 40 makers building apps and flows everywhere. How do you bring governance?
Level: Scenario

First visibility: an inventory of environments, apps, flows and connectors from the admin center and the CoE Starter Kit. Then structure: the default environment for personal productivity only, team environments for real apps, and Production reachable only through pipelines.

Controls: tenant-wide data policies, environment creation limited to admins, Managed Environments and groups for the main areas, and sharing limits. Finally people: a maker onboarding page, a request process for new environments and a monthly review. Governance that blocks without offering a path pushes makers into shadow IT.

Source (checked 25 Nov 2026): [Back up and restore environments — Microsoft Learn](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments).
