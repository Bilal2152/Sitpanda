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
          <span id="loanAmountLabel">USD 1,000,000</span>
        </label>
        <div class="input-row">
          <span class="input-prefix" id="pfxLoanAmt">USD</span>
          <input type="number" id="loanAmount" value="1000000" min="1000" step="5000">
        </div>
        <input type="range" id="loanAmountSlider" aria-label="Loan Principal Amount slider" min="50000" max="20000000" step="50000" value="1000000">
      </div>

      <div class="form-group">
        <label for="loanRate">
          <span>Annual Interest Rate (APR)</span>
          <span id="loanRateLabel">14.0%</span>
        </label>
        <div class="input-row">
          <input type="number" id="loanRate" value="14" min="0" max="60" step="0.1">
          <span class="input-suffix">% / yr</span>
        </div>
        <input type="range" id="loanRateSlider" aria-label="Annual Interest Rate (APR) slider" min="1" max="35" step="0.25" value="14">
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
          <input type="number" id="loanExtraPayment" value="0" min="0" step="1000">
        </div>
      </div>

      <p class="data-source-note">Standard reducing-balance amortization formula • Interest is calculated monthly on remaining principal.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Monthly Loan Payment</div>
      <div class="result-primary-value" id="resLoanMonthly">USD 23,268</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Loan Principal</span>
          <strong id="resLoanPrincipal">USD 1,000,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Interest Payable</span>
          <strong id="resLoanInterest">USD 396,095</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Amount Repaid</span>
          <strong id="resLoanTotalPaid">USD 1,396,095</strong>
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
        <button type="button" class="btn-copy" id="copyLoanResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetLoanForm">↺ Reset</button>
      </div>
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
    a: "Requirements vary by lender and country, but a stronger credit history generally unlocks lower rates and larger amounts. On USD 1,000,000 over 5 years, the difference between 11% and 18% is USD 21,742 versus USD 25,393 a month — about USD 219,000 in extra interest — so improving credit before borrowing can be worth a great deal."
  - q: "Should I choose a fixed or variable interest rate?"
    a: "A fixed rate keeps the payment predictable for the whole term. A variable rate may start lower but rises if benchmark rates increase, raising your payment; it can also fall. Choose based on how much payment uncertainty your budget can absorb, and check how often the rate resets and whether caps apply."
  - q: "Does paying a loan off early hurt my credit?"
    a: "Paying off an installment loan early generally does not damage credit; it removes a monthly obligation and stops interest accruing. Check first for early-repayment penalties, which can offset part of the interest saved."
  - q: "How much can I borrow on my income?"
    a: "Lenders usually cap total monthly debt payments at a share of gross monthly income, often around 36–43% including housing. Work backwards from a payment your budget can sustain, then use this calculator to find the principal that payment supports at the quoted rate and term."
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

Suppose you take a **USD 1,000,000** personal or auto loan at **14% annual interest** for **5 years (60 months)**:

1. **Monthly Interest Rate (r):** 14% ÷ 12 = 1.1667% (0.011667)
2. **Scheduled Monthly Payment (M):** **USD 23,268**
3. **Total Repayment over 60 Months:** USD 23,268.25 × 60 = **USD 1,396,095**
4. **Total Interest Cost:** USD 1,396,095 - USD 1,000,000 = **USD 396,095**


## Interest Rate vs APR: What Fees Do to the Real Cost

The interest rate prices the money itself; the APR (annual percentage rate) folds in certain upfront fees, so it is the better number for comparing two offers with different charges. Suppose you borrow USD 1,000,000 at 14% over 5 years — a payment of USD 23,268 a month — but an origination or processing fee is deducted from the amount you actually receive:

| Upfront fee deducted | Cash you receive | Effective APR |
| --- | ---: | ---: |
| USD 0 | USD 1,000,000 | 14.00% |
| USD 10,000 (1%) | USD 990,000 | 14.45% |
| USD 20,000 (2%) | USD 980,000 | 14.91% |
| USD 30,000 (3%) | USD 970,000 | 15.38% |
| USD 50,000 (5%) | USD 950,000 | 16.33% |

The monthly payment is identical in every row, yet a 3% fee quietly turns a 14% loan into a 15.38% loan. When a lender quotes an APR noticeably above the interest rate, fees are the reason — ask for them itemised, and compare total cost over the full term, not the monthly payment alone. Insurance premiums bundled into the payment raise the true cost further and may not appear in the APR everywhere, so check what the quoted figure includes.

## Total Cost by Loan Term

For USD 1,000,000 at 14%, a longer term trades a smaller payment for much more interest:

| Term | Monthly payment | Total interest | Total repaid |
| --- | ---: | ---: | ---: |
| 1 year | USD 89,787 | USD 77,445 | USD 1,077,445 |
| 2 years | USD 48,013 | USD 152,309 | USD 1,152,309 |
| 3 years | USD 34,178 | USD 230,395 | USD 1,230,395 |
| 5 years | USD 23,268 | USD 396,095 | USD 1,396,095 |
| 7 years | USD 18,740 | USD 574,161 | USD 1,574,161 |
| 10 years | USD 15,527 | USD 863,197 | USD 1,863,197 |

Doubling the term from 5 to 10 years cuts the payment by only about a third, while interest more than doubles — at 10 years you repay USD 863,197 in interest on USD 1,000,000 borrowed. Shorter terms also build equity or ownership faster, which matters for depreciating assets such as cars: a long loan can leave you owing more than the car is worth. The [Auto Loan Calculator](/finance/auto-loan-calculator/) shows that balance with a down payment included.

## Total Cost by Interest Rate

The rate matters as much as the term. The same USD 1,000,000 over 5 years:

| Annual rate | Monthly payment | Total interest |
| --- | ---: | ---: |
| 5% | USD 18,871 | USD 132,274 |
| 8% | USD 20,276 | USD 216,584 |
| 11% | USD 21,742 | USD 304,545 |
| 14% | USD 23,268 | USD 396,095 |
| 18% | USD 25,393 | USD 523,606 |
| 24% | USD 28,768 | USD 726,078 |

Each percentage point of rate adds roughly USD 500 to the monthly payment and about USD 30,000 in total interest on this loan. Shopping between lenders, or waiting until a credit score improves, can therefore be worth more than negotiating the purchase price. For installment-style quotes, the [EMI Calculator](/finance/emi-calculator/) and our [EMI vs flat rate guide](/guides/emi-vs-flat-interest-rate/) help you check whether a quoted rate is reducing-balance or flat.

## Extra Payments: Small Top-Ups, Large Savings

Extra principal payments cut every future month's interest. On the default loan:

| Extra per month | Payoff time | Total interest | Interest saved |
| --- | ---: | ---: | ---: |
| USD 0 | 60 months | USD 396,095 | — |
| USD 1,000 | 57 months | USD 371,181 | USD 24,914 |
| USD 2,500 | 52 months | USD 339,288 | USD 56,807 |
| USD 5,000 | 46 months | USD 297,141 | USD 98,954 |
| USD 10,000 | 38 months | USD 238,614 | USD 157,481 |

Before overpaying, confirm the lender applies extras to principal straight away and check for early-repayment penalties; also keep an emergency fund intact rather than locking every spare unit of currency into the loan. If high-interest card debt is competing for the same money, run it through the [Credit Card Payoff Calculator](/finance/debt-payoff-calculator/) first — clearing the most expensive balance usually wins.

## Assumptions & Limitations

- Assumes a **fixed interest rate** compounded monthly over the full loan term. Variable-rate loans tied to SOFR, another benchmark rate, or a lender base rate will adjust when benchmark rates reset.
- Upfront loan processing fees, stamp duty, life/vehicle insurance premiums, and early-settlement penalties (if charged by your lender) are not included in the principal balance.
- Buying a home with property tax, insurance, and down payment inputs? Use our dedicated [Mortgage Calculator](/finance/mortgage-calculator/).

## Sources

The formulas, thresholds and methods above follow these references:

- [Consumer Financial Protection Bureau (CFPB)](https://www.consumerfinance.gov/) — US consumer-finance regulator; guidance on loans, mortgages and the cost of credit.
- [U.S. Federal Trade Commission (FTC)](https://www.ftc.gov/) — consumer-protection guidance on financing offers and total cost.
