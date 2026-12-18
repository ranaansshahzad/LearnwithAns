# Power Apps (Canvas & Model-Driven)

<!--
  HOW TO ADD A QUESTION (same format in every file in this folder)

  ## Your question goes here?
  Level: Basic            <- Basic | Intermediate | Advanced | Scenario

  Your answer in normal Markdown: paragraphs, - bullets, 1. numbered lists,
  **bold**, *italic*, `code`, tables, images and code blocks between ``` lines.
  Questions are shown in level order: Basic, Intermediate, Advanced, Scenario.
-->

## Model-driven vs canvas apps: what is the difference and when do you use each?
Level: Basic

**Simple Answer:** Model-driven apps are data-first: built on Dataverse tables, forms, views, dashboards and business process flows, with a generated responsive UI, built-in security and relationships. Canvas apps are design-first: pixel control, Power Fx logic and hundreds of connectors, ideal for task-focused or mobile apps. Custom pages and embedded canvas apps combine both.

**In simple words:** Model-driven apps are for data- and process-heavy work (like CRM); canvas apps are for design-focused and mobile tasks. You can also combine them with custom pages.
**Practical Implementation:** CRM processes go into model-driven apps; a site inspection with camera and GPS goes into a canvas app that writes to Dataverse; a guided wizard inside CRM is a custom page.

**Real-World Scenario:** Field engineers found the full CRM form too heavy on phones; a three-screen canvas app for visit logging tripled adoption.

**Best Practices:**

- Start model-driven for CRM data
- Use canvas for focused mobile tasks
- Share one Dataverse model across both

**Follow-up Questions:**

- Can a canvas app use offline data?
- What is a custom page?

## How do you configure forms, views, dashboards and the app itself?
Level: Basic

**Simple Answer:** Main forms hold tabs, sections, subgrids, quick view forms and components; quick create forms speed up data entry; views define columns, filters and sorting; dashboards combine charts and lists. The app designer selects tables, forms, views and the site map, and form order plus security-role assignment decide which form a user sees.

**In simple words:** Forms, views and dashboards are the foundation of the app. In the app designer you choose which tables, forms and views the app includes, and security roles decide who sees which form.
**Practical Implementation:** I create role-based forms only when layouts truly differ; otherwise one form with sections shown by role or by data keeps maintenance low.

**Real-World Scenario:** Five versions of the account form confused users and doubled testing; we merged them into one form with conditional sections.

**Best Practices:**

- Fewer forms, more conditional sections
- Put heavy subgrids in collapsed tabs
- Keep views focused on user tasks

**Follow-up Questions:**

- How do you set a default form for a role?
- What is the difference between a system view and a personal view?

## What is the difference between Navigate and Launch in Power Apps?
Level: Basic

- **Navigate(Screen, Transition, Context)** moves to another screen **inside the same app** and can pass context variables.
- **Launch(URL or app link, parameters)** opens something **outside the current screen flow**: a web page, another app, a phone dialer (`tel:`), an email (`mailto:`) or a model-driven record URL.

Example: `Navigate(scrOrder, ScreenTransition.Cover, { orderId: ThisItem.ID })` vs `Launch("https://contoso.com/help")`.

## What are data cards in canvas app forms?
Level: Basic

A form in a canvas app is made of **data cards** — one card per field. Each card contains controls (a label, an input control and an error message) and properties such as `Default`, `Update`, `Required` and `DisplayMode`.

- `Default` decides what the card shows; `Update` decides what is saved when you call `SubmitForm`.
- Cards are **locked** by default; unlock them to change their controls or formulas.
- Use `DisplayMode` to make a card editable or read-only based on rules.

## How do you implement conditional formatting in a canvas app?
Level: Basic

Set control properties with formulas instead of fixed values:

```text
Fill  = If(ThisItem.Priority = "High", RGBA(255, 230, 230, 1), RGBA(255, 255, 255, 1))
Color = Switch(ThisItem.Status, "Overdue", Color.Red, "Done", Color.Green, Color.Black)
Visible = varUser.IsManager
```

Works in galleries (with `ThisItem`), forms and any control. Keep colours in a theme collection or named formulas so they're consistent across screens.

## What types of views exist in model-driven apps?
Level: Basic

- **Public (system) views** — created by customizers, shared with everyone.
- **Personal views** — created by users for themselves and shareable with others.
- **Special system views**: Quick Find (search columns), Lookup (used in lookup dialogs), Associated (related records on a form) and Advanced Find.

Keep views lean — fewer columns and indexed filters make lists faster.

## What are collections in canvas apps, and how do you use them?
Level: Basic

A **collection** is an in-memory table that lives while the app is open.

- **Create / replace:** `ClearCollect(colCart, Filter(Products, Category = "Laptops"))`
- **Add:** `Collect(colCart, { Product: ThisItem.Name, Qty: 1 })`
- **Change:** `Patch(colCart, LookUp(colCart, Product = "X"), { Qty: 2 })` or `UpdateIf`
- **Remove:** `Remove(colCart, ThisItem)`, `RemoveIf(...)`, `Clear(colCart)`

Typical uses: a shopping cart or multi-line form before saving everything with one Patch, caching lookup data on start to make screens faster, and offline data with SaveData/LoadData.

Watch out: collections hold copies, not live data; `Collect` from a large source is not delegable (only the first 500–2,000 rows are loaded); and big collections use device memory.

## How do you apply a theme or consistent branding in Power Apps?
Level: Basic

- **Modern themes:** with modern controls turned on, pick a built-in theme or create a custom one; controls follow its colours and fonts automatically.
- **Classic approach:** keep colours, fonts and sizes in one place — named formulas in **App.Formulas** (for example `BrandPrimary = ColorValue("#7B5CFF");`) or a theme record — and reference them in control properties instead of hard-coded values.
- **Component libraries** give reusable, branded headers, buttons and dialogs shared across apps.
- Model-driven apps use **app themes** (colours for the header and controls) instead.

## What are connectors in Power Apps?
Level: Basic

Connectors are wrappers around an API that let apps and flows talk to other services without writing code.

- **Standard connectors** — included with Microsoft 365 licences, such as SharePoint, Outlook and Teams.
- **Premium connectors** — need a premium licence (Power Apps Premium or per app), such as Dataverse, SQL Server, HTTP and Salesforce.
- **Custom connectors** — you describe your own REST API (OpenAPI definition, authentication, actions) and reuse it in apps and flows.

Connections hold the user's credentials, and admins control which connectors can be used together with **DLP policies**.

## What is an environment, and what role does it play in Power Apps?
Level: Basic

An **environment** is a container for apps, flows, connections, Dataverse data and settings — usually one per stage (Dev, Test, Prod) or per business unit.

- Each environment can have one **Dataverse** database, its own **security** (environment roles and Microsoft Entra security groups) and its own **DLP policies**.
- Types: **Default** (everyone in the tenant can make there), **Production**, **Sandbox** (can be reset or copied), **Developer** (personal) and **Trial**.
- Move solutions between environments with ALM (managed solutions and pipelines).

Best practice: don't build business apps in the Default environment; use dedicated environments and Managed Environments for governance.

## What is Power Fx, and what is delegation?
Level: Intermediate

**Simple Answer:** Power Fx is the Excel-like low-code language used in canvas apps, custom pages, commands, formula columns and Copilot Studio. Delegation means the data source does the filtering; if a function or operator isn't delegable, the app only processes the first 500 rows locally (up to 2,000 by setting) and gives wrong results silently.

**In simple words:** Power Fx is an Excel-like formula language. Delegation means the filter runs on the server; if a query isn't delegable, the app only looks at the first 500 rows and the result can be wrong.
**Code Example (Power Fx):**

```text
// Delegable filter on Dataverse
Filter(Accounts, 'Account Rating' = 'Account Rating (Accounts)'.Hot && StartsWith(Name, txtSearch.Text))
// Create or update with Patch
Patch(Contacts, Defaults(Contacts), { 'First Name': txtFirst.Text, 'Last Name': txtLast.Text, 'Company Name': cmbAccount.Selected })
```

**Real-World Scenario:** A gallery showed only 500 of 9,000 cases because of a non-delegable search; switching to StartsWith fixed it.

**Best Practices:**

- Watch delegation warnings
- Test with production-sized data
- Use views or server-side filters for complex logic

**Follow-up Questions:**

- Which functions are delegable for Dataverse?
- How do you raise the data row limit?

## What are business process flows, and how do you control them in code?
Level: Intermediate

**Simple Answer:** A business process flow guides users through stages and steps, can span up to five tables and 30 stages, supports branching, and can trigger flows on stage entry or exit. Each process is its own table, and each instance stores the active stage and traversed path. In JavaScript, formContext.data.process reads and moves stages.

**In simple words:** A business process flow guides the user through stages such as Qualify, Develop, Propose and Close. If you move the stage from code, you must also update the traversed path.
**Code Example (JavaScript):**

```javascript
const process = formContext.data.process;
const active = process.getActiveStage();
if (active.getName() === "Develop" && formContext.getAttribute("new_budgetconfirmed").getValue()) {
  process.moveNext(result => { if (result !== "success") console.log("Move failed: " + result); });
}
```

**Real-World Scenario:** Sales wanted to skip "Propose" for renewals; a branch condition on opportunity type handled it with no code.

**Best Practices:**

- Keep stages few and meaningful
- Use branching instead of many processes
- Update traversed path when moving stages via API

**Follow-up Questions:**

- How do you switch a record to a different process?
- Can a BPF span multiple tables?

## How do security roles work in apps?
Level: Intermediate

**Simple Answer:** Roles grant table privileges (create, read, write, delete, append, append to, assign, share) at user, business unit, parent-child business unit or organization level. Model-driven apps are shared through roles, and forms can be assigned per role. Canvas app sharing does not grant data access; users still need Dataverse roles.

**In simple words:** A security role grants privileges on tables, and apps are also shared through roles. Sharing a canvas app doesn't give data access; the user also needs a Dataverse role.
**Practical Implementation:** I copy the closest standard role, remove what's not needed, and name custom roles by job function. A role matrix document maps job functions to roles.

**Real-World Scenario:** A canvas app showed empty galleries for new users; they had the app but no role on the custom tables.

**Best Practices:**

- Least privilege
- Roles by job function, not by person
- Test with real role combinations

**Follow-up Questions:**

- How do roles combine for a user in several teams?
- What is the Basic User role for?

## What kinds of variables are there in Power Fx?
Level: Intermediate

- **Global variables** — `Set(varUser, User())`, available on every screen.
- **Context variables** — `UpdateContext({ showPopup: true })`, only on the current screen; pass values with `Navigate(Screen2, ScreenTransition.None, { id: 5 })`.
- **Collections** — `ClearCollect(colOrders, Filter(Orders, Status = "Open"))`, in-memory tables.
- **Named formulas** — defined in `App.Formulas`, for example `CurrentUserEmail = User().Email;`. They're calculated when needed and always up to date, so prefer them over many `Set` calls in `App.OnStart`.

## Patch vs SubmitForm — when do you use each?
Level: Intermediate

- **SubmitForm(EditForm1)** — saves an Edit form. You get validation, `OnSuccess` / `OnFailure`, `LastSubmit` and New/Edit modes for free. Best for standard forms.
- **Patch** — saves data without a form: custom layouts, galleries, several records or related records. You handle validation and errors yourself with `IfError` and `Errors()`.

Example in a gallery: `Patch(Accounts, ThisItem, { 'Credit Limit': 5000 })`

## Components, component libraries and PCF controls — what's the difference?
Level: Intermediate

- **Canvas components** — reusable UI pieces built with Power Fx (header, menu, rating control) with custom input and output properties.
- **Component library** — a shared container of components that many apps can use; apps get notified when the library is updated.
- **PCF (Power Apps Component Framework)** — **code components** written in TypeScript (often with React) for what low-code can't do. They work in canvas and model-driven apps, are created with `pac pcf init` and are deployed inside a solution.

## Which Power Fx functions do you use most? Give examples.
Level: Intermediate

```text
Filter(Accounts, Status = "Active" && City = drpCity.Selected.Value)
LookUp(Accounts, 'Account Number' = "C-1001")
Sort(colOrders, OrderDate, SortOrder.Descending)
ClearCollect(colOpen, Filter(Cases, Status = "Open"))
Patch(Accounts, Defaults(Accounts), { 'Account Name': txtName.Text })   // create
Patch(Accounts, ThisItem, { 'Credit Limit': 5000 })                    // update
ForAll(colLines, Patch(OrderLines, Defaults(OrderLines), { Product: ThisRecord.Product }))
With({ total: Sum(colLines, Amount) }, If(total > 1000, "Large", "Small"))
IfError(Patch(...), Notify("Save failed: " & FirstError.Message, NotificationType.Error))
Coalesce(txtPhone.Text, "Not provided")
Concat(colTags, Name, ", ")
DateDiff(Today(), DueDate, TimeUnit.Days)
Navigate(scrDetails, ScreenTransition.Fade, { recordId: ThisItem.ID })
```

- **With** keeps long formulas readable and avoids repeated calls.
- **IfError** and **Notify** give users clear errors.
- **Defaults** creates a new record with Patch.
- Check delegation for every query function you use on large tables.

## How do you open a custom page from a form or the command bar and pass the current record?
Level: Intermediate

Use `Xrm.Navigation.navigateTo` — it's the supported way:

```javascript
function openReviewPage(primaryControl) {
    const formContext = primaryControl;              // from a command bar button (PrimaryControl parameter)
    const id = formContext.data.entity.getId().replace(/[{}]/g, ""); // GUID without braces
    Xrm.Navigation.navigateTo(
        { pageType: "custom", name: "new_accountreview_6a1b2", entityName: "account", recordId: id },
        { target: 2, position: 1, width: { value: 60, unit: "%" }, title: "Account review" }
    ).then(() => formContext.data.refresh(false));
}
```

In the custom page, read the ID with `Param("recordId")` and load the record with `LookUp`. Custom pages can be opened from the command bar, form events, sub-grid buttons, the site map and other custom pages. Pass only IDs (not large data), and avoid unsupported tricks like `window.parent.Xrm`.

## How do you build a responsive canvas app?
Level: Intermediate

- Turn off **Scale to fit** in app settings so the app can respond to the screen size.
- Use **containers** (horizontal and vertical auto-layout) instead of fixed X/Y positions.
- Base sizes on `Parent.Width`, `App.Width` and `App.Height`, and use `App.ActiveScreen.Size` breakpoints for different layouts.
- Use flexible galleries and wrap counts that change with width.
- Test on phone, tablet and desktop, including landscape.

## How do you implement role-based access in a canvas app?
Level: Intermediate

- **Secure the data first**: with Dataverse, security roles decide what each user can read or change — the app can't bypass them.
- In the app, check the user's role or group membership at start-up (for example a roles table in Dataverse, or Microsoft Entra security groups through the Office 365 Groups connector) and store it in a named formula.
- Use it to show or hide screens, buttons and fields (`Visible`, `DisplayMode`).
- Share the app with security groups instead of individuals.

Hiding a button is only user experience — real protection always comes from data-source security.

## Patch, Collect and ForAll — when do you use each?
Level: Intermediate

- **Patch** creates or updates **records in a data source** (or a collection): `Patch(Orders, Defaults(Orders), {...})`.
- **Collect** adds records to a **collection** (or a data source) — great for building a local list before saving. `ClearCollect` empties the collection first.
- **ForAll** runs a formula **for every record** in a table — for example patching each item of a collection.

Tip: for many records, `Patch(DataSource, collectionOfChanges)` in one call is faster than `ForAll` with a `Patch` for every row.

## How do you handle errors and debug a canvas app?
Level: Intermediate

- Wrap risky calls in **IfError** and show a clear message with **Notify**:

```text
IfError(
    Patch(Orders, Defaults(Orders), { Title: txtTitle.Text }),
    Notify("Couldn't save the order: " & FirstError.Message, NotificationType.Error),
    Notify("Order saved", NotificationType.Success)
)
```

- Use **App.OnError** as a global handler to log unexpected errors (for example to a Dataverse log table or Application Insights).
- After `SubmitForm`, handle **OnFailure** and show `Form.Error`; check `Errors(DataSource)` after Patch.
- **Monitor** (Power Apps Studio → Advanced tools → Monitor) shows every data call, formula, response time and error — the main debugging tool, and you can share a session with users who can reproduce the issue.
- Turn on **Application Insights** in app settings for production telemetry, and keep the **App checker** clean (formulas, delegation and accessibility warnings).

## How do you integrate Power Apps with SharePoint?
Level: Intermediate

- **SharePoint list as a data source:** add the SharePoint connector, choose the site and list, then use it in galleries, forms and Patch. Remember delegation limits: some functions and column types (for example certain lookups and choices) aren't delegable, so filter with delegable functions and indexed columns.
- **Customize the list form:** from the list, choose *Integrate → Power Apps → Customize forms* to replace the default SharePoint form with a canvas form (SharePointIntegration control).
- **Documents:** upload files to a document library with the attachment control and a Power Automate flow, or use SharePoint document management with model-driven apps.
- **Permissions:** users need access to the site/list itself — sharing the app does not give them data access.

For large data, complex relationships or strict security, choose Dataverse instead of SharePoint lists.

## How do you use custom pages and Power Fx commands?
Level: Advanced

**Simple Answer:** Custom pages are canvas-style pages inside model-driven apps, opened as a full page, center dialog or side pane, ideal for wizards and focused tasks. Modern commands use Power Fx for visibility and actions, or JavaScript. Xrm.Navigation.navigateTo opens a custom page and passes parameters.

**In simple words:** A custom page is a canvas page inside a model-driven app, such as a wizard or a dialog. In the modern command bar, Power Fx sets a button's visibility and action.
**Code Example (JavaScript):**

```javascript
Xrm.Navigation.navigateTo(
  { pageType: "custom", name: "new_onboardingwizard_e1b2c", entityName: "account", recordId: accountId },
  { target: 2, position: 1, width: { value: 60, unit: "%" }, title: "Customer onboarding" }
);
```

**Real-World Scenario:** A five-step onboarding process with many popups became one custom page dialog that validated every step before saving.

**Best Practices:**

- Keep custom pages focused
- Pass record IDs as parameters
- Put pages in the same solution as the app

**Follow-up Questions:**

- How do you read the record ID inside a custom page?
- When would you use a PCF control instead?

## How do you improve canvas app performance?
Level: Advanced

- Move start-up logic from `App.OnStart` into **named formulas**, and use `App.StartScreen` for navigation.
- Load data in parallel with `Concurrent()` and only load what each screen needs.
- Use delegable queries and `ShowColumns` to bring back less data.
- Reduce the number of controls; use **components** and galleries instead of many repeated controls.
- Avoid repeated `LookUp` calls inside galleries — use relationships or prepare the data once.
- Use **Monitor** to find slow formulas and network calls.

## How do you implement offline capability in a canvas app?
Level: Advanced

- **Dataverse offline** (mobile offline profiles) is the modern option for apps on Dataverse: the app works on a local copy and syncs when online.
- For the classic pattern, keep data in **collections** and use **SaveData** / **LoadData** to store it on the device, checking `Connection.Connected` before calling the server.
- Queue changes made offline and **sync** them when the connection returns.

Challenges: conflicts when the same record changes in two places, keeping local data fresh, limited storage on the device, and testing all the offline/online transitions. Design the conflict rule (last write wins, or ask the user) up front.

## Scenario: Field sales need a mobile app to log visits and photos, sometimes offline. What do you build?
Level: Scenario

**Simple Answer:** A Visit table related to Account, with outcome, notes and an image column. If reps need full CRM, I use the model-driven app with a mobile offline profile that limits data to their own accounts. If they need a fast "log a visit" task, a canvas app with offline support is better.

**In simple words:** We create a Visit table. If the user needs the full CRM, use a model-driven offline profile; if they only need to log visits, use a canvas app. Keep offline data small, otherwise sync becomes slow.
**Practical Implementation:** Offline profile filters: my accounts, my open opportunities, visits from the last 30 days; photos stored in an image column or SharePoint; conflict handling tested before go-live.

**Real-World Scenario:** A pharma sales team in low-signal areas logged visits offline; sync on Wi-Fi uploaded 400 visits a day without conflicts.

**Best Practices:**

- Keep offline data small
- Test sync and conflicts
- Train users on sync status

**Follow-up Questions:**

- How does conflict detection work offline?
- Where would you store photos?
