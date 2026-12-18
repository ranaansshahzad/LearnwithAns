# ALM, DevOps & Deployment

<!--
  HOW TO ADD A QUESTION (same format in every file in this folder)

  ## Your question goes here?
  Level: Basic            <- Basic | Intermediate | Advanced | Scenario

  Your answer in normal Markdown: paragraphs, - bullets, 1. numbered lists,
  **bold**, *italic*, `code`, tables, images and code blocks between ``` lines.
  Questions are shown in level order: Basic, Intermediate, Advanced, Scenario.
-->

## Managed vs unmanaged solutions, layering, and upgrade vs update vs patch?
Level: Basic

**Simple Answer:** Unmanaged solutions are for development; deleting one leaves components behind. Managed solutions go to Test, UAT and Production; they are locked and uninstalling removes components and data. Layers stack, and unmanaged changes sit on top as the active layer, hiding later managed updates. Upgrade (default) applies the new version and removes deleted components; Update doesn't remove them; patches are discouraged in favor of versioned updates.

**In simple words:** Use unmanaged solutions in Dev and managed solutions everywhere else. Never make unmanaged changes in Production, because they become a top layer that hides future updates.
**Practical Implementation:** Solution Layers view is my first stop when a deployed change doesn't appear; "Remove active customizations" clears an unmanaged layer after checking impact.

**Real-World Scenario:** A form change "didn't deploy" for weeks; an unmanaged layer in Production was hiding it. Removing the layer fixed it instantly.

**Best Practices:**

- Managed only outside Dev
- Small, segmented solutions
- No direct Production edits

**Follow-up Questions:**

- What is a holding solution?
- Why avoid patches?

## Why do the publisher and prefix matter?
Level: Basic

Every solution has a **publisher**, and the publisher's **prefix** (for example `ti_` or `new_`) is added to the name of every new component, such as `ti_projectcode`.

- It shows who owns a component and avoids naming conflicts between vendors.
- A managed solution can only be upgraded by a solution with the same name from the **same publisher**.
- Don't build in the Default solution — create your own publisher at the start of a project.

## Describe your CI/CD architecture with build and release pipelines.
Level: Intermediate

**Simple Answer:** Git is the source of truth. The export pipeline exports the solution from Dev (unmanaged and managed), unpacks it and commits to a branch for pull request review. The build pipeline compiles plugins and PCF, runs unit tests, Solution Checker and SonarQube, and packs a versioned managed artifact. The release pipeline deploys that same artifact through Test, UAT and Production with deployment settings and approvals, then publishes, activates flows and imports configuration data.

**In simple words:** Git is the real source of truth. The build happens once, and that same tested artifact moves to Test, UAT and Production, with settings and approvals at every stage.
![Diagram](assets/img/qa/c0427731c756.png)

*Figure 4: CI/CD flow from Dev to Production*

**Code Example (YAML):**

```yaml
stages:
- stage: Build
  jobs:
  - job: Build
    steps:
    - task: PowerPlatformToolInstaller@2
    - script: dotnet build src/Plugins/Plugins.csproj -c Release
    - task: PowerPlatformPackSolution@2
      inputs: { SolutionSourceFolder: 'solutions/Contoso', SolutionOutputFile: '$(Build.ArtifactStagingDirectory)/Contoso_managed.zip', SolutionType: 'Managed' }
    - task: PowerPlatformChecker@2
      inputs: { authenticationType: 'PowerPlatformSPN', PowerPlatformSPN: 'pp-dev', FilesToAnalyze: '$(Build.ArtifactStagingDirectory)/*.zip', RuleSet: '0ad12346-e108-40b8-a956-9a8f95ea18c9' }
    - publish: $(Build.ArtifactStagingDirectory)
      artifact: drop
- stage: UAT
  dependsOn: Build
  jobs:
  - deployment: DeployUAT
    environment: crm-uat        # approvals configured on the environment
    strategy:
      runOnce:
        deploy:
          steps:
          - task: PowerPlatformImportSolution@2
            inputs: { authenticationType: 'PowerPlatformSPN', PowerPlatformSPN: 'pp-uat', SolutionInputFile: '$(Pipeline.Workspace)/drop/Contoso_managed.zip', UseDeploymentSettingsFile: true, DeploymentSettingsFile: 'settings/uat.json', AsyncOperation: true }
```

**Real-World Scenario:** Manual exports caused "works in UAT, missing in Production" every release; one artifact through all stages ended it.

**Best Practices:**

- Build once, deploy many
- Service principal connections
- Approvals before Production

**Follow-up Questions:**

- Where do you store the Solution Checker ruleset ID?
- How do you version solutions automatically?

## Which Power Platform Build Tools tasks and pac CLI commands do you use?
Level: Intermediate

**Simple Answer:** Tasks: Tool Installer, WhoAmI, Export, Unpack, Pack, Set Solution Version, Checker, Import, Publish Customizations, Deploy Package, and environment tasks (create, backup, copy, reset). Build Tools v2 runs on the Power Platform CLI. With pac: auth, solution export/import/unpack/pack/create-settings/check, pcf, plugin init, modelbuilder build and data export/import. GitHub Actions and in-product pipelines are alternatives.

**In simple words:** Build Tools and the pac CLI automate export, unpack, pack, check and import. Smaller teams can also use the in-product pipelines.
**Code Example (Shell):**

```
pac auth create --name dev --environment https://contoso-dev.crm.dynamics.com --applicationId <app-id> --clientSecret <from-pipeline-secret> --tenant <tenant-id>
pac solution export --name Contoso --path out/Contoso.zip --managed false
pac solution unpack --zipfile out/Contoso.zip --folder solutions/Contoso --packagetype Both
pac solution check --path out/Contoso.zip --outputDirectory checker
pac solution create-settings --solution-zip out/Contoso_managed.zip --settings-file settings/template.json
```

**Real-World Scenario:** A reviewer could not see what changed in a zip file; unpacking to source made every change visible in the pull request.

**Best Practices:**

- Unpack to source
- Pin task major versions
- Keep secrets in pipeline variables or Key Vault

**Follow-up Questions:**

- What does packagetype Both mean?
- When would you use Package Deployer?

## How do environment variables, connection references and deployment settings work?
Level: Intermediate

**Simple Answer:** Environment variables hold settings (text, number, JSON, data source, Key Vault secret): the definition travels with the solution and each environment has its own value. Connection references let flows use per-environment connections. A deployment settings file (pac solution create-settings) sets both during automated import, so flows arrive connected and turned on.

**In simple words:** An environment variable holds a different value for each environment, and a connection reference gives a flow its own connection in each environment. A deployment settings file sets both during import.
**Code Example (JSON):**

```json
{
  "EnvironmentVariables": [
    { "SchemaName": "con_ErpBaseUrl", "Value": "https://erp-uat.contoso.com/api" },
    { "SchemaName": "con_ErpApiKey", "Value": "/subscriptions/.../vaults/kv-crm-uat/secrets/erp-api-key" }
  ],
  "ConnectionReferences": [
    { "LogicalName": "con_sharedcommondataserviceforapps_8a1f2", "ConnectionId": "4c2f...e7", "ConnectorId": "/providers/Microsoft.PowerApps/apis/shared_commondataserviceforapps" }
  ]
}
```

**Real-World Scenario:** Production flows pointed to a UAT URL because a current value was exported with the solution; removing current values from the solution fixed it.

**Best Practices:**

- Remove current values before exporting managed solutions
- One settings file per environment
- Service account connections

**Follow-up Questions:**

- How do plugins read environment variables?
- What happens if a connection reference has no connection?

## What Git branching strategy, pull request and code review process do you use?
Level: Intermediate

**Simple Answer:** Main matches Production, develop is integration, feature branches per user story (feature/1234-quote-validation), release branches for UAT and hotfix branches from main. Every merge goes through a pull request with build validation, SonarQube gate and at least one reviewer using a checklist. The Dataverse challenge is that solutions live in environments, so ideally each developer has their own Dev environment and Git stays the truth.

**In simple words:** Main mirrors production, develop is for integration, and every story gets its own feature branch. Every merge goes through a pull request with a review and a build check.
**Practical Implementation:** Review checklist: plugin stage and filtering attributes, no hard-coded values, tracing, tests, solution contains only intended components.

**Real-World Scenario:** Five developers sharing one Dev environment overwrote each other's form changes; developer environments plus smaller solutions solved it.

**Best Practices:**

- Short-lived branches
- Required reviewers and build checks
- Small solutions to reduce XML conflicts

**Follow-up Questions:**

- How do you merge conflicting solution XML?
- Trunk-based or Git Flow: which and why?

## What does Solution Checker do?
Level: Intermediate

Solution Checker runs **static analysis** on a solution — plugins, JavaScript web resources, flows and more — against Microsoft's best-practice rules for performance, stability, upgrade readiness and security.

- Run it from the solution in Power Apps, from pipelines with `pac solution check`, or enforce it with Managed Environments.
- Fix critical and high issues before deploying, such as synchronous requests in JavaScript or plugins that retrieve all columns.

## How do you deploy plugin assemblies and environment-specific configuration?
Level: Advanced

**Simple Answer:** Plugin assemblies or packages and their steps are part of the solution, built by the pipeline and versioned; never registered by hand in Test or Production. Environment-specific values come from environment variables and deployment settings, Key Vault for secrets, and per-environment application users. Secure configuration, if still used, is set by a post-deployment script.

**In simple words:** Plugin assemblies and steps move through the solution; we don't register them by hand. Values for each environment come from environment variables and Key Vault.
**Practical Implementation:** The pipeline sets assembly version from the build number, so the deployed version maps to a commit.

**Real-World Scenario:** A plugin hot-fixed directly in Production was overwritten by the next release; since then every fix goes through the pipeline.

**Best Practices:**

- Assembly version equals build number
- No manual registration outside Dev
- Post-deploy smoke tests

**Follow-up Questions:**

- How do you deploy a new step image?
- What happens to steps when an assembly is removed from a solution?

## How do you manage pipeline approvals, automated deployment and production release management?
Level: Advanced

**Simple Answer:** Azure DevOps environments carry approvals and checks (release manager, change ticket, business hours). Releases follow a calendar with a change advisory review, release notes generated from work items, a pre-release backup, a smoke test list and a communication plan. Automated steps handle import, publish, flow activation and configuration data.

**In simple words:** Before a production release: approvals, a change ticket, a backup and smoke tests. Release notes and a communication plan should also be ready.
**Practical Implementation:** Production releases run in agreed windows; a release checklist covers backup, deployment, flows on, smoke tests, monitoring for 24 hours.

**Real-World Scenario:** A Friday-evening release broke integrations over a weekend; moving releases to Tuesday mornings with on-call cover reduced incidents.

**Best Practices:**

- Release windows with support cover
- Automated smoke tests
- Clear go/no-go

**Follow-up Questions:**

- What is in your release checklist?
- How do you communicate releases to users?

## What are common deployment issues: dependencies, missing components and import failures?
Level: Advanced

**Simple Answer:** Missing dependencies (a referenced column or table not in the target): add the component or deploy the base solution first. "Already exists as unmanaged" conflicts: clean the target. Flows off after import: unmapped connection references or unlicensed owners. Plugin steps disabled or environment variables without values. Large imports timing out: use async import. Always read the import log for the exact failing component.

**In simple words:** If a dependency is missing, add the component or deploy the base solution first. If flows are turned off, check the connection references. Always read the import log.
**Practical Implementation:** A pre-deployment validation step compares required dependencies against the target before importing.

**Real-World Scenario:** An import failed on a missing global choice used by a new column; adding the choice to the solution fixed it.

**Best Practices:**

- Check dependencies before export
- Async import for big solutions
- Keep import logs as artifacts

**Follow-up Questions:**

- How do you find which component is missing?
- What causes "solution already exists" errors?

## What rollback strategies do you use for Dynamics 365 releases?
Level: Advanced

**Simple Answer:** Managed solutions cannot simply "undo" data changes, so rollback is planned: an on-demand backup before release; keeping the previous managed artifact to re-import (upgrade to a higher version containing the old code if needed); feature flags in environment variables to switch new logic off; and fix-forward for small issues. Data migrations in releases need their own reversal scripts.

**In simple words:** Before a release: take a backup, keep the previous artifact safe, and use feature flags so new logic can be switched off. For small issues, fix forward.
**Practical Implementation:** Every release plan states the rollback trigger, the method and who decides.

**Real-World Scenario:** A new pricing plugin produced wrong totals; switching its feature flag off restored old behavior in minutes while the fix went through the pipeline.

**Best Practices:**

- Feature flags for risky logic
- Backup before release
- Decide rollback criteria in advance

**Follow-up Questions:**

- Can you downgrade a managed solution?
- When is restore from backup the right choice?

## How do you move configuration and reference data between environments?
Level: Advanced

Customizations move in solutions, but data like product catalogs, price lists, settings tables or teams does not. For that, I use the Configuration Migration tool or the pac data commands, with a schema file listing the tables and columns.

The big advantage is that it keeps the same GUIDs across environments, so lookups, flows and code that reference those records keep working.

For a full release, Package Deployer bundles solutions and configuration data, so one package sets up a whole environment. I avoid creating configuration records by hand in each environment, because different GUIDs per environment always cause bugs later.

## How do you manage version control and deployment of canvas apps in an enterprise?
Level: Advanced

- Always build canvas apps **inside solutions**, so they move with connection references and environment variables.
- Put the solution in **source control**: export and unpack it with `pac solution export` / `pac solution unpack` (canvas apps are unpacked into readable source), or use Power Platform's built-in Git integration where available.
- Deploy with **pipelines** (Power Platform Pipelines, Azure DevOps or GitHub Actions) from Dev → Test → Production as managed solutions.
- Use **component libraries** for shared UI and keep app versions documented; restore an earlier version from app details if a release goes wrong.

## Scenario: After a release, users say a new field is missing on the form and a flow isn't running. What do you check?
Level: Scenario

For the field, I first check the user is on the right form, since form order or role assignment may show them a different one. Then I check the form's solution layers, because an unmanaged layer in production could hide the managed change. I also check field security, any JavaScript that hides fields, and whether customizations were published.

For the flow, I check that it's turned on, its connection references are connected in production, and the owner or service account has a valid license and permissions. Then I check the run history to see whether it triggers at all.

After fixing it, I update the pipeline, for example adding a step that turns on flows and validates connection references, so the next release doesn't repeat it.
