# Payables

**Infinity Rift**  ·  Accounts payable that checks before it pays

[Interactive demo](https://portfolio.infinityrift.com/projects/accounts-payable) &nbsp; · &nbsp; [Walkthrough](https://portfolio.infinityrift.com/projects/accounts-payable#v) &nbsp; · &nbsp; [Portfolio](https://portfolio.infinityrift.com)

![Invoice vs. order at the default setting](docs/preview.png)

Test the price tolerance against invoice I-172.

## Try a decision

Set **Allow a price difference up to** to **0%**, then **10%**. Follow **I-172** in the results.

| Setting | Decision | Reason |
|---|---|---|
| 0% | Approval request sent | $40 over the order, 4% against a 0% limit |
| 10% | Scheduled for payment | 4% over is within the 10% limit |

## Publication history

Published during the week of December 14, 2026 as a standalone demonstration. The scenario, sample records and decision rules illustrate a workflow pattern. The code and tests in this repository describe the public edition.

This edition runs JavaScript rules on synthetic records. Model scores and third-party responses are fixtures. No client account or live integration is required.

## Run locally

Open [index.html](index.html) in a browser. Use Node.js 20 or later for the tests. No dependencies or API keys are required.

```sh
npm test
node -e "console.table(require('./rules.js').run())"
```

## Engineering guide

- [Architecture, workflow and integration boundaries](docs/architecture.md)
- [Input samples, outputs and parameter contract](docs/contract.md)
- [Verification matrix and release checklist](docs/verification.md)
- [Confidentiality and security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Release history](CHANGELOG.md)

Built by [Ethan Paulson, MBA](https://www.linkedin.com/in/ethan-paulson-mba/) · [Infinity Rift](https://portfolio.infinityrift.com)
