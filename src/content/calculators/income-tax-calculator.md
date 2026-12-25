---
ui: |
  <div class="calc-split"><div class="calc-inputs"><div class="form-group"><label for="taxCurrency">Currency</label><div class="input-row"><select id="taxCurrency"><option value="USD" selected>USD (US Dollar)</option><option value="GBP">GBP (British Pound)</option><option value="EUR">EUR (Euro)</option><option value="AED">AED (UAE Dirham)</option><option value="SAR">SAR (Saudi Riyal)</option><option value="INR">INR (Indian Rupee)</option><option value="PKR">PKR (Pakistani Rupee)</option></select></div></div><div class="form-group"><label for="taxIncome">Annual Income</label><div class="input-row"><span class="input-prefix" id="pfxTaxIncome">USD</span><input type="number" id="taxIncome" value="80000" step="any"></div></div><div class="form-group"><label for="taxDeductions">Deductions / Allowances</label><div class="input-row"><span class="input-prefix" id="pfxTaxDeductions">USD</span><input type="number" id="taxDeductions" value="10000" step="any"></div></div><div class="form-group"><label for="taxBrackets">Tax Brackets — one per line: threshold rate%</label><div class="input-row"><textarea id="taxBrackets" rows="5" style="flex:1;width:100%;border:none;outline:none;background:transparent;color:var(--ink);font:inherit;font-weight:600;padding:11px 14px;resize:vertical;">0 0
      10000 10
      40000 20
      100000 30</textarea></div></div><p class="data-source-note">Illustrative example brackets only — not any country’s tax law. Replace them with your own country’s current brackets (threshold where each rate starts, then the rate) before relying on the estimate.</p></div><div class="result-panel" aria-live="polite"><div class="result-primary-label">Estimated Income Tax</div><div class="result-primary-value" id="resTaxTax">USD 9,000</div><div class="result-breakdown"><div class="breakdown-row"><span>Taxable income</span><strong id="resTaxTaxable">USD 70,000</strong></div><div class="breakdown-row"><span>Effective rate (of gross income)</span><strong id="resTaxEffective">11.25%</strong></div><div class="breakdown-row"><span>Marginal rate (top bracket)</span><strong id="resTaxMarginal">20%</strong></div><div class="breakdown-row"><span>Take-home pay</span><strong id="resTaxTakeHome">USD 71,000</strong></div></div><div class="calc-actions"><button type="button" class="btn-copy" id="copyTaxResult">📋 Copy Result</button><button type="button" class="btn-reset" id="resetTaxForm">↺ Reset</button></div></div></div>
faqs:
  - q: "How is tax worked out on $80,000 with $10,000 of deductions in the example?"
    a: "Taxable income is $70,000. Using the illustrative brackets: the first $10,000 is taxed at 0%, the next $30,000 at 10% ($3,000), and the remaining $30,000 at 20% ($6,000) \u2014 total tax $9,000. That is an effective rate of 11.25% of gross income, a marginal rate of 20%, and take-home pay of $71,000."
  - q: "What is the difference between marginal and effective tax rate?"
    a: "The marginal rate is the rate on your next unit of income \u2014 the top bracket you reach. At taxable income exactly on a threshold, the next unit falls in the bracket starting there: taxable income of exactly $40,000 under the illustrative brackets has a marginal rate of 20%, not 10%. The effective rate is total tax divided by total income, and is always lower in a progressive system because lower slices of income are taxed at lower rates. A pay rise into a higher bracket only taxes the slice above the threshold at the higher rate."
  - q: "How do I enter my own country\u2019s brackets?"
    a: "One bracket per line: the income threshold where the rate starts, a space, then the rate percentage. For example, a 0% band up to 12,000, then 20%, then 40% above 50,000 would be entered as three lines: 0 0, 12000 20, 50000 40. Use your tax authority\u2019s current published thresholds."
  - q: "Does this include social security, payroll taxes or credits?"
    a: "No. It estimates income tax from the brackets you enter, after the deductions you enter. Payroll/social contributions, tax credits, capital-gains treatment and local taxes vary too much by country to model generically \u2014 add them separately or consult a tax professional."
---

## How to Use the Income Tax Estimator

1. **Select your currency** and enter your **annual income** and any **deductions or allowances**.
2. Edit the **tax brackets**: one per line, as *threshold rate%* — the income level where each rate starts. The prefilled brackets are an **illustrative example only, not any country's law**; replace them with your tax authority's current thresholds.
3. Read the **estimated tax**, **effective rate**, **marginal rate** and **take-home pay**.

## How Progressive Tax Works

<p class="formula-block">Tax = Σ (income slice inside each bracket × that bracket's rate)</p>

Progressive systems tax income in slices: only the part of your income inside a bracket is taxed at that bracket's rate. That is why moving into a higher bracket never makes you worse off overall — the higher rate applies only to the slice above the threshold, while everything below keeps its lower rate. The calculator walks your taxable income through the brackets you entered, slice by slice, exactly as a tax authority does.

### Worked Example

With income of **$80,000** and deductions of **$10,000**, taxable income is **$70,000**. Under the illustrative brackets (0% to $10,000, 10% to $40,000, 20% to $100,000, 30% above): tax is $0 + 10% × $30,000 + 20% × $30,000 = **$9,000**. The **effective rate** is $9,000 ÷ $80,000 = **11.25%**, the **marginal rate** is **20%**, and take-home pay is **$71,000**. Compare that with a flat 20% on everything, which would be $14,000 — the slice system is worth $5,000 here. At a threshold exactly — say taxable income of **$40,000** — tax is 10% × $30,000 = **$3,000** and the marginal rate is already **20%**, because the next unit of income is taxed in the bracket that starts at $40,000.

## Using Your Real Brackets

Find your country's current income-tax thresholds from its official tax authority, convert any monthly thresholds to annual, and enter them in ascending order starting from 0. If your system has a personal allowance, either enter it as deductions or as a 0% first bracket — not both. Married/joint filing, pension contributions and charitable deductions usually enter through the deductions field. Because thresholds and rates change with budgets, re-check them each tax year.

## Assumptions & Limitations

- Illustrative brackets only until you replace them; no country's law is built in.
- Payroll/social-security contributions, credits and local taxes are excluded.
- This is an educational estimate, not tax advice. Convert pay periods with the [Salary Converter](/finance/salary-calculator/) and plan long-term saving with the [Retirement Corpus Calculator](/finance/retirement-calculator/).

## Sources

Background references only: the prefilled brackets on this page are an illustrative example and do **not** come from these sources or any country's law. Use references like these to find your own official brackets, then enter them above:

- [OECD Taxing Wages](https://www.oecd.org/en/publications/taxing-wages-2026_3a5169ef-en.html) — comparative data on how personal income tax and social contributions apply to wages across OECD countries.
- [IRS — Federal income tax rates and brackets](https://www.irs.gov/filing/federal-income-tax-rates-and-brackets) — an example of an official source: current U.S. federal brackets, if those are the brackets you want to enter.

