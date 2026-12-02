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

      <p class="data-source-note" id="taxSourceNote">Loading FBR slab dataset...</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Net Monthly Take-Home Pay</div>
      <div class="result-primary-value" id="resMonthlyNet">PKR 0</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Monthly Income Tax</span>
          <strong id="resMonthlyTax">PKR 0</strong>
        </div>
        <div class="breakdown-row">
          <span>Annual Gross Salary</span>
          <strong id="resAnnualGross">PKR 0</strong>
        </div>
        <div class="breakdown-row">
          <span>Annual Income Tax</span>
          <strong id="resAnnualTax">PKR 0</strong>
        </div>
        <div class="breakdown-row">
          <span>Annual Net Take-Home</span>
          <strong id="resAnnualNet">PKR 0</strong>
        </div>
        <div class="breakdown-row">
          <span>Effective Tax Rate</span>
          <strong id="resEffectiveRate">0.00%</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyTaxResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetTaxForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "What is the tax-free salary limit in Pakistan?"
    a: "Under standard FBR salaried individual tax slabs, annual taxable salary up to PKR 600,000 (PKR 50,000 per month) is exempt from income tax."
  - q: "How is monthly salary tax calculated by employers in Pakistan?"
    a: "Employers annualize your taxable monthly salary (multiply by 12), apply the progressive FBR slab formula to find total annual tax, and divide the annual tax by 12 to deduct monthly withholding tax."
  - q: "Is medical allowance exempt from salary tax in Pakistan?"
    a: "Under the Second Schedule of the Income Tax Ordinance, medical allowance up to 10% of basic salary is generally exempt if free medical treatment or hospitalization reimbursement is not provided by the employer."
---

## How to Use the Pakistan Salary Tax Calculator

1. **Select Income Frequency:** Choose whether you are entering your **Monthly Salary** or **Annual Salary**.
2. **Enter Gross Salary:** Type your total gross salary in Pakistani Rupees (PKR) or drag the slider for instant adjustments.
3. **Optional Exempt Allowance:** If your salary package includes a tax-exempt medical allowance, enter the monthly exempt portion so it is deducted before slab computation.
4. **Review Breakdown:** The panel immediately displays your **Net Monthly Take-Home Pay**, monthly withholding tax, annual tax liability, and effective tax rate.

## How FBR Salaried Income Tax Works

In Pakistan, salaried individuals (where salary income exceeds 75% of total taxable income) are taxed on a **progressive slab system**:

- Your **monthly taxable income** is multiplied by **12** to determine your **annual taxable income**.
- Each income bracket has a **fixed base tax** plus a **marginal percentage** applied only to the amount exceeding that slab's minimum threshold.
- If annual taxable income exceeds **PKR 10,000,000**, an additional surcharge applies on the gross tax payable as defined in the Finance Act.

### Worked Example

Suppose an employee earns a taxable monthly salary of **PKR 150,000**:

1. **Annual Taxable Income:** $\text{PKR } 150,000 \times 12 = \text{PKR } 1,800,000$
2. **Applicable Slab:** PKR 1,200,001 to PKR 2,200,000 (Fixed tax of PKR 30,000 + 15% of amount exceeding PKR 1,200,000)
3. **Excess Amount:** $\text{PKR } 1,800,000 - \text{PKR } 1,200,000 = \text{PKR } 600,000$
4. **Annual Tax:** $\text{PKR } 30,000 + (15\% \times 600,000) = \text{PKR } 30,000 + \text{PKR } 90,000 = \text{PKR } 120,000$
5. **Monthly Tax Deduction:** $\text{PKR } 120,000 \div 12 = \text{PKR } 10,000$
6. **Net Monthly Take-Home:** $\text{PKR } 150,000 - \text{PKR } 10,000 = \text{PKR } 140,000$

## Assumptions & Limitations

- Calculations assume standard **salaried individual** status (salary > 75% of total income). Non-salaried / business AOP slabs differ.
- Personal tax credits (such as approved pension fund contributions, charitable donations under Section 61, or full-time teacher/researcher reductions where applicable) are not automatically deducted.
- Always verify final annual tax returns with your payroll department or a certified tax consultant using official [FBR Pakistan](https://fbr.gov.pk/) notifications.

## Frequently Asked Questions

### What is the tax-free salary limit in Pakistan?
Under standard FBR salaried individual tax slabs, annual taxable salary up to **PKR 600,000** (**PKR 50,000 per month**) is 0% tax-free.

### How is monthly salary tax calculated by employers in Pakistan?
Employers project your annual taxable salary by multiplying monthly taxable pay by 12, compute the annual tax from the applicable slab, and deduct one-twelfth ($\frac{1}{12}$) each month.

### Is medical allowance exempt from salary tax in Pakistan?
Generally, medical allowance up to **10% of basic salary** is exempt from income tax provided the employment contract does not include separate medical reimbursement or hospitalization coverage.
