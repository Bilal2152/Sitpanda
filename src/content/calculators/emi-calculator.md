---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="emiCurrency">Currency</label>
        <div class="input-row">
          <select id="emiCurrency">
            <option value="PKR">PKR</option>
            <option value="INR">INR (Indian Rupee)</option>
            <option value="USD" selected>USD (US Dollar)</option>
            <option value="AED">AED (UAE Dirham)</option>
            <option value="GBP">GBP (British Pound)</option>
            <option value="SAR">SAR (Saudi Riyal)</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="emiPrincipal">
          <span>Financed Amount (Principal)</span>
          <span id="emiPrincipalLabel">USD 500,000</span>
        </label>
        <div class="input-row">
          <span class="input-prefix" id="pfxEmiPrincipal">USD</span>
          <input type="number" id="emiPrincipal" value="500000" min="1000" step="1000">
        </div>
        <input type="range" id="emiPrincipalSlider" aria-label="Financed Amount (Principal) slider" min="10000" max="10000000" step="10000" value="500000">
      </div>

      <div class="form-group">
        <label for="emiRate">
          <span>Annual Interest / Markup Rate</span>
          <span id="emiRateLabel">16.0%</span>
        </label>
        <div class="input-row">
          <input type="number" id="emiRate" value="16" min="0" max="60" step="0.1">
          <span class="input-suffix">% / yr</span>
        </div>
        <input type="range" id="emiRateSlider" aria-label="Annual Interest / Markup Rate slider" min="0" max="36" step="0.25" value="16">
      </div>

      <div class="form-group">
        <label for="emiTenureUnit">Tenure Unit</label>
        <div class="input-row">
          <select id="emiTenureUnit">
            <option value="months" selected>Months</option>
            <option value="years">Years</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="emiTenure">
          <span>Loan Tenure</span>
          <span id="emiTenureLabel">36 Months</span>
        </label>
        <div class="input-row">
          <input type="number" id="emiTenure" value="36" min="1" max="360" step="1">
          <span class="input-suffix" id="emiTenureSuffix">Months</span>
        </div>
        <input type="range" id="emiTenureSlider" aria-label="Loan Tenure slider" min="3" max="84" step="1" value="36">
      </div>

      <p class="data-source-note">Computes Equated Monthly Installment (EMI) on a reducing-balance basis.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Monthly EMI</div>
      <div class="result-primary-value" id="resEmiMonthly">USD 17,579</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Principal Amount</span>
          <strong id="resEmiPrincipal">USD 500,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Interest Payable</span>
          <strong id="resEmiInterest">USD 132,827</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Amount Payable</span>
          <strong id="resEmiTotal">USD 632,827</strong>
        </div>
        <div class="breakdown-row">
          <span>Interest Share of Total</span>
          <strong id="resEmiInterestShare">20.99%</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Installments</span>
          <strong id="resEmiMonths">36 Months</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyEmiResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetEmiForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "What does EMI stand for and how is it calculated?"
    a: "EMI stands for Equated Monthly Installment—a fixed payment amount made by a borrower to a lender each month. It is calculated using EMI = P × r × (1 + r)^n / [(1 + r)^n − 1], where P is the loan principal, r is the monthly interest rate, and n is the tenure in months."
  - q: "Does a longer EMI tenure reduce total cost?"
    a: "No. Stretching an EMI plan over more months lowers your monthly installment, making it easier on monthly cash flow, but increases the total cumulative interest you pay over the full tenure."
  - q: "What is the difference between reducing-balance EMI and flat-rate EMI?"
    a: "In a reducing-balance EMI, interest is charged only on the remaining unpaid principal each month. In a flat-rate installment plan, interest is calculated on the entire initial principal for every year, resulting in a much higher effective annual percentage rate (APR)."
  - q: "How much EMI can I afford on my salary?"
    a: "A common budgeting guideline is to keep all loan EMIs together below roughly 35–40% of monthly take-home pay, leaving room for essentials and savings. On take-home pay of USD 5,000, that is about USD 1,750–2,000 a month across every loan. Lenders apply their own limits based on income, existing debts and credit history."
  - q: "What happens if I miss an EMI payment?"
    a: "Lenders typically charge a late fee and interest on the overdue amount, and missed payments can damage your credit record, making future borrowing more expensive. The exact charges are in your loan agreement; if you expect difficulty, contact the lender before the due date rather than after."
  - q: "Can I reduce my EMI by making a larger down payment?"
    a: "Yes. The EMI is calculated on the financed amount, so every extra unit paid upfront reduces the principal, the monthly EMI and total interest. On the default loan, financing USD 450,000 instead of USD 500,000 at 16% over 36 months cuts the EMI from USD 17,579 to about USD 15,821."
  - q: "Is a zero-percent EMI really free?"
    a: "Not always. Zero-percent installment plans sometimes carry processing fees, a higher product price than the cash price, or interest that applies retroactively if a payment is missed. Compare the total payable under the plan with the cash price before signing."
---

## How to Use the EMI Calculator

1. **Select Currency:** Choose **USD** (the default), **INR**, **AED**, **GBP**, **SAR**, or **PKR**.
2. **Enter Financed Amount (Principal):** Input the net amount being financed after subtracting any upfront down payment or trade-in value.
3. **Enter Annual Interest Rate:** Input the bank or financing company's annual markup/interest rate (`%`). Set to `0%` for zero-markup installment plans.
4. **Choose Tenure in Months or Years:** Enter `12`, `24`, `36`, `48`, or `60` months (or switch to years) to view your exact **Monthly EMI**.

## EMI Mathematical Formula

<p class="formula-block">EMI = P × [ r(1 + r)<sup>n</sup> ÷ ((1 + r)<sup>n</sup> − 1) ]</p>

Where:
- **P** = Financed principal amount
- **r** = Monthly interest rate (Annual Rate ÷ 100 ÷ 12)
- **n** = Total number of monthly installments

### Worked Example

Suppose you finance a vehicle or appliance worth **USD 500,000** at **16% annual markup** for **36 months (3 years)**:

1. **Monthly Interest Rate (r):** 16% ÷ 12 = 1.3333% (0.013333)
2. **Monthly EMI:** **USD 17,579**
3. **Total Amount Payable:** USD 17,578.52 × 36 = **USD 632,827**
4. **Total Interest Cost:** USD 632,827 - USD 500,000 = **USD 132,827**


## How Each EMI Splits Between Interest and Principal

The EMI itself never changes, but what it pays for does. Interest is charged each month on the balance still owed, so early installments are interest-heavy and later ones mostly repay principal. For the default USD 500,000 loan at 16% over 36 months (EMI USD 17,579):

| Installment | Interest part | Principal part | Balance after payment |
| --- | ---: | ---: | ---: |
| Month 1 | USD 6,667 | USD 10,912 | USD 489,088 |
| Month 12 | USD 4,955 | USD 12,623 | USD 359,016 |
| Month 18 | USD 3,911 | USD 13,667 | USD 279,661 |
| Month 36 | USD 231 | USD 17,347 | USD 0 |

This front-loaded interest is why settling a loan very early saves less than many borrowers expect: by month 12 you have already paid a large share of the total interest, even though roughly 72% of the principal is still outstanding. It is also why extra payments made early are worth more than the same extra payments made near the end.

## Choosing a Tenure: Monthly Comfort vs Total Cost

Stretching the same USD 500,000 at 16% over a longer tenure cuts the monthly EMI sharply, but total interest climbs just as sharply:

| Tenure | Monthly EMI | Total interest | Total payable |
| --- | ---: | ---: | ---: |
| 12 months | USD 45,365 | USD 44,385 | USD 544,385 |
| 24 months | USD 24,482 | USD 87,557 | USD 587,557 |
| 36 months | USD 17,579 | USD 132,827 | USD 632,827 |
| 48 months | USD 14,170 | USD 180,167 | USD 680,167 |
| 60 months | USD 12,159 | USD 229,542 | USD 729,542 |
| 84 months | USD 9,931 | USD 334,207 | USD 834,207 |

Moving from 36 to 60 months lowers the EMI by USD 5,420 a month, yet adds USD 96,715 in interest — the loan costs about 46% of the amount borrowed in interest alone. A practical approach is to pick the shortest tenure whose EMI still leaves room in your monthly budget for essentials and an emergency buffer, rather than the longest tenure a lender will approve. Our [Auto Loan Calculator](/finance/auto-loan-calculator/) applies the same trade-off with a down payment included.

## How Sensitive Is the EMI to the Interest Rate?

Small rate differences compound over the tenure. On USD 500,000 over 36 months:

| Annual rate | Monthly EMI | Total interest |
| --- | ---: | ---: |
| 8% | USD 15,668 | USD 64,055 |
| 12% | USD 16,607 | USD 97,858 |
| 16% | USD 17,579 | USD 132,827 |
| 20% | USD 18,582 | USD 168,945 |
| 24% | USD 19,616 | USD 206,191 |

Each extra percentage point of rate adds roughly USD 240–260 to the monthly EMI on this loan, and close to USD 9,000 in total interest. That is why comparing offers by total interest — not just the headline rate or the monthly figure — matters, and why improving a credit profile before borrowing can be worth real money.

## Paying Extra Each Month

If your lender allows penalty-free extra payments applied to principal, even a modest top-up shortens the loan and cuts interest. On the default loan:

| Extra per month | Loan cleared in | Total interest | Interest saved |
| --- | ---: | ---: | ---: |
| USD 0 | 36 months | USD 132,827 | — |
| USD 1,000 | 34 months | USD 123,473 | USD 9,354 |
| USD 2,500 | 31 months | USD 111,719 | USD 21,108 |
| USD 5,000 | 27 months | USD 96,554 | USD 36,273 |
| USD 10,000 | 21 months | USD 76,192 | USD 56,635 |

Always confirm that extra payments reduce principal immediately and check for early-settlement charges first. The [Loan Calculator](/finance/loan-calculator/) models extra payments directly, and for home loans the [Mortgage Payoff Calculator](/finance/mortgage-payoff-calculator/) does the same job.

## Reducing Balance vs Flat Rate: Compare Total Interest

A flat rate charges interest on the original principal for the whole term. The same USD 500,000 over 36 months at a 16% flat rate costs USD 240,000 in interest (USD 20,556 a month), versus USD 132,827 on a reducing balance — a difference of USD 107,173 for the same quoted percentage. Our guide [EMI vs Flat Interest Rate: Which Loan Is Cheaper?](/guides/emi-vs-flat-interest-rate/) works through the break-even flat rate and how to spot which method a quote is using.

## Assumptions & Limitations

- Uses the standard **reducing-balance** method used by commercial banks and regulated auto/personal finance institutions. Some retail buy-now-pay-later or dealer installment schemes quote "flat markup rates," which cost roughly 1.8× to 1.9× more in effective interest than the same reducing rate.
- Processing fees, FED (Federal Excise Duty), comprehensive vehicle/device insurance, and late payment charges are excluded.
- Want to simulate paying extra each month to close your debt early? Try our [Loan Calculator](/finance/loan-calculator/).

## Sources

The formulas, thresholds and methods above follow these references:

- [Consumer Financial Protection Bureau (CFPB)](https://www.consumerfinance.gov/) — US consumer-finance regulator; guidance on loans, mortgages and the cost of credit.
- [U.S. Federal Reserve](https://www.federalreserve.gov/) — central-bank publications on consumer credit and interest rates.
