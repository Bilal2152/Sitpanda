---
quickAnswer: "Stacked discounts multiply, they do not add: 20% off followed by 10% off leaves you paying 72% of the original price, a 28% saving — not 30%. To find an original price, divide what you paid by what remains after the discount: $72 after 28% off means the original was $72 ÷ 0.72 = $100. And markup is not margin: buying at $80 and selling at $100 is a 25% markup but only a 20% margin."
faqs:
  - q: "Why is 20% off plus an extra 10% off only 28% off in total?"
    a: "Because the second discount applies to the already-reduced price, not the original. On $200, 20% off gives $160, then 10% off $160 gives $144. You saved $56 on $200, which is 28% — not the $60 a single 30% discount would save. Stacked discounts multiply: 0.80 × 0.90 = 0.72, so you pay 72% of the original."
  - q: "How do I find the original price after a discount?"
    a: "Divide the price you paid by the fraction that remained. If you paid $63 after 30% off, the remaining fraction is 0.70, so the original price was $63 ÷ 0.70 = $90. Adding 30% back onto $63 gives $81.90, which is wrong, because the 30% was taken off the larger original amount."
  - q: "What is the difference between markup and margin?"
    a: "Both describe the same profit against different bases. Buying at $80 and selling at $100 makes $20 profit: markup is $20 ÷ $80 = 25% (profit on cost), while margin is $20 ÷ $100 = 20% (profit on selling price). Pricing for a 30% margin on a $60 cost means charging $60 ÷ 0.70 = $85.71, not the $78 a 30% markup gives."
  - q: "Is sales tax calculated before or after a discount?"
    a: "In many places, tax is charged on the discounted price you actually pay for the goods. A $200 item at 25% off costs $150, and 8% tax on $150 is $12, for a $162 total. Rules vary by jurisdiction and by discount type — manufacturer coupons are treated differently from store discounts in some places — so check the receipt rather than assuming."
---

Sale signs are designed to be read quickly and calculated slowly. "20% off, plus an extra 10% off at the till" sounds like 30% off; it is not. "Was $90, now $63" invites you to check the claim; most people check it wrong. And behind the counter, markup and margin — two words for the same $20 — quietly produce different prices. This guide works through the four pieces of discount maths that come up again and again: stacked discounts, finding the original price, markup versus margin, and tax after a discount. One honest note on scope: SitPanda's [Discount Calculator](/everyday/discount-calculator/) currently handles a single percentage off — the stacked, reverse, margin and tax cases below are worked by hand in this guide so you can check any offer yourself, and they complement our guide to [percentage increase and decrease](/guides/percentage-increase-decrease-explained/), which covers the underlying percentage rules.

## The one idea behind all discount maths

A percentage off means you pay the rest. 20% off means paying 80% — multiply by **0.80**. 10% off means multiply by **0.90**. 25% off, multiply by **0.75**. Once discounts are written as multipliers, every problem in this guide becomes simple multiplication or division, and the traps become obvious. The [Percentage Calculator](/math/percentage-calculator/) shows each of these forms with the formula stated, which is a good way to build the habit.

## Stacked discounts multiply, they do not add

Take a $200 jacket with 20% off, plus an extra 10% off at the till:

1. After 20% off: $200 × 0.80 = **$160**
2. After the extra 10% off: $160 × 0.90 = **$144**
3. Total saving: $200 − $144 = **$56**, which is $56 ÷ $200 = **28% off**

Not 30%. The second discount is smaller in cash terms because it applies to $160, not $200 — 10% of the reduced price is $16, not $20. In multiplier form: 0.80 × 0.90 = 0.72, so you pay 72% of the original, a 28% saving. A single 30% discount would have left $140; stacking quietly keeps $4. The order makes no difference — 10% then 20% also gives $144, because multiplication commutes — but the total is always less than the sum of the percentages. The same logic exposes "buy one, get one half price": two $60 items cost $60 + $30 = $90 instead of $120, an effective **25% off**, not 50%. And "3 for 2" on three $40 items means paying $80 instead of $120, an effective **33.3% off** — and only if you actually wanted all three. Before any stacked offer impresses you, convert it to the multiplier and the final price, ideally with the [Discount Calculator](/everyday/discount-calculator/) rather than mental arithmetic in a queue.

## Reverse discounts: finding the original price

Shops quote the saving; checking it means working backwards. If you paid $72 after 28% off, what was the original price? You paid 72% of it, so:

<p class="formula-block">Original price = price paid ÷ (1 − discount rate) = $72 ÷ 0.72 = $100</p>

The tempting shortcut — add 28% back onto $72 — gives $92.16 and is wrong, because the 28% was taken off the larger original amount, not off what you paid. Another example: $63 after 30% off means the original was $63 ÷ 0.70 = **$90**, not the $81.90 that adding 30% to $63 produces. And $85 after 15% off means an original of $85 ÷ 0.85 = **$100**. Division by the remaining fraction is the whole method. It is also how to sanity-check a "was/now" ticket: if the sign claims 30% off a $90 item, the till price should be $90 × 0.70 = $63 — if it rings up higher, the discount is not what the sign says. Our [percentage increase and decrease guide](/guides/percentage-increase-decrease-explained/) explains why percentage changes do not reverse symmetrically: a fall of 28% needs a rise of about 38.9% to undo it, which is exactly the gap between $72 and $100.

## Markup vs margin: same profit, different base

Sellers meet the mirror-image trap. Buy an item for $80 and sell it for $100, and the profit is $20 either way — but:

- **Markup** measures profit against cost: $20 ÷ $80 = **25%**
- **Margin** measures profit against selling price: $20 ÷ $100 = **20%**

Confusing them misprices products. Suppose an item costs $60 and you want a 30% margin. The price must satisfy: profit is 30% of the price, so cost is 70% of the price, giving price = $60 ÷ 0.70 = **$85.71**. If instead you apply a 30% markup, you charge $60 × 1.30 = **$78**, and your actual margin is $18 ÷ $78 ≈ **23.1%** — nearly seven points short of target, on every sale. The conversion runs both ways: margin = markup ÷ (1 + markup), so a 25% markup is a 20% margin, and a 100% markup (doubling the cost) is a 50% margin, never 100%. The [Profit Margin Calculator](/finance/profit-margin-calculator/) converts between cost, price, markup and margin so the base is never ambiguous, and the [Break-Even Calculator](/finance/break-even-calculator/) shows how many units at that margin cover fixed costs.

## Tax after a discount

Where sales tax or VAT applies, the order of operations matters for the receipt even when the maths looks interchangeable. In many jurisdictions, tax is charged on the **discounted price actually paid** for the goods. A $200 item at 25% off costs $200 × 0.75 = **$150**; 8% tax on $150 is **$12**; total **$162**. If tax were charged on the pre-discount $200, it would be $16 and the total $166 — a $4 difference that depends entirely on local rules. Those rules genuinely vary: some places tax the price after a store discount but before a manufacturer's coupon, because the retailer is reimbursed for the coupon; VAT-inclusive pricing, common outside the United States, hides the tax inside the ticket price altogether, so a discount reduces the tax element proportionally. The [GST/VAT Calculator](/finance/gst-vat-calculator/) adds or extracts tax at any rate, which makes it easy to check a receipt line by line. The practical rule: calculate the discount first, then ask what amount the tax was actually charged on, and verify it rather than assuming the till did what the sign implied.

## Percentage points, "up to", and other sale language

Three more phrases deserve the multiplier treatment. First, **percentage points are not percent**: a discount deepening from 20% to 30% off is a rise of ten percentage points, but the price falls from 0.80 to 0.70 of the original — a further 12.5% cut on the already-reduced price (0.70 ÷ 0.80 = 0.875). Second, **"up to 50% off"** describes the single deepest cut in the shop, not the typical one; the item in your hand may be 10% off, and only its own ticket multiplier matters. Third, a **fixed amount off a threshold** — "$20 off when you spend $100" — is worth 20% at exactly $100, but only 10% if you spend $200 to use it, and nothing at all if it persuades you to buy $30 of things you did not want to reach the threshold. In each case the cure is the same: ignore the headline, write down the price before, the price after, and divide. The ratio is the real discount, whatever the sign calls it. That habit also protects against inflated "was" prices, where an item briefly listed at $100 and sold at $70 for most of the year is advertised as 30% off; the arithmetic is correct and the saving is still imaginary, because the reference price was never the normal one. Consumer-protection rules in many places require the "was" price to be a genuine former price — one more reason to check the multiplier and the history, not just the percentage.

## A quick checklist before you pay

Convert every percentage to its multiplier (20% off → ×0.80) and multiply stacked offers together instead of adding them. Work backwards with division to check "was" prices. If you sell, state whether your percentage is markup on cost or margin on price before setting prices from it. And confirm the tax base on the receipt. Four habits, each a single multiplication or division, cover nearly every discount claim you will meet — and the [Discount Calculator](/everyday/discount-calculator/) handles the single-percentage case instantly when the numbers are less round than the examples here.

## Sources and limits

All examples are worked from the stated multipliers and rounded to the nearest cent; tax treatment of discounts varies by jurisdiction and discount type, so local rules and the actual receipt govern. This guide is educational and does not constitute tax or pricing advice for a specific business.

**Linked sources:**

- [U.S. Federal Trade Commission (FTC)](https://www.ftc.gov/) — consumer guidance on advertised prices, sale claims and deceptive pricing practices.
- [Investor.gov](https://www.investor.gov/) — U.S. SEC investor-education resource, including percentage and margin basics.
