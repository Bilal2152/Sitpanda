---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="loanCurrency">Currency</label>
        <div class="input-row">
          <select id="loanCurrency">
            <option value="PKR" selected>PKR (Pakistani Rupee)</option>
            <option value="USD">USD (US Dollar)</option>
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
          <span id="loanAmountLabel">PKR 1,000,000</span>
        </label>
        <div class="input-row">
          <span class="input-prefix" id="pfxLoanAmt">PKR</span>
          <input type="number" id="loanAmount" value="1000000" min="1000" step="5000">
        </div>
        <input type="range" id="loanAmountSlider" min="50000" max="20000000" step="50000" value="1000000">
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
        <input type="range" id="loanRateSlider" min="1" max="35" step="0.25" value="14">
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
        <input type="range" id="loanTermSlider" min="1" max="30" step="1" value="5">
      </div>

      <div class="form-group">
        <label for="loanExtraPayment">Optional Extra Monthly Payment</label>
        <div class="input-row">
          <span class="input-prefix" id="pfxLoanExtra">PKR</span>
          <input type="number" id="loanExtraPayment" value="0" min="0" step="1000">
        </div>
      </div>

      <p class="data-source-note">Standard reducing-balance amortization formula • Interest is calculated monthly on remaining principal.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Monthly Loan Payment</div>
      <div class="result-primary-value" id="resLoanMonthly">PKR 23,268</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Loan Principal</span>
          <strong id="resLoanPrincipal">PKR 1,000,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Interest Payable</span>
          <strong id="resLoanInterest">PKR 396,095</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Amount Repaid</span>
          <strong id="resLoanTotalPaid">PKR 1,396,095</strong>
        </div>
        <div class="breakdown-row">
          <span>Payoff Duration</span>
          <strong id="resLoanPayoffTime">60 Months (5.0 yrs)</strong>
        </div>
        <div class="breakdown-row">
          <span>Interest Saved via Extra Pay</span>
          <strong id="resLoanSaved">PKR 0</strong>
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
    a: "Every extra dollar or rupee paid above the scheduled installment goes directly toward reducing your remaining loan principal, which lowers the interest charged in every subsequent month and shortens your payoff timeline."
  - q: "What is the difference between a Loan Calculator and an EMI Calculator?"
    a: "Both use the same reducing-balance amortization math. An EMI (Equated Monthly Installment) calculator is commonly used in South Asia for personal, auto, and consumer loans, while a Loan Calculator often includes extra payment payoff simulations."
---

## How to Use the Loan Calculator

1. **Select Currency:** Pick **PKR**, **USD**, **GBP**, **EUR**, **AED**, or **INR**.
2. **Enter Loan Principal Amount:** Input the exact amount you plan to borrow (excluding any upfront down payment).
3. **Set Annual Interest Rate (APR):** Enter the annual percentage rate quoted by your bank or lender.
4. **Choose Loan Term:** Set the repayment duration in years (e.g., `5` years = `60` monthly payments).
5. **Test Extra Monthly Payments (Optional):** Add a voluntary extra monthly amount to see how many months and how much total interest you save.

## Standard Loan Amortization Formula

For a fixed-rate reducing-balance loan, your regular monthly installment ($M$) is calculated as:

$$M = P \times \frac{r(1 + r)^n}{(1 + r)^n - 1}$$

Where:
- **$P$** = Loan principal amount
- **$r$** = Monthly interest rate ($\frac{\text{Annual Rate}}{12 \times 100}$)
- **$n$** = Total number of monthly payments ($\text{Years} \times 12$)

*(If the interest rate is `0%`, the formula simplifies to $M = \frac{P}{n}$.)*

### Worked Example

Suppose you take a **PKR 1,000,000** personal or auto loan at **14% annual interest** for **5 years (60 months)**:

1. **Monthly Interest Rate ($r$):** $14\% \div 12 = 1.1667\%$ ($0.011667$)
2. **Scheduled Monthly Payment ($M$):** **PKR 23,268**
3. **Total Repayment over 60 Months:** $\text{PKR } 23,268.25 \times 60 = \mathbf{\text{PKR } 1,396,095}$
4. **Total Interest Cost:** $\text{PKR } 1,396,095 - \text{PKR } 1,000,000 = \mathbf{\text{PKR } 396,095}$

## Assumptions & Limitations

- Assumes a **fixed interest rate** compounded monthly over the full loan term. Variable-rate loans tied to KIBOR, SOFR, or bank base rates will adjust when benchmark rates reset.
- Upfront loan processing fees, stamp duty, life/vehicle insurance premiums, and early-settlement penalties (if charged by your lender) are not included in the principal balance.
- Buying a home with property tax, insurance, and down payment inputs? Use our dedicated [Mortgage Calculator](/finance/mortgage-calculator/).

## Frequently Asked Questions

### How is a monthly loan payment calculated?
Lenders calculate fixed monthly payments using the reducing-balance formula $M = P \times \frac{r(1+r)^n}{(1+r)^n - 1}$, ensuring early payments cover more interest while later payments pay down more principal.

### How does making an extra monthly payment reduce loan interest?
Extra payments directly shrink your principal balance each month, compounding interest savings and allowing you to become debt-free months or years ahead of schedule.

### What is the difference between a Loan Calculator and an EMI Calculator?
The underlying amortization formula is identical; EMI calculators focus on standard monthly installment breakdowns, whereas this loan calculator also models accelerated payoff with extra monthly payments.
