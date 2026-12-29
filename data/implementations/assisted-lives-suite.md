## Overview

**Assisted Lives** is a UK care provider that supports more than 300 service users across several branches. I built its operations platform single-handedly on Microsoft Power Platform: four connected systems that cover the care journey, people, money and support.

| System | What it does |
| --- | --- |
| **AL HUB** | The main care app: every service user from first referral to annual review |
| **AL HRM** | HR and recruitment: from job applicant to active staff member |
| **Finance** | Funding, income and approvals for the services delivered |
| **Support & Ticketing** | Staff raise requests and issues, and the support team tracks them to closure |

I owned all four, from requirements and design to development, deployment and support.

## AL HUB: the care journey in one app

AL HUB is a Power Apps canvas app on SharePoint Online. Around 60–70 Power Automate flows handle the work in the background, running under a dedicated service account. Care coordinators, managers and finance officers each see only what their role allows.

1. **Referrals.** A new referral is logged and reviewed, then turned into a service user record.
2. **Service user record.** Personal details, contacts, notes and documents live in one place. Each service user gets their own SharePoint folder for documents.
3. **Initial Assessment pack.** Ten forms are filled in before care starts: the service user checklist, Mental Capacity Assessment (MCA) and Best Interest Decision (BID), Consent to Care, Media Consent, Risk Assessment, Moving and Handling Risk Assessment (MHRA), the mileage contract, the Personal Emergency Evacuation Plan (PEEP) and more.
4. **Manager approval.** Each form moves through clear statuses: *Not Started*, *In Progress*, *Send for Approval*, *Pending for Approval*, *Ready for Amendments*, *Approved* and *Completed*. A manager approves it, or sends it back with comments for amendment. Items can also be *Scheduled* or put *On Hold*.
5. **PDF Pack.** One click builds the full assessment pack from Word templates, saves the PDF to the service user's SharePoint folder and can email it.
6. **Ongoing care.** QAM calls, welfare checks and actions are recorded against the service user. Overdue actions trigger notifications, and the app has its own notifications panel.
7. **Annual Review pack.** Nine review forms follow the same approval workflow and produce their own PDF pack.

### More modules in AL HUB

- **Service Line Log:** each service line records the funding source, income category, branch, hours and rate. A finance officer approves it, and the value is calculated as hours × rate.
- **Uniform allocation**, **event recording**, a **work planner** and **training and development** records.
- **Notes and documents** on every record, with a full history.

## AL HRM: people and recruitment

AL HRM is a separate custom app for the HR team. It follows each person from job applicant to staff member: recruitment stages, staff records, onboarding documents, and the details other systems use, such as training and uniform allocation. HR approvals and reminders run on Power Automate, with SharePoint Online for documents.

## Finance

Finance is a custom app for the finance team. It works with the funding and income data behind each service, handles approvals, and gives finance officers one place to review and report on the numbers instead of separate spreadsheets.

## Support & Ticketing

Support & Ticketing is a custom app where staff raise support requests and issues. Each ticket has a category, priority, owner and status, and the requester gets email updates until it is resolved. Managers can see open, overdue and closed tickets at a glance.

## Reporting with Power BI

- **Managers Dashboard:** service users by status, assessments by status, and a postcode map of service users.
- **Service User Assessment Report**, plus **Referral and Service User exports** for the office team.
- **My Actions:** each user's open and overdue actions.
- **Application Usage Analysis:** who uses the app and how often, to guide training and improvements.

## Security, compliance and ALM

- **Role-based access** through Microsoft Entra ID security groups: each role sees only its own screens and data.
- Built for **UK GDPR and the Data Protection Act 2018**, in a care sector regulated by the CQC. Dates use the UK DD/MM/YYYY format.
- **Solutions and environments:** every change moved from **Sandbox → UAT → Production**, so users tested it before it went live.
- **SharePoint migration:** moved existing sites and documents into the new structure with ShareGate.

## My role

- Gathered requirements with the care, HR and finance teams, and documented the system in a business requirements document and a user manual.
- Designed the data model on SharePoint Online and built all four apps, the Power Automate flows, the PDF templates and the Power BI reports.
- Set up security, environments and deployments, then trained users and supported the live systems.
