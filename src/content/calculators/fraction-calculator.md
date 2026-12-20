---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="fracA1">First Numerator</label>
        <div class="input-row">
          <input type="number" id="fracA1" value="3" step="1">
        </div>
      </div>

      <div class="form-group">
        <label for="fracB1">First Denominator</label>
        <div class="input-row">
          <input type="number" id="fracB1" value="4" step="1">
        </div>
      </div>

      <div class="form-group">
        <label for="fracOp">Operation</label>
        <div class="input-row">
          <select id="fracOp">
            <option value="add" selected>+ Add</option>
            <option value="sub">− Subtract</option>
            <option value="mul">× Multiply</option>
            <option value="div">÷ Divide</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="fracA2">Second Numerator</label>
        <div class="input-row">
          <input type="number" id="fracA2" value="5" step="1">
        </div>
      </div>

      <div class="form-group">
        <label for="fracB2">Second Denominator</label>
        <div class="input-row">
          <input type="number" id="fracB2" value="6" step="1">
        </div>
      </div>

      <p class="data-source-note">The answer is always simplified to lowest terms. For example, 3/4 + 5/6 = 38/24, which simplifies to 19/12.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Result</div>
      <div class="result-primary-value" id="resFracPrimary">19/12</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Mixed Number</span>
          <strong id="resFracMixed">1 7/12</strong>
        </div>
        <div class="breakdown-row">
          <span>Decimal</span>
          <strong id="resFracDecimal">1.5833</strong>
        </div>
        <div class="breakdown-row">
          <span>Simplified</span>
          <strong id="resFracSimplified">Simplified from 38/24 (÷2)</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyFracResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetFracForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "What is 3/4 plus 5/6?"
    a: "Use a common denominator of 24: 3/4 = 18/24 and 5/6 = 20/24, so the sum is 38/24. Dividing numerator and denominator by their greatest common divisor, 2, gives 19/12, which is 1 7/12 as a mixed number and about 1.5833 as a decimal."
  - q: "How do you simplify a fraction to lowest terms?"
    a: "Divide the numerator and denominator by their greatest common divisor (GCD) — the largest whole number that divides both exactly. For 38/24 the GCD is 2, giving 19/12, and 19 and 12 share no common factor larger than 1, so it cannot be reduced further."
  - q: "How do you divide one fraction by another?"
    a: "Multiply the first fraction by the reciprocal of the second — flip the second fraction upside down and multiply. For example, 3/4 ÷ 5/6 = 3/4 × 6/5 = 18/20, which simplifies to 9/10, or 0.9000 as a decimal."
  - q: "Can numerators or denominators be negative or zero?"
    a: "Numerators may be negative, and a negative denominator is moved onto the numerator, so 1/−2 is shown as −1/2. A denominator can never be zero, because division by zero is undefined, and dividing by a fraction whose numerator is zero is likewise rejected with an error."
---

## How to Use the Fraction Calculator

1. **Enter the First Fraction:** Type its numerator (the top number) and denominator (the bottom number) — for example, 3 and 4 for three-quarters. Whole numbers only; numerators may be negative.
2. **Choose an Operation:** Add, subtract, multiply, or divide.
3. **Enter the Second Fraction:** Type its numerator and denominator, such as 5 and 6. The result updates instantly, showing the simplified fraction as the headline answer, plus the mixed-number form, the decimal value, and a note explaining any simplification that was applied.

This is handy for checking homework, scaling recipe quantities such as 3/4 cup plus 5/6 cup, combining measurements in inches, or verifying that two fractions really are equivalent before you rely on them in a larger calculation.

## Fraction Formulas

<p class="formula-block">a/b + c/d = (a×d + c×b) / (b×d) &nbsp;·&nbsp; a/b − c/d = (a×d − c×b) / (b×d)</p>

<p class="formula-block">a/b × c/d = (a×c) / (b×d) &nbsp;·&nbsp; a/b ÷ c/d = (a×d) / (b×c)</p>

Addition and subtraction first rewrite both fractions over the common denominator b×d, then combine the numerators. Multiplication simply multiplies across, while division flips the second fraction and multiplies. In every case the raw answer is then divided top and bottom by the **greatest common divisor** of its numerator and denominator, which produces the fraction in lowest terms without changing its value.

### Worked Examples

- **Addition (the default):** **3/4 + 5/6** over a common denominator of 24 is 18/24 + 20/24 = **38/24**, which simplifies by ÷2 to **19/12** — that is **1 7/12** as a mixed number and **1.5833** as a decimal.
- **Multiplication:** **2/3 × 9/10** = 18/30, and dividing by the GCD of 6 gives **3/5**, or **0.6000**. Because the result is smaller than 1, there is no mixed-number form and that row shows a dash.
- **Subtraction with a negative answer:** **3/4 − 5/6** = 9/12 − 10/12 = **−1/12**, about **−0.0833**. The minus sign is always carried on the numerator, never the denominator.
- **Division:** **3/4 ÷ 5/6** = 3/4 × 6/5 = 18/20 = **9/10**, or **0.9000** — dividing by a fraction smaller than 1 makes the answer larger than what you started with.

## Assumptions & Limitations

- All four inputs must be whole numbers. Decimals such as 1.5 are rejected with an error and the results are blanked; write 1.5 as the fraction 3/2 instead. Numerators may be negative, and a negative denominator is normalised so the sign sits on the numerator.
- Denominators must not be zero, and you cannot divide by a fraction whose numerator is zero, because both mean dividing by zero. Either case shows an error rather than a guessed answer.
- The simplified fraction and mixed number are exact. The decimal is rounded to four decimal places, so a repeating decimal such as 1/3 shows as 0.3333 — use the fraction form when the exact value matters. Very large inputs whose intermediate products exceed JavaScript's safe-integer range are rejected instead of risking a silently rounded answer.
