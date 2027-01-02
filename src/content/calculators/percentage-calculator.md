---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="pctMode">Calculation Type</label>
        <div class="input-row">
          <select id="pctMode">
            <option value="of" selected>What is X% of Y? (Percentage of a Number)</option>
            <option value="iswhat">X is what % of Y? (Exam Marks / Share %)</option>
            <option value="change">Percentage Increase / Decrease (From X to Y)</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="pctValA" id="pctLabelA">Percentage (X %)</label>
        <div class="input-row">
          <input type="number" id="pctValA" value="15" step="any">
          <span class="input-suffix" id="pctSuffixA">%</span>
        </div>
      </div>

      <div class="form-group">
        <label for="pctValB" id="pctLabelB">Total Value (Y)</label>
        <div class="input-row">
          <input type="number" id="pctValB" value="2500" step="any">
          <span class="input-suffix" id="pctSuffixB">Value</span>
        </div>
      </div>

      <p class="data-source-note" id="pctFormulaHint">Formula: (X ÷ 100) × Y</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label" id="resPctLabel">15% of 2,500</div>
      <div class="result-primary-value" id="resPctMain">375</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span id="resPctAddedLabel">Value + Percentage (Y + Result)</span>
          <strong id="resPctAdded">2,875</strong>
        </div>
        <div class="breakdown-row">
          <span id="resPctSubtractedLabel">Value − Percentage (Y − Result)</span>
          <strong id="resPctSubtracted">2,125</strong>
        </div>
        <div class="breakdown-row">
          <span id="resPctDecimalLabel">Decimal Multiplier</span>
          <strong id="resPctDecimal">0.15</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyPctResult">Copy Result</button>
        <button type="button" class="btn-reset" id="resetPctForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How do you calculate a percentage of a number?"
    a: "Multiply the number by the percentage and divide by 100. For example, 15% of 2,500 is (15 ÷ 100) × 2,500 = 375."
  - q: "How do I find what percentage one number is of another (such as exam marks)?"
    a: "Divide the obtained part by the total value and multiply by 100: Percentage = (Obtained ÷ Total) × 100. For example, 425 out of 500 is (425 ÷ 500) × 100 = 85%."
  - q: "How do you calculate percentage increase or decrease between two numbers?"
    a: "Subtract the initial value from the final value, divide that difference by the absolute value of the initial value, and multiply by 100: % Change = [(New − Old) ÷ |Old|] × 100. Negative values work too: a rise from −100 to 50 is a +150% change."
  - q: "What percentage increase undoes a 20% decrease?"
    a: "A 25% increase. A value of 100 falls to 80 after a 20% decrease, and 80 increased by 25% returns to 100. In general, undoing a decrease of d% needs an increase of d divided by (100 minus d), times 100."
  - q: "How do I calculate a percentage discount quickly?"
    a: "Find 10% by moving the decimal point one place, then build the discount from pieces: 15% is 10% plus half of 10%, 25% is a quarter, and 20% is a fifth. On 2,500, a 15% discount is 250 plus 125, which is 375, leaving 2,125 to pay."
  - q: "What is the difference between percent and percentage points?"
    a: "Percentage points measure the arithmetic difference between two percentages: a rate moving from 10% to 12% rose by 2 percentage points. The percent change in the rate itself is 20%, because 2 is a fifth of the original 10."
  - q: "Can a percentage be more than 100%?"
    a: "Yes. Percentages above 100% describe amounts larger than the reference value: 150% of 200 is 300, and sales rising from 200 to 500 is a 150% increase. Only shares of a fixed whole, such as exam marks, are capped at 100%."
---

## How to Use the Percentage Calculator

1. **Choose Calculation Type:**
   - **What is X% of Y?** — Ideal for discounts, sales tax, tips, and commission.
   - **X is what % of Y?** — Ideal for Matric/FSc/University exam marks, budget shares, and completion rates.
   - **Percentage Increase / Decrease** — Ideal for price hikes, salary increments, and profit/loss comparisons.
2. **Enter Your Two Numbers:** Type values in **X** and **Y** (decimals and negative values are supported).
3. **Read Instant Breakdown:** View the main answer along with the added (`+`) and discounted (`−`) totals.

## Core Percentage Formulas

### 1. Percentage of a Number (X% of Y)

<p class="formula-block">Result = (X ÷ 100) × Y</p>

### 2. Percentage Share (X out of Y)

<p class="formula-block">Percentage = (X ÷ Y) × 100</p>

### 3. Percentage Change (From X to Y)

<p class="formula-block">Percentage Change = [(Y − X) ÷ |X|] × 100</p>

### Worked Examples

- **Shopping Discount:** An item costs **2,500** with a **15% discount**: 0.15 × 2,500 = **375** off, leaving a final price of **2,125**.
- **Exam Marks:** Scoring **425** out of **500** total marks: (425 ÷ 500) × 100 = **85%**.
- **Price Hike:** A product rises from **200** to **250**: [(250 - 200) ÷ 200] × 100 = **+25% increase**.
- **Negative Values:** Decimals and negatives are supported in every mode: **−50% of 200 = −100**, **−50 out of 200 = −25%**, and a move from **−100 to 50** is [(50 − (−100)) ÷ |−100|] × 100 = **+150%**. Only a zero divisor is rejected — a share of zero, or percentage change from zero.


## Common Percentages at a Glance

Percentages are fractions of 100, so the everyday benchmarks are worth memorising: 50% is a half, 25% a quarter, 20% a fifth, 12.5% an eighth and 10% a tenth. Applied to 2,500 — a price, a salary or an exam total scaled up:

| Percentage | Fraction | Value of 2,500 |
| --- | ---: | ---: |
| 1% | 1/100 | 25.00 |
| 5% | 1/20 | 125.00 |
| 10% | 1/10 | 250.00 |
| 12.5% | 1/8 | 312.50 |
| 15% | 3/20 | 375.00 |
| 20% | 1/5 | 500.00 |
| 25% | 1/4 | 625.00 |
| 50% | 1/2 | 1,250.00 |
| 75% | 3/4 | 1,875.00 |
| 90% | 9/10 | 2,250.00 |

Mental shortcuts follow from the table: find 10% by moving the decimal point, halve it for 5%, double it for 20%, and add pieces together — 15% of 2,500 is 250 + 125 = 375. The [Discount Calculator](/everyday/discount-calculator/) applies the same maths to sale prices, and the [Tip Calculator](/everyday/tip-calculator/) to restaurant bills.

## Why +50% Then −50% Does Not Bring You Back

Percentage changes are not symmetric, because each change applies to a different base. Starting from 100:

| Change applied twice | After increase | After equal decrease | Net result |
| --- | ---: | ---: | ---: |
| +10% then −10% | 110.00 | 99.00 | −1.00 (−1%) |
| +25% then −25% | 125.00 | 93.75 | −6.25 (−6.25%) |
| +50% then −50% | 150.00 | 75.00 | −25.00 (−25%) |
| +100% then −100% | 200.00 | 0.00 | −100.00 (−100%) |

The decrease is calculated on the larger, increased amount, so it removes more than the increase added. The reverse also holds: after a 50% fall, you need a 100% rise just to get back to the start. This asymmetry is why investment losses hurt more than equal-sized gains help, and why a salary cut of 20% needs a 25% raise to undo. The [Investment Return Calculator](/finance/investment-return-calculator/) shows the effect on real portfolios, and the [Profit Margin Calculator](/finance/profit-margin-calculator/) separates margin from markup, another pair of percentages that are often confused.

## Percentage Points vs Percent

When the thing changing is itself a percentage — an interest rate, a tax rate, an approval rating — the difference is measured in **percentage points**, which is not the same as a percent change:

| Rate moves | Change in percentage points | Percent change in the rate |
| --- | ---: | ---: |
| 10% → 12% | +2 points | +20% |
| 5% → 4% | −1 point | −20% |
| 40% → 50% | +10 points | +25% |

Saying "rates rose 2%" when they moved from 10% to 12% understates a 20% relative increase; careful reporting says "2 percentage points". The distinction matters in loan quotes too — compare offers in the [EMI Calculator](/finance/emi-calculator/) by total interest rather than by how a rate change is phrased.

## Reverse Percentages: Finding the Original Value

Sometimes you know the result after a percentage was applied and need the starting value. Divide by the multiplier instead of subtracting the percentage:

| Situation | Calculation | Original value |
| --- | --- | ---: |
| Price is 80 after a 20% discount | 80 ÷ 0.80 | 100 |
| Price is 250 after a 25% increase | 250 ÷ 1.25 | 200 |
| Invoice total 1,180 includes 18% tax | 1,180 ÷ 1.18 | 1,000 |

Subtracting 20% of 80 gives 64, which is wrong — the discount was 20% of the original 100, not of the reduced price. The [GST / VAT Calculator](/finance/gst-vat-calculator/) automates the tax version of this reversal, and the [Fraction Calculator](/math/fraction-calculator/) and [Ratio Calculator](/math/ratio-calculator/) cover the neighbouring ways of expressing parts of a whole.


## Percentages in Exams, Budgets and Statistics

The share mode answers the questions that come up most often outside shopping. Exam marks are a share: 425 out of 500 is 85%, and the same division converts any score to a percentage for comparing subjects with different totals. Budget shares work identically — if rent is 1,200 of a 4,000 monthly income, housing takes 30% of pay, a figure lenders and budgeting rules of thumb use directly. Completion rates, pass rates and survey results are shares too, which is why they are always reported against their total: 90% sounds decisive until you learn it is 9 out of 10 responses. Whenever a percentage is quoted at you, asking "percent of what?" is the fastest sanity check there is. The [Average Calculator](/math/average-calculator/) pairs well with this page for class and survey data.

## A discount followed by tax is not the discount you think

A USD 100 item at 20% off, with 10% tax added at the till, does not cost USD 90. The discount applies first: USD 100 × 0.80 = USD 80. Tax then applies to the discounted price: USD 80 × 1.10 = **USD 88**. The net effect is 12% below the original price, not 10%, because the two percentages act on different bases — first on USD 100, then on USD 80.

The same base-shifting explains the classic trap elsewhere on this page: a price that rises 50% and then falls 50% ends at 75% of where it started, not back at the beginning. Whenever two percentages appear in one transaction, write them as multipliers in order — 0.80 × 1.10 = 0.88 — and read the answer off the product. Adding or subtracting the percentage numbers themselves is where most everyday percentage errors are born.

## Assumptions & Limitations

- Calculations are exact up to standard floating-point precision and formatted cleanly for readability.
- In **Percentage Change** mode, the starting value (X) cannot be zero because division by zero is undefined; likewise the total (Y) cannot be zero in share mode. Negative starting values use |X| as the base, so the sign of the change follows the direction of movement.

