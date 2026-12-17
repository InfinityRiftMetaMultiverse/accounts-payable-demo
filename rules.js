// Accounts payable that checks before it pays
// The decision rules and invented sample data for this demo. No real customer data.
// decide(item, limit, seen) returns what happens to one item and why.
//   item  = one entry from samples
//   limit = the value of the slider on the page
//   seen  = an object kept for one run, used to spot repeats

const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
const done = (out, why) => ({ result: "done", out, why });
const review = (out, why) => ({ result: "review", out, why });
const stop = (out, why) => ({ result: "stop", out, why });

const project = {
  title: "Accounts payable that checks before it pays",
  technology: "Power Automate",
  steps: [
    "Invoice arrives",
    "Read it",
    "Find the order",
    "Check delivery",
    "Compare amounts",
    "Schedule or ask",
  ],
  setting: {
    label: "Allow a price difference up to",
    min: 0,
    max: 10,
    step: 1,
    value: 2,
    unit: "%",
  },
};

const samples = [
  { id: "I-171", in: "Invoice $1,000, order $1,000, delivered", a: 1000, o: 1000, g: 1, n: 1 },
  { id: "I-172", in: "Invoice $1,040, order $1,000, delivered", a: 1040, o: 1000, g: 1, n: 2 },
  { id: "I-173", in: "Invoice $600, no order on file", a: 600, n: 3 },
  { id: "I-174", in: "Invoice $900, order $900, not delivered yet", a: 900, o: 900, n: 4 },
  { id: "I-175", in: "The first invoice sent again", a: 1000, o: 1000, g: 1, n: 1 },
];

const decide = (r, k, s) => {
  if (s[r.n]) return stop("Second copy not paid", "This invoice number is already scheduled");
  if (!r.o) return review("Sent to the buyer", "No order to compare with");
  if (!r.g) return review("On hold until delivery", "The order has not been received");
  const p = ((r.a - r.o) / r.o) * 100;
  if (p > k)
    return review(
      "Approval request sent",
      money(r.a - r.o) + " over the order, " + p + "% against a " + k + "% limit",
    );
  s[r.n] = 1;
  return done(
    "Scheduled for payment",
    p ? p + "% over is within the " + k + "% limit" : "Invoice, order and delivery agree",
  );
};

const run = (limit = project.setting.value) => {
  const seen = {};
  return samples.map((item) => ({ id: item.id, ...decide(item, limit, seen) }));
};

if (typeof module !== "undefined") module.exports = { project, samples, decide, run };
