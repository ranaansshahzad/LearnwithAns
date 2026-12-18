# XrmToolBox

<!--
  HOW TO ADD A QUESTION (same format in every file in this folder)

  ## Your question goes here?
  Level: Basic            <- Basic | Intermediate | Advanced | Scenario

  Your answer in normal Markdown: paragraphs, - bullets, 1. numbered lists,
  **bold**, *italic*, `code`, tables, images and code blocks between ``` lines.
  Questions are shown in level order: Basic, Intermediate, Advanced, Scenario.
-->

## What is XrmToolBox, how do you connect it, and how is it different from the Plugin Registration Tool?
Level: Basic

**Simple Answer:** XrmToolBox is a free Windows application hosting hundreds of community tools for Dataverse, installed from its Tool Library. The connection wizard supports interactive OAuth with MFA, connection strings, or an application user with secret or certificate. The Plugin Registration Tool is Microsoft's official tool (pac tool prt) for assemblies, packages, steps, images, endpoints and Custom APIs; XrmToolBox adds productivity around it, including its own registration tool.

**Roman Urdu mein:** *XrmToolBox community tools ka dabba hai jo roz ka kaam tez karta hai. Plugin Registration Tool Microsoft ka official tool hai. Production connection ko laal "PRODUCTION" highlight se mark karna achhi aadat hai.*

**Practical Implementation:** Daily work runs under my own named account so actions are audited; repeatable jobs use a least-privilege application user.

**Real-World Scenario:** A developer ran a bulk update thinking he was in UAT; environment highlighting in red for Production prevented a repeat.

**Best Practices:**

- Highlight Production connections
- Named accounts, not shared ones
- Install only well-known tools

**Follow-up Questions:**

- Is XrmToolBox supported by Microsoft?
- How do you share connections securely in a team?

## What do FetchXML Builder, Metadata Document Generator and Early Bound Generator do?
Level: Intermediate

**Simple Answer:** FetchXML Builder builds and runs queries visually and converts them to QueryExpression C#, Web API URLs or Power Automate List rows parameters; it can also edit view queries and layouts. Metadata Document Generator exports table and column metadata to Excel or Word for data dictionaries and mapping documents. Early Bound Generator creates early-bound classes with filters, choice enums and saved settings; newer versions build on pac modelbuilder.

**Roman Urdu mein:** *FetchXML Builder query banata aur convert karta hai, Metadata Document Generator data dictionary banata hai, aur Early Bound Generator C# classes generate karta hai.*

**Practical Implementation:** Mapping documents for migrations start from a Metadata Document Generator export, so logical names and types are always correct.

**Real-World Scenario:** A migration team spent days typing column names; a metadata export created the mapping template in minutes.

**Best Practices:**

- Save FetchXML Builder queries in the repo for reuse
- Regenerate early-bound classes in the pipeline
- Keep the data dictionary current

**Follow-up Questions:**

- How do you convert FetchXML to OData?
- What settings do you keep for Early Bound Generator?

## What are Solution Components Mover, User Security Manager and dependency checking used for?
Level: Intermediate

**Simple Answer:** Solution Components Mover copies components between solutions in one environment, for splitting big solutions, merging patches or assembling release solutions. User Security Manager assigns roles, teams and business units in bulk or copies one user's roles to another. For dependencies, the maker portal's Show dependencies and XrmToolBox dependency and solution-layer tools help before deleting or splitting, plus a code search for names used in scripts and plugins.

**Roman Urdu mein:** *Components Mover solutions ke beech components le jata hai, User Security Manager bohat se users ko roles deta hai, aur dependency check delete se pehle zaroori hai.*

**Practical Implementation:** Before deleting a column, I check platform dependencies and search JavaScript and plugin code, because string references never show as dependencies.

**Real-World Scenario:** Deleting an "unused" column broke a script that referenced it by name; the code-search step is now in our checklist.

**Best Practices:**

- Double-check targets before bulk security changes
- Search code before deleting metadata
- Keep solutions segmented

**Follow-up Questions:**

- How do you find which solution added a component?
- What is a solution layer?

## How do you use Bulk Data Updater and Data Transporter for bulk updates and migration?
Level: Advanced

**Simple Answer:** Bulk Data Updater takes records from FetchXML or a view and sets fixed or calculated values, touches records, changes status, assigns or deletes, with an option to bypass custom plugins when approved. Data Transporter copies records between environments with the same GUIDs, with filters and create, update or delete options, good for reference data. Both suit small to medium jobs; millions of rows belong in SSIS or Data Factory.

**Roman Urdu mein:** *Bulk Data Updater se hazaron records aik saath update hote hain, aur Data Transporter environments ke beech same GUID ke saath data le jata hai. Lakhon records ke liye SSIS behtar hai.*

**Practical Implementation:** I always export the affected records first so the old values can be restored.

**Real-World Scenario:** A new "Region" value on 40,000 accounts was set in country batches overnight with plugins bypassed and an export taken first.

**Best Practices:**

- Preview counts before running
- Export before changing
- Batch off-hours

**Follow-up Questions:**

- What does "touch" do?
- How do you undo a bulk update?

## Scenario: What precautions do you take when using XrmToolBox in Production?
Level: Scenario

**Simple Answer:** Test the exact operation on a fresh copy first. In Production, preview the record count, export affected records, check what fires (plugins, flows, auditing), run off-hours in batches or bypass logic with approval, use my own named account with only needed roles, keep the Production connection highlighted, record a change ticket, and use only trusted, updated tools because they run with my credentials.

**Roman Urdu mein:** *Production surgery ki tarah: pehle copy par test, phir count check, export, off-hours mein batches, aur change ticket. Har tool meri permissions ke saath chalta hai, is liye sirf bharose ke tools.*

**Practical Implementation:** A 50,000-record update can start 50,000 flow runs; flows that send emails are paused during the run.

**Real-World Scenario:** A bulk status change triggered thousands of customer emails in an earlier project; this checklist was written because of it.

**Best Practices:**

- Sandbox rehearsal
- Export first
- Pause side effects

**Follow-up Questions:**

- How do you prove what changed afterwards?
- Who approves a production bulk update?
