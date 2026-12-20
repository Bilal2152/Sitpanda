---
ui: |
  <div class="calc-split"><div class="calc-inputs"><div class="form-group"><label for="retCurrency">Currency</label><div class="input-row"><select id="retCurrency"><option value="USD" selected>USD (US Dollar)</option><option value="GBP">GBP (British Pound)</option><option value="EUR">EUR (Euro)</option><option value="AED">AED (UAE Dirham)</option><option value="SAR">SAR (Saudi Riyal)</option><option value="INR">INR (Indian Rupee)</option><option value="PKR">PKR (Pakistani Rupee)</option></select></div></div><div class="form-group"><label for="retAge">Current Age</label><div class="input-row"><input type="number" id="retAge" value="30" step="any"><span class="input-suffix">years</span></div></div><div class="form-group"><label for="retRetireAge">Retirement Age</label><div class="input-row"><input type="number" id="retRetireAge" value="65" step="any"><span class="input-suffix">years</span></div></div><div class="form-group"><label for="retSavings">Current Savings</label><div class="input-row"><span class="input-prefix" id="pfxRetSavings">USD</span><input type="number" id="retSavings" value="20000" step="any"></div></div><div class="form-group"><label for="retMonthly">Monthly Contribution</label><div class="input-row"><span class="input-prefix" id="pfxRetMonthly">USD</span><input type="number" id="retMonthly" value="500" step="any"></div></div><div class="form-group"><label for="retReturn">Expected Annual Return</label><div class="input-row"><input type="number" id="retReturn" value="7" step="any"><span class="input-suffix">% / yr</span></div></div><div class="form-group"><label for="retInflation">Inflation (optional)</label><div class="input-row"><input type="number" id="retInflation" value="3" step="any"><span class="input-suffix">% / yr</span></div></div><p class="data-source-note">A projection, not a guarantee: returns vary year to year, so treat the result as a planning estimate and revisit it regularly.</p></div><div class="result-panel" aria-live="polite"><div class="result-primary-label">Projected Retirement Corpus</div><div class="result-primary-value" id="resRetCorpus">USD 1,130,650</div><div class="result-breakdown"><div class="breakdown-row"><span>In today’s money (after inflation)</span><strong id="resRetToday">USD 401,814</strong></div><div class="breakdown-row"><span>Total contributions</span><strong id="resRetContrib">USD 230,000</strong></div><div class="breakdown-row"><span>Investment growth</span><strong id="resRetGrowth">USD 900,650</strong></div><div class="breakdown-row"><span>Years to retirement</span><strong id="resRetYears">35 years</strong></div></div><div class="calc-actions"><button type="button" class="btn-copy" id="copyRetResult">📋 Copy Result</button><button type="button" class="btn-reset" id="resetRetForm">↺ Reset</button></div></div></div>
faqs:
  - q: "How much will $500 a month from age 30 to 65 grow to at 7%?"
    a: "With $20,000 already saved, monthly contributions of $500 for 35 years at a steady 7% annual return project to about $1,130,650. You contributed $230,000 of that; roughly $900,650 is investment growth. After 3% inflation it is worth about $401,814 in today's money."
  - q: "Why does starting early matter so much?"
    a: "Compounding needs time. The same $500 a month started at 40 instead of 30 has ten fewer years to grow and ends far lower, even though contributions only fall by $60,000. Early contributions are the hardest-working money in the whole plan."
  - q: "What return should I assume?"
    a: "Use a cautious long-run figure for your asset mix \u2014 many planners use 5\u20137% nominal for a diversified portfolio \u2014 and remember it is an average, not a promise. Try 5% and 7% above to see the range, and plan around the lower end."
  - q: "Does this include a pension or social security?"
    a: "No. This projects only the savings you enter. Add any workplace pension, state pension or other income separately when judging whether the corpus is enough, and remember tax on withdrawals is not modelled."
---

## How to Use the Retirement Corpus Calculator

1. **Select your currency** and enter your **current age** and **target retirement age**.
2. Enter **savings so far**, your **monthly contribution**, and a cautious **expected annual return**.
3. Add **inflation** to see the corpus in today's money — the figure that tells you what it will actually buy.

## Projection Formula

<p class="formula-block">Corpus = Savings × (1 + r)^n + Monthly × (((1 + r)^n − 1) ÷ r), r = return ÷ 12, n = months</p>

Your existing savings compound for the whole period, and each monthly contribution compounds from the month it is made — the standard future-value-of-an-annuity formula. The "today's money" figure divides the nominal corpus by (1 + inflation)^years, converting a future headline number into purchasing power you can judge against today's prices.

### Worked Example

Starting at **30** with **$20,000** saved, adding **$500 a month** until **65** at **7%** a year projects to about **$1,130,650**. Total contributions are $230,000, so roughly **$900,650** — about 80% of the final pot — is investment growth, not money you paid in. At **3% inflation**, that corpus buys what about **$401,814** buys today. Both numbers matter: the first is what the statement will say, the second is what your retirement will feel like. Raising the contribution to $650 a month, or starting five years earlier, moves the result more than hoping for a higher return.

## Making the Projection Realistic

Returns do not arrive smoothly: a crash just before retirement hurts far more than one at 35, which is why many people shift toward safer assets as retirement nears. Fees matter too — a 1% annual charge compounds against you exactly as returns compound for you. Review the plan yearly, raise contributions with pay rises, and treat any employer pension match as part of your pay: leaving it unclaimed is leaving money behind. If the projected corpus falls short, the levers, in order of reliability, are contribute more, retire later, spend less in retirement — not assume a heroic return.

## Assumptions & Limitations

- Constant return and inflation; no tax, fees, pension or state benefits are included.
- Contributions are assumed monthly and uninterrupted until retirement age.
- This is a projection for education, not a guarantee or financial advice. Explore growth mechanics with the [Compound Interest Calculator](/finance/compound-interest-calculator/) and targets with the [Savings Goal Calculator](/finance/savings-goal-calculator/).

## Sources

The formulas, thresholds and methods above follow these references:

- [Consumer Financial Protection Bureau (CFPB)](https://www.consumerfinance.gov/) — U.S. consumer-finance guidance on mortgages, loans and debt repayment.
- [Investor.gov (U.S. Securities and Exchange Commission)](https://www.investor.gov/) — SEC investor-education site; saving, compounding and retirement basics.

