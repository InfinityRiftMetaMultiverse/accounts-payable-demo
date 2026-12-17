# Payables architecture

[Overview](../README.md) · [Parameter contract](contract.md) · [Verification](verification.md)

## Workflow represented

Someone keys each invoice, then hunts for the matching order. This build compares the invoice, the order and the delivery, and only asks a person when they disagree.

```mermaid
flowchart LR
  S0["Invoice arrives"] --> S1
  S1["Read it"] --> S2
  S2["Find the order"] --> S3
  S3["Check delivery"] --> S4
  S4["Compare amounts"] --> S5
  S5["Schedule or ask"]
```

## Executable boundary

[The rules module](../rules.js) defines the example records, the adjustable policy and the decision function. The browser reads the selected limit, constructs fresh per-run state, processes records in order and renders **invoice vs. order** alongside the decision queue. Node uses the same decision function. Review buttons update only the browser session. Reset or reload to return to the starting state.

## Design constraints

- An invoice number is paid once
- Nothing is paid before it arrives
- People release the payments

## Integration boundary

The broader architecture involves Power Automate, AI Builder, SharePoint, Dataverse, Outlook, Approvals. Those names describe the system context. They are not runtime dependencies of this example. The diagram shows business steps, including simulated stages. The repository contains no production adapters, secrets, model weights or customer records.

Before connecting a similar policy to live systems, validate incoming records against an explicit schema, authorize each action on the server, deduplicate retries and retain an audit trail with the policy version. Test failures in a staging account. Stop writes and restore the last verified policy if decisions diverge from reviewed examples.
