# SMS Integration

<!--
  HOW TO ADD A QUESTION (same format in every file in this folder)

  ## Your question goes here?
  Level: Basic            <- Basic | Intermediate | Advanced | Scenario

  Your answer in normal Markdown: paragraphs, - bullets, 1. numbered lists,
  **bold**, *italic*, `code`, tables, images and code blocks between ``` lines.
  Questions are shown in level order: Basic, Intermediate, Advanced, Scenario.
-->

## What SMS integration options exist, and how do Twilio and Azure Communication Services work?
Level: Basic

**Simple Answer:** Marketing SMS: Customer Insights - Journeys with built-in providers. Agent conversations: the Customer Service SMS channel. Transactional SMS from any app: custom integration with Twilio or Azure Communication Services. Twilio sends through its Messages API with status callbacks and signed webhooks (X-Twilio-Signature) and adds services like Verify. ACS sends through SDK or REST with managed identity, and delivery reports and inbound SMS arrive as Event Grid events.

**Roman Urdu mein:** *Marketing ke liye Customer Insights, support ke liye SMS channel, aur notifications ke liye Twilio ya ACS. Twilio global coverage aur extra services, ACS Azure billing aur Entra authentication.*

**Practical Implementation:** Number rules differ by country: US numbers need registration, and UK alphanumeric sender IDs cannot receive replies.

**Real-World Scenario:** A UK client chose an alphanumeric sender for reminders, then needed replies; a long-code number was added for two-way flows.

**Best Practices:**

- Pick the channel by purpose
- Check country sender rules early
- Keep provider keys in Key Vault

**Follow-up Questions:**

- What is an alphanumeric sender ID?
- Twilio vs ACS: how do you decide?

## How do you send automated SMS, and when do you use Power Automate, a plugin or a Function?
Level: Intermediate

**Simple Answer:** An SMS activity table stores recipient, body, status and provider message ID. Power Automate is the default for simple notifications with the Twilio or ACS connector. A synchronous plugin should not call the provider directly; a plugin can queue the message when complex server logic decides, and a Function sends it. High volume and retries belong in Functions.

**Roman Urdu mein:** *Simple SMS ke liye Power Automate, complex logic ke liye plugin message queue karta hai aur Function bhejta hai. Sync plugin se direct SMS provider call mat karein.*

**Code Example (C#):**

```csharp
var client = new SmsClient(new Uri(acsEndpoint), new DefaultAzureCredential());
SmsSendResult result = await client.SendAsync(
    from: "+447700900000", to: contactMobileE164,
    message: $"Hi {firstName}, your appointment is on {date:dd MMM} at {date:HH:mm}. Reply C to confirm or X to cancel.",
    options: new SmsSendOptions(enableDeliveryReport: true));
await SaveActivityAsync(contactId, result.MessageId, result.Successful ? "Sent" : "Failed");
```

**Real-World Scenario:** A plugin calling Twilio synchronously froze case saves during a provider incident; moving to a queue made saves instant.

**Best Practices:**

- Queue sends
- Save the provider message ID
- Use templates for message wording

**Follow-up Questions:**

- How do you personalize messages safely?
- How do you schedule SMS?

## How do you process incoming SMS, link it to contacts, and track delivery status?
Level: Intermediate

**Simple Answer:** The inbound webhook (Twilio) or Event Grid event (ACS) reaches a Function that validates the signature, normalizes the sender to E.164, matches a normalized, indexed mobile column, handles keywords (STOP, START, YES) first, then creates an inbound SMS activity regarding the contact or open case. Status callbacks update activities by message ID, map error codes to readable reasons, and flag invalid numbers.

**Roman Urdu mein:** *Aane wale SMS ka number normalize karke contact dhoondte hain aur activity banate hain. Delivery status se pata chalta hai message pohncha ya nahi, aur ghalat number flag kar dete hain.*

**Practical Implementation:** After a hard failure (invalid number, landline, carrier filtering such as Twilio error 30007), the mobile is flagged so we stop paying for undeliverable messages.

**Real-World Scenario:** 8 % of reminders failed silently; status tracking found old landline numbers, and a cleanup lifted delivery to 99 %.

**Best Practices:**

- Normalize numbers everywhere
- Index the normalized column
- Dashboard delivery rate and cost

**Follow-up Questions:**

- What if two contacts share a number?
- How do you validate a Twilio webhook signature?

## How do you implement OTP verification and keep SMS secure and private?
Level: Advanced

**Simple Answer:** Prefer a provider service like Twilio Verify. If building it: a "Send OTP" Custom API generates a cryptographically random code, stores only a hash with a short expiry and attempt counter, and sends it; "Verify OTP" checks hash, expiry and attempts, then invalidates it. Rate-limit per number and IP to stop SMS pumping fraud, never log codes, and keep personal data out of message text.

**Roman Urdu mein:** *OTP ka sirf hash store karein, expiry chhoti rakhein aur attempts limit karein. Rate limit se SMS pumping fraud rukta hai.*

**Code Example (C#):**

```csharp
string code = RandomNumberGenerator.GetInt32(0, 1000000).ToString("D6");
byte[] salt = RandomNumberGenerator.GetBytes(16);
string hash = Convert.ToBase64String(Rfc2898DeriveBytes.Pbkdf2(code, salt, 100000, HashAlgorithmName.SHA256, 32));
SaveOtp(contactId, hash, Convert.ToBase64String(salt), DateTime.UtcNow.AddMinutes(5), attempts: 0);
await SendSmsAsync(mobile, $"Your verification code is {code}. It expires in 5 minutes.");
```

**Real-World Scenario:** A portal's OTP endpoint was abused to send thousands of SMS to premium numbers; rate limits and country allow-lists stopped the cost spike.

**Best Practices:**

- Use a managed verify service when possible
- Hash, expire and limit
- Monitor cost anomalies

**Follow-up Questions:**

- What is SMS pumping fraud?
- Why not store the OTP in plain text?

## Scenario: Bulk vs individual SMS with opt-in/opt-out, for appointment reminders at a clinic chain.
Level: Scenario

**Simple Answer:** Individual (transactional) SMS is event-driven and fast; bulk (marketing) needs explicit consent, opt-out text, quiet hours and throttling. For reminders, a scheduled Function finds appointments 24 hours ahead, checks consent and a valid mobile, queues messages, and a sender Function sends and saves activities. Replies C or X update the appointment; STOP updates consent immediately. Health details never go in the message.

**Roman Urdu mein:** *Reminder individual SMS hai, marketing bulk SMS. Har message se pehle consent check, STOP par foran opt-out, aur message mein bimari ya treatment ki detail kabhi nahi.*

**Architecture Breakdown:**

- **Components:** Dataverse appointments and consent, Functions, Service Bus, ACS or Twilio, Key Vault
- **Data flow:** timer to queue to send; replies to webhook to appointment update
- **Authentication:** managed identity for ACS, keys in Key Vault for Twilio
- **Error handling:** retries for transient errors, invalid numbers flagged
- **Logging:** activity per message, delivery dashboard
- **Security:** minimal message content, consent audit trail
- **Cost:** segments counted (160 plain characters, 70 with Unicode such as emoji or Urdu)

**Real-World Scenario:** No-shows dropped by a quarter, and freed slots were refilled from cancellations the same day.

**Best Practices:**

- Double opt-in for marketing
- Quiet hours by local law (TCPA, PECR, GDPR)
- Track cost per segment

**Follow-up Questions:**

- How do you handle replies after hours?
- How would you support multiple languages?
