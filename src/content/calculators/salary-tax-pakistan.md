---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="payPeriod">Income Frequency</label>
        <div class="input-row">
          <select id="payPeriod">
            <option value="monthly" selected>Monthly Salary</option>
            <option value="annual">Annual Salary</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="salaryInput">
          <span>Gross Salary</span>
          <span id="salaryRangeLabel">PKR 150,000</span>
        </label>
        <div class="input-row">
          <span class="input-prefix">PKR</span>
          <input type="number" id="salaryInput" value="150000" min="0" step="1000">
        </div>
        <input type="range" id="salarySlider" min="0" max="1500000" step="5000" value="150000">
      </div>

      <div class="form-group">
        <label for="exemptAllowance">Monthly Tax-Exempt Medical Allowance (Optional)</label>
        <div class="input-row">
          <span class="input-prefix">PKR</span>
          <input type="number" id="exemptAllowance" value="0" min="0" step="500">
        </div>
      </div>

      <p class="data-source-note" id="taxSourceNote">Dataset: FBR Tax Year 2026-27 (Finance Act 2026) • Reviewed: 2026-12-08</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Net Monthly Take-Home Pay</div>
      <div class="result-primary-value" id="resMonthlyNet">PKR 144,000</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Monthly Income Tax</span>
          <strong id="resMonthlyTax">PKR 6,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Annual Gross Salary</span>
          <strong id="resAnnualGross">PKR 1,800,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Annual Income Tax</span>
          <strong id="resAnnualTax">PKR 72,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Annual Net Take-Home</span>
          <strong id="resAnnualNet">PKR 1,728,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Effective Tax Rate</span>
          <strong id="resEffectiveRate">4.00%</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyTaxResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetTaxForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "What is the tax-free salary limit in Pakistan for Tax Year 2026-27?"
    a: "Under the Finance Act 2026 salaried individual tax slabs, annual taxable salary up to PKR 600,000 (PKR 50,000 per month) is 0% tax-free."
  - q: "How is monthly salary tax calculated by employers in Pakistan?"
    a: "Employers annualize your taxable monthly salary (multiply by 12), apply the progressive FBR slab formula to find total annual tax, and divide the annual tax by 12 to deduct monthly withholding tax."
  - q: "Does the 10% high-earner surcharge apply to salaried individuals in Tax Year 2026-27?"
    a: "No. Under the Finance Act 2026 salaried table, no surcharge applies to salaried individuals across any of the 8 income brackets."
  - q: "Is medical allowance exempt from salary tax in Pakistan?"
    a: "Under the Second Schedule of the Income Tax Ordinance, medical allowance up to 10% of basic salary is generally exempt if free medical treatment or hospitalization reimbursement is not provided by the employer."
---

## How to Use the Pakistan Salary Tax Calculator

1. **Select Income Frequency:** Choose whether you are entering your **Monthly Salary** or **Annual Salary**.
2. **Enter Gross Salary:** Type your total gross salary in Pakistani Rupees (PKR) or drag the slider for instant adjustments.
3. **Optional Exempt Allowance:** If your salary package includes a tax-exempt medical allowance, enter the monthly exempt portion so it is deducted before slab computation.
4. **Review Breakdown:** The panel immediately displays your **Net Monthly Take-Home Pay**, monthly withholding tax, annual tax liability, and effective tax rate.

## FBR Salaried Income Tax Slabs (Tax Year 2026–27)

Per the **Finance Act 2026** (First Schedule, Part I, Division I of the Income Tax Ordinance, 2001), where salary income exceeds 75% of total taxable income, the following **8 progressive slabs** apply with **zero surcharge**:

| Annual Taxable Salary (PKR) | Fixed Base Tax (PKR) | Marginal Rate on Excess |
| :--- | :--- | :--- |
| Up to 600,000 | 0 | **0%** |
| 600,001 – 1,200,000 | 0 | **1%** of amount exceeding 600,000 |
| 1,200,001 – 2,200,000 | 6,000 | **11%** of amount exceeding 1,200,000 |
| 2,200,001 – 3,200,000 | 116,000 | **20%** of amount exceeding 2,200,000 |
| 3,200,001 – 4,100,000 | 316,000 | **25%** of amount exceeding 3,200,000 |
| 4,100,001 – 5,600,000 | 541,000 | **29%** of amount exceeding 4,100,000 |
| 5,600,001 – 7,000,000 | 976,000 | **32%** of amount exceeding 5,600,000 |
| Above 7,000,000 | 1,424,000 | **35%** of amount exceeding 7,000,000 |

### Worked Example (Tax Year 2026–27)

Suppose an employee earns a taxable monthly salary of **PKR 150,000**:

1. **Annual Taxable Income:** PKR 150,000 × 12 = **PKR 1,800,000**
2. **Applicable Slab:** PKR 1,200,001 to PKR 2,200,000 (Fixed tax of PKR 6,000 + 11% of amount exceeding PKR 1,200,000)
3. **Excess Amount:** PKR 1,800,000 − PKR 1,200,000 = **PKR 600,000**
4. **Annual Tax:** PKR 6,000 + (11% × 600,000) = PKR 6,000 + PKR 66,000 = **PKR 72,000**
5. **Monthly Tax Deduction:** PKR 72,000 ÷ 12 = **PKR 6,000**
6. **Net Monthly Take-Home:** PKR 150,000 − PKR 6,000 = **PKR 144,000**

## Assumptions & Limitations

- Calculations assume standard **salaried individual** status (salary > 75% of total income). Non-salaried / business AOP slabs differ.
- Personal tax credits (such as approved pension fund contributions, charitable donations under Section 61, or full-time teacher/researcher reductions where applicable) are not automatically deducted.
- Need to convert hourly, daily, or weekly pay into monthly/annual figures first? Use our [Salary & Wage Converter](/finance/salary-calculator/).
- Always verify final annual tax returns with your payroll department or a certified tax consultant using official [FBR Pakistan](https://fbr.gov.pk/) notifications.

## Frequently Asked Questions

### What is the tax-free salary limit in Pakistan for Tax Year 2026-27?
Under the Finance Act 2026 salaried individual tax slabs, annual taxable salary up to **PKR 600,000** (**PKR 50,000 per month**) is 0% tax-free.

### How is monthly salary tax calculated by employers in Pakistan?
Employers project your annual taxable salary by multiplying monthly taxable pay by 12, compute the annual tax from the applicable slab, and deduct one-twelfth (1/12) each month.

### Does the 10% high-earner surcharge apply to salaried individuals in Tax Year 2026-27?
No. Under the Finance Act 2026 salaried table, no surcharge applies to salaried individuals across any income bracket.
