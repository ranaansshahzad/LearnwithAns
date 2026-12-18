If you build with Power Apps, Power Automate or Dataverse in a developer environment, check this before 15 December.

## Timeline

| Date | What happens |
|---|---|
| **15 Nov 2026** | Already in effect: no new unmanaged developer environments can be created, and signing up for the Developer Plan no longer creates one. |
| **15 Dec 2026** | Existing unmanaged developer environments start being suspended. |
| **15 Jan 2027** | Deletion of suspended environments begins. |

## What this means

- The Power Apps Developer Plan still exists, but it no longer comes with a free unmanaged environment.
- Developer environments that are Managed Environments are not affected.
- Each user can now create only one managed developer environment.
- Managed Environments use rights are not included in the Developer Plan, so a premium licence is needed to run apps and flows there.

## What to do before 15 December

1. Identify which of your developer environments are managed and which are unmanaged.
2. Add any apps or flows built outside a solution to a solution, then export your solutions.
3. Back up your Dataverse data separately. A solution export carries your apps, flows and table definitions, not your records.
4. Pick your path:
   - Enable Managed Environments, if your licensing allows (check with your admin).
   - Import your solutions into another environment, such as a sandbox.
   - Only testing premium features? A standard trial environment is still available.

> 💡 Treat 15 December as the real deadline, not 15 January. Microsoft's guidance is to act before suspension starts.

💬 Have you checked your developer environments yet?
