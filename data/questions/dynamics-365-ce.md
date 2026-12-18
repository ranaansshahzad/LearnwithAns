# Dynamics 365 CE Fundamentals

<!--
  HOW TO ADD A QUESTION (same format in every file in this folder)

  ## Your question goes here?
  Level: Basic            <- Basic | Intermediate | Advanced | Scenario

  Your answer in normal Markdown: paragraphs, - bullets, 1. numbered lists,
  **bold**, *italic*, `code`, tables, images and code blocks between ``` lines.
  Questions are shown in level order: Basic, Intermediate, Advanced, Scenario.
-->

## What is Dynamics 365 Customer Engagement, and how does it relate to Power Platform and Dataverse?
Level: Basic

Dynamics 365 Customer Engagement (CE) is Microsoft's family of first-party CRM apps: **Sales, Customer Service, Field Service, Customer Insights – Journeys** and **Project Operations**.

- They are all **model-driven apps built on Dataverse** — the same platform that Power Apps uses.
- So CE customization is Power Platform customization: tables, forms, views, business rules, plugins and flows, packaged in **solutions**.
- You extend CE with the rest of Power Platform: Power Automate for automation, Power BI for reporting, Copilot Studio for agents and Power Pages for external websites.

A good one-line interview answer: "Dynamics 365 CE is a set of model-driven apps on Dataverse, so everything I know about Power Platform applies to it."

## What are activities and the timeline?
Level: Basic

Activities (email, phone call, task, appointment and custom activity tables) are special tables that record interactions.

- They share common columns (subject, owner, due date) through the **ActivityPointer** base table.
- The **Regarding** lookup links an activity to almost any record — account, case, opportunity and more.
- **Activity parties** store who was involved: from, to, cc, required attendees.
- The **timeline** control shows activities, notes and posts together in one chronological list on the form.

## Dynamics 365 Customer Engagement vs Finance & Operations — what's the difference?
Level: Basic

- **Customer Engagement (CE)** apps — Sales, Customer Service, Field Service, Customer Insights and Project Operations — manage customer relationships. They're model-driven apps built on **Dataverse**.
- **Finance & Operations (F&O)** apps — Finance, Supply Chain Management, Commerce and others — are the ERP side: accounting, inventory, production and logistics. They run on their own platform and integrate with Dataverse.
- **Dual-write** and virtual entities connect the two worlds.

## What deployment models does Dynamics 365 support?
Level: Basic

- **Online (cloud, SaaS)** — hosted by Microsoft on Azure: automatic updates, built-in scalability and the full Power Platform. This is where all new features arrive.
- **On-premises** (Dynamics 365 Customer Engagement on-premises) — installed on the customer's own servers and SQL Server; they control the infrastructure but get fewer features and need their own upgrades.

Almost all new projects are online; on-premises usually comes up in migration projects.

## What are the key components of a model-driven app?
Level: Basic

Model-driven apps are built on **Dataverse**, and the app is mostly configuration:

- **Data:** tables, columns, relationships and business rules.
- **UI:** forms, views, charts and dashboards, plus custom pages and PCF controls.
- **Logic:** business process flows, business rules, Power Automate flows, plugins and JavaScript.
- **Navigation:** the **site map** (areas, groups and subareas) defined in the app designer.
- **Security:** security roles decide which apps, tables and records users can see.

The layout is responsive automatically, which is why model-driven apps are fast to build for data-heavy processes such as CRM.

## What form types exist in model-driven apps, and how do you customize forms?
Level: Basic

- **Main** form — the full record form with tabs, sections, sub-grids and timeline.
- **Quick Create** — a short form opened from the + New button or a lookup.
- **Quick View** — shows data from a related record on another form (read-only).
- **Card** — a compact layout used in views and some controls.

Customization (in the form designer, inside a solution): add tabs, sections and columns; use business rules for simple show/hide and required logic; add JavaScript on **OnLoad**, **OnSave** and **OnChange** events; add sub-grids, quick view forms and PCF controls; control which roles see which main form (form order and security roles). Keep forms lean — too many columns, tabs and sub-grids slow them down.

## Business rule, JavaScript, plugin or Power Automate — how do you decide which one to use?
Level: Intermediate

Pick the lightest tool that fully meets the requirement:

- **Business rule** — simple no-code field logic (show/hide, required, set value, validation). With scope set to **Entity**, it also runs on the server.
- **JavaScript web resource** — rich form behaviour a business rule can't do (dynamic filtering, calling the Web API, dialogs). Runs only in the user interface.
- **Plugin (C#)** — server-side logic that must always run, whatever the client (UI, API, import, integration). Synchronous plugins run inside the transaction, so they can validate and roll back.
- **Power Automate** — asynchronous automation, approvals, notifications and integrations with other systems. Not transactional.

Rule of thumb: data integrity → plugin; user experience → business rule or JavaScript; long-running or cross-system work → Power Automate.

## Classic workflows vs Power Automate flows — what's the difference?
Level: Intermediate

- **Classic workflows** (processes) are the older Dynamics 365 automation. Real-time (synchronous) workflows can still be useful for simple same-record logic, but Microsoft recommends Power Automate for new background automation.
- **Power Automate cloud flows** are the modern choice: hundreds of connectors, approvals, better monitoring, solution-aware ALM, and they're built on Azure Logic Apps.
- For complex synchronous, transactional logic, use a **plugin** rather than either of them.

Migration tip: move background (asynchronous) workflows to cloud flows first; review real-time workflows case by case.

## Scenario: a model-driven form loads slowly. How do you investigate and fix it?
Level: Advanced

1. Measure first — use **Monitor** in Power Apps to see what is slow: scripts, sub-grids or network calls.
2. Load less — fewer fields on the first tab, collapse heavy tabs, and limit sub-grids and quick view forms.
3. Fix JavaScript — no synchronous requests, use `Xrm.WebApi` with `$select`, combine calls, and keep `OnLoad` light (use async OnLoad handlers).
4. Check plugins — synchronous plugins on **Retrieve** or **RetrieveMultiple** run on every form load and view.
5. Simplify views and sub-grids — fewer columns, filters on indexed columns.
6. Measure again with Monitor and compare.

## Scenario: a user can't see a record that their colleague can. How do you troubleshoot?
Level: Advanced

Work through the security layers in order:

1. **Security roles** — does the user have Read on the table, and at which access level (User, Business Unit, Parent: Child BU, Organization)?
2. **Ownership and business unit** — who owns the record, and which business unit is it in compared with the user's?
3. **Teams** — does the colleague get access through an owner team or access team the user isn't part of?
4. **Sharing** — check whether the record was shared with the colleague directly.
5. **Hierarchy security** — manager or position hierarchy can give the colleague access.
6. **Column security** — if only one field looks empty, check column security profiles.

The **Check access** option on a record shows exactly which privileges a user has on it and why — the fastest way to find the answer.
