# Power Pages & Liquid

<!--
  HOW TO ADD A QUESTION (same format in every file in this folder)

  ## Your question goes here?
  Level: Basic            <- Basic | Intermediate | Advanced | Scenario

  Your answer in normal Markdown: paragraphs, - bullets, 1. numbered lists,
  **bold**, *italic*, `code`, tables, images and code blocks between ``` lines.
  Questions are shown in level order: Basic, Intermediate, Advanced, Scenario.
-->

## What is the Power Pages architecture, and how do you configure a site?
Level: Basic

**Simple Answer:** Power Pages (formerly Power Apps portals) hosts external websites on Dataverse: pages in the design studio, web templates in Liquid, content snippets, site settings, lists and forms, web roles, table permissions and authentication providers. New sites use the enhanced data model, which stores configuration in fewer system tables and simplifies ALM compared with older adx\_ tables. Advanced settings live in the Portal Management app.

**In simple words:** Power Pages is an external website built on Dataverse where customers or partners sign in. New sites use the enhanced data model, which makes ALM easier.
**Practical Implementation:** Sites move between environments in solutions; site settings and environment-specific values use environment variables where supported.

**Real-World Scenario:** A warranty portal let customers register products and track claims without calling support.

**Best Practices:**

- Enhanced data model for new sites
- Site in source control
- Separate Dev, UAT and Production sites

**Follow-up Questions:**

- What is the Portal Management app?
- How do you migrate a standard data model site?

## What are basic forms, multistep forms and lists?
Level: Basic

**Simple Answer:** A basic form shows one Dataverse form for create, edit or read-only. A multistep form (formerly advanced form) is a wizard with steps, conditions and branching across tables. A list shows records from a view with view, edit, delete, create actions, search and filters. All respect table permissions and can add custom JavaScript and validation, but key validation must also run on the server.

**In simple words:** A basic form is for one record, a multistep form is for a wizard, and a list displays records. All three follow table permissions.
**Practical Implementation:** Multistep forms suit applications like grants or warranty claims, with session state saved between steps.

**Real-World Scenario:** A grant application with six screens became a multistep form with conditional steps based on applicant type.

**Best Practices:**

- Server-side validation for critical rules
- Keep forms short
- Reuse model-driven forms carefully

**Follow-up Questions:**

- How do you add custom validation to a basic form?
- How do you prefill a lookup on a portal form?

## How do you create a Power Pages site, and how do site visibility and the trial lifecycle work?
Level: Basic

1. Use an environment **with Dataverse** (a separate one for Dev, Test and Production is best).
2. Go to make.powerpages.microsoft.com, choose the environment, and **start from a template** (or a blank starter layout).
3. Enter a site name and web address, wait for provisioning, then build in **Design Studio**.

- New sites are **private** by default — only makers and invited users can open them. Make the site **public** only when security is ready (Design Studio → Security → Site visibility).
- A new site starts as a **trial**; trial sites expire after a set period and are suspended, then deleted if not converted. Convert the site to **production** with the right licensing before go-live. [Verify] exact trial periods and developer-environment rules on Microsoft Learn.

## Power Pages vs Power Apps vs SharePoint — when do you use which?
Level: Basic

- **Power Pages** — external-facing websites and portals for customers, partners, suppliers, patients or citizens, with Dataverse data, web roles and table permissions. Visitors can be anonymous or sign in.
- **Power Apps** — business apps (canvas or model-driven) for **internal**, licensed users.
- **SharePoint** — collaboration, intranets, team sites and document management in Microsoft 365.

They work together: for example a Power Pages portal for vendor onboarding, a model-driven app for the internal team reviewing those vendors, and SharePoint storing the documents.

## How do page hierarchy, templates and navigation work in Power Pages?
Level: Basic

- **Pages** are organised as a tree: the home page (partial URL `/`) at the top, with **parent and child pages** below it. The hierarchy builds the site map and the URLs.
- **Page templates** give pages a consistent layout; advanced templates use web templates and Liquid.
- **Navigation** (the main menu) is managed in Design Studio — reorder links, add nested links, and put secondary pages in an "other pages" area.
- Test every link and label, on desktop and mobile, as both an anonymous and a signed-in user.

## How do web roles and table permissions control external user access?
Level: Intermediate

**Simple Answer:** External users are contacts. Web roles (built-in Anonymous and Authenticated, plus custom roles) get table permissions with privileges and scope: Global, Contact (own records), Account (records of the contact's company), Self (the contact record) and Parent (through a relationship). Lists, forms, Liquid fetchxml and the Web API all respect table permissions; page permissions restrict pages to roles.

**In simple words:** A web role is like a security role. The most important part of a table permission is its scope: Contact for the user's own records, Account for their company's records, and Parent through a relationship.
**Practical Implementation:** I design the permission matrix first and test with real users from two different companies.

**Real-World Scenario:** A wrong Global scope exposed every customer's cases on a test site; Account scope fixed it before go-live.

**Best Practices:**

- Never Global for customer data
- Test cross-company access
- Minimal anonymous permissions

**Follow-up Questions:**

- How does Parent scope work?
- How do you assign web roles automatically?

## What is Liquid, how does it differ from JavaScript, and what are objects, tags and filters?
Level: Intermediate

**Simple Answer:** Liquid is a server-side template language: Power Pages runs it before sending HTML, with Dataverse access under table permissions. JavaScript runs in the browser after load for interactivity. Objects output data ({{ user.fullname }}, page, request, settings, snippets, sitemarkers, entities), tags add logic ({% if %}, {% for %}, {% assign %}, {% include %}, fetchxml) and filters format output (date, escape, default, has\_role).

**In simple words:** Liquid runs on the server and produces HTML; JavaScript runs in the browser. Objects provide data, tags provide logic, and filters handle formatting.
**Code Example (Liquid):**

```liquid
{% if user %}
  <h2>Welcome, {{ user.firstname | escape }}</h2>
  <p>Company: {{ user.parentcustomerid.name | default: 'Not linked' }}</p>
{% else %}
  <a href="/SignIn">Sign in</a>
{% endif %}
<p>Updated {{ now | date: 'dd MMM yyyy' }}</p>
```

**Real-World Scenario:** A support page showed different help content per company tier, rendered server-side without exposing tier logic in the browser.

**Best Practices:**

- Escape user-entered output
- Keep secrets out of templates
- Combine Liquid render with JavaScript interactivity

**Follow-up Questions:**

- Which date formats does Power Pages Liquid use?
- What does the default filter do?

## How do you retrieve Dataverse records with the fetchxml tag and the entities object?
Level: Intermediate

**Simple Answer:** The fetchxml tag runs a query on the server and stores results; loop over results.entities, with more\_records and total count for paging; table permissions apply. The entities object loads one record by table and ID, like entities.account\[id\], returning an entity object whose columns, lookups (id, name), choices (label, value) and relationships you can read. Always validate IDs from the URL and null-check.

**In simple words:** The fetchxml tag runs a query, and the entities object gets a single record by ID. Validate any ID that comes from the URL and always check for null.
**Code Example (Liquid):**

```liquid
{% fetchxml cases %}
<fetch top="20">
  <entity name="incident">
    <attribute name="title" /><attribute name="ticketnumber" /><attribute name="statuscode" />
    <filter><condition attribute="customerid" operator="eq" value="{{ user.parentcustomerid.id }}" />
            <condition attribute="statecode" operator="eq" value="0" /></filter>
    <order attribute="createdon" descending="true" />
  </entity>
</fetch>
{% endfetchxml %}
{% for c in cases.results.entities %}<li>{{ c.ticketnumber }} - {{ c.title | escape }} ({{ c.statuscode.label }})</li>{% endfor %}
{% assign acc = entities.account[request.params['id']] %}{% if acc %}<h3>{{ acc.name | escape }}</h3>{% endif %}
```

**Real-World Scenario:** A partner dashboard listed only the partner's own open cases because the query and Account-scope permissions both limited the data.

**Best Practices:**

- Table permissions first, query filters second
- Select only needed attributes
- Page large results

**Follow-up Questions:**

- Do fetchxml results respect table permissions?
- How do you page fetchxml in Liquid?

## Does hiding a page from the Power Pages menu secure it? How do page permissions work?
Level: Intermediate

**No.** Removing a page from the menu only hides the link — anyone who knows the URL can still open it.

- Use **page permissions** to restrict who can view a page to specific **web roles**; child pages can inherit the parent's permissions or have their own.
- Use **table permissions** to protect the **data** on the page — page permissions don't secure Dataverse records by themselves.
- Test as anonymous and as signed-in users with different web roles.

Golden rule: secure pages and data separately, and verify both with test users.

## How do you build reusable templates with include, extends and block, and use the current user's data?
Level: Advanced

**Simple Answer:** include inserts a web template with parameters, ideal for cards and badges. extends and block give template inheritance: a layout defines blocks and child templates fill them. The user object is the signed-in contact (empty for anonymous), user.roles lists web roles, and the has\_role filter checks one. Site settings and snippets hold values the business can change without editing templates.

**In simple words:** Use include for small reusable components, and extends with block for layout inheritance. The user object gives the signed-in contact's details, and has\_role checks a role.
**Code Example (Liquid):**

```liquid
{% extends 'Two Column Layout' %}
{% block main %}
  {% for c in cases.results.entities %}{% include 'Case Card' case: c, show_owner: true %}{% endfor %}
  {% if user | has_role: 'Partner Admin' %}<a class="btn" href="/partner/export">Export</a>{% endif %}
{% endblock %}
```

**Real-World Scenario:** Twelve pages copied the same card markup; one included template made a design change a single edit.

**Best Practices:**

- Small component library of templates
- Values in site settings and snippets
- Hiding links is not security

**Follow-up Questions:**

- What is the difference between include and extends?
- How do you pass parameters to an included template?

## How do the Power Pages Web API and authentication work?
Level: Advanced

**Simple Answer:** The Web API under /\_api/ lets client-side JavaScript create, read, update and delete records, enabled per table with site settings (enabled and allowed fields) and always limited by table permissions; requests need the anti-forgery token (the safeAjax wrapper handles it). Authentication uses Microsoft Entra External ID or other OpenID Connect providers for customers, Entra ID for employees, plus SAML and social providers; local username and password is not recommended. Invitations control registration.

**In simple words:** With the portal Web API, JavaScript can read and write records, but only within table permissions. Use Microsoft Entra External ID or OpenID Connect for sign-in, and invitations for a partner portal.
**Code Example (JavaScript):**

```javascript
webapi.safeAjax({
  type: "PATCH",
  url: "/_api/incidents(" + caseId + ")",
  contentType: "application/json",
  data: JSON.stringify({ description: newText }),
  success: () => showToast("Case updated"),
  error: xhr => showToast("Update failed: " + xhr.status)
});
```

**Real-World Scenario:** A partner portal allowed only invited contacts to register, linked automatically to their existing contact and account.

**Best Practices:**

- Enable only needed fields in Web API settings
- Never rely on client checks
- Use invitations for B2B portals

**Follow-up Questions:**

- What site settings enable the Web API?
- Why is local authentication discouraged?

## What are the key Liquid security and performance considerations?
Level: Advanced

**Simple Answer:** Security: escape user-entered output to prevent cross-site scripting, never trust request parameters, keep secrets out of templates and rendered settings, rely on table permissions instead of hidden links, and keep anonymous roles minimal. Performance: avoid queries inside loops (N+1), select only needed columns, page results, load heavy sections on demand through the Web API, and use header/footer output caching with the substitution tag for user-specific content.

**In simple words:** For security: escape output, never trust parameters, and keep secrets out of templates. For performance: no queries inside loops, plus paging and caching.
**Practical Implementation:** Page timing tests run before release with realistic data for the largest customer accounts.

**Real-World Scenario:** A dashboard ran one fetchxml per row and took 14 seconds; one query with a link-entity took it under one second.

**Best Practices:**

- Escape everything user-entered
- One query instead of many
- Cache shared content safely

**Follow-up Questions:**

- What does the substitution tag do?
- How do you find slow Liquid templates?

## Scenario: A partner portal needs a dashboard of the partner company's open cases, with status badges, paging, and an export button only for Partner Admins. How would you build it?
Level: Scenario

Security comes first: Partner User and Partner Admin web roles, with a table permission on Case using Account scope, so each partner sees only its own company's cases.

The page extends a shared layout, and the dashboard template runs a fetchxml query for the user's account, paged with a validated page number from the URL and more\_records for the Next button. Each row renders through an included Case Card template with a status badge from a case/when block, and every text field is escaped.

The export button appears only inside `{% if user | has_role: 'Partner Admin' %}`, and it calls the Power Pages Web API, which applies the same table permissions, then builds the CSV in the browser. I test with users in each role, including someone from another partner, to prove they see nothing beyond their own data.
