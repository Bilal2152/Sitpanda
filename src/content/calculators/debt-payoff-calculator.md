---
ui: |
  <div class="calc-split"><div class="calc-inputs"><div class="form-group"><label for="ccCurrency">Currency</label><div class="input-row"><select id="ccCurrency"><option value="USD" selected>USD (US Dollar)</option><option value="GBP">GBP (British Pound)</option><option value="EUR">EUR (Euro)</option><option value="AED">AED (UAE Dirham)</option><option value="SAR">SAR (Saudi Riyal)</option><option value="INR">INR (Indian Rupee)</option><option value="PKR">PKR (Pakistani Rupee)</option></select></div></div><div class="form-group"><label for="ccBalance">Card Balance</label><div class="input-row"><span class="input-prefix" id="pfxCcBalance">USD</span><input type="number" id="ccBalance" value="5000" step="any"></div></div><div class="form-group"><label for="ccApr">APR</label><div class="input-row"><input type="number" id="ccApr" value="22" step="any"><span class="input-suffix">% / yr</span></div></div><div class="form-group"><label for="ccPayment">Monthly Payment</label><div class="input-row"><span class="input-prefix" id="pfxCcPayment">USD</span><input type="number" id="ccPayment" value="150" step="any"></div></div><p class="data-source-note">Your payment must beat the first month’s interest, otherwise the balance never falls — the calculator will tell you if it does not. Payoff is simulated month by month to the true end; only a payoff over 1,000 years is refused, with an error instead of a truncated date.</p></div><div class="result-panel" aria-live="polite"><div class="result-primary-label">Time to Debt-Free</div><div class="result-primary-value" id="resCcTime">4 years 4 months (52 months)</div><div class="result-breakdown"><div class="breakdown-row"><span>Total interest paid</span><strong id="resCcInterest">USD 2,798</strong></div><div class="breakdown-row"><span>Total paid</span><strong id="resCcTotal">USD 7,798</strong></div><div class="breakdown-row"><span>First month’s interest</span><strong id="resCcFirstInterest">USD 92</strong></div><div class="breakdown-row"><span>Approximate debt-free date</span><strong id="resCcDate">—</strong></div></div><div class="calc-actions"><button type="button" class="btn-copy" id="copyCcResult">📋 Copy Result</button><button type="button" class="btn-reset" id="resetCcForm">↺ Reset</button></div></div></div>
faqs:
  - q: "How long does $5,000 at 22% APR take to clear at $150 a month?"
    a: "About 52 months \u2014 4 years 4 months \u2014 with roughly $2,798 of interest, so you pay about $7,798 in total for $5,000 of spending. Raising the payment to $300 a month clears it in about 21 months and cuts interest to roughly $1,022."
  - q: "Why does the calculator reject small payments?"
    a: "If your payment is less than or equal to the first month's interest ($5,000 \u00d7 22% \u00f7 12 \u2248 $92), the balance never falls and the debt is never repaid. The calculator shows an error instead of a fake payoff date \u2014 increase the payment above the monthly interest to get a real plan."
  - q: "Is paying the minimum enough?"
    a: "Minimum payments are designed to keep you in debt: as the balance falls, the minimum falls too, stretching repayment over many years. A fixed payment you can afford \u2014 even the amount of today's minimum, held constant \u2014 clears the card far faster, as the example above shows."
  - q: "Should I clear the card or save first?"
    a: "Card APRs around 20%+ are almost always the most expensive debt you have, so clearing them usually beats saving beyond a small emergency buffer. Every unit paid off is a guaranteed saving at the card's APR, which no savings account matches."
---

## How to Use the Credit Card Payoff Calculator

1. **Select your currency** and enter the **card balance** and its **APR**.
2. Enter the **fixed monthly payment** you can realistically make every month.
3. Read how long until you are **debt-free**, the **total interest**, and the approximate payoff date.

## How the Payoff Is Calculated

<p class="formula-block">Each month: Interest = Balance × APR ÷ 12; Balance = Balance + Interest − Payment</p>

The calculator repeats that step until the balance reaches zero, counting the months and adding up the interest. There is one hard rule: if the payment does not exceed the first month's interest, the balance never falls, so instead of showing a meaningless date the calculator asks for a higher payment. That threshold is the single most important number on a credit card statement. There is no silent cutoff: a payment only just above the first month's interest can legitimately take over a century, and the calculator shows that full term and interest. Only beyond 1,000 years (12,000 months) does it refuse and ask for a higher payment, rather than truncating the result.

### Worked Example

A **$5,000** balance at **22% APR** paid at **$150 a month** takes **52 months** and costs about **$2,798** in interest — over half the original balance again. Doubling the payment to **$300** clears it in about **21 months** with roughly **$1,022** of interest, saving about $1,776 and two and a half years. Even $50 extra (to $200) makes a large difference; try your own figures above and watch how sensitive the payoff date is to the payment, because every extra unit goes entirely to principal once interest is covered.

## Clearing Card Debt Faster

Stop adding new spending to the card while you repay it, or the target keeps moving. Pay as early in the month as you can, since interest accrues daily on most cards. If you have several cards, either attack the highest APR first (cheapest overall) or the smallest balance first (quickest win) — both work if you keep the total payment fixed as each card clears. Balance-transfer offers can help, but only if the transfer fee plus the promotional rate genuinely beats your current APR and you clear the balance before the promotion ends.

## Assumptions & Limitations

- APR is treated as fixed and interest as monthly; real cards compound daily, so figures are close estimates.
- No new purchases, fees or missed payments are modelled.
- This is an educational estimate, not financial advice. Model other borrowing with the [Loan Calculator](/finance/loan-calculator/) and rebuild savings with the [Savings Goal Calculator](/finance/savings-goal-calculator/).

## Sources

The formulas, thresholds and methods above follow these references:

- [Consumer Financial Protection Bureau (CFPB)](https://www.consumerfinance.gov/) — U.S. consumer-finance guidance on mortgages, loans and debt repayment.
- [Investor.gov (U.S. Securities and Exchange Commission)](https://www.investor.gov/) — SEC investor-education site; saving, compounding and retirement basics.

