# Payables verification

[Overview](../README.md) · [Example assertions](../rules.test.js) · [Range checks](../contract.test.js)

Run `npm test` using Node.js 20 or newer. The examples assert the expected decisions. The contract suite sweeps the supported range and verifies ordering, valid statuses, explanations and repeatability.

## Expected decisions

| Record | Input | 0% | 2% | 10% |
|---|---|---|---|---|
| I-171 | Invoice $1,000, order $1,000, delivered | done | done | done |
| I-172 | Invoice $1,040, order $1,000, delivered | review | review | done |
| I-173 | Invoice $600, no order on file | review | review | review |
| I-174 | Invoice $900, order $900, not delivered yet | review | review | review |
| I-175 | The first invoice sent again | stop | stop | stop |

## Manual release check

1. Open the page at a phone width and a desktop width. Confirm the **invoice vs. order** panel fits.
2. Set **Allow a price difference up to** to **10%**. Confirm **I-172** shows “Scheduled for payment”.
3. Run again. Verify the same records appear in the same order. Review a flagged record if present and confirm the activity log updates.
4. Reset to **2%**. Compare the default decisions above. Check the page with keyboard controls and reduced motion.

If the graph is missing, confirm the JS and CSS files were copied alongside the HTML. If outcomes differ, check the limit and input order before changing an assertion. No test here certifies a live service or model.

## Featured comparison

Allow the $40 difference on a $1,000 order. Apply each setting, then compare the highlighted I-172 record with its corresponding card. Reset the batch before performing the next check.
