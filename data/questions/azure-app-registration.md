# Azure App Registration

<!--
  HOW TO ADD A QUESTION (same format in every file in this folder)

  ## Your question goes here?
  Level: Basic            <- Basic | Intermediate | Advanced | Scenario

  Your answer in normal Markdown: paragraphs, - bullets, 1. numbered lists,
  **bold**, *italic*, `code`, tables, images and code blocks between ``` lines.
  Questions are shown in level order: Basic, Intermediate, Advanced, Scenario.
-->

## What is an App Registration, and how is it different from an Enterprise Application?
Level: Basic

**Simple Answer:** An app registration gives an application its identity in Microsoft Entra ID: client ID, credentials, redirect URIs and requested permissions. It is the global application object in the home tenant. The enterprise application is its service principal, the local instance in a tenant that signs in and holds permissions; consent, assignment, Conditional Access and sign-in logs live there.

**Roman Urdu mein:** *App registration app ki pehchan hai, aur enterprise application us ka tenant mein asal instance jo sign in karta hai. Dono ke object IDs alag hotay hain lekin client ID same.*

**Practical Implementation:** Credentials and permissions are configured on the registration; who can use it and its policies are managed on the enterprise application.

**Real-World Scenario:** A script failed because it used the app object ID where the service principal object ID was needed; knowing the difference fixed it in minutes.

**Best Practices:**

- Name apps by integration and environment
- Assign owners
- Remove unused apps

**Follow-up Questions:**

- What happens in another tenant when a multi-tenant app is consented?
- Where do you see service principal sign-ins?

## What are Client ID, Tenant ID and Client Secret, and is a certificate more secure?
Level: Intermediate

**Simple Answer:** Client ID is the app's public identifier, tenant ID identifies the Entra directory and appears in the token URL, and the client secret is a password-like string. With certificates, the app signs an assertion with its private key and Entra verifies it with the public key, so no secret travels. Certificates are more secure (private key can be non-exportable in Key Vault); managed identities and workload identity federation are better still because nothing is stored.

**Roman Urdu mein:** *Client ID aur tenant ID secret nahi hain, client secret password jaisa hai. Certificate zyada secure hai kyun ke private key bahar nahi jati. Sab se behtar managed identity jisme koi credential store hi nahi hota.*

**Practical Implementation:** Secrets and certificates live in Key Vault; apps read them at runtime. Pipelines use workload identity federation where supported.

**Real-World Scenario:** A client secret was found in a Git repository; we rotated it, moved to a certificate in Key Vault and added secret scanning to the pipeline.

**Best Practices:**

- Never commit secrets
- Prefer certificates or managed identity
- Short secret lifetimes

**Follow-up Questions:**

- How long can a client secret be valid?
- What is workload identity federation?

## What is an Application User, and how do API permissions and admin consent apply to Dataverse?
Level: Intermediate

**Simple Answer:** An application user is a Dataverse user tied to an app's client ID: no license, no interactive sign-in, security roles like any user. Create it in the Power Platform admin center under the environment's Application users. Dataverse exposes only a delegated permission (user\_impersonation), so client credentials integrations need no API permission for Dataverse; access comes from the application user's roles. Other APIs (Business Central, Graph) need application permissions with admin consent.

**Roman Urdu mein:** *Application user Dataverse mein app ka user hai jisko role milta hai. Dataverse ke liye client credentials mein API permission ki zaroorat nahi, access role se milta hai. Graph ya BC ke liye admin consent chahiye.*

**Practical Implementation:** One application user per integration per environment, each with a custom least-privilege role and the right business unit.

**Real-World Scenario:** An integration had System Administrator "to be safe"; a custom role with five table privileges replaced it after a security review.

**Best Practices:**

- Custom roles only
- Separate app users per integration
- Review roles quarterly

**Follow-up Questions:**

- What is Sites.Selected in Graph?
- Why can't an application user sign in interactively?

## How does the OAuth 2.0 client credentials flow work in code?
Level: Intermediate

**Simple Answer:** The app posts its client ID and secret (or certificate assertion) to the Entra token endpoint with the target scope (for Dataverse, the environment URL plus /.default) and receives a short-lived access token, with no refresh token. It calls the API with Authorization: Bearer. Libraries like MSAL and ServiceClient cache and renew tokens.

**Roman Urdu mein:** *App apni ID aur secret de kar token leti hai aur har call mein Bearer token bhejti hai. Is flow mein refresh token nahi hota, naya token le liya jata hai.*

**Code Example (C#):**

```csharp
var app = ConfidentialClientApplicationBuilder.Create(clientId)
    .WithCertificate(certFromKeyVault)
    .WithAuthority($"https://login.microsoftonline.com/{tenantId}")
    .Build();
var token = await app.AcquireTokenForClient(new[] { "https://contoso.crm.dynamics.com/.default" }).ExecuteAsync();
http.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token.AccessToken);
var res = await http.GetAsync("https://contoso.crm.dynamics.com/api/data/v9.2/WhoAmI");
```

**Real-World Scenario:** A console job requested a new token for every call and hit Entra throttling; MSAL's cache fixed it.

**Best Practices:**

- Let MSAL cache tokens
- Use certificates over secrets
- Request only the scopes needed

**Follow-up Questions:**

- What does the .default scope mean?
- How do you troubleshoot an AADSTS error?

## When is an App Registration necessary — and when is it not?
Level: Intermediate

Necessary for any non-interactive caller: Azure Functions, middleware or ERP connectors, Azure DevOps service connections, and custom apps that sign users in — including Entra ID sign-in for Power Pages.

Not needed when a managed identity can do the job, or when a flow uses a standard connector with a user or service-account connection. A managed identity still needs its own application user in Dataverse.

## How do you manage secret expiry, rotation and least privilege?
Level: Advanced

**Simple Answer:** Rotate without downtime: add a new secret, update Key Vault, confirm consumers use it, then delete the old one. Key Vault can auto-renew certificates. Monitor expiry with alerts (for example a scheduled script warning 30 days ahead). Least privilege: one app per integration and environment, custom roles, minimal API permissions, restricted app ownership, Conditional Access for workload identities where licensed, and sign-in log reviews.

**Roman Urdu mein:** *Secret expire hone se pehle naya secret add karo, Key Vault update karo, phir purana hatao. Har integration ki alag app aur kam se kam permissions.*

**Practical Implementation:** An expiry report runs weekly through Microsoft Graph and posts upcoming expiries to the platform team's channel.

**Real-World Scenario:** All integrations failed overnight with AADSTS7000222 (expired secret); a new secret fixed it, and expiry alerts prevented a repeat.

**Best Practices:**

- Expiry alerts at 30 and 7 days
- Runbook for rotation
- Move to managed identity where possible

**Follow-up Questions:**

- What does AADSTS7000215 mean?
- How do you rotate a certificate used by many apps?

## Scenario: Design production-level authentication for five integrations across Dev, UAT and Production.
Level: Scenario

**Simple Answer:** Azure-hosted code uses managed identities registered as application users; external systems use one app registration per integration per environment with certificates in Key Vault; pipelines use workload identity federation; each identity gets a custom least-privilege role. Conditional Access and sign-in monitoring cover service principals; secrets never appear in code, flows or config files.

**Roman Urdu mein:** *Har integration aur environment ki alag identity, Azure mein managed identity, certificates Key Vault mein, aur har identity ko sirf zaroori role.*

**Architecture Breakdown:**

- **Components:** Entra app registrations, managed identities, Key Vault per environment, Dataverse application users
- **Data flow:** identity gets a token, calls Dataverse or the external API
- **Authentication:** managed identity, certificates, workload identity federation for pipelines
- **Error handling:** expiry alerts and rotation runbooks
- **Logging:** Entra sign-in logs, Key Vault access logs
- **Security:** least-privilege roles, no shared identities, separate vaults per environment
- **Deployment:** identities created by scripts or Bicep, roles shipped in solutions

**Real-World Scenario:** A penetration test found no stored secrets and no shared identities, closing a finding that had stayed open for two years.

**Best Practices:**

- One identity, one purpose
- Separate vaults per environment
- Automate creation and review

**Follow-up Questions:**

- How do you give a managed identity access to Dataverse?
- What would you do if a certificate leaked?

## Scenario: a nightly integration fails with "AADSTS7000222 — client secret keys are expired". What do you do?
Level: Scenario

Immediate fix: create a new secret, store it in Key Vault, refresh the consuming service and re-run the failed batch — then delete the expired secret.

Root cause: nobody owned the expiry. I add expiry alerts, record the owner on the App Registration, and plan the move to a certificate or federation so it can't happen the same way again.
