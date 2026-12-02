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
          <span>Value + Percentage (Y + Result)</span>
          <strong id="resPctAdded">2,875</strong>
        </div>
        <div class="breakdown-row">
          <span>Value − Percentage (Y − Result)</span>
          <strong id="resPctSubtracted">2,125</strong>
        </div>
        <div class="breakdown-row">
          <span>Decimal Multiplier</span>
          <strong id="resPctDecimal">0.15</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyPctResult">📋 Copy Result</button>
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
    a: "Subtract the initial value from the final value, divide that difference by the initial value, and multiply by 100: % Change = [(New − Old) ÷ Old] × 100."
---

## How to Use the Percentage Calculator

1. **Choose Calculation Type:**
   - **What is X% of Y?** — Ideal for discounts, sales tax, tips, and commission.
   - **X is what % of Y?** — Ideal for Matric/FSc/University exam marks, budget shares, and completion rates.
   - **Percentage Increase / Decrease** — Ideal for price hikes, salary increments, and profit/loss comparisons.
2. **Enter Your Two Numbers:** Type values in **X** and **Y** (decimals and negative values are supported).
3. **Read Instant Breakdown:** View the main answer along with the added (`+`) and discounted (`−`) totals.

## Core Percentage Formulas

### 1. Percentage of a Number ($X\%$ of $Y$)

$$\text{Result} = \frac{X}{100} \times Y$$

### 2. Percentage Share ($X$ out of $Y$)

$$\text{Percentage} = \left(\frac{X}{Y}\right) \times 100$$

### 3. Percentage Change (From $X$ to $Y$)

$$\text{Percentage Change} = \left(\frac{Y - X}{|X|}\right) \times 100$$

### Worked Examples

- **Shopping Discount:** An item costs **2,500** with a **15% discount**: $0.15 \times 2,500 = \mathbf{375}$ off, leaving a final price of **2,125**.
- **Exam Marks:** Scoring **425** out of **500** total marks: $(425 \div 500) \times 100 = \mathbf{85\%}$.
- **Price Hike:** A product rises from **200** to **250**: $[(250 - 200) \div 200] \times 100 = \mathbf{+25\%\text{ increase}}$.

## Assumptions & Limitations

- Calculations are exact up to standard floating-point precision and formatted cleanly for readability.
- In **Percentage Change** mode, the starting value ($X$) cannot be zero because division by zero is undefined.

## Frequently Asked Questions

### How do you calculate a percentage of a number?
Convert the percentage to a decimal by dividing by `100` and multiply by the base number: $(X \div 100) \times Y$.

### How do I find what percentage one number is of another (such as exam marks)?
Divide the obtained score by the maximum total and multiply by `100`: $(\text{Part} \div \text{Whole}) \times 100$.

### How do you calculate percentage increase or decrease between two numbers?
Compute $\frac{\text{New Value} - \text{Old Value}}{\text{Old Value}} \times 100$. A positive answer indicates an increase; a negative answer indicates a decrease.
