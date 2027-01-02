---
title: How We Verify — SitPanda Accuracy Checks
shortTitle: How We Verify
metaDescription: "How SitPanda verifies its calculators: 1,400+ known-answer checks, worked examples, edge cases, sources, review dates and corrections."
lastUpdated: 2027-01-02
---

SitPanda's first rule is simple: **a calculator that gives a wrong value is worse than no calculator.** This page is the proof behind the "tested against 1,400+ known-answer checks" line you see across the site — what is checked, how, and what happens when something is wrong anyway.

## The count, honestly stated

As of 2 January 2027, SitPanda's automated test suite contains **1,998 known-answer checks** across all 69 published calculators, and every one of them must pass before a change is published. The public claim is worded as a floor — "1,400+" — because the suite grows whenever a calculator is added or changed, and a floor can never overstate the count. An automated guard also fails the build if the suite ever drops to or below the claimed floor.

The per-calculator breakdown, category totals and a downloadable CSV are published on the [accuracy data page](/accuracy-data/).

## What a known-answer check is

Each check feeds a calculator a set of inputs whose correct answer is known independently — computed by hand from the formula, taken from an authoritative reference, or worked through in the page's own example — and asserts the calculator produces exactly that answer. Checks cover three kinds of input for every tool:

- **Default inputs** — the scenario the page opens with, so the first number a visitor sees is a verified one.
- **Changed inputs** — different values, units, currencies and modes, including comparison (A vs B) deltas and verdicts where a tool offers them.
- **Invalid and edge inputs** — zero, negative, boundary and sub-unit values. Invalid input must blank the result and show an error, never silently clamp to a plausible-looking wrong answer, and never leave a stale result from a previous calculation on screen.

## Sample checks you can verify yourself

These are real cases from the suite, with the arithmetic shown so you can check them with any calculator:

| Tool | Inputs | Verified answer |
| --- | --- | --- |
| [Mortgage Calculator](/finance/mortgage-calculator/) compare mode | Same loan, 30 years vs 15 years | 15-year term costs USD 717 more per month but saves USD 212,235 in total interest |
| [BMI Calculator](/health/bmi-calculator/) | 68 kg, 170 cm | BMI 23.5 (68 ÷ 1.70²), inside the 18.5–24.9 healthy band |
| [Zakat Calculator](/finance/zakat-calculator/) | Silver Nisab at example rate PKR 409/g, dated 20 Dec 2026 | Nisab = 612.36 × 409 = PKR 250,455.24; Zakat due exactly at Nisab = PKR 6,261.38 |
| [Date Calculator](/date/date-calculator/) | 31 January + 1 month | 28 February — month-end clamping, never 3 March |
| [Rent vs Buy Calculator](/finance/rent-vs-buy-calculator/) | USD 400,000 home, 20% down, 6.5%/30 yr, USD 1,800 rent | Renting is USD 11,439 cheaper at 5 years; buying is USD 4,085 cheaper at 7 years |
| [Income Tax Estimator](/finance/income-tax-calculator/) | USD 80,000 income, USD 10,000 deductions, illustrative brackets | Tax USD 9,000 — 11.25% effective, 20% marginal, USD 71,000 take-home |

## Beyond the test suite

- **Formula on the page.** Every calculator shows the formula and assumptions it uses, and top tools show step-by-step working with your own numbers substituted — the working uses the same computed values as the result, so the two cannot drift apart.
- **Sources named.** Where a threshold or rate comes from an authority — WHO and CDC for health bands, AAOIFI Shari'ah Standard No. 35 for Zakat Nisab — the page links the source. Illustrative figures are labelled as examples and dated; live rates show their source and fetch time, with a manual override that is never overwritten.
- **Review dates.** Every calculator and guide shows when it was last reviewed, and the date is updated when a formula, figure or explanation changes.
- **Named author.** [Bilal Ahmad](/author/bilal-ahmad/), SitPanda's founder, is personally responsible for the formulas and corrections on this site. There are no invented reviewers or credentials.
- **Limitations stated.** Each page says what the tool does not cover — fees, taxes, individual medical history — instead of presenting an estimate as a final figure.

## When we get it wrong

No test suite catches everything, so the [Corrections Policy](/corrections/) explains the other half: report an error, we reproduce it, verify against the named source, fix it, re-run the full suite, and update the page's review date. The full method for formulas, reference figures and updates is in the [Editorial Policy](/editorial-policy/).

Found a number you think is wrong? Email **corrections@sitpanda.com** with the page URL, your inputs, and the result you expected — that is exactly the kind of report this page exists to invite.
