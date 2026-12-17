# Accounts payable that checks before it pays

Someone keys each invoice, then hunts for the matching order. This build compares the invoice, the order and the delivery, and only asks a person when they disagree.

**What it changes:** Invoices reach the right approver without manual data entry.

**[Run it or watch the walkthrough](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/accounts-payable)** · [All projects](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)

## What this repo is

A sample build that shows how I would approach the problem. It is not client work.

- **Real here:** the decision rules in `rules.js`, the tests, and the page that runs them.
- **Simulated here:** the cloud services, the AI model scores and all the data. Nothing is sent anywhere.

## How it works

```mermaid
flowchart LR
  S0["Invoice arrives"] --> S1
  S1["Read it"] --> S2
  S2["Find the order"] --> S3
  S3["Check delivery"] --> S4
  S4["Compare amounts"] --> S5
  S5["Schedule or ask"]
  S5 --> D{Decision}
  D --> Done
  D --> Person["Needs a person"]
  D --> Stopped
```

Every item ends in one of three ways: done, needs a person, or stopped. Each decision comes with a reason.

## Sample results

With "Allow a price difference up to" set to 2%:

| Item | Input | Result | What happens | Why |
|---|---|---|---|---|
| I-171 | Invoice $1,000, order $1,000, delivered | Done | Scheduled for payment | Invoice, order and delivery agree |
| I-172 | Invoice $1,040, order $1,000, delivered | Needs a person | Approval request sent | $40 over the order, 4% against a 2% limit |
| I-173 | Invoice $600, no order on file | Needs a person | Sent to the buyer | No order to compare with |
| I-174 | Invoice $900, order $900, not delivered yet | Needs a person | On hold until delivery | The order has not been received |
| I-175 | The first invoice sent again | Stopped | Second copy not paid | This invoice number is already scheduled |

Move the slider on the page and the results change.

## Rules it never breaks

- An invoice number is paid once
- Nothing is paid before it arrives
- People release the payments

## Run it

```bash
npm test      # checks every decision, needs Node 20 or newer, nothing to install
npm start     # opens the page on a local server
```

You can also open `index.html` directly.

## Files

| File | What it holds |
|---|---|
| `rules.js` | Sample data and the `decide` function |
| `rules.test.js` | One test per decision, plus one for the slider |
| `index.html` | The interactive page |

## In production

The full version would use Power Automate, AI Builder, SharePoint, Dataverse, Outlook, Approvals. The rules sit between the AI step and any action, so the model suggests and plain code decides.

---

Ethan Paulson · [Portfolio](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app) · [LinkedIn](https://www.linkedin.com/in/ethan-paulson-mba/) · ethan@infinityrift.com
