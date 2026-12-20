---
ui: |
  <div class="calc-split"><div class="calc-inputs"><div class="form-group"><label for="mpCurrency">Currency</label><div class="input-row"><select id="mpCurrency"><option value="USD" selected>USD (US Dollar)</option><option value="GBP">GBP (British Pound)</option><option value="EUR">EUR (Euro)</option><option value="AED">AED (UAE Dirham)</option><option value="SAR">SAR (Saudi Riyal)</option><option value="INR">INR (Indian Rupee)</option><option value="PKR">PKR (Pakistani Rupee)</option></select></div></div><div class="form-group"><label for="mpBalance">Remaining Balance</label><div class="input-row"><span class="input-prefix" id="pfxMpBalance">USD</span><input type="number" id="mpBalance" value="300000" step="any"></div></div><div class="form-group"><label for="mpRate">Interest Rate</label><div class="input-row"><input type="number" id="mpRate" value="6" step="any"><span class="input-suffix">% / yr</span></div></div><div class="form-group"><label for="mpYears">Remaining Term</label><div class="input-row"><input type="number" id="mpYears" value="25" step="any"><span class="input-suffix">years</span></div></div><div class="form-group"><label for="mpExtra">Extra Monthly Payment</label><div class="input-row"><span class="input-prefix" id="pfxMpExtra">USD</span><input type="number" id="mpExtra" value="200" step="any"></div></div><div class="form-group"><label for="mpLump">One-Time Lump Sum (optional)</label><div class="input-row"><span class="input-prefix" id="pfxMpLump">USD</span><input type="number" id="mpLump" value="0" step="any"></div></div><p class="data-source-note">Extra payments go straight to principal, so every extra unit also removes the interest that unit would have accrued for the rest of the term.</p></div><div class="result-panel" aria-live="polite"><div class="result-primary-label">Interest Saved</div><div class="result-primary-value" id="resMpSaved">USD 60,313</div><div class="result-breakdown"><div class="breakdown-row"><span>Monthly payment (without extra)</span><strong id="resMpPayment">USD 1,933</strong></div><div class="breakdown-row"><span>Payoff time with extra</span><strong id="resMpTime">20 years 4 months (244 months)</strong></div><div class="breakdown-row"><span>Time saved</span><strong id="resMpSavedTime">4 years 8 months earlier</strong></div><div class="breakdown-row"><span>Total interest with extra</span><strong id="resMpInterest">USD 219,558</strong></div><div class="breakdown-row"><span>Approximate payoff date</span><strong id="resMpDate">—</strong></div></div><div class="calc-actions"><button type="button" class="btn-copy" id="copyMpResult">📋 Copy Result</button><button type="button" class="btn-reset" id="resetMpForm">↺ Reset</button></div></div></div>
faqs:
  - q: "How much does an extra $200 a month save on a $300,000 mortgage at 6%?"
    a: "With 25 years remaining the payment is about $1,933 a month and total interest about $279,871. Adding $200 a month to principal clears the loan in 244 months instead of 300 \u2014 4 years 8 months early \u2014 and cuts interest to about $219,558, saving roughly $60,313."
  - q: "Is a lump sum or extra monthly payments better?"
    a: "For the same total amount, earlier money wins: a lump sum today removes principal (and all its future interest) immediately, while monthly extras remove it gradually. In practice the best plan is the one you will actually keep \u2014 many people combine a modest monthly extra with occasional lump sums from bonuses."
  - q: "Does the extra payment reduce my required monthly payment?"
    a: "No. Unless your lender agrees to recast the loan, the required payment stays the same; the extra simply shortens the term. That is why the interest saving is so large \u2014 you skip the final, interest-heavy years entirely."
  - q: "Should I pay off my mortgage early or invest instead?"
    a: "Compare the mortgage rate with the after-tax, risk-adjusted return you realistically expect from investing. Paying down a 6% mortgage is a guaranteed 6% saving; investing might beat it but is not guaranteed. Keep an emergency fund and any employer pension match first, and check for prepayment penalties."
---

## How to Use the Mortgage Payoff Calculator

1. **Select your currency** (USD by default) and enter the **remaining balance**, **interest rate** and **years left** on your mortgage.
2. Enter an **extra monthly payment** — even a small amount — and optionally a **one-time lump sum** you could pay today.
3. Read the **interest saved**, the new payoff time, and how many years earlier you would be mortgage-free.

## How Extra Payments Work

<p class="formula-block">Monthly payment = Balance × r ÷ (1 − (1 + r)^−n), where r = annual rate ÷ 12</p>

The calculator first works out your standard monthly payment from the balance, rate and remaining term, then simulates the loan month by month twice: once with normal payments, and once with your extra amount added to principal every month (plus any lump sum at the start). The difference in total interest and in months is your saving. Because interest is charged on the outstanding balance, principal removed early also removes every future month of interest on that principal — which is why modest extras have an outsized effect.

### Worked Example

A $300,000 balance at 6% with 25 years left costs about **$1,933 a month** and **$279,871** in total interest. Adding **$200 a month** clears it in **244 months (20 years 4 months)** instead of 300, with interest of about **$219,558** — a saving of roughly **$60,313** and 4 years 8 months of payments. Doubling the extra to $400 would save roughly twice as much again and finish sooner still; try it above and watch the saving grow faster than the extra amount, because each payment also cancels its own future interest.

## Before You Overpay

Check your mortgage terms for **prepayment penalties** or annual overpayment limits — some fixed-rate deals cap penalty-free overpayments at a percentage of the balance each year. Keep an emergency fund first: money paid into a mortgage is hard to get back quickly. If you have more expensive debt (credit cards, personal loans), clear that first, since its rate is almost certainly higher. Finally, tell your lender the extra is for **principal reduction**, not an advance on next month's payment, so it is applied the way this calculator assumes.

## Assumptions & Limitations

- The rate is assumed fixed for the whole remaining term; if your rate changes, re-run the numbers.
- Taxes, insurance, PMI and fees are excluded — only principal and interest are modelled.
- The payoff date is approximate, counted from the current month.
- This is an educational estimate, not financial advice. Compare the [Mortgage Calculator](/finance/mortgage-calculator/) for a new loan and the [Refinance Calculator](/finance/refinance-calculator/) if a lower rate is available.

## Sources

The formulas, thresholds and methods above follow these references:

- [Consumer Financial Protection Bureau (CFPB)](https://www.consumerfinance.gov/) — U.S. consumer-finance guidance on mortgages, loans and debt repayment.
- [Investor.gov (U.S. Securities and Exchange Commission)](https://www.investor.gov/) — SEC investor-education site; saving, compounding and retirement basics.

