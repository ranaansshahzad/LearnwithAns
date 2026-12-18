# JavaScript & Client API

<!--
  HOW TO ADD A QUESTION (same format in every file in this folder)

  ## Your question goes here?
  Level: Basic            <- Basic | Intermediate | Advanced | Scenario

  Your answer in normal Markdown: paragraphs, - bullets, 1. numbered lists,
  **bold**, *italic*, `code`, tables, images and code blocks between ``` lines.
  Questions are shown in level order: Basic, Intermediate, Advanced, Scenario.
-->

## What are the OnLoad, OnSave and OnChange events, and what do you use each for?
Level: Basic

**Simple Answer:** OnLoad runs when the form opens: set up visibility, defaults for new records (getFormType() equals 1), lookup filters and dynamic handlers. OnChange runs when a column value changes and the user leaves the field. OnSave runs before saving and can cancel the save with getEventArgs().preventDefault(); getSaveMode() tells you if it is save, save and close, or auto-save.

**In simple words:** OnLoad sets things up when the form opens, OnChange runs dependent logic when a field changes, and OnSave does the final validation before saving. Setting a value from script doesn't fire OnChange by itself; you have to call fireOnChange().
**Code Example (JavaScript):**

```javascript
var Contoso = Contoso || {};
Contoso.Account = {
  onLoad: function (executionContext) {
    const formContext = executionContext.getFormContext();
    if (formContext.ui.getFormType() === 1) {               // Create
      formContext.getAttribute("new_segment").setValue(100000000);
    }
    formContext.getAttribute("address1_country").addOnChange(Contoso.Account.onCountryChange);
  },
  onCountryChange: function (executionContext) {
    const formContext = executionContext.getFormContext();
    formContext.getAttribute("address1_stateorprovince").setValue(null);
  }
};
```

**Real-World Scenario:** Auto-save kept triggering a heavy OnSave validation; checking getSaveMode() for auto-save (70) and skipping the expensive check fixed the complaints.

**Best Practices:**

- Register handlers with "Pass execution context as first parameter"
- Use addOnPostSave for logic after a successful save
- Keep OnLoad light

**Follow-up Questions:**

- How do you run code only after the save completes?
- Why does setValue not trigger OnChange?

## What are executionContext and formContext, and why is Xrm.Page deprecated?
Level: Basic

**Simple Answer:** The handler receives executionContext; executionContext.getFormContext() returns formContext, which reads and changes columns, controls, tabs and sections. Xrm.Page (deprecated since version 9.0) is global and can point to the wrong form when a main form and a quick create form are open. Global features remain on Xrm: Xrm.WebApi, Xrm.Navigation and Xrm.Utility.

**In simple words:** formContext always belongs to the form that raised the event, so it's safe. Xrm.Page is the old global approach and can pick up the wrong form; new code should only use formContext.
**Practical Implementation:** In grids and subgrids, executionContext.getFormContext() returns the row context for editable grid events, so the same pattern works everywhere.

**Real-World Scenario:** A quick create form for contacts changed fields on the parent account form because old code used Xrm.Page; switching to formContext fixed the cross-form bug.

**Best Practices:**

- Never use Xrm.Page in new code
- Pass formContext into helper functions instead of re-reading it
- Use Xrm.Utility.getGlobalContext() for user and org info

**Follow-up Questions:**

- How do you get the current user's roles in JavaScript?
- What replaces Xrm.Page.context?

## Business rules vs JavaScript: how do you decide?
Level: Basic

**Simple Answer:** If a business rule can do it, I use the rule, because functional consultants can maintain it without code: show or hide fields, lock, set values, defaults, required level and error messages. With Entity (table) scope, value and validation logic also runs on the server. JavaScript is for Web API calls, related-record logic, tab and section visibility, lookup filtering, OnSave logic and complex conditions.

**In simple words:** Simple logic goes in a business rule, complex logic in JavaScript. A business rule can't hide a tab or section, can't filter a lookup and can't call the Web API.
**Practical Implementation:** I keep a decision log in the design: rule-based logic in business rules, everything else in one namespaced web resource per table, so nobody hunts through both for the same field.

**Real-World Scenario:** A form had 14 business rules plus scripts fighting over the same field. We consolidated: simple visibility in two rules, and all value logic in one script, which removed the flicker.

**Best Practices:**

- Avoid duplicating the same logic in a rule and a script
- Use Entity scope when the rule must apply to imports and APIs
- Name rules by purpose

**Follow-up Questions:**

- Which runs first on load: form scripts or business rules?
- Can a business rule clear a lookup?

## How do you show, hide, enable, disable and require fields, tabs and sections?
Level: Basic

**Simple Answer:** Use control methods for visibility and lock state, attribute methods for requirement level, and the tabs and sections collections for layout. Remember a field can appear on the form more than once, so loop through its controls.

**In simple words:** setVisible shows or hides, setDisabled locks or unlocks, and setRequiredLevel makes a field required. If a field appears twice on the form, you have to update both controls.
**Code Example (JavaScript):**

```javascript
function applyCreditRules(formContext) {
  const onHold = formContext.getAttribute("creditonhold").getValue() === true;
  formContext.getAttribute("creditlimit").controls.forEach(c => c.setDisabled(onHold));
  formContext.getAttribute("new_holdreason").setRequiredLevel(onHold ? "required" : "none");
  formContext.ui.tabs.get("tab_finance").sections.get("sec_hold").setVisible(onHold);
}
```

**Real-World Scenario:** Finance fields had to lock for on-hold customers; one helper called from OnLoad and OnChange kept the behavior consistent.

**Best Practices:**

- UI hiding is not security; use field security for sensitive data
- Put shared logic in one helper
- Check for null controls when forms differ

**Follow-up Questions:**

- What is the difference between setDisabled and field-level security?
- How do you hide a field on the header?

## What types of web resources exist?
Level: Basic

Webpage (HTML), script (JavaScript), style sheet (CSS), data (XML), XSL, string resources (RESX) and images (PNG, JPG, GIF, ICO, SVG).

- Name them with your **publisher prefix**, for example `new_/scripts/account.js`.
- Add JavaScript to a form as a library, then register event handlers on the form or columns.
- For new custom UI, **custom pages** or **PCF controls** are usually a better choice than HTML web resources.

## How do you implement client-side validation and form notifications?
Level: Intermediate

**Simple Answer:** For a field error I use control.setNotification(message, id), which also blocks saving until clearNotification. For a banner I use formContext.ui.setFormNotification(message, "ERROR" \| "WARNING" \| "INFO", id). Xrm.Navigation.openAlertDialog and openConfirmDialog handle dialogs. Client-side validation is only user experience: imports and APIs bypass it, so important rules also live on the server.

**In simple words:** Use setNotification for an error on a field and setFormNotification for a banner at the top of the form. But client-side validation is only for the user's convenience; the real rule must also live in a plugin or an entity-scope business rule.
**Code Example (JavaScript):**

```javascript
function validateDiscount(executionContext) {
  const formContext = executionContext.getFormContext();
  const discount = formContext.getAttribute("discountpercentage").getValue() || 0;
  const ctrl = formContext.getControl("discountpercentage");
  if (discount > 20) ctrl.setNotification("Discount above 20% needs approval.", "disc");
  else ctrl.clearNotification("disc");
}
```

**Real-World Scenario:** A discount rule was enforced only in JavaScript; an Excel import created 30 % discounts. We added a Pre-Validation plugin and kept the script for instant feedback.

**Best Practices:**

- Always pair important client validation with server validation
- Use unique notification IDs
- Clear notifications when conditions change

**Follow-up Questions:**

- How do you prevent save from OnSave?
- How do you show a non-blocking warning?

## How do you perform CRUD with the Dataverse Web API from JavaScript?
Level: Intermediate

**Simple Answer:** Xrm.WebApi provides createRecord, retrieveRecord, retrieveMultipleRecords, updateRecord and deleteRecord, plus execute for actions, functions and Custom APIs; all return promises. Use $select, set lookups with @odata.bind, read lookups from \_name\_value and the FormattedValue annotation, and strip braces from form IDs.

**In simple words:** Xrm.WebApi can create, read, update and delete records. Use @odata.bind to set a lookup, and always use $select to fetch only the columns you need.
**Code Example (JavaScript):**

```javascript
async function createFollowUp(accountId) {
  const id = accountId.replace(/[{}]/g, "");
  const task = { subject: "Follow up", "regardingobjectid_account_task@odata.bind": `/accounts(${id})` };
  const created = await Xrm.WebApi.createRecord("task", task);
  const acc = await Xrm.WebApi.retrieveRecord("account", id, "?$select=name,_primarycontactid_value");
  await Xrm.WebApi.updateRecord("account", id, { description: "Follow-up " + created.id });
  return acc["_primarycontactid_value@OData.Community.Display.V1.FormattedValue"];
}
```

**Real-World Scenario:** A "Create follow-up" button replaced a slow workflow; the script created the task and updated the account in under a second.

**Best Practices:**

- Always $select
- Use FetchXML in retrieveMultipleRecords for complex joins and aggregates
- Handle errors and show friendly messages

**Follow-up Questions:**

- What is the navigation property name for a polymorphic lookup?
- How do you call a Custom API from JavaScript?

## How do you use async/await and promises, including async OnLoad and OnSave?
Level: Intermediate

**Simple Answer:** Web API calls return promises, so I use async/await with try/catch and Promise.all for independent calls. Model-driven apps support async OnLoad and async OnSave handlers when enabled in app settings; the form waits for the returned promise up to a short timeout. Without that setting, the classic OnSave pattern is preventDefault first, validate asynchronously, then save again with a flag. Synchronous XMLHttpRequest is deprecated.

**In simple words:** Async/await keeps code clean. If OnSave is async, the save doesn't wait for it unless the app setting is turned on; the older approach is to stop the save, run the check, then save again.
**Code Example (JavaScript):**

```javascript
let allowSave = false;
async function onSave(executionContext) {
  if (allowSave) { allowSave = false; return; }
  const formContext = executionContext.getFormContext();
  executionContext.getEventArgs().preventDefault();
  try {
    const name = formContext.getAttribute("name").getValue();
    const res = await Xrm.WebApi.retrieveMultipleRecords("account", `?$select=accountid&$filter=name eq '${name.replace(/'/g, "''")}'&$top=1`);
    if (res.entities.length > 0) { formContext.ui.setFormNotification("An account with this name exists.", "ERROR", "dup"); return; }
    allowSave = true; formContext.data.save();
  } catch (e) { Xrm.Navigation.openAlertDialog({ text: e.message }); }
}
```

**Real-World Scenario:** Duplicate account names slipped through an async check because the save did not wait; the preventDefault pattern fixed it until async save handlers were enabled.

**Best Practices:**

- Run independent calls in parallel with Promise.all
- Always catch errors
- Never block the UI with synchronous requests

**Follow-up Questions:**

- What is the timeout for async OnLoad handlers?
- How do you prevent an infinite save loop?

## How do you filter a lookup dynamically?
Level: Intermediate

**Simple Answer:** Use addPreSearch on the lookup control and call addCustomFilter with a FetchXML filter inside the handler. For filters involving related tables, use addCustomView with your own FetchXML and layout. Remove the handler with removePreSearch when conditions change. For simple cases, the form designer's related-records filtering needs no code.

**In simple words:** addPreSearch and addCustomFilter filter a lookup, for example showing only the selected account's contacts. When the condition changes, remove the old pre-search handler, otherwise the filters pile up.
**Code Example (JavaScript):**

```javascript
function filterContacts(formContext) {
  const ctrl = formContext.getControl("parentcontactid");
  const account = formContext.getAttribute("parentaccountid").getValue();
  ctrl.removePreSearch(Contoso.addContactFilter);
  Contoso.addContactFilter = function () {
    if (!account) return;
    const id = account[0].id.replace(/[{}]/g, "");
    ctrl.addCustomFilter(`<filter><condition attribute="parentcustomerid" operator="eq" value="${id}" /></filter>`, "contact");
  };
  ctrl.addPreSearch(Contoso.addContactFilter);
}
```

**Real-World Scenario:** Users picked contacts from the wrong customer on opportunities; filtering by the selected account cut data errors to almost zero.

**Best Practices:**

- Keep a named function reference so removePreSearch works
- Check the built-in related-records filter first
- Test with the lookup's recent-items list

**Follow-up Questions:**

- Why does removePreSearch need the same function reference?
- How do you filter a lookup on a related table's column?

## How do you open a dialog, a custom page or another form from JavaScript?
Level: Intermediate

- `Xrm.Navigation.openForm({ entityName: "contact", entityId: id })` — open a record or a create form.
- `Xrm.Navigation.navigateTo(pageInput, { target: 2, position: 1, width: { value: 50, unit: "%" } })` — open a **custom page**, web resource or form as a dialog (`target: 2`) or inline (`target: 1`).
- `Xrm.Navigation.openAlertDialog` and `openConfirmDialog` — simple message and confirmation dialogs.
- `Xrm.Utility.showProgressIndicator("Saving…")` and `closeProgressIndicator()` — for longer operations.

## How do you customize the ribbon and command bar?
Level: Advanced

**Simple Answer:** The modern command designer adds buttons in the app designer with visibility and action logic in Power Fx or a JavaScript function. For classic ribbon XML (commands, enable rules, display rules, hiding standard buttons) I use Ribbon Workbench in XrmToolBox. JavaScript enable rules can return a promise, so they can check data before showing a button.

**In simple words:** The modern way is the command designer with Power Fx; for older or complex cases we edit the ribbon XML with Ribbon Workbench. Keep enable rules light, because they run again and again.
**Code Example (Power Fx):**

```text
// Visible property of a "Send to ERP" command
Self.Selected.Item.'Approval Status' = 'Approval Status (Opportunities)'.Approved
```

**Real-World Scenario:** "Send to ERP" had to show only for approved records and for users in an integration team; a JavaScript enable rule checked both, with caching to keep the command bar fast.

**Best Practices:**

- Keep enable rules fast and cached
- Prefer Power Fx for simple visibility
- Keep ribbon changes in a dedicated solution

**Follow-up Questions:**

- How do you hide a standard button for one table only?
- What is the difference between a display rule and an enable rule?

## How do you handle errors and optimize performance in form scripts?
Level: Advanced

**Simple Answer:** Every async call goes in try/catch with a friendly dialog and console logging. For performance: few and parallel Web API calls on load, $select only, cache static data in sessionStorage-like variables, lazy-load logic for collapsed tabs (TabStateChange), avoid synchronous requests, and measure with the Monitor tool and browser developer tools.

**In simple words:** Wrap every call in try/catch and show the user a clear message. To keep the form fast, make fewer calls on OnLoad, run calls in parallel, and do the work for collapsed tabs when the tab is opened.
**Practical Implementation:** On larger projects I write TypeScript with @types/xrm, bundle and minify, keep one namespace per table, use web resource dependencies for shared libraries, and debug against real data with Fiddler AutoResponder.

**Real-World Scenario:** An opportunity form made nine sequential Web API calls on load. Combining them into two parallel calls and moving one to TabStateChange cut load time by six seconds.

**Best Practices:**

- Measure before and after
- Use TypeScript for large codebases
- Never edit scripts directly in Production

**Follow-up Questions:**

- How do you load a shared library before your script?
- How do you debug a script in Production without deploying?

## How do you organize, maintain and debug JavaScript on a big project?
Level: Advanced

I use a namespace per table, like Contoso.Account, so functions don't clash globally. Each table gets one main web resource, plus a shared library for common helpers, which I add as a dependency so it always loads first.

On larger projects, I write in TypeScript with the @types/xrm definitions, so I get IntelliSense and compile-time checks, then bundle and minify the output. Code lives in Git and moves through solutions; nobody edits scripts directly in production.

For debugging, I use the browser developer tools with breakpoints. To test quickly against real data, I use Fiddler's AutoResponder to load my local file instead of the deployed web resource. I also check the Monitor tool to see how much time my scripts add to form load.

## What are enable rules and display rules, and how do you pass parameters to a command bar JavaScript function?
Level: Advanced

- **Display rules** decide whether a button is **shown** — based on things like form state, entity or privileges. They're evaluated when the command bar loads.
- **Enable rules** decide whether a visible button is **clickable** — often a custom JavaScript rule that returns true/false (it can return a Promise for async checks).
- **Parameters**: in the command definition, add CRM parameters such as `PrimaryControl` (the form context), `SelectedControl` (the grid) or `SelectedControlSelectedItemIds` (the selected record IDs), plus string or boolean values.

```javascript
function approveSelected(selectedIds, gridControl) {
    // selectedIds = SelectedControlSelectedItemIds, gridControl = SelectedControl
    return Promise.all(selectedIds.map(id =>
        Xrm.WebApi.updateRecord("new_request", id.replace(/[{}]/g, ""), { new_status: 2 })))
        .then(() => gridControl.refresh());
}
```

With modern commanding you can write the same visibility and action logic in Power Fx.

## What challenges have you faced with ribbon / command bar customization?
Level: Advanced

- **Buttons not showing:** usually a display rule, an enable rule that returns false or throws, a missing privilege, or the button being added to the wrong location (form vs home grid vs sub-grid).
- **Async enable rules:** rules that call the Web API must return a Promise; if they're slow the button flickers or stays disabled, so cache the result.
- **Solution layering:** RibbonDiffXml from several managed solutions can conflict — the top layer wins, so changes seem to "disappear".
- **Classic vs modern:** Ribbon Workbench (classic XML) and modern commanding (Power Fx in the command designer) behave differently; mixing both on one table is confusing, so choose one approach per table.
- **Debugging:** add `&ribbondebug=true` to the URL to open the command checker and see which rule hides or disables a button.

Best practice: keep command scripts small, test with real security roles, and document every custom button.

## Scenario: When a user selects a Customer on an Opportunity, fill payment terms and credit limit from the Account and warn if credit is on hold.
Level: Scenario

**Simple Answer:** Add an OnChange handler on customerid. If cleared, clear dependent fields; if it is a contact, skip; if an account, retrieve only the needed columns, set values and show a form warning when credit is on hold. If the hold must block the deal, enforce it in a plugin too.

**In simple words:** When the customer changes, we fetch the account's details through the Web API and set them on the form. If the account is on credit hold we show a warning, and if the deal must be blocked we also enforce the rule in a plugin.
**Code Example (JavaScript):**

```javascript
Contoso.Opportunity = {
  onCustomerChange: async function (executionContext) {
    const formContext = executionContext.getFormContext();
    const customer = formContext.getAttribute("customerid").getValue();
    formContext.ui.clearFormNotification("hold");
    if (!customer || customer[0].entityType !== "account") {
      formContext.getAttribute("new_creditlimit").setValue(null); return;
    }
    try {
      const acc = await Xrm.WebApi.retrieveRecord("account", customer[0].id.replace(/[{}]/g, ""), "?$select=creditlimit,creditonhold,paymenttermscode");
      formContext.getAttribute("new_creditlimit").setValue(acc.creditlimit);
      formContext.getAttribute("new_paymentterms").setValue(acc.paymenttermscode);
      if (acc.creditonhold) formContext.ui.setFormNotification("Customer credit is on hold.", "WARNING", "hold");
    } catch (e) { Xrm.Navigation.openAlertDialog({ text: "Could not load customer: " + e.message }); }
  }
};
```

**Real-World Scenario:** Sales reps quoted customers that finance had blocked; the warning plus a server-side check stopped it.

**Best Practices:**

- Handle both entity types of a customer lookup
- Retrieve only needed columns
- Back business-critical rules with server logic

**Follow-up Questions:**

- How would you make this work in the mobile app offline?
- How would you unit test this script?

## Scenario: when Approval Status changes to "Approved", confirm with the user, call a Custom API, then refresh.
Level: Scenario

I keep the original value from OnLoad. In OnChange I show `Xrm.Navigation.openConfirmDialog`; if the user cancels, I put the old value back.

If confirmed, I save with `await formContext.data.save()`, show `Xrm.Utility.showProgressIndicator`, call the Custom API with `Xrm.WebApi.online.execute`, then `formContext.data.refresh(false)` to load the server's changes. Errors go to `Xrm.Navigation.openErrorDialog`, and the progress indicator closes in `finally`.

The real approval logic lives in the Custom API, so it works the same from Power Automate or an integration.
