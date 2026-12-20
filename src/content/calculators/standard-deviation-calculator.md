---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group"><label for="sdInput">Numbers (separated by commas, spaces, or new lines)</label><div class="input-row"><textarea id="sdInput" rows="4" placeholder="e.g. 2, 4, 4, 4, 5, 5, 7, 9" style="flex:1;width:100%;border:none;outline:none;background:transparent;color:var(--ink);font:inherit;font-weight:600;padding:11px 14px;resize:vertical;">2, 4, 4, 4, 5, 5, 7, 9</textarea></div></div>
      <p class="data-source-note">Use population σ when your numbers are the complete set; sample s when they are a sample of a larger group.</p>
    </div>
    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Population Standard Deviation (σ)</div>
      <div class="result-primary-value" id="resSdPop">2.00</div>
      <div class="result-breakdown">
        <div class="breakdown-row"><span>Sample Standard Deviation (s)</span><strong id="resSdSample">2.14</strong></div>
        <div class="breakdown-row"><span>Mean</span><strong id="resSdMean">5.00</strong></div>
        <div class="breakdown-row"><span>Population Variance (σ²)</span><strong id="resSdVarPop">4.00</strong></div>
        <div class="breakdown-row"><span>Sample Variance (s²)</span><strong id="resSdVarSample">4.57</strong></div>
        <div class="breakdown-row"><span>Count</span><strong id="resSdCount">8</strong></div>
      </div>
      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copySdResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetSdForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "What is the standard deviation of 2, 4, 4, 4, 5, 5, 7, 9?"
    a: "The mean is 5. The squared differences from the mean add up to 32, so the population variance is 32 ÷ 8 = 4 and the population standard deviation is √4 = 2.00. Treating the same numbers as a sample gives s = √(32 ÷ 7) ≈ 2.14."
  - q: "What is the difference between population and sample standard deviation?"
    a: "Population standard deviation (σ) divides by the count n and suits a complete dataset, such as every student's mark in a class. Sample standard deviation (s) divides by n − 1 (Bessel's correction) and suits a sample used to estimate a larger group's spread, such as surveying 100 customers."
  - q: "What does a standard deviation of 2 actually mean?"
    a: "It means values typically sit about 2 units away from the mean. In the default dataset the mean is 5, and most values fall between 3 and 7 — one standard deviation either side. A larger standard deviation means more spread; zero means every value is identical."
  - q: "Why does the calculator need at least two numbers?"
    a: "Sample standard deviation divides by n − 1, which is zero for a single value, so spread is undefined. With two or more numbers both σ and s can be calculated. Non-numeric entries are named in an error so you can fix them."
---

## How to Use the Standard Deviation Calculator

1. **Enter Your Numbers:** Type or paste values separated by commas, spaces, or new lines — for example exam marks, daily temperatures, or product weights from a spreadsheet column.
2. **Read Both Standard Deviations:** The headline figure is the **population standard deviation (σ)**, with the **sample standard deviation (s)**, mean, both variances, and the count shown below. Results update as you type.
3. **Choose the Right One:** If your numbers are the complete set you care about, use σ. If they are a sample standing in for a larger group, use s, which is always slightly larger.

Standard deviation measures spread: how far values typically lie from their mean. Two classes can share a mean mark of 70 while one is tightly grouped and the other ranges from 30 to 100 — the standard deviation exposes that difference instantly, which is why it underpins quality control, finance risk, and science results.

## Standard Deviation Formulas

<p class="formula-block">σ = √( Σ(x − μ)² ÷ n ) &nbsp;·&nbsp; s = √( Σ(x − x̄)² ÷ (n − 1) )</p>

For each value, subtract the mean, square the difference, and add all the squares together. Dividing by n gives the population variance; dividing by n − 1 gives the sample variance (Bessel's correction, which corrects the bias of estimating a population from a sample). The standard deviation is the square root of the variance, returning the spread to the original units.

### Worked Examples

- **The classic dataset (the default):** **2, 4, 4, 4, 5, 5, 7, 9** has mean **5**. The squared differences sum to 32, so σ² = 32 ÷ 8 = **4.00** and σ = **2.00**, while s² = 32 ÷ 7 ≈ **4.57** and s ≈ **2.14**.
- **A small sample:** **1, 2, 3** has mean 2 and squared differences summing to 2, giving σ = √(2 ÷ 3) ≈ **0.82** and s = √(2 ÷ 2) = **1.00**.
- **No spread at all:** **7, 7, 7, 7** has mean 7 and every difference is zero, so both standard deviations are **0.00** — the signature of perfectly consistent data.

## Assumptions & Limitations

- At least two numbers are required, because sample standard deviation divides by n − 1. Decimals and negative numbers are fully supported; any entry that is not a number is named in an error message and the results are blanked.
- Standard deviation is sensitive to outliers: one extreme value inflates it sharply. For heavily skewed data, compare it with the median and range from the Average Calculator before drawing conclusions.
- Results are rounded to two decimal places for display. The underlying calculation uses full precision, but if you need more digits for research work, treat the displayed value as rounded, not exact.
