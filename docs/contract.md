# Payables contract

[Overview](../README.md) · [Rules](../rules.js)

## Allow a price difference up to

| Minimum | Default | Maximum | Step |
|---|---|---|---|
| 0% | 2% | 10% | 1 |

`run(limit)` evaluates the fixed batch in order and returns one result per record. Omitting the limit selects the default. `decide(item, limit, seen)` evaluates one fixture. Share one fresh object across an ordered batch for rules that track duplicates. Values outside the listed settings and arbitrary untrusted input are outside the contract.

## Input example

```json
{
  "id": "I-172",
  "in": "Invoice $1,040, order $1,000, delivered",
  "a": 1040,
  "o": 1000,
  "g": 1,
  "n": 2
}
```

The stable ID joins the result to its source. The display text appears in the queue. The other fields are scenario-specific inputs used by the policy. See [all fixtures](../rules.js).

## Default result

```json
{
  "id": "I-172",
  "result": "review",
  "out": "Approval request sent",
  "why": "$40 over the order, 4% against a 2% limit"
}
```

The status is `done` for a simulated action, `review` for human attention or `stop` when processing must halt for that record. The output describes the decision and the reason explains the rule.
