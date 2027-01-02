---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="loanCurrency">Currency</label>
        <div class="input-row">
          <select id="loanCurrency">
            <option value="PKR">PKR</option>
            <option value="USD" selected>USD (US Dollar)</option>
            <option value="GBP">GBP (British Pound)</option>
            <option value="EUR">EUR (Euro)</option>
            <option value="AED">AED (UAE Dirham)</option>
            <option value="INR">INR (Indian Rupee)</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="loanAmount">
          <span>Loan Principal Amount</span>
          <span id="loanAmountLabel">USD 25,000</span>
        </label>
        <div class="input-row">
          <span class="input-prefix" id="pfxLoanAmt">USD</span>
          <input type="number" id="loanAmount" value="25000" min="1000" step="500">
        </div>
        <input type="range" id="loanAmountSlider" aria-label="Loan Principal Amount slider" min="1000" max="250000" step="1000" value="25000">
      </div>

      <div class="form-group">
        <label for="loanRate">
          <span>Annual Interest Rate (APR)</span>
          <span id="loanRateLabel">11.0%</span>
        </label>
        <div class="input-row">
          <input type="number" id="loanRate" value="11" min="0" max="60" step="0.1">
          <span class="input-suffix">% / yr</span>
        </div>
        <input type="range" id="loanRateSlider" aria-label="Annual Interest Rate (APR) slider" min="1" max="35" step="0.25" value="11">
      </div>

      <div class="form-group">
        <label for="loanTermYears">
          <span>Loan Term (Years)</span>
          <span id="loanTermLabel">5 Years (60 mos)</span>
        </label>
        <div class="input-row">
          <input type="number" id="loanTermYears" value="5" min="0.5" max="40" step="0.5">
          <span class="input-suffix">Years</span>
        </div>
        <input type="range" id="loanTermSlider" aria-label="Loan Term (Years) slider" min="1" max="30" step="1" value="5">
      </div>

      <div class="form-group">
        <label for="loanExtraPayment">Optional Extra Monthly Payment</label>
        <div class="input-row">
          <span class="input-prefix" id="pfxLoanExtra">USD</span>
          <input type="number" id="loanExtraPayment" value="0" min="0" step="25">
        </div>
      </div>

      <p class="data-source-note">Standard reducing-balance amortization formula • Interest is calculated monthly on remaining principal.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Monthly Loan Payment</div>
      <div class="result-primary-value" id="resLoanMonthly">USD 544</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Loan Principal</span>
          <strong id="resLoanPrincipal">USD 25,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Interest Payable</span>
          <strong id="resLoanInterest">USD 7,614</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Amount Repaid</span>
          <strong id="resLoanTotalPaid">USD 32,614</strong>
        </div>
        <div class="breakdown-row">
          <span>Payoff Duration</span>
          <strong id="resLoanPayoffTime">60 Months (5.0 yrs)</strong>
        </div>
        <div class="breakdown-row">
          <span>Interest Saved via Extra Pay</span>
          <strong id="resLoanSaved">USD 0</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyLoanResult">Copy Result</button>
        <button type="button" class="btn-reset" id="resetLoanForm">↺ Reset</button>
      </div>
    </div>
  </div>

  <div class="compare-bar">
    <label class="compare-toggle" for="cmpLoanOn">
      <input type="checkbox" id="cmpLoanOn" data-compare-toggle="1" aria-controls="cmpLoanPanel" aria-expanded="false">
      <span>Compare two scenarios</span>
    </label>
    <span class="compare-hint">For example two APRs, two terms, or paying extra each month.</span>
  </div>
  <div class="compare-panel" id="cmpLoanPanel" hidden>
    <h2>Compare loan offers side by side</h2>
    <p class="compare-sub">Scenario A is the calculator above. Edit Scenario B to compare — the difference column is B minus A, and the share link carries both scenarios.</p>
    <button type="button" class="compare-copy-btn" id="cmpLoanCopyA">Copy Scenario A into B</button>
    <div class="compare-inputs">
        <div class="form-group">
          <label for="cmpLoanAmount">Scenario B — Loan Principal Amount</label>
          <div class="input-row"><span class="input-prefix" id="cmpLoanPfxAmt">USD</span><input type="number" id="cmpLoanAmount" data-compare-field="1" value="25000" min="0" step="500"></div>
        </div>
        <div class="form-group">
          <label for="cmpLoanRate">Scenario B — Annual Interest Rate (APR)</label>
          <div class="input-row"><input type="number" id="cmpLoanRate" data-compare-field="1" value="9" min="0" step="0.1"><span class="input-suffix">% / yr</span></div>
        </div>
        <div class="form-group">
          <label for="cmpLoanTermYears">Scenario B — Term (Years)</label>
          <div class="input-row"><input type="number" id="cmpLoanTermYears" data-compare-field="1" value="5" min="0" step="0.5"><span class="input-suffix">Years</span></div>
        </div>
        <div class="form-group">
          <label for="cmpLoanExtra">Scenario B — Extra Monthly Payment</label>
          <div class="input-row"><span class="input-prefix" id="cmpLoanPfxExtra">USD</span><input type="number" id="cmpLoanExtra" data-compare-field="1" value="0" min="0" step="25"></div>
        </div>
    </div>
    <p class="compare-error" id="cmpLoanError" role="alert"></p>
    <p class="compare-verdict" id="cmpLoanVerdict" aria-live="polite"></p>
    <div class="compare-table-wrap">
      <table class="compare-table">
        <caption>Loan Scenario A vs Scenario B, using the same reducing-balance schedule as the calculator above.</caption>
        <thead><tr><th scope="col">Metric</th><th scope="col">Scenario A</th><th scope="col">Scenario B</th><th scope="col">Difference (B − A)</th></tr></thead>
        <tbody>
            <tr><td>Monthly payment (including extra)</td><td id="cmpLoanAMonthly">—</td><td id="cmpLoanBMonthly">—</td><td class="compare-delta" id="cmpLoanDMonthly">—</td></tr>
            <tr><td>Total interest payable</td><td id="cmpLoanAInterest">—</td><td id="cmpLoanBInterest">—</td><td class="compare-delta" id="cmpLoanDInterest">—</td></tr>
            <tr><td>Total amount repaid</td><td id="cmpLoanATotalPaid">—</td><td id="cmpLoanBTotalPaid">—</td><td class="compare-delta" id="cmpLoanDTotalPaid">—</td></tr>
            <tr><td>Payoff duration (months)</td><td id="cmpLoanAMonths">—</td><td id="cmpLoanBMonths">—</td><td class="compare-delta" id="cmpLoanDMonths">—</td></tr>
        </tbody>
      </table>
    </div>
  </div>
faqs:
  - q: "How is a monthly loan payment calculated?"
    a: "Monthly loan payments use the standard reducing-balance amortization formula: M = P × [r(1 + r)^n] / [(1 + r)^n − 1], where P is the loan principal, r is the monthly interest rate (annual rate ÷ 12), and n is the total number of monthly installments."
  - q: "How does making an extra monthly payment reduce loan interest?"
    a: "Every extra unit of currency paid above the scheduled installment goes directly toward reducing your remaining loan principal, which lowers the interest charged in every subsequent month and shortens your payoff timeline."
  - q: "What is the difference between a Loan Calculator and an EMI Calculator?"
    a: "Both use the same reducing-balance amortization math. An EMI (Equated Monthly Installment) calculator is commonly used for personal, auto, and consumer loans, while a Loan Calculator often includes extra payment payoff simulations."
  - q: "What credit score do I need for a personal loan?"
    a: "Requirements vary by lender and country, but a stronger credit history generally unlocks lower rates and larger amounts. On USD 25,000 over 5 years, the difference between 11% and 18% is USD 544 versus USD 635 a month — about USD 5,477 in extra interest — so improving credit before borrowing can be worth a great deal."
  - q: "Should I choose a fixed or variable interest rate?"
    a: "A fixed rate keeps the payment predictable for the whole term. A variable rate may start lower but rises if benchmark rates increase, raising your payment; it can also fall. Choose based on how much payment uncertainty your budget can absorb, and check how often the rate resets and whether caps apply."
  - q: "Does paying a loan off early hurt my credit?"
    a: "Paying off an installment loan early generally does not damage credit; it removes a monthly obligation and stops interest accruing. Check first for early-repayment penalties, which can offset part of the interest saved."
  - q: "How much can I borrow on my income?"
    a: "Lenders usually cap total monthly debt payments at a share of gross monthly income, often around 36–43% including housing. Work backwards from a payment your budget can sustain, then use this calculator to find the principal that payment supports at the quoted rate and term."
  - q: "How do I compare two loan offers fairly?"
    a: "Compare total cost — all monthly payments plus all fees — not the monthly payment alone. For 25,000: 11% over 5 years costs 543.56 a month and 32,614 in total, while the same loan stretched to 7 years drops the payment to 428.06 but raises the total to 35,957. A lower rate with an upfront fee can still win, but check the effective APR after fees before deciding."
  - q: "Is a shorter loan term or a lower rate better?"
    a: "Usually the shorter term, if the payment fits your budget. On 25,000 at 11%, shortening from 7 years to 5 saves about 3,343 in interest. By comparison, cutting the rate from 11% to 9.5% over 5 years with a 750 fee saves only about 361 in total. Shorten the term first, then negotiate the rate, and keep an emergency fund intact either way."
  - q: "How do I compare two loan offers side by side?"
    a: "Turn on Compare two scenarios above the calculator. Scenario A is the loan you entered; Scenario B starts as the same loan at a 2-point lower APR, and you can edit its amount, rate, term and extra payment. The table compares monthly payment, total interest, total repaid and payoff time with the signed difference, and the Share link carries both scenarios. Judge offers by total interest and total repaid, not the monthly payment alone."
---

## How to Use the Loan Calculator

1. **Select Currency:** Pick **USD** (the default), **GBP**, **EUR**, **AED**, **INR**, or **PKR**.
2. **Enter Loan Principal Amount:** Input the exact amount you plan to borrow (excluding any upfront down payment).
3. **Set Annual Interest Rate (APR):** Enter the annual percentage rate quoted by your bank or lender.
4. **Choose Loan Term:** Set the repayment duration in years (e.g., `5` years = `60` monthly payments).
5. **Test Extra Monthly Payments (Optional):** Add a voluntary extra monthly amount to see how many months and how much total interest you save.

## Standard Loan Amortization Formula

For a fixed-rate reducing-balance loan, your regular monthly installment (M) is calculated as:

<p class="formula-block">Monthly Payment (M) = P × [ r(1 + r)<sup>n</sup> ÷ ((1 + r)<sup>n</sup> − 1) ]</p>

Where:
- **P** = Loan principal amount
- **r** = Monthly interest rate (Annual Rate ÷ 100 ÷ 12)
- **n** = Total number of monthly payments (Years × 12)

*(If the interest rate is `0%`, the formula simplifies to M = (P ÷ n).)*

### Worked Example

Suppose you take a **USD 25,000** personal loan at **11% annual interest** for **5 years (60 months)**:

1. **Monthly Interest Rate (r):** 11% ÷ 12 = 0.9167% (0.009167)
2. **Scheduled Monthly Payment (M):** **USD 543.56**
3. **Total Repayment over 60 Months:** USD 543.56 × 60 = **USD 32,614**
4. **Total Interest Cost:** USD 32,614 - USD 25,000 = **USD 7,614**


## Interest Rate vs APR: What Fees Do to the Real Cost

The interest rate prices the money itself; the APR (annual percentage rate) folds in certain upfront fees, so it is the better number for comparing two offers with different charges. Suppose you borrow USD 25,000 at 11% over 5 years — a payment of USD 543.56 a month — but an origination or processing fee is deducted from the amount you actually receive:

| Upfront fee deducted | Cash you receive | Effective APR |
| --- | ---: | ---: |
| USD 0 | USD 25,000 | 11.00% |
| USD 250 (1%) | USD 24,750 | 11.44% |
| USD 500 (2%) | USD 24,500 | 11.88% |
| USD 750 (3%) | USD 24,250 | 12.34% |
| USD 1,250 (5%) | USD 23,750 | 13.26% |

The monthly payment is identical in every row, yet a 3% fee quietly turns an 11% loan into a 12.34% loan. When a lender quotes an APR noticeably above the interest rate, fees are the reason — ask for them itemised, and compare total cost over the full term, not the monthly payment alone. Insurance premiums bundled into the payment raise the true cost further and may not appear in the APR everywhere, so check what the quoted figure includes.

## Total Cost by Loan Term

For USD 25,000 at 11%, a longer term trades a smaller payment for much more interest:

| Term | Monthly payment | Total interest | Total repaid |
| --- | ---: | ---: | ---: |
| 1 year | USD 2,210 | USD 1,514 | USD 26,514 |
| 2 years | USD 1,165 | USD 2,965 | USD 27,965 |
| 3 years | USD 818 | USD 4,465 | USD 29,465 |
| 5 years | USD 544 | USD 7,614 | USD 32,614 |
| 7 years | USD 428 | USD 10,957 | USD 35,957 |
| 10 years | USD 344 | USD 16,325 | USD 41,325 |

Doubling the term from 5 to 10 years cuts the payment by only about a third, while interest more than doubles — at 10 years you repay USD 16,325 in interest on USD 25,000 borrowed. Shorter terms also build equity or ownership faster, which matters for depreciating assets such as cars: a long loan can leave you owing more than the car is worth. The [Auto Loan Calculator](/finance/auto-loan-calculator/) shows that balance with a down payment included.

## Total Cost by Interest Rate

The rate matters as much as the term. The same USD 25,000 over 5 years:

| Annual rate | Monthly payment | Total interest |
| --- | ---: | ---: |
| 5% | USD 472 | USD 3,307 |
| 8% | USD 507 | USD 5,415 |
| 11% | USD 544 | USD 7,614 |
| 14% | USD 582 | USD 9,902 |
| 18% | USD 635 | USD 13,090 |
| 24% | USD 719 | USD 18,152 |

Each percentage point of rate adds roughly USD 13 to the monthly payment and about USD 750 in total interest on this loan. Shopping between lenders, or waiting until a credit score improves, can therefore be worth more than negotiating the purchase price. For installment-style quotes, the [EMI Calculator](/finance/emi-calculator/) and our [EMI vs flat rate guide](/guides/emi-vs-flat-interest-rate/) help you check whether a quoted rate is reducing-balance or flat.

## Extra Payments: Small Top-Ups, Large Savings

Extra principal payments cut every future month's interest. On the default loan:

| Extra per month | Payoff time | Total interest | Interest saved |
| --- | ---: | ---: | ---: |
| USD 0 | 60 months | USD 7,614 | — |
| USD 25 | 57 months | USD 7,149 | USD 465 |
| USD 50 | 54 months | USD 6,738 | USD 876 |
| USD 100 | 49 months | USD 6,047 | USD 1,567 |
| USD 250 | 38 months | USD 4,637 | USD 2,977 |

Before overpaying, confirm the lender applies extras to principal straight away and check for early-repayment penalties; also keep an emergency fund intact rather than locking every spare unit of currency into the loan. If high-interest card debt is competing for the same money, run it through the [Credit Card Payoff Calculator](/finance/debt-payoff-calculator/) first — clearing the most expensive balance usually wins.

## Comparing Loan Offers: A Decision Framework

Lenders compete on the monthly payment because it is the number that feels smallest. Compare offers on **total cost** instead — every payment plus every fee. Four offers for the same 25,000, computed with this calculator's formula:

| Offer | Rate / term | Fee | Monthly payment | Total cost |
| :--- | :--- | ---: | ---: | ---: |
| A | 11% / 5 years | 0 | 543.56 | 32,614 |
| B | 9.5% / 5 years | 750 deducted | 525.05 | 32,253 |
| C | 11% / 7 years | 0 | 428.06 | 35,957 |
| D | 13% / 4 years | 0 | 670.69 | 32,193 |

Offer C has the friendliest payment and the worst total — 3,343 more than A for the same money. Offer B's lower rate still wins after its fee (effective APR about 10.82%), but by less than the headline rate suggests. Offer D shows the opposite trade: the highest rate, yet the second-lowest total, because the term is shortest. The rules that follow:

- **Rank by total cost first**, then check the payment fits your budget with room to spare — not the other way round.
- **Shorten the term before chasing the rate.** Moving from 7 years to 5 at the same 11% saves 3,343; a 1.5-point rate cut over 5 years saves only about 361 after fees in the example above.
- **Ask what the APR includes.** Fees, bundled insurance and early-settlement penalties change the real price; get them itemised, as the [how loan payments work](/guides/how-loan-payments-work/) guide explains.
- **Borrow the amount you need, not the amount offered.** Every extra 1,000 at 11% over 5 years adds about 21.74 a month and roughly 305 in interest.

## Quick Answers: Common Loan Payment Examples

**How much is a $25,000 loan per month?** At an assumed 11% APR over 5 years, the payment is **$543.56 a month** and total interest is $7,614. Shortening the same loan to 3 years raises the payment to $818.47 but cuts interest to $4,465; stretching it to 7 years drops the payment to $428.06 while interest climbs to $10,957.

| Loan (11% APR) | Term | Monthly payment | Total interest |
| :--- | :--- | ---: | ---: |
| $10,000 | 5 years | $217.42 | $3,045 |
| $25,000 | 3 years | $818.47 | $4,465 |
| $25,000 | 5 years | $543.56 | $7,614 |
| $25,000 | 7 years | $428.06 | $10,957 |
| $50,000 | 5 years | $1,087.12 | $15,227 |

**Is a lower monthly payment always cheaper?** No — a longer term almost always means more total interest, as the $25,000 rows above show. Rank offers by total cost first, then check the payment fits your budget. If your lender quotes an EMI or a flat rate instead of APR, our guide [EMI Explained](/guides/emi-explained/) shows how the two differ, and the [EMI Calculator](/finance/emi-calculator/) models reducing-balance installments directly.

## The first payment is not always one month away: stub interest

When I checked loan offers against their paperwork, the surprise was rarely the monthly payment — it was the gap between the money arriving and the first payment date. Interest usually accrues from disbursement. On a USD 25,000 loan at 11% a year, fifteen extra days cost USD 25,000 × 11% × 15 ÷ 365 = **USD 113.01** on an actual/365 basis, or USD 114.58 if the lender uses a 360-day year. Same loan, same rate, different day-count rule.

Ask two questions before comparing offers: from which date does interest run, and which day-count basis does the contract use? A loan that looks identical in this calculator can cost about a hundred dollars more before the first instalment if its first payment is six weeks out instead of four. The monthly figure here assumes regular monthly periods; treat any stub period as an extra line in the true cost, alongside fees.

## Assumptions & Limitations

- Assumes a **fixed interest rate** compounded monthly over the full loan term. Variable-rate loans tied to SOFR, another benchmark rate, or a lender base rate will adjust when benchmark rates reset.
- Upfront loan processing fees, stamp duty, life/vehicle insurance premiums, and early-settlement penalties (if charged by your lender) are not included in the principal balance.
- Buying a home with property tax, insurance, and down payment inputs? Use our dedicated [Mortgage Calculator](/finance/mortgage-calculator/).

## Sources

The formulas, thresholds and methods above follow these references:

- [Consumer Financial Protection Bureau (CFPB)](https://www.consumerfinance.gov/) — US consumer-finance regulator; guidance on loans, mortgages and the cost of credit.
- [U.S. Federal Trade Commission (FTC)](https://www.ftc.gov/) — consumer-protection guidance on financing offers and total cost.
