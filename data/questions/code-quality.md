# SonarQube & Code Quality

<!--
  HOW TO ADD A QUESTION (same format in every file in this folder)

  ## Your question goes here?
  Level: Basic            <- Basic | Intermediate | Advanced | Scenario

  Your answer in normal Markdown: paragraphs, - bullets, 1. numbered lists,
  **bold**, *italic*, `code`, tables, images and code blocks between ``` lines.
  Questions are shown in level order: Basic, Intermediate, Advanced, Scenario.
-->

## What is SonarQube, how does it differ from SonarCloud, and why use it for plugins?
Level: Basic

**Simple Answer:** SonarQube is static code analysis: it scans code without running it and reports bugs, vulnerabilities, code smells, duplication, complexity and coverage per branch. SonarQube Server is self-managed; SonarQube Cloud (formerly SonarCloud) is Sonar's SaaS; the free Community Build analyzes only the main branch. Plugins run inside every save, so a null reference or hard-coded secret becomes a production incident.

**Roman Urdu mein:** *SonarQube code ko chalaye baghair uski quality check karta hai. Server khud host hota hai, Cloud SaaS hai. Plugin har save par chalta hai, is liye uski quality bohat zaroori hai.*

**Practical Implementation:** SonarQube runs on every pull request and on main; Power Platform Solution Checker adds Dataverse-specific rules that generic C# analysis doesn't know.

**Real-World Scenario:** Sonar caught a static field storing request data in a plugin, the exact thread-safety bug that had caused a production incident months earlier.

**Best Practices:**

- Analyze every PR
- Combine with Solution Checker
- Exclude generated code

**Follow-up Questions:**

- Which edition supports pull request analysis?
- Why does data residency affect the choice?

## What are code smells, bugs, vulnerabilities and security hotspots?
Level: Intermediate

**Simple Answer:** Bugs are likely runtime errors (null dereference, undisposed resources). Vulnerabilities are exploitable code (hard-coded credentials, disabled certificate validation, weak crypto). Code smells are maintainability problems (long methods, deep nesting, magic strings, unused code). Security hotspots are sensitive code a person must review, like HTTP calls or regular expressions. Newer versions group findings by security, reliability and maintainability.

**Roman Urdu mein:** *Bug galat chalne wala code, vulnerability hackable code, code smell ganda ya mushkil code, aur hotspot wo code jisko insaan ko review karna hai.*

**Code Example (C#):**

```csharp
// Vulnerability: disabling certificate validation (never do this)
handler.ServerCertificateCustomValidationCallback = (msg, cert, chain, errors) => true;
// Vulnerability: hard-coded secret
private const string ApiKey = "sk_live_123...";   // use environment variables or Key Vault
```

**Real-World Scenario:** A developer disabled SSL validation to reach a test API and almost shipped it; Sonar blocked the merge.

**Best Practices:**

- Fix bugs and vulnerabilities before merge
- Review hotspots, don't ignore them
- Treat smells as debt with a plan

**Follow-up Questions:**

- What is taint analysis?
- How do you mark a false positive?

## How does SonarQube detect duplication, and what are cyclomatic and cognitive complexity?
Level: Intermediate

**Simple Answer:** Duplication compares token sequences across files and reports duplicated blocks and percentages. Cyclomatic complexity counts independent paths (roughly one plus decision points) and tells you how many tests a method needs. Cognitive complexity measures how hard code is to understand, adding points for breaks in flow and extra for nesting; Sonar flags C# methods above 15 by default. Guard clauses usually fix it.

**Roman Urdu mein:** *Duplication copy-paste code pakarta hai. Cyclomatic complexity batati hai kitne tests chahiye, aur cognitive complexity batati hai code samajhna kitna mushkil hai. Nested if ki jagah early return.*

**Code Example (C#):**

```csharp
// Before: nested
if (ctx.InputParameters.Contains("Target")) { if (ctx.InputParameters["Target"] is Entity t) { if (t.Contains("creditlimit")) { /* logic */ } } }
// After: guard clauses
if (!ctx.InputParameters.TryGetValue("Target", out var v) || !(v is Entity t)) return;
if (!t.Contains("creditlimit")) return;
/* logic */
```

**Real-World Scenario:** Copied boilerplate in 25 plugins showed 18 % duplication; a PluginBase class brought it under 3 %.

**Best Practices:**

- Short methods with guard clauses
- Shared helpers instead of copies
- Watch complexity trends per sprint

**Follow-up Questions:**

- What is the difference between cyclomatic and cognitive complexity?
- How do you reduce complexity in a switch-heavy method?

## What is a Quality Gate, and how do you handle a failure before deployment?
Level: Intermediate

**Simple Answer:** A quality gate is the pass/fail rule set, usually on new code ("Clean as You Code"). A gate like Sonar way checks no new issues, all new hotspots reviewed, at least 80 % coverage and at most 3 % duplication on new code. When it fails, read which condition failed: fix real bugs and vulnerabilities, review hotspots, add tests for low coverage, and mark false positives with written justification approved by the tech lead.

**Roman Urdu mein:** *Quality gate batata hai code merge ho sakta hai ya nahi. Fail ho to wajah dekhein aur theek karein; gate ko chupke se dheela karna sab se ghalat kaam hai.*

**Practical Implementation:** True emergencies follow an agreed exception process: tech lead approval, issues logged as debt with a due date.

**Real-World Scenario:** A hotfix failed the gate on coverage; two FakeXrmEasy tests took 20 minutes and the release went out on time.

**Best Practices:**

- Never lower the gate silently
- Custom gates for legacy projects
- Track exceptions as debt

**Follow-up Questions:**

- What is the new code period?
- Who can change a quality gate?

## How do you configure SonarQube in an Azure DevOps pipeline?
Level: Advanced

**Simple Answer:** Install the SonarQube Server or SonarQube Cloud extension, create a service connection, then add Prepare Analysis before build, Run Code Analysis after build and tests, and Publish Quality Gate Result. Set sonar.qualitygate.wait=true to fail the build on a red gate, run it as PR build validation, and require the gate status before merge.

**Roman Urdu mein:** *Prepare task build se pehle, Analyze build aur tests ke baad, aur Publish result. Quality gate red ho to build fail aur PR merge nahi hota.*

**Code Example (YAML):**

```yaml
steps:
- task: SonarQubePrepare@7          # use the current major version of the extension tasks
  inputs:
    SonarQube: 'sonarqube-connection'
    scannerMode: 'dotnet'           # 'MSBuild' in older task versions
    projectKey: 'crm-plugins'
    extraProperties: |
      sonar.qualitygate.wait=true
      sonar.cs.opencover.reportsPaths=**/coverage.opencover.xml
      sonar.exclusions=**/EarlyBound/**
- script: dotnet build Plugins.sln -c Release
- script: dotnet test Plugins.Tests/Plugins.Tests.csproj /p:CollectCoverage=true /p:CoverletOutputFormat=opencover
- task: SonarQubeAnalyze@7
- task: SonarQubePublish@7
```

**Real-World Scenario:** Gate failures used to appear only on dashboards nobody read; making the gate a required PR check changed team behavior within two sprints.

**Best Practices:**

- Gate as required PR status
- Coverage from real unit tests
- Exclude generated code

**Follow-up Questions:**

- How do you analyze .NET Framework plugin projects?
- How do you show issues on the pull request?

## How do you apply clean coding standards and SOLID in plugin code?
Level: Advanced

**Simple Answer:** Small plugins with one responsibility, a PluginBase for plumbing, business logic in testable service classes behind interfaces, guard clauses, constants or early-bound names, no hard-coded GUIDs, URLs or secrets, targeted columns, filtering attributes, useful tracing and clear exceptions. Quality is layered: SonarQube for IDE while typing, PR checklist, Sonar and unit tests in the build, Solution Checker for Dataverse rules.

**Roman Urdu mein:** *Plugin chhota, aik kaam, logic alag class mein, aur hard-coded values nahi. Quality har layer par check hoti hai: IDE, PR review, build aur Solution Checker.*

**Practical Implementation:** Our definition of done includes: tests for new logic, gate passed, Solution Checker clean, trace messages meaningful.

**Real-World Scenario:** A team's average plugin went from 400 lines to 80 after adopting PluginBase and service classes; production defects dropped noticeably.

**Best Practices:**

- Definition of done includes quality
- Code review checklist
- Refactor in small steps

**Follow-up Questions:**

- Which SOLID principle is most violated in plugins?
- How do you test logic that calls IOrganizationService?
