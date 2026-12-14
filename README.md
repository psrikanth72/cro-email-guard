# CRO Email Guard (v1.1.0)

An Outlook add-in that checks every email when **Send** is clicked: who it goes to, which client it's for, and whether attachments are safe. Version 1.1 reads the client list **directly from an Excel file in OneDrive/SharePoint**, using each user's own Microsoft 365 sign-in. No web server is needed.

## What it does

| Situation | Rule |
|---|---|
| Internal addresses | `@iriskpo.in` and `@iris.co.uk` are always allowed. |
| New email | Typed external addresses are removed. Start the subject with the client name (e.g. `Sample Traders Ltd - March payroll`) and that client's contacts are added to To. Change the name and they swap; remove it and they go. |
| Reply / Reply all | Only contacts of the thread's client can stay or be added. Unknown or other-client addresses are removed and blocked. |
| Forward | Internal addresses only. |
| One client per email | Recipients from two clients: blocked. |
| Unknown / inactive contacts | Blocked. `Status = Inactive` in the Excel file switches a contact or client off. |
| Attachments to clients | File name must contain the client name, and the file must be password protected (ZIP, 7z with encrypted names, PDF, Word, Excel, PowerPoint). Shared links and attached emails are blocked. Signature images are skipped. |
| Fail closed | If the add-in can't load, Outlook won't send. If the client list can't be read (no sign-in, no access, offline), emails to clients are blocked; internal emails still go. |
| Status pane | **CRO Email Guard** button: sign-in status, file name, last saved time, client/contact count, client picker, "Check this email now". |

## The client list

- One Excel file (e.g. `Client.xlsx`) in OneDrive or SharePoint. Columns: **Company Name**, **Email ID**, optional **Status** (`Active` / `Inactive`; blank = Active). Other columns (e.g. Sl. No.) are ignored. The first visible sheet is used.
- Share it as **Can view** with everyone who sends client emails and **Can edit** with the 1–2 maintainers. Never use "Anyone with the link".
- Every Send reads the latest saved version, so changes apply to the next email.

## Settings (top of `guard.js`)

| Setting | Comes from |
|---|---|
| `CLIENT_ID` | IT – Application (client) ID of the app registration |
| `TENANT_ID` | IT – Directory (tenant) ID |
| `CLIENT_LIST_LINK` | The file's sharing link (Share → People in IRIS KPO → Copy link) |

Until all three are filled in, the pane shows **"Not set up yet"** and emails to clients are blocked.

## Files on GitHub (psrikanth72/iris-recipient-guard)

The repository and web address keep the name `iris-recipient-guard`; only the name people see in Outlook is CRO Email Guard.

`guard.js` (rules + Microsoft sign-in library), `taskpane.html`, `commands.html`, `manifest.xml`, `index.html`, `icon-*.png`. The permission file `.well-known/microsoft-officeaddins-allowed.json` in `psrikanth72.github.io` stays as it is – classic Outlook needs it for sign-in.

## Requirements

- IT: one app registration (single tenant, SPA redirect `brk-multihub://psrikanth72.github.io`, Microsoft Graph delegated **Files.Read.All**, admin consent).
- IT: deploy `manifest.xml` in the Microsoft 365 admin center.
- Outlook on the web, new Outlook, and classic Outlook on a current Microsoft 365 build. Not covered: Outlook mobile, Outlook 2016/2019, meeting invites.
