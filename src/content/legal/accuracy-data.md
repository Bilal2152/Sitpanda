---
title: Accuracy Data — SitPanda Known-Answer Checks by Calculator
shortTitle: Accuracy Data
metaDescription: "SitPanda accuracy data, 2 January 2027: known-answer checks by category and calculator, edge cases, corrections method and a downloadable CSV."
lastUpdated: 2027-01-02
---

This page publishes the numbers behind SitPanda's accuracy claim so anyone can inspect, reuse or challenge them. It is original data from our own test suite, dated **2 January 2027**. No survey, no estimated traffic, no borrowed benchmark.

## The headline numbers

- **69** published calculators.
- **1,998** automated checks in the full suite at this date, all passing before publication.
- **787** of those are direct known-answer checks attached to a named calculator: default inputs, changed inputs, and invalid or edge inputs that must blank the result and show an error.
- The remaining checks cover shared features and site guards: compare mode, show-working steps, next-step links, embeds, currency handling, heading and metadata rules, review-date honesty, and the guard that fails the build if the suite ever drops to the public "1,400+" floor.
- The public claim stays a floor — "1,400+ known-answer checks" — so growth in the suite can never make the claim false.

## Direct checks by category

| Category | Calculators | Direct known-answer checks |
| --- | ---: | ---: |
| Finance | 26 | 336 |
| Health | 12 | 109 |
| Math | 10 | 116 |
| Everyday | 13 | 143 |
| Date & Time | 8 | 83 |
| **Total** | **69** | **787** |

Counts are direct checks only. Feature checks that exercise a calculator through compare mode, working steps or currency switching are counted in the full-suite total above, not double-counted here, so this table understates total coverage per tool rather than inflating it.

## Download the data

[Download accuracy-checks.csv](/accuracy-checks.csv) — one row per published calculator with its category, URL, direct known-answer check count and last-reviewed date, as of 2 January 2027.

## Edge cases we deliberately test

- **Zero rates and zero amounts** — a 0% loan must divide principal evenly, never divide by zero.
- **Invalid input** — blank, negative or out-of-range values must clear the previous result and show an error, never clamp silently to a plausible wrong answer.
- **Calendar boundaries** — 31 January plus one month lands on 28 February; leap-day ages report exact day counts.
- **Thresholds** — mortgage insurance switching at exactly 20% down, Zakat Nisab at the exact gram weight, GPA category boundaries.
- **Stale-result traps** — change an input to invalid and back; the working steps must vanish and return with the new numbers, not the old ones.

## Corrections are part of the data

A test suite that has never caught anything is decoration. Ours has caught stale show-working steps, a guide claiming modes its calculator did not offer, and metadata describing the wrong example — each fixed, re-tested and re-dated under the [Corrections Policy](/corrections/). If you find a wrong value, email **corrections@sitpanda.com** with the page, your inputs and the result you expected; confirmed errors join this record.

## Cite this page

> SitPanda accuracy data (2 January 2027): 69 calculators checked against 1,998 automated tests, including 787 direct known-answer checks. https://sitpanda.com/accuracy-data/

Method in full: [How We Verify](/how-we-verify/). Editorial rules: [Editorial Policy](/editorial-policy/).
