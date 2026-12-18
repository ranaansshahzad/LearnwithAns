# WhatsApp Integration

<!--
  HOW TO ADD A QUESTION (same format in every file in this folder)

  ## Your question goes here?
  Level: Basic            <- Basic | Intermediate | Advanced | Scenario

  Your answer in normal Markdown: paragraphs, - bullets, 1. numbered lists,
  **bold**, *italic*, `code`, tables, images and code blocks between ``` lines.
  Questions are shown in level order: Basic, Intermediate, Advanced, Scenario.
-->

## How do you integrate WhatsApp with Dynamics 365, and what are the WhatsApp Business API and Cloud API?
Level: Basic

**Simple Answer:** The WhatsApp Business Platform lets businesses message customers from their own systems; it is used through Meta's hosted Cloud API (the older self-hosted API has been phased out). If the client has Dynamics 365 Customer Service, its native WhatsApp channel (through Azure Communication Services) gives routing and agent workspace; otherwise a custom integration uses the Cloud API with Functions and stores messages as activities.

**In simple words:** The WhatsApp Business Platform is Meta's API, used through the Cloud API. With Customer Service, use the native WhatsApp channel; otherwise build a custom integration with the Cloud API and Azure Functions.
**Practical Implementation:** Setup needs a Meta Business account, WhatsApp Business account, registered phone number with its phone number ID, a Meta app, and a system user access token stored in Key Vault.

**Real-World Scenario:** A Sales-only client built a custom integration; a support-center client used the native channel with queues and transcripts.

**Best Practices:**

- Native channel first when licensed
- System user tokens, not personal tokens
- Phone numbers in E.164 format

**Follow-up Questions:**

- What is a phone number ID?
- Why use a system user token?

## What are template messages and session messages?
Level: Intermediate

**Simple Answer:** A customer message opens a 24-hour customer service window; inside it, the business can send free-form session messages. To start a conversation or after the window closes, only Meta-approved templates can be sent. Template categories are marketing, utility and authentication, with variables like names or order numbers.

**In simple words:** After a customer sends a message, you can reply freely for 24 hours. After that, or to start a new conversation, you can only use an approved template.
**Practical Implementation:** The CRM send screen checks the last inbound message time: within 24 hours agents type freely, otherwise they pick from a synced list of approved templates.

**Real-World Scenario:** Agents' replies failed with error 131047 after the window closed; the UI now switches to templates automatically.

**Best Practices:**

- Keep an approved template list in Dataverse
- Use utility templates for service updates
- Track template quality

**Follow-up Questions:**

- How are templates approved?
- What happens if a marketing template is used for service?

## How do you send a WhatsApp message from a CRM Contact?
Level: Intermediate

**Simple Answer:** A custom "WhatsApp Message" activity table stores direction, body, template, status and WhatsApp message ID. A "Send WhatsApp" custom page creates the activity as Pending; an event queues it; a Function checks consent and the 24-hour rule, calls the Cloud API, and writes back the message ID and status.

**In simple words:** We turn each WhatsApp message into an activity and show it on the timeline. A Function checks consent and the 24-hour rule, sends the message and saves the returned ID.
**Code Example (JSON):**

```json
POST https://graph.facebook.com/{version}/{phone-number-id}/messages
{
  "messaging_product": "whatsapp",
  "to": "447700900123",
  "type": "template",
  "template": {
    "name": "order_shipped",
    "language": { "code": "en_GB" },
    "components": [{ "type": "body", "parameters": [{ "type": "text", "text": "Sara" }, { "type": "text", "text": "SO-10045" }] }]
  }
}
```

**Real-World Scenario:** Order-shipped templates sent from CRM cut "where is my order" calls by a third.

**Best Practices:**

- Store the WhatsApp message ID for status matching
- Check consent on the server
- Show failures on the activity

**Follow-up Questions:**

- How do you send media?
- How do you prevent sending twice on retry?

## How do you receive incoming messages through webhooks and link them to Contacts and Cases?
Level: Advanced

**Simple Answer:** Meta pushes incoming messages and statuses to an HTTPS webhook. The endpoint first answers Meta's verification GET (verify token and challenge), then validates the X-Hub-Signature-256 signature on every POST with the app secret, queues the payload and returns 200 fast. A processor normalizes the number to E.164, matches contacts, attaches the message to an open case or creates one, and downloads media to SharePoint because media links are temporary.

**In simple words:** Meta sends new messages to the webhook. We verify the signature and put the message in a queue, then find the contact by phone number and link it to the case.
**Code Example (C#):**

```csharp
bool IsValidSignature(string body, string header, string appSecret)
{
    using var hmac = new HMACSHA256(Encoding.UTF8.GetBytes(appSecret));
    var hash = "sha256=" + Convert.ToHexString(hmac.ComputeHash(Encoding.UTF8.GetBytes(body))).ToLowerInvariant();
    return CryptographicOperations.FixedTimeEquals(Encoding.UTF8.GetBytes(hash), Encoding.UTF8.GetBytes(header ?? ""));
}
```

**Real-World Scenario:** Meta retried a slow webhook and created duplicate cases; returning 200 immediately and skipping known message IDs fixed it.

**Best Practices:**

- Validate signatures
- Respond fast, process async
- Idempotent on message ID

**Follow-up Questions:**

- How do you handle an unknown sender?
- How would you route messages to queues?

## How do you track delivery status, handle failures, and manage consent and privacy?
Level: Advanced

**Simple Answer:** Status webhooks (sent, delivered, read, failed) update the activity by message ID. Temporary errors retry with backoff; permanent ones like an invalid number or a closed 24-hour window are marked Failed with the reason. WhatsApp requires opt-in: store consent date, source and purpose; handle STOP immediately; apply GDPR retention and field security.

**In simple words:** Status webhooks tell you whether a message was delivered or read. You can't send messages without an opt-in; update consent immediately when someone sends STOP.
**Practical Implementation:** A dashboard shows failure reasons; a jump usually means a rejected template or a drop in the phone number's quality rating.

**Real-World Scenario:** A marketing push without proper opt-in lowered the number's quality rating; consent checks in the sending Function prevented a repeat.

**Best Practices:**

- Consent checks on every send
- Retention policy for messages
- Alerts on failure-rate spikes

**Follow-up Questions:**

- What is a quality rating?
- How do you handle data subject requests?

## Scenario: Design a scalable WhatsApp integration for a retailer (agent support plus automatic order updates).
Level: Scenario

**Simple Answer:** Agent conversations use the native Customer Service WhatsApp channel when licensed. Automatic order updates use approved utility templates through the Cloud API: order status change, Service Bus, Function (consent, template, send), status webhooks through API Management back to a Function that updates activities. Power Automate handles light business-owned steps like VIP alerts.

**In simple words:** The native channel for agents, the Cloud API with Functions for automatic updates, and Power Automate for small pieces of business logic.
**Architecture Breakdown:**

- **Components:** Dataverse activities, Service Bus, Functions, API Management, Key Vault, Application Insights
- **Data flow:** order event to queue to send Function to Meta; webhooks to API Management to process Function to Dataverse
- **Authentication:** system user token in Key Vault, webhook signature validation
- **Error handling:** retries for transient errors, Failed status for permanent ones
- **Logging:** correlation and message IDs, failure dashboard
- **Performance:** queue absorbs peaks, Functions scale out
- **Security:** consent enforced server-side, minimal personal data

**Real-World Scenario:** During a sale, 80,000 updates went out in two hours with the queue smoothing the load.

**Best Practices:**

- Queue every send
- Idempotency on message IDs
- Consent first

**Follow-up Questions:**

- How would you add a chatbot?
- How do you test webhooks locally?
