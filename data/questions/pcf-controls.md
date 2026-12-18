# PCF Controls

<!--
  HOW TO ADD A QUESTION (same format in every file in this folder)

  ## Your question goes here?
  Level: Basic            <- Basic | Intermediate | Advanced | Scenario

  Your answer in normal Markdown: paragraphs, - bullets, 1. numbered lists,
  **bold**, *italic*, `code`, tables, images and code blocks between ``` lines.
  Questions are shown in level order: Basic, Intermediate, Advanced, Scenario.
-->

## What is PCF, and what is the difference between standard (field) and dataset controls?
Level: Basic

**Simple Answer:** The Power Apps Component Framework builds reusable code components in TypeScript (optionally React) for model-driven forms and views, canvas apps and Power Pages. A standard (field) control binds to one column, like a slider or star rating. A dataset control binds to a view or subgrid and renders many records, like cards, kanban or calendar. Compared with HTML web resources, PCF is data-bound, themed, solution-packaged and reusable.

**Roman Urdu mein:** *PCF se custom UI components bante hain. Field control aik column ke liye, dataset control poori view ya subgrid ke liye. Purane HTML web resources se zyada behtar aur reusable.*

**Practical Implementation:** I build PCF only when standard controls and configuration can't meet the need, and check the community gallery first.

**Real-World Scenario:** A visual credit-risk gauge on the account form replaced a confusing number and improved how quickly reps spotted risky customers.

**Best Practices:**

- Configuration first, PCF second
- Accessible by design
- Reuse across forms and apps

**Follow-up Questions:**

- Can a PCF control call the Web API?
- When would you still use a web resource?

## What does the manifest (ControlManifest.Input.xml) contain?
Level: Intermediate

**Simple Answer:** Namespace, constructor, version, display name and control type (standard, or virtual for React); properties with types and usage (bound or input); type-group for several column types; data-set for dataset controls; resources (code, CSS, resx, platform libraries for React and Fluent); and feature-usage (Web API, device features). Always increase the version when updating, or the environment may keep the old one.

**Roman Urdu mein:** *Manifest control ki pehchan aur properties batata hai. Update karte waqt version zaroor barhayein, warna purana version hi chalta rehta hai.*

**Code Example (XML):**

```xml
<control namespace="Contoso" constructor="CreditGauge" version="1.0.3" display-name-key="Credit Gauge" control-type="virtual">
  <property name="value" display-name-key="Value" of-type="Currency" usage="bound" required="true" />
  <property name="limit" display-name-key="Limit" of-type="Whole.None" usage="input" />
  <resources>
    <code path="index.ts" order="1" />
    <platform-library name="React" version="16.14.0" />
    <platform-library name="Fluent" version="9.46.2" />
  </resources>
  <feature-usage><uses-feature name="WebAPI" required="false" /></feature-usage>
</control>
```

**Real-World Scenario:** A fixed control kept showing old behavior in UAT; the version had not been bumped, so the browser and platform cached the old bundle.

**Best Practices:**

- Bump version on every release
- Use type-group for flexibility
- Declare only needed features

**Follow-up Questions:**

- What does usage="input" mean?
- Which platform library versions are allowed?

## Explain the PCF lifecycle methods and the context object.
Level: Intermediate

**Simple Answer:** init(context, notifyOutputChanged, state, container) runs once: build UI and register handlers. updateView(context) runs when anything in context changes (value, size, disabled state) and re-renders. When the user changes a value, call notifyOutputChanged; the framework then calls getOutputs() to save it. destroy() cleans up listeners, timers and React roots. The context object gives parameters, mode, formatting, resources, webAPI, navigation and device APIs.

**Roman Urdu mein:** *init aik dafa, updateView har change par, getOutputs value wapas dene ke liye, aur destroy safai ke liye. Context se parameters aur Web API milte hain.*

**Code Example (TypeScript):**

```typescript
export class CreditGauge implements ComponentFramework.StandardControl<IInputs, IOutputs> {
  private notify!: () => void; private value: number | null = null; private el!: HTMLDivElement;
  init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void, state: ComponentFramework.Dictionary, container: HTMLDivElement) {
    this.notify = notifyOutputChanged; this.el = document.createElement("div"); container.appendChild(this.el);
  }
  updateView(context: ComponentFramework.Context<IInputs>): void {
    this.value = context.parameters.value.raw;
    this.el.textContent = context.formatting.formatCurrency(this.value ?? 0);
    this.el.classList.toggle("over", (this.value ?? 0) > (context.parameters.limit.raw ?? 0));
  }
  getOutputs(): IOutputs { return { value: this.value ?? undefined }; }
  destroy(): void { /* remove listeners and timers */ }
}
```

**Real-World Scenario:** A control leaked event listeners every time a tab reopened; adding cleanup in destroy fixed rising memory use.

**Best Practices:**

- Keep updateView fast
- Always clean up in destroy
- Use context.formatting for locale-aware output

**Follow-up Questions:**

- When is updateView called?
- How do you read the control's disabled state?

## How do React-based and dataset controls work?
Level: Advanced

**Simple Answer:** Virtual (React) controls use React and Fluent UI provided by the platform, so updateView returns a React element and bundles stay small. Dataset controls read context.parameters.dataset: records, columns, sortedRecordIds, paging (loadNextPage, setPageSize), sorting and filtering, plus openDatasetItem to open a record.

**Roman Urdu mein:** *React control mein platform ka React use hota hai, is liye bundle chhota. Dataset control records, columns aur paging dataset API se leta hai.*

**Code Example (TypeScript):**

```typescript
updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
  const ds = context.parameters.records;
  const items = ds.sortedRecordIds.map(id => ({ id, name: ds.records[id].getFormattedValue("name"),
    stage: ds.records[id].getFormattedValue("stepname") }));
  return React.createElement(KanbanBoard, { items, onOpen: (id: string) => ds.openDatasetItem(ds.records[id].getNamedReference()) });
}
```

**Real-World Scenario:** A kanban board for opportunities let managers drag deals between stages, writing back through the Web API.

**Best Practices:**

- Use platform libraries for React and Fluent
- Handle paging explicitly
- Avoid re-rendering on every small change

**Follow-up Questions:**

- What is the difference between a standard and virtual control?
- How do you handle sorting in a dataset control?

## How do you deploy, troubleshoot and optimize PCF controls?
Level: Advanced

**Simple Answer:** Build with pac pcf init, npm install and npm start watch (test harness). Deploy quickly with pac pcf push --publisher-prefix; for ALM, create a solution project (pac solution init, add-reference) and build managed and unmanaged zips for the pipeline. Troubleshoot: version bumped, published, cache cleared, manifest types match the column, browser console, Fiddler AutoResponder for live debugging. Optimize: small bundles, platform libraries, debounce events, lazy load.

**Roman Urdu mein:** *Dev ke liye pac pcf push, ALM ke liye solution project. Control na dikhe to version, publish, cache aur manifest types check karein.*

**Code Example (Shell):**

```
pac pcf init --namespace Contoso --name CreditGauge --template field --framework react
npm install
npm start watch
pac solution init --publisher-name Contoso --publisher-prefix con
pac solution add-reference --path ..\CreditGauge
dotnet build --configuration Release
```

**Real-World Scenario:** A control's 2 MB bundle slowed forms; using platform React and removing an unused chart library cut it to 90 KB.

**Best Practices:**

- Small bundles
- Version every release
- Deploy through solutions only

**Follow-up Questions:**

- How do you debug a PCF control in Production?
- What does npm start watch do?

## Scenario: Build a PCF address autocomplete control for the account form.
Level: Scenario

**Simple Answer:** A field control bound to address line 1 with input properties for related columns. It calls an address API through a secured backend (Custom API or API Management) as the user types, with debounce and minimum characters, shows suggestions in a Fluent dropdown, and on selection fills street, city, postcode and country through outputs or the form context. Keys never sit in the bundle.

**Roman Urdu mein:** *User type kare to backend ke zariye address API se suggestions aati hain aur select karne par baaqi fields bhar jati hain. API key kabhi bhi control ke code mein nahi.*

**Practical Implementation:** Accessibility (keyboard navigation, screen reader labels), offline fallback to plain text entry and unit tests for the debounce logic are part of done.

**Real-World Scenario:** Address errors on new accounts dropped sharply, and delivery failures from bad addresses fell in the next quarter.

**Best Practices:**

- Secrets on the server side
- Debounce API calls
- Graceful fallback

**Follow-up Questions:**

- Why not call the address API directly from the browser?
- How do you update other fields from a field control?
