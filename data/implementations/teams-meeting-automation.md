## Overview

An end-to-end integration between Microsoft Teams and a model-driven CRM for **Lion Elastomers**, a US synthetic rubber manufacturer. It turns customer meetings into complete CRM records without manual note-taking.

## How it works

1. **Schedule from the CRM** — a custom JavaScript dialog schedules a Teams meeting straight from a Contact, through Microsoft Graph.
2. **Detect the transcript** — Power Automate flows detect when the meeting transcript is ready.
3. **Create the Call Log** — the meeting gets its Call Log record in Dataverse.
4. **Download it securely** — the transcript is downloaded through an app-only Microsoft Entra ID app registration.
5. **Process it with AI** — an AI Builder prompt (GPT-4.1 mini, structured JSON output) writes the meeting summary and extracts the action items, each with an owner and a due date, grounded strictly in the transcript.
6. **Create the records** — the action items become CRM records assigned to the salesperson.

Five Power Automate flows run this chain: transcript detection, Call Log creation, secure transcript download and AI processing.

## Built for production

- **Duplicate and overwrite safeguards**, so the same meeting doesn't create the same records twice.
- **Safe re-runs** — a flow can run again without breaking what is already in the CRM.
- **Error logging** at every step.
- **Grounded AI** — the summary and action items come only from the transcript.

## My role

- Delivered the solution end to end: the JavaScript scheduling dialog, the Power Automate flows and the AI Builder prompt.
- Designed the Dataverse data model.
- Wrote the functional and technical documentation.
