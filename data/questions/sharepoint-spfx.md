# SharePoint & SPFx

<!--
  HOW TO ADD A QUESTION (same format in every file in this folder)

  ## Your question goes here?
  Level: Basic            <- Basic | Intermediate | Advanced | Scenario

  Your answer in normal Markdown: paragraphs, - bullets, 1. numbered lists,
  **bold**, *italic*, `code`, tables, images and code blocks between ``` lines.
  Questions are shown in level order: Basic, Intermediate, Advanced, Scenario.
-->

## How does SharePoint document management work with Dynamics 365?
Level: Basic

**Simple Answer:** Server-based SharePoint integration stores files in SharePoint and shows them on the record's Documents tab. Document management is enabled per table; SharePoint Site and Document Location records link CRM records to folders. By default each table gets a library and each record a folder named with the record name and ID, with an option to build folders around Account or Contact.

**In simple words:** Files live in SharePoint and appear on the CRM record's Documents tab. A Document Location record links the CRM record to the SharePoint folder.
**Practical Implementation:** Files don't use Dataverse storage, and users get versioning, co-authoring and search from SharePoint.

**Real-World Scenario:** A legal firm moved 400 GB of attachments from notes to SharePoint, cutting storage costs and enabling co-authoring.

**Best Practices:**

- Enable only needed tables
- Agree folder structure early
- Plan for large libraries (views, indexing)

**Follow-up Questions:**

- What is the Account-centric folder structure?
- Can you use OneDrive as well?

## What is SharePoint Framework (SPFx)?
Level: Basic

SPFx is Microsoft's development model for **client-side web parts and extensions** in SharePoint Online, Microsoft Teams and Viva Connections.

- Built with **TypeScript**, usually with **React**, using Node.js tooling.
- Packaged as an `.sppkg` file and deployed through the **App Catalog**.
- Runs in the user's context, so it respects SharePoint permissions; call SharePoint REST or Microsoft Graph with the built-in HTTP clients.

## How do you create folders automatically and associate them with CRM records?
Level: Intermediate

**Simple Answer:** By default the folder appears when a user first opens Documents. For automatic creation, a flow or Function creates the SharePoint folder, then creates a sharepointdocumentlocation record whose relativeurl is the folder name, parent is the library's location, and regarding is the CRM record. Without that record, Dynamics creates a second folder.

**In simple words:** To create the folder as soon as a record is created, a flow first creates the SharePoint folder and then the Document Location record. If the location record isn't created, the CRM creates a different folder.
**Code Example (HTTP):**

```http
POST [org]/api/data/v9.2/sharepointdocumentlocations
{
  "name": "Documents on Contoso Opp",
  "relativeurl": "Contoso Opp_5F0C7C3E1B2A4C3D9E8F123456789ABC",
  "parentsiteorlocation_sharepointdocumentlocation@odata.bind": "/sharepointdocumentlocations(<library-location-id>)",
  "regardingobjectid_opportunity@odata.bind": "/opportunities(5f0c7c3e-1b2a-4c3d-9e8f-123456789abc)"
}
```

**Real-World Scenario:** An e-signature system needed to drop signed contracts into the opportunity folder before any user opened it; automatic creation solved it.

**Best Practices:**

- Clean special characters from folder names
- Create the location record every time
- Handle renames carefully

**Follow-up Questions:**

- What happens if a user renames the folder in SharePoint?
- How do you migrate existing attachments into folders?

## How do security and permissions work between Dynamics 365 and SharePoint?
Level: Intermediate

**Simple Answer:** Security is not synchronized. CRM roles decide who sees the record and Documents tab; SharePoint permissions decide who sees files. Users without SharePoint access get errors. Typical setup grants CRM users site access through a group; sensitive folders get broken inheritance managed manually, by a flow, or by a third-party permission sync tool. People can browse SharePoint directly, so SharePoint permissions are the real protection.

**In simple words:** CRM security and SharePoint security are separate. Files are really protected by SharePoint permissions, because people can also open SharePoint directly.
**Practical Implementation:** For HR and legal, separate sites or libraries with their own groups are simpler than per-folder permissions.

**Real-World Scenario:** A user could open HR documents directly in SharePoint though CRM hid the record; a separate HR site with its own group fixed the gap.

**Best Practices:**

- Design SharePoint security explicitly
- Avoid per-folder permissions at scale
- Audit access regularly

**Follow-up Questions:**

- How would you sync CRM access to SharePoint automatically?
- What limits apply to unique permissions?

## SharePoint list or Dataverse — which would you choose as a data source?
Level: Intermediate

- **SharePoint lists** — included with Microsoft 365, great for simple lists and document-centric apps. Downsides: a weaker relational model, delegation limits, the list view threshold and harder row-level security.
- **Dataverse** — relational data, business rules, plugins, rich security (roles, business units, column security), auditing and proper ALM. Needs premium licences.

Choose SharePoint for simple team apps and documents; choose Dataverse for business-critical, relational or sensitive data.

## How do SharePoint permissions and inheritance work?
Level: Intermediate

- Permissions flow down: **site → list or library → folder → item**.
- Use **SharePoint groups** (Owners, Members, Visitors) with permission levels such as Full Control, Edit, Contribute and Read.
- **Breaking inheritance** gives a list, folder or item its own permissions — useful, but hard to maintain when overused.

Best practice: plan permissions at site and library level, give access to groups rather than individuals, and keep unique permissions to a minimum.

## How do you plan a SharePoint tenant-to-tenant migration?
Level: Advanced

1. **Inventory** sites, libraries, lists, permissions, workflows and customizations.
2. **Map users and groups** from the source tenant to the target tenant.
3. Choose a migration tool, for example **ShareGate**.
4. Run a **pilot**, then incremental passes to keep the cut-over window short.
5. Rebuild what doesn't migrate cleanly (classic workflows → Power Automate, old customizations → SPFx).
6. Validate content, metadata, versions and permissions, and communicate the cut-over plan to users.

## Scenario: Describe a SharePoint integration architecture and how you troubleshoot the Documents tab.
Level: Scenario

**Simple Answer:** Architecture: server-based integration, one site per business area, libraries per table, automatic folder creation by flow, permissions through groups, and sensitive content in separate sites. Troubleshooting: all users or some? Some means SharePoint permissions or licensing; all means document management settings, site URL or integration health. Then check the record's document location for renamed or moved folders, special characters and browser cookie issues.

**In simple words:** First check whether the problem affects all users or only some. If only some, check permissions; if everyone, check the settings. Then check the document location path.
**Architecture Breakdown:**

- **Components:** Dataverse, SharePoint sites and libraries, Power Automate for folders
- **Data flow:** record created, folder created, location linked
- **Authentication:** server-based integration, users' own SharePoint access
- **Error handling:** flow retries and alerts on folder creation failures
- **Security:** group-based site permissions, separate sensitive sites
- **Monitoring:** failed folder creation log, periodic location checks

**Real-World Scenario:** Users saw empty Documents tabs after a SharePoint migration; bulk-updating document location URLs restored every folder.

**Best Practices:**

- Keep a location-repair script ready
- Document naming rules
- Test after SharePoint changes

**Follow-up Questions:**

- How do you bulk-fix document locations?
- What changes if the site moves?
