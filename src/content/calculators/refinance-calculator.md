---
ui: |
  <div class="calc-split"><div class="calc-inputs"><div class="form-group"><label for="rfCurrency">Currency</label><div class="input-row"><select id="rfCurrency"><option value="USD" selected>USD (US Dollar)</option><option value="GBP">GBP (British Pound)</option><option value="EUR">EUR (Euro)</option><option value="AED">AED (UAE Dirham)</option><option value="SAR">SAR (Saudi Riyal)</option><option value="INR">INR (Indian Rupee)</option><option value="PKR">PKR (Pakistani Rupee)</option></select></div></div><div class="form-group"><label for="rfBalance">Current Balance</label><div class="input-row"><span class="input-prefix" id="pfxRfBalance">USD</span><input type="number" id="rfBalance" value="300000" step="any"></div></div><div class="form-group"><label for="rfCurRate">Current Rate</label><div class="input-row"><input type="number" id="rfCurRate" value="6.5" step="any"><span class="input-suffix">% / yr</span></div></div><div class="form-group"><label for="rfCurYears">Years Remaining (current)</label><div class="input-row"><input type="number" id="rfCurYears" value="25" step="any"><span class="input-suffix">years</span></div></div><div class="form-group"><label for="rfNewRate">New Rate</label><div class="input-row"><input type="number" id="rfNewRate" value="5.5" step="any"><span class="input-suffix">% / yr</span></div></div><div class="form-group"><label for="rfNewYears">New Term</label><div class="input-row"><input type="number" id="rfNewYears" value="25" step="any"><span class="input-suffix">years</span></div></div><div class="form-group"><label for="rfClosing">Closing Costs</label><div class="input-row"><span class="input-prefix" id="pfxRfClosing">USD</span><input type="number" id="rfClosing" value="6000" step="any"></div></div><p class="data-source-note">Break-even is closing costs divided by monthly saving: refinance only pays off if you keep the new loan longer than that.</p></div><div class="result-panel" aria-live="polite"><div class="result-primary-label">Monthly Saving</div><div class="result-primary-value" id="resRfSaving">USD 183</div><div class="result-breakdown"><div class="breakdown-row"><span>Current monthly payment</span><strong id="resRfCurPay">USD 2,026</strong></div><div class="breakdown-row"><span>New monthly payment</span><strong id="resRfNewPay">USD 1,842</strong></div><div class="breakdown-row"><span>Break-even point</span><strong id="resRfBreakEven">33 months</strong></div><div class="breakdown-row"><span>Total interest saved</span><strong id="resRfInterestSaved">USD 55,008</strong></div><div class="breakdown-row"><span>Net saving after closing costs</span><strong id="resRfNet">USD 49,008</strong></div></div><div class="calc-actions"><button type="button" class="btn-copy" id="copyRfResult">📋 Copy Result</button><button type="button" class="btn-reset" id="resetRfForm">↺ Reset</button></div></div></div>
faqs:
  - q: "How long is the break-even on refinancing $300,000 from 6.5% to 5.5%?"
    a: "The payment falls from about $2,026 to about $1,842 a month, saving roughly $183. With $6,000 of closing costs, break-even is $6,000 \u00f7 $183 \u2248 33 months. Keep the new loan longer than that and the refinance is ahead; sell or refinance again sooner and it loses money."
  - q: "What if the new rate is higher than my current rate?"
    a: "Then the monthly saving is negative and there is no break-even \u2014 the calculator says so plainly. Refinancing into a higher rate can still make sense to change term, remove a co-borrower or switch from variable to fixed, but it will not save interest."
  - q: "Should I refinance into a shorter term?"
    a: "A shorter term usually raises the monthly payment but cuts total interest sharply and builds equity faster. Compare total interest saved, not just the monthly figure: enter the shorter term above and check both numbers before deciding."
  - q: "What costs should I include in closing costs?"
    a: "Origination and application fees, appraisal, title and recording charges, and any points you pay to buy the rate down. Prepaid taxes and insurance are not really a cost of refinancing, since you would pay them anyway \u2014 leave those out for a fair break-even."
---

## How to Use the Mortgage Refinance Calculator

1. **Select your currency** and enter your **current balance**, **current rate** and **years remaining**.
2. Enter the **new rate** and **new term** you have been quoted, plus the **closing costs** of switching.
3. Read the **monthly saving**, the **break-even point** in months, and the **total interest saved** over the life of the loan.

## Break-Even Formula

<p class="formula-block">Break-even (months) = Closing Costs ÷ (Current Payment − New Payment)</p>

Each payment is calculated with the standard amortisation formula from its balance, rate and term. Total interest for each loan is payment × months − balance, and the difference is the lifetime saving before closing costs. If the new payment is not lower than the current one, there is no break-even: the calculator reports that instead of inventing a date.

### Worked Example

Refinancing a $300,000 balance with 25 years left from **6.5% to 5.5%** drops the payment from about **$2,026 to $1,842**, saving **$183 a month**. With **$6,000** closing costs the break-even is about **33 months**, and total interest falls by roughly **$55,008** — about **$49,008** net of closing costs if you keep the loan to term. If instead you moved house after two years, you would have saved only 24 × $183 ≈ $4,400 against $6,000 of costs: a loss. The break-even, not the headline rate, is the decision number.

## Refinancing Traps to Avoid

Restarting the clock is the big one: refinancing a loan with 20 years left into a fresh 30-year term can cut the monthly payment while **increasing** total interest, because you pay for ten extra years. Always compare total interest, which this calculator shows. Watch for "no-cost" refinances that roll fees into a higher rate or a bigger balance — enter those honestly as costs or a higher balance. And if you plan to move, sell or pay the loan off soon, even a genuinely lower rate may not reach break-even.

## Assumptions & Limitations

- Both rates are treated as fixed; taxes, insurance and PMI changes are excluded.
- Closing costs are paid upfront in cash; if they are rolled into the loan, add them to the balance instead.
- This is an educational estimate, not financial advice. Model extra payments on your current loan with the [Mortgage Payoff Calculator](/finance/mortgage-payoff-calculator/) — sometimes overpaying beats refinancing.

## Sources

The formulas, thresholds and methods above follow these references:

- [Consumer Financial Protection Bureau (CFPB)](https://www.consumerfinance.gov/) — U.S. consumer-finance guidance on mortgages, loans and debt repayment.
- [Investor.gov (U.S. Securities and Exchange Commission)](https://www.investor.gov/) — SEC investor-education site; saving, compounding and retirement basics.

