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
          <span id="emiPrincipalLabel">USD 25,000</span>
        </label>
        <div class="input-row">
          <span class="input-prefix" id="pfxEmiPrincipal">USD</span>
          <input type="number" id="emiPrincipal" value="25000" min="1000" step="1000">
        </div>
        <input type="range" id="emiPrincipalSlider" aria-label="Financed Amount (Principal) slider" min="1000" max="200000" step="1000" value="25000">
      </div>

      <div class="form-group">
        <label for="emiRate">
          <span>Annual Interest / Markup Rate</span>
          <span id="emiRateLabel">11.0%</span>
        </label>
        <div class="input-row">
          <input type="number" id="emiRate" value="11" min="0" max="60" step="0.1">
          <span class="input-suffix">% / yr</span>
        </div>
        <input type="range" id="emiRateSlider" aria-label="Annual Interest / Markup Rate slider" min="0" max="36" step="0.25" value="11">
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
          <span id="emiTenureLabel">60 Months</span>
        </label>
        <div class="input-row">
          <input type="number" id="emiTenure" value="60" min="1" max="360" step="1">
          <span class="input-suffix" id="emiTenureSuffix">Months</span>
        </div>
        <input type="range" id="emiTenureSlider" aria-label="Loan Tenure slider" min="3" max="84" step="1" value="60">
      </div>

      <p class="data-source-note">Computes Equated Monthly Installment (EMI) on a reducing-balance basis.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Monthly EMI</div>
      <div class="result-primary-value" id="resEmiMonthly">USD 544</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Principal Amount</span>
          <strong id="resEmiPrincipal">USD 25,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Interest Payable</span>
          <strong id="resEmiInterest">USD 7,614</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Amount Payable</span>
          <strong id="resEmiTotal">USD 32,614</strong>
        </div>
        <div class="breakdown-row">
          <span>Interest Share of Total</span>
          <strong id="resEmiInterestShare">23.34%</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Installments</span>
          <strong id="resEmiMonths">60 Months</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyEmiResult">Copy Result</button>
        <button type="button" class="btn-reset" id="resetEmiForm">↺ Reset</button>
      </div>
    </div>
  </div>

  <div class="compare-bar">
    <label class="compare-toggle" for="cmpEmiOn">
      <input type="checkbox" id="cmpEmiOn" data-compare-toggle="1" aria-controls="cmpEmiPanel" aria-expanded="false">
      <span>Compare two scenarios</span>
    </label>
    <span class="compare-hint">For example two rates or two tenures. Scenario B uses the same tenure unit as above.</span>
  </div>
  <div class="compare-panel" id="cmpEmiPanel" hidden>
    <h2>Compare EMI offers side by side</h2>
    <p class="compare-sub">Scenario A is the calculator above. Edit Scenario B to compare — the difference column is B minus A, and the share link carries both scenarios.</p>
    <button type="button" class="compare-copy-btn" id="cmpEmiCopyA">Copy Scenario A into B</button>
    <div class="compare-inputs">
        <div class="form-group">
          <label for="cmpEmiPrincipal">Scenario B — Financed Amount (Principal)</label>
          <div class="input-row"><span class="input-prefix" id="cmpEmiPfxPrincipal">USD</span><input type="number" id="cmpEmiPrincipal" data-compare-field="1" value="25000" min="0" step="1000"></div>
        </div>
        <div class="form-group">
          <label for="cmpEmiRate">Scenario B — Annual Interest / Markup Rate</label>
          <div class="input-row"><input type="number" id="cmpEmiRate" data-compare-field="1" value="9" min="0" step="0.1"><span class="input-suffix">% / yr</span></div>
        </div>
        <div class="form-group">
          <label for="cmpEmiTenure">Scenario B — Loan Tenure</label>
          <div class="input-row"><input type="number" id="cmpEmiTenure" data-compare-field="1" value="60" min="0" step="1"><span class="input-suffix" id="cmpEmiTenureSuffix">Months</span></div>
        </div>
    </div>
    <p class="compare-error" id="cmpEmiError" role="alert"></p>
    <p class="compare-verdict" id="cmpEmiVerdict" aria-live="polite"></p>
    <div class="compare-table-wrap">
      <table class="compare-table">
        <caption>EMI Scenario A vs Scenario B on a reducing-balance basis.</caption>
        <thead><tr><th scope="col">Metric</th><th scope="col">Scenario A</th><th scope="col">Scenario B</th><th scope="col">Difference (B − A)</th></tr></thead>
        <tbody>
            <tr><td>Monthly EMI</td><td id="cmpEmiAMonthly">—</td><td id="cmpEmiBMonthly">—</td><td class="compare-delta" id="cmpEmiDMonthly">—</td></tr>
            <tr><td>Total interest payable</td><td id="cmpEmiAInterest">—</td><td id="cmpEmiBInterest">—</td><td class="compare-delta" id="cmpEmiDInterest">—</td></tr>
            <tr><td>Total amount payable</td><td id="cmpEmiATotal">—</td><td id="cmpEmiBTotal">—</td><td class="compare-delta" id="cmpEmiDTotal">—</td></tr>
            <tr><td>Interest share of total</td><td id="cmpEmiAShare">—</td><td id="cmpEmiBShare">—</td><td class="compare-delta" id="cmpEmiDShare">—</td></tr>
            <tr><td>Total installments</td><td id="cmpEmiAMonths">—</td><td id="cmpEmiBMonths">—</td><td class="compare-delta" id="cmpEmiDMonths">—</td></tr>
        </tbody>
      </table>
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
    a: "Yes. The EMI is calculated on the financed amount, so every extra unit paid upfront reduces the principal, the monthly EMI and total interest. On the default loan, financing USD 20,000 instead of USD 25,000 at 11% over 60 months cuts the EMI from USD 544 to about USD 435."
  - q: "Is a zero-percent EMI really free?"
    a: "Not always. Zero-percent installment plans sometimes carry processing fees, a higher product price than the cash price, or interest that applies retroactively if a payment is missed. Compare the total payable under the plan with the cash price before signing."
  - q: "How do I compare two EMI offers side by side?"
    a: "Turn on Compare two scenarios above the calculator. Scenario A is the EMI you entered; Scenario B starts as the same financed amount and tenure at a 2-point lower rate, and you can edit its amount, rate and tenure (using the same tenure unit as Scenario A). The table compares monthly EMI, total interest, total payable and interest share with the signed difference, and the Share link carries both scenarios."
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

Suppose you finance a vehicle or appliance worth **USD 25,000** at **11% annual markup** for **60 months (5 years)**:

1. **Monthly Interest Rate (r):** 11% ÷ 12 = 0.9167% (0.009167)
2. **Monthly EMI:** **USD 544**
3. **Total Amount Payable:** USD 543.56 × 60 = **USD 32,614**
4. **Total Interest Cost:** USD 32,614 - USD 25,000 = **USD 7,614**


## How Each EMI Splits Between Interest and Principal

The EMI itself never changes, but what it pays for does. Interest is charged each month on the balance still owed, so early installments are interest-heavy and later ones mostly repay principal. For the default USD 25,000 loan at 11% over 60 months (EMI USD 544):

| Installment | Interest part | Principal part | Balance after payment |
| --- | ---: | ---: | ---: |
| Month 1 | USD 229 | USD 314 | USD 24,686 |
| Month 12 | USD 196 | USD 348 | USD 21,031 |
| Month 30 | USD 134 | USD 410 | USD 14,200 |
| Month 60 | USD 5 | USD 539 | USD 0 |

This front-loaded interest is why settling a loan very early saves less than many borrowers expect: by month 12 you have already paid a large share of the total interest, even though roughly 84% of the principal is still outstanding. It is also why extra payments made early are worth more than the same extra payments made near the end.

## Choosing a Tenure: Monthly Comfort vs Total Cost

Stretching the same USD 25,000 at 11% over a longer tenure cuts the monthly EMI sharply, but total interest climbs just as sharply:

| Tenure | Monthly EMI | Total interest | Total payable |
| --- | ---: | ---: | ---: |
| 12 months | USD 2,210 | USD 1,514 | USD 26,514 |
| 24 months | USD 1,165 | USD 2,965 | USD 27,965 |
| 36 months | USD 818 | USD 4,465 | USD 29,465 |
| 48 months | USD 646 | USD 6,015 | USD 31,015 |
| 60 months | USD 544 | USD 7,614 | USD 32,614 |
| 84 months | USD 428 | USD 10,957 | USD 35,957 |

Moving from 36 to 60 months lowers the EMI by USD 275 a month, yet adds USD 3,149 in interest — the 60-month loan costs about 30% of the amount borrowed in interest alone. A practical approach is to pick the shortest tenure whose EMI still leaves room in your monthly budget for essentials and an emergency buffer, rather than the longest tenure a lender will approve. Our [Auto Loan Calculator](/finance/auto-loan-calculator/) applies the same trade-off with a down payment included.

## How Sensitive Is the EMI to the Interest Rate?

Small rate differences compound over the tenure. On USD 25,000 over 60 months:

| Annual rate | Monthly EMI | Total interest |
| --- | ---: | ---: |
| 6% | USD 483 | USD 3,999 |
| 8% | USD 507 | USD 5,415 |
| 11% | USD 544 | USD 7,614 |
| 14% | USD 582 | USD 9,902 |
| 17% | USD 621 | USD 12,279 |

Each extra percentage point of rate adds roughly USD 13 to the monthly EMI on this loan, and close to USD 750 in total interest. That is why comparing offers by total interest — not just the headline rate or the monthly figure — matters, and why improving a credit profile before borrowing can be worth real money.

## Paying Extra Each Month

If your lender allows penalty-free extra payments applied to principal, even a modest top-up shortens the loan and cuts interest. On the default loan:

| Extra per month | Loan cleared in | Total interest | Interest saved |
| --- | ---: | ---: | ---: |
| USD 0 | 60 months | USD 7,614 | — |
| USD 50 | 54 months | USD 6,738 | USD 876 |
| USD 100 | 49 months | USD 6,047 | USD 1,567 |
| USD 200 | 41 months | USD 5,026 | USD 2,588 |
| USD 300 | 35 months | USD 4,306 | USD 3,308 |

Always confirm that extra payments reduce principal immediately and check for early-settlement charges first. The [Loan Calculator](/finance/loan-calculator/) models extra payments directly, and for home loans the [Mortgage Payoff Calculator](/finance/mortgage-payoff-calculator/) does the same job.

## Reducing Balance vs Flat Rate: Compare Total Interest

A flat rate charges interest on the original principal for the whole term. The same USD 25,000 over 60 months at an 11% flat rate costs USD 13,750 in interest (USD 646 a month), versus USD 7,614 on a reducing balance — a difference of USD 6,136 for the same quoted percentage. Our guide [EMI vs Flat Interest Rate: Which Loan Is Cheaper?](/guides/emi-vs-flat-interest-rate/) works through the break-even flat rate and how to spot which method a quote is using.

## Extra payments early are worth more than the same money late

On a 100,000 loan at 12% over five years, the EMI is 2,224.44 and total interest is about 33,467. Add 1,000 extra every month from the very first payment and the loan ends in 38 months instead of 60, with total interest near 20,310 — roughly 13,157 saved. Wait two years before starting the same 1,000 top-up and the loan ends in month 48, with interest near 28,836, saving only about 4,631. Same extra amount, same loan; starting at month 25 instead of month 1 gives up around 8,526 of the benefit.

The reason is simple: early extra payments remove principal before it can generate years of interest, while late ones mostly shorten a balance that has already done its damage. If a lump sum is coming — a bonus, a matured deposit — paying it into the loan when it arrives usually beats spreading the same total politely over later months. Check prepayment charges first, then start as early as the contract allows.

## Assumptions & Limitations

- Uses the standard **reducing-balance** method used by commercial banks and regulated auto/personal finance institutions. Some retail buy-now-pay-later or dealer installment schemes quote "flat markup rates," which cost roughly 1.8× to 1.9× more in effective interest than the same reducing rate.
- Processing fees, FED (Federal Excise Duty), comprehensive vehicle/device insurance, and late payment charges are excluded.
- Want to simulate paying extra each month to close your debt early? Try our [Loan Calculator](/finance/loan-calculator/).

## Sources

The formulas, thresholds and methods above follow these references:

- [Consumer Financial Protection Bureau (CFPB)](https://www.consumerfinance.gov/) — US consumer-finance regulator; guidance on loans, mortgages and the cost of credit.
- [U.S. Federal Reserve](https://www.federalreserve.gov/) — central-bank publications on consumer credit and interest rates.
