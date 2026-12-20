---
quickAnswer: "Percentage change compares the difference between two values with the starting value: percentage change = (new value − old value) ÷ old value × 100. A rise from 80 to 100 is +25%, while a fall from 100 to 80 is −20%, because the base changes. That is why +50% followed by −50% turns 100 into 75, not back into 100. Recovering from a loss always needs a larger percentage gain: −10% needs +11.1%, −20% needs +25%, −50% needs +100% and −75% needs +300%."
faqs:
  - q: "Why does a 50% rise followed by a 50% fall not return to the start?"
    a: "Because the two percentages apply to different bases. Starting at 100, a 50% rise adds 50 and reaches 150. A 50% fall then removes half of 150, which is 75, leaving 75. The fall is larger in absolute terms than the rise, even though both are described as 50%."
  - q: "What gain is needed to recover from a 50% loss?"
    a: "A 100% gain. If 100 falls by 50% to 50, getting back to 100 means adding 50, and 50 is 100% of the new base of 50. The same logic gives +11.1% after a 10% loss, +25% after a 20% loss and +300% after a 75% loss."
  - q: "What is the difference between percent and percentage points?"
    a: "Percentage points measure the arithmetic difference between two percentages, while percent measures the relative change. If an interest rate rises from 4% to 5%, that is an increase of 1 percentage point, but a 25% increase relative to the original rate, because 1 is a quarter of 4."
  - q: "How do I find the original price after a percentage increase?"
    a: "Divide by one plus the rate, rather than subtracting the percentage. If a price rose by 20% to $96, the original was $96 ÷ 1.20 = $80. Subtracting 20% of $96 would give $76.80, which is wrong because the 20% increase was calculated on the original $80, not on $96."
---

Percentage increase and decrease quietly mislead adults every day: in sale prices, pay rises, investment returns and tax calculations. The confusion almost always comes from one place — **the base**. A percentage is never a free-standing amount; it is always a share of some starting value, and when that starting value changes, the same percentage means a different amount of money. This guide works through the formulas and the classic traps, using the same maths as SitPanda's [Percentage Calculator](/math/percentage-calculator/), so you can check every figure yourself.

## The two formulas

There is really only one formula, with the sign telling you the direction:

<p class="formula-block">Percentage change = (new value − old value) ÷ old value × 100</p>

A positive answer is a percentage increase; a negative answer is a percentage decrease:

| Change | Calculation | Result |
| :--- | :--- | :--- |
| 80 → 100 | (100 − 80) ÷ 80 × 100 | +25% |
| 100 → 80 | (80 − 100) ÷ 100 × 100 | −20% |
| 50 → 65 | (65 − 50) ÷ 50 × 100 | +30% |
| 200 → 150 | (150 − 200) ÷ 200 × 100 | −25% |

Going from 80 to 100 and back involves the same 20 units, but the percentages differ: +25% on the way up, −20% on the way down. On the way up, 20 is a quarter of the starting 80; on the way down, it is a fifth of the starting 100. Whenever you see a percentage change quoted, ask: a percentage of what?

To apply a percentage change, multiply rather than add:

<p class="formula-block">New value = old value × (1 + percentage change ÷ 100)</p>

Increasing 80 by 25% gives 80 × 1.25 = 100, and decreasing 100 by 20% gives 100 × 0.80 = 80. Multipliers like 1.25 and 0.80 can be chained together, as the discount examples below show.

## Why +50% then −50% leaves 75, not 100

This is the most common percentage trap. Start with 100. A 50% increase adds half of 100, taking you to 150. A 50% decrease then removes half of **150**, which is 75, leaving 75 — a quarter below where you started. In multipliers: 100 × 1.50 × 0.50 = 75, because 1.50 × 0.50 = 0.75, not 1. Reversing the order changes nothing: 100 × 0.50 × 1.50 = 75. Equal percentages in opposite directions never cancel, except 0%.

An investment that falls 50% then rises 50% has lost a quarter of its value, not broken even; a 10% pay cut followed by a 10% raise leaves the employee worse off. The second percentage always acts on a changed base.

## Recovering from a loss takes a bigger gain

Because the base shrinks after a loss, the gain needed to recover is always larger than the percentage lost — and the gap grows dramatically as losses deepen:

| Loss | Value of 100 after the loss | Gain needed to recover |
| :--- | :--- | :--- |
| −10% | 90 | +11.1% |
| −20% | 80 | +25% |
| −50% | 50 | +100% |
| −75% | 25 | +300% |

Check the last row: 25 must grow back to 100, adding 75 — three times the current base of 25, hence a 300% gain. The general formula is loss ÷ (1 − loss): for a 20% loss, 0.20 ÷ 0.80 = 0.25, or 25%. That is why avoiding large losses matters: small losses are cheap to repair, deep ones demand extraordinary gains just to stand still.

## Percentage points versus percent

When the thing changing is itself a percentage — an interest rate, a tax rate, an unemployment rate — two descriptions are possible, and mixing them up distorts headlines. If a savings rate rises from 4% to 5%:

- The **percentage-point** change is 5 − 4 = **1 percentage point**.
- The **relative (percent)** change is (5 − 4) ÷ 4 × 100 = **+25%**.

Both are correct; they answer different questions. A central bank raising its rate from 4% to 5% has moved it by 1 percentage point; calling that a 25% increase is technically accurate but easy to misread.

Likewise, a margin moving from 10% to 12% is up 2 percentage points, or 20% relatively. Our [Profit Margin Calculator](/finance/profit-margin-calculator/) shows a related trap: a 25% mark-up on cost is only a 20% margin on the selling price, because the bases differ.

## Discount maths, including stacked discounts

A discount is a percentage decrease applied to a price. A $120 item at 30% off costs 120 × 0.70 = **$84**, saving $36. The multiplier 0.70 is simply 1 − 0.30. The [Discount Calculator](/everyday/discount-calculator/) does this instantly and shows the saving.

Stacked discounts — say 20% off in a sale plus an extra 10% off with a code — do **not** add up to 30% off, because the second discount applies to the already-reduced price. On a $100 item: 100 × 0.80 = $80, then 80 × 0.90 = $72. The saving is $28, an effective discount of **28%**, not 30%. In multipliers, 0.80 × 0.90 = 0.72, and the total is always less than the sum of the two percentages.

## Working backwards: reverse percentages

Often you know the final value and the percentage change, and need the original. The reliable method is to divide by the multiplier. If a price after a 20% rise is $96, the original was 96 ÷ 1.20 = **$80**. The tempting shortcut — subtracting 20% of $96 to get $76.80 — is wrong, because the increase was 20% of the original $80 ($16), not 20% of $96.

Reverse percentages appear constantly in tax. If a price of $120 includes 20% VAT or GST, the pre-tax amount is 120 ÷ 1.20 = $100 and the tax is $20 — not 20% of $120, which would be $24. The [GST/VAT Calculator](/finance/gst-vat-calculator/) handles both directions. The same trick finds a salary before a pay cut or a pre-sale price.

## A short checklist for any percentage claim

Before trusting a percentage, ask: what is the base? Has it changed between two percentages being combined? If a rate changed, is the claim in percent or percentage points? Working backwards, are you dividing by the multiplier? Those checks catch nearly every trap. The [Percentage Calculator](/math/percentage-calculator/) covers percentage change and reverse percentages — run this guide's examples through it.

## Sources

The formulas and methods above follow these references:

- [Khan Academy](https://www.khanacademy.org/) — free lessons on percentages and percentage change.
- [Investor.gov](https://www.investor.gov/) — U.S. SEC investor-education resource, including material on investment gains and losses.
- [Office for National Statistics](https://www.ons.gov.uk/) — UK national statistics authority; its publications distinguish percentage changes from percentage-point changes in rates.
