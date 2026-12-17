const test = require("node:test");
const assert = require("node:assert/strict");
const { samples, run } = require("./rules.js");
const expected = {
  "I-171": ["done", "Scheduled for payment"],
  "I-172": ["review", "Approval request sent"],
  "I-173": ["review", "Sent to the buyer"],
  "I-174": ["review", "On hold until delivery"],
  "I-175": ["stop", "Second copy not paid"],
};
for (const row of run()) {
  const item = samples.find((s) => s.id === row.id);
  test(row.id + ": " + item.in, () => {
    assert.deepEqual([row.result, row.out], expected[row.id]);
    assert.ok(row.why, "every decision gives a reason");
  });
}
test("moving the limit to 10 changes I-172", () => {
  const row = run(10).find((r) => r.id === "I-172");
  assert.deepEqual([row.result, row.out], ["done", "Scheduled for payment"]);
});
