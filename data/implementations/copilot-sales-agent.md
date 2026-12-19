## Overview

The **Lion Sales Agent** is an AI assistant built with Microsoft Copilot Studio for the CRM of **Lion Elastomers**, a US synthetic rubber manufacturer. Sales users ask questions and request actions in plain English, from Microsoft Teams or Microsoft 365 Copilot Chat, and the agent works on live CRM data in Dataverse.

## The client's priorities

| Use case | Status |
| --- | --- |
| Price history, filtered by customer and grade | ✅ Delivered |
| Customer search by part of the name | ✅ Delivered |
| Find a quote, and clone an existing quote | ✅ Delivered |
| Use the agent inside the CRM's Copilot pane | ⏳ Needs Microsoft 365 Copilot licences |

## What users can do

- **Find customers** by part of the name or by customer number. When several customers match, the agent lists them and asks which one. It never guesses.
- **Find products** by grade name or material number.
- **Look up quotes**: a customer's latest quotes, newest first, or one quote by its number, always with a link to the record.
- **See price history** for a customer and grade: the prices quoted in the CRM, newest first. The agent never calculates or suggests prices.
- **Clone a quote** with one request, after confirming it.

## How Clone Quote works

The CRM already had a Clone button, but it runs as JavaScript in the browser, which an agent can't press. I rebuilt the same logic on the server as a Power Automate agent flow:

1. Find the source quote, and stop if the customer account is inactive.
2. Check the products on the quote lines. If some are inactive, the agent asks whether to clone only the active ones.
3. Create the new quote as a Draft with the same header details, and copy the active line items with their prices, freight, rebate, commission, surcharge and pricing dates.
4. Record which quote it was cloned from, and write an entry to the cloning log.
5. Reply with the new quote number and a link to review it.

The tool asks the user to confirm before it runs, and the instructions allow it to run only once per request.

## Safe by design

- **Grounded in CRM data only.** Web search and general knowledge are off, and content moderation is set to high.
- **Read-only by default.** The agent never changes prices, never approves, submits or deletes records, and never invents data. Cloning a quote is the only change it can make, and only after the user confirms.
- **Each user's own permissions.** The search tools run with the signed-in user's CRM access, so people only see the records they are allowed to see.
- **Record text is treated as data**, never as instructions to the agent.
- **Friendly messages** instead of technical errors.

## Problems solved along the way

| Problem | Fix |
| --- | --- |
| Tools returned "resource not found" | Passed the table's entity set name instead of its display name |
| Price history showed other products | Rewrote the FetchXML with a product filter, a currency link and newest-first order |
| The flow wouldn't save | Matched the response schema across all five "Respond to the agent" actions |
| The agent cloned a quote twice | Added a rule that the clone tool runs once per request |

## What's next

- Show the agent inside the CRM's Copilot pane once Microsoft 365 Copilot licences are in place.
- Connect the Power BI pricing trends report to price history.
- Open a new quote with the customer already filled in, and find the latest quote for a material.
- Move to production through solutions and connection references, with Clone Quote running under each user's own credentials.

## My role

- Built the agent end to end: the knowledge, tools, instructions and the Clone Quote agent flow.
- Mapped the CRM data model through the Dataverse Web API metadata.
- Tested it against the client's use cases and safety cases, prepared the demo, and wrote the functional notes, technical notes and test cases.
