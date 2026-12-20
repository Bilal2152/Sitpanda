---
ui: |
  <div class="calc-split"><div class="calc-inputs"><div class="form-group"><label for="rfCurrency">Currency</label><div class="input-row"><select id="rfCurrency"><option value="USD" selected>USD (US Dollar)</option><option value="GBP">GBP (British Pound)</option><option value="EUR">EUR (Euro)</option><option value="AED">AED (UAE Dirham)</option><option value="SAR">SAR (Saudi Riyal)</option><option value="INR">INR (Indian Rupee)</option><option value="PKR">PKR (Pakistani Rupee)</option></select></div></div><div class="form-group"><label for="rfBalance">Current Balance</label><div class="input-row"><span class="input-prefix" id="pfxRfBalance">USD</span><input type="number" id="rfBalance" value="300000" step="any"></div></div><div class="form-group"><label for="rfCurRate">Current Rate</label><div class="input-row"><input type="number" id="rfCurRate" value="6.5" step="any"><span class="input-suffix">% / yr</span></div></div><div class="form-group"><label for="rfCurYears">Years Remaining (current)</label><div class="input-row"><input type="number" id="rfCurYears" value="25" step="any"><span class="input-suffix">years</span></div></div><div class="form-group"><label for="rfNewRate">New Rate</label><div class="input-row"><input type="number" id="rfNewRate" value="5.5" step="any"><span class="input-suffix">% / yr</span></div></div><div class="form-group"><label for="rfNewYears">New Term</label><div class="input-row"><input type="number" id="rfNewYears" value="25" step="any"><span class="input-suffix">years</span></div></div><div class="form-group"><label for="rfClosing">Closing Costs</label><div class="input-row"><span class="input-prefix" id="pfxRfClosing">USD</span><input type="number" id="rfClosing" value="6000" step="any"></div></div><p class="data-source-note">Break-even counts the balance difference too, not just monthly saving: it is the first month cumulative interest saved covers closing costs. If that never happens within the loan term, the calculator says so.</p></div><div class="result-panel" aria-live="polite"><div class="result-primary-label">Monthly Saving</div><div class="result-primary-value" id="resRfSaving">USD 183</div><div class="result-breakdown"><div class="breakdown-row"><span>Current monthly payment</span><strong id="resRfCurPay">USD 2,026</strong></div><div class="breakdown-row"><span>New monthly payment</span><strong id="resRfNewPay">USD 1,842</strong></div><div class="breakdown-row"><span>Break-even point</span><strong id="resRfBreakEven">25 months</strong></div><div class="breakdown-row"><span>Total interest saved</span><strong id="resRfInterestSaved">USD 55,008</strong></div><div class="breakdown-row"><span>Net saving after closing costs</span><strong id="resRfNet">USD 49,008</strong></div></div><div class="calc-actions"><button type="button" class="btn-copy" id="copyRfResult">📋 Copy Result</button><button type="button" class="btn-reset" id="resetRfForm">↺ Reset</button></div></div></div>
faqs:
  - q: "How long is the break-even on refinancing $300,000 from 6.5% to 5.5%?"
    a: "The payment falls from about $2,026 to about $1,842 a month, saving roughly $183. With $6,000 of closing costs, the true break-even is about 25 months: cumulative interest saved first covers the closing costs then. The simple $6,000 \u00f7 $183 \u2248 33 months shortcut overstates it here because the lower-rate loan also pays down principal faster, so its balance is lower too. Sell or refinance again before break-even and it loses money."
  - q: "What if the new rate is higher than my current rate?"
    a: "Then the monthly saving is negative. Over the same or a longer term there is no break-even and the calculator says so plainly. A higher rate over a much shorter term can still cut total interest despite the higher payment, so the calculator compares cumulative interest rather than the monthly figure alone. Refinancing into a higher rate can also make sense to remove a co-borrower or switch from variable to fixed."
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

<p class="formula-block">Net position after m months = Interest saved over m months − Closing Costs</p>

Each payment is calculated with the standard amortisation formula from its balance, rate and term. Break-even is the first month the net position reaches zero. Counting interest saved — equivalently, payment savings minus any extra balance still owed on the new loan — means restarting into a longer term cannot fake an early break-even with a lower payment while the balance falls more slowly. If the net position never reaches zero within the longer loan's life, the calculator reports “Never within loan term” instead of inventing a date; if it crosses zero but ends negative, it labels the break-even temporary only. Total interest for each loan is payment × months − balance, and the difference is the lifetime saving before closing costs.

### Worked Example

Refinancing a $300,000 balance with 25 years left from **6.5% to 5.5%** drops the payment from about **$2,026 to $1,842**, saving **$183 a month**. With **$6,000** closing costs the true break-even is about **25 months**, and total interest falls by roughly **$55,008** — about **$49,008** net of closing costs if you keep the loan to term. If instead you moved house after two years, cumulative interest saved would be about $5,988 against $6,000 of costs: still (just) a loss, even though 24 × $183 of payment savings plus the lower balance owed almost covers it. The break-even, not the headline rate, is the decision number.

## Refinancing Traps to Avoid

Restarting the clock is the big one: refinancing a $300,000 loan with 20 years left at 6.5% into a fresh 30-year term at 5.5% cuts the payment by about $533 a month, yet total interest **rises** by about $76,399 because you pay for ten extra years. The old shortcut (closing costs ÷ monthly saving) would claim break-even in about 12 months, when the new balance is still about $3,522 higher and the true net position is about −$3,122. This calculator puts the first month ahead at 27 months, labels it temporary only, and shows the roughly $82,399 net loss by term end. Always compare total interest, which this calculator shows. Watch for "no-cost" refinances that roll fees into a higher rate or a bigger balance — enter those honestly as costs or a higher balance. And if you plan to move, sell or pay the loan off soon, even a genuinely lower rate may not reach break-even.

## Assumptions & Limitations

- Both rates are treated as fixed; taxes, insurance and PMI changes are excluded.
- Closing costs are paid upfront in cash; if they are rolled into the loan, add them to the balance instead.
- This is an educational estimate, not financial advice. Model extra payments on your current loan with the [Mortgage Payoff Calculator](/finance/mortgage-payoff-calculator/) — sometimes overpaying beats refinancing.

## Sources

The formulas, thresholds and methods above follow these references:

- [Consumer Financial Protection Bureau (CFPB)](https://www.consumerfinance.gov/) — U.S. consumer-finance guidance on mortgages, loans and debt repayment.
- [Investor.gov (U.S. Securities and Exchange Commission)](https://www.investor.gov/) — SEC investor-education site; saving, compounding and retirement basics.

