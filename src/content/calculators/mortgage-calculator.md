---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="mortCurrency">Currency</label>
        <div class="input-row">
          <select id="mortCurrency">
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
        <label for="homePrice">
          <span>Home / Property Price</span>
          <span id="homePriceLabel">USD 375,000</span>
        </label>
        <div class="input-row">
          <span class="input-prefix" id="pfxHomePrice">USD</span>
          <input type="number" id="homePrice" value="375000" min="10000" step="5000">
        </div>
        <input type="range" id="homePriceSlider" aria-label="Home / Property Price slider" min="50000" max="2000000" step="5000" value="375000">
      </div>

      <div class="form-group">
        <label for="downPaymentPercent">
          <span>Down Payment (%)</span>
          <span id="downPaymentLabel">20% (USD 75,000)</span>
        </label>
        <div class="input-row">
          <input type="number" id="downPaymentPercent" value="20" min="0" max="90" step="1">
          <span class="input-suffix">%</span>
        </div>
        <input type="range" id="downPaymentSlider" aria-label="Down Payment (%) slider" min="0" max="80" step="1" value="20">
      </div>

      <div class="form-group">
        <label for="mortRate">
          <span>Annual Mortgage Interest Rate</span>
          <span id="mortRateLabel">6.5%</span>
        </label>
        <div class="input-row">
          <input type="number" id="mortRate" value="6.5" min="0" max="40" step="0.1">
          <span class="input-suffix">% / yr</span>
        </div>
        <input type="range" id="mortRateSlider" aria-label="Annual Mortgage Interest Rate slider" min="0" max="15" step="0.25" value="6.5">
      </div>

      <div class="form-group">
        <label for="mortTermYears">
          <span>Mortgage Term (Years)</span>
          <span id="mortTermLabel">30 Years</span>
        </label>
        <div class="input-row">
          <input type="number" id="mortTermYears" value="30" min="1" max="35" step="1">
          <span class="input-suffix">Years</span>
        </div>
        <input type="range" id="mortTermSlider" aria-label="Mortgage Term (Years) slider" min="5" max="30" step="1" value="30">
      </div>

      <div class="form-group">
        <label for="annualTaxIns">Optional Annual Property Tax & Home Insurance</label>
        <div class="input-row">
          <span class="input-prefix" id="pfxTaxIns">USD</span>
          <input type="number" id="annualTaxIns" value="0" min="0" step="100">
          <span class="input-suffix">/ yr</span>
        </div>
      </div>

      <p class="data-source-note">Calculates Principal & Interest (P&I) plus monthly escrow for property tax and insurance.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Total Monthly Mortgage Payment</div>
      <div class="result-primary-value" id="resMortTotalMonthly">USD 1,896</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Principal & Interest (P&I)</span>
          <strong id="resMortPI">USD 1,896</strong>
        </div>
        <div class="breakdown-row">
          <span>Monthly Tax & Insurance</span>
          <strong id="resMortEscrow">USD 0</strong>
        </div>
        <div class="breakdown-row">
          <span>Mortgage Loan Amount</span>
          <strong id="resMortLoanAmt">USD 300,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Down Payment Amount</span>
          <strong id="resMortDownAmt">USD 75,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Interest Paid</span>
          <strong id="resMortTotalInterest">USD 382,633</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyMortResult">Copy Result</button>
        <button type="button" class="btn-reset" id="resetMortForm">↺ Reset</button>
      </div>
    </div>
  </div>

  <div class="compare-bar">
    <label class="compare-toggle" for="cmpMortOn">
      <input type="checkbox" id="cmpMortOn" data-compare-toggle="1" aria-controls="cmpMortPanel" aria-expanded="false">
      <span>Compare two scenarios</span>
    </label>
    <span class="compare-hint">For example 15 years vs 30 years, or two different rates.</span>
  </div>
  <div class="compare-panel" id="cmpMortPanel" hidden>
    <h2>Compare mortgages side by side</h2>
    <p class="compare-sub">Scenario A is the calculator above. Edit Scenario B to compare — the difference column is B minus A, and the share link carries both scenarios.</p>
    <button type="button" class="compare-copy-btn" id="cmpMortCopyA">Copy Scenario A into B</button>
    <div class="compare-inputs">
        <div class="form-group">
          <label for="cmpMortHomePrice">Scenario B — Home / Property Price</label>
          <div class="input-row"><span class="input-prefix" id="cmpMortPfxHome">USD</span><input type="number" id="cmpMortHomePrice" data-compare-field="1" value="375000" min="0" step="5000"></div>
        </div>
        <div class="form-group">
          <label for="cmpMortDownPct">Scenario B — Down Payment (%)</label>
          <div class="input-row"><input type="number" id="cmpMortDownPct" data-compare-field="1" value="20" min="0" step="1"><span class="input-suffix">%</span></div>
        </div>
        <div class="form-group">
          <label for="cmpMortRate">Scenario B — Annual Interest Rate</label>
          <div class="input-row"><input type="number" id="cmpMortRate" data-compare-field="1" value="6.5" min="0" step="0.1"><span class="input-suffix">% / yr</span></div>
        </div>
        <div class="form-group">
          <label for="cmpMortTermYears">Scenario B — Term (Years)</label>
          <div class="input-row"><input type="number" id="cmpMortTermYears" data-compare-field="1" value="15" min="0" step="1"><span class="input-suffix">Years</span></div>
        </div>
        <div class="form-group">
          <label for="cmpMortTaxIns">Scenario B — Annual Tax & Insurance</label>
          <div class="input-row"><span class="input-prefix" id="cmpMortPfxTax">USD</span><input type="number" id="cmpMortTaxIns" data-compare-field="1" value="0" min="0" step="100"></div>
        </div>
    </div>
    <p class="compare-error" id="cmpMortError" role="alert"></p>
    <p class="compare-verdict" id="cmpMortVerdict" aria-live="polite"></p>
    <div class="compare-table-wrap">
      <table class="compare-table">
        <caption>Mortgage Scenario A vs Scenario B. Total cost includes the down payment and every monthly payment including tax & insurance escrow.</caption>
        <thead><tr><th scope="col">Metric</th><th scope="col">Scenario A</th><th scope="col">Scenario B</th><th scope="col">Difference (B − A)</th></tr></thead>
        <tbody>
            <tr><td>Total monthly payment</td><td id="cmpMortAMonthly">—</td><td id="cmpMortBMonthly">—</td><td class="compare-delta" id="cmpMortDMonthly">—</td></tr>
            <tr><td>Principal & interest (monthly)</td><td id="cmpMortAPI">—</td><td id="cmpMortBPI">—</td><td class="compare-delta" id="cmpMortDPI">—</td></tr>
            <tr><td>Loan amount</td><td id="cmpMortALoanAmt">—</td><td id="cmpMortBLoanAmt">—</td><td class="compare-delta" id="cmpMortDLoanAmt">—</td></tr>
            <tr><td>Down payment</td><td id="cmpMortADownAmt">—</td><td id="cmpMortBDownAmt">—</td><td class="compare-delta" id="cmpMortDDownAmt">—</td></tr>
            <tr><td>Total interest paid</td><td id="cmpMortAInterest">—</td><td id="cmpMortBInterest">—</td><td class="compare-delta" id="cmpMortDInterest">—</td></tr>
            <tr><td>Total cost over the term (down payment + all monthly payments)</td><td id="cmpMortATotalCost">—</td><td id="cmpMortBTotalCost">—</td><td class="compare-delta" id="cmpMortDTotalCost">—</td></tr>
        </tbody>
      </table>
    </div>
  </div>
faqs:
  - q: "How is a monthly mortgage payment calculated?"
    a: "Your base Principal & Interest (P&I) payment is computed using M = P × [r(1 + r)^n] / [(1 + r)^n − 1], where P is the home price minus your down payment, r is the monthly interest rate, and n is total months. Annual property tax and insurance divided by 12 are then added."
  - q: "How much mortgage can I afford?"
    a: "A common general rule of thumb is to keep total housing costs — mortgage payment plus taxes, insurance and HOA fees — at or below about 28% of gross monthly income, and total debts below about 36%. On a gross income of 6,800 a month, 28% is about 1,904 — roughly the example payment on this page. This is general guidance, not financial advice; lenders also weigh credit history, job stability and existing debts."
  - q: "Is a 15-year or 30-year mortgage better?"
    a: "A 15-year mortgage has a higher monthly payment but far less total interest. On a 300,000 loan at 6.5%, 15 years costs about 2,613 a month and 170,398 in interest, while 30 years costs about 1,896 a month but 382,633 in interest. Choose based on monthly cash flow versus lifetime cost."
  - q: "How much down payment is typically required for a home loan?"
    a: "Many lenders ask for 10% to 30% of the property value, depending on the lender, loan type and your credit profile. A larger down payment shrinks the loan, the monthly payment and total interest, and may avoid mortgage insurance where that applies."
  - q: "Do extra mortgage payments save money?"
    a: "Yes, if your lender applies them to principal and charges no prepayment penalty. Adding 200 a month to the example loan above (300,000 at 6.5% over 30 years) clears it in about 23.1 years instead of 30 and saves roughly 103,449 in interest."
  - q: "What is included in a mortgage payment?"
    a: "Principal and interest are always included. Many payments also escrow property taxes and homeowners insurance monthly (together called PITI), and some include private mortgage insurance (PMI) or HOA fees. This calculator covers principal, interest, and optional annual tax and insurance spread over 12 months."
  - q: "What does this mortgage calculator not include?"
    a: "It does not include closing costs, stamp duty or registration fees, valuation and legal charges, HOA fees, maintenance, or rate changes on adjustable-rate loans. It models a fixed rate for the whole term, so treat the result as a planning estimate, not a lender quote."
  - q: "When is refinancing a mortgage worth it?"
    a: "When the monthly saving repays the closing costs well before you expect to sell or refinance again: break-even months = closing costs divided by monthly saving. On this page's example after 5 years, refinancing the roughly 280,833 balance from 6.5% to an assumed 5.5% over the remaining 25 years saves about 172 a month, so 6,000 of closing costs break even in about 35 months. Beware resetting to a fresh 30-year term: the payment falls further but total interest can end up higher than keeping the old loan."
  - q: "Should I take a 15-year or 30-year mortgage?"
    a: "On a 300,000 loan at 6.5%, 15 years costs about 2,613 a month and 170,398 in interest; 30 years costs about 1,896 a month and 382,633 in interest — a 717 monthly difference and 212,235 more interest. Take 15 years if the payment still leaves room for emergencies and retirement saving; take 30 years for cash-flow flexibility and pay extra voluntarily when you can, if there is no prepayment penalty."
  - q: "How do I compare a 15-year and 30-year mortgage with my own numbers?"
    a: "Turn on Compare two scenarios above the calculator. Scenario A is the mortgage you entered; Scenario B starts as the same home, down payment and rate on the opposite term (15 years against 30, or 30 against 15), and you can edit any Scenario B value. The table shows both monthly payments, total interest and total cost with the signed difference, and the Share link carries both scenarios. On the default example, 15 years costs USD 717 more per month but saves USD 212,235 in interest."
---

## How to Use the Mortgage Calculator

1. **Select Currency:** Choose **USD** (the default), **GBP**, **EUR**, **AED**, **INR**, or **PKR**. The maths is identical in every currency.
2. **Enter Home / Property Price:** Input the total purchase price of the house or apartment.
3. **Set Down Payment (%):** Adjust the percentage paid upfront. The calculator subtracts it to find your **Mortgage Loan Amount**.
4. **Enter Interest Rate & Term:** Input the annual interest rate and tenure in years.
5. **Optional Tax & Insurance:** Enter annual property tax and homeowner's insurance to see your complete monthly housing commitment, then use the **Share** button to send the exact scenario to a co-buyer or lender.

## Mortgage Payment Formula (PITI)

Lenders break a complete monthly housing payment into **PITI** (**P**rincipal, **I**nterest, **T**axes, and **I**nsurance):

<p class="formula-block">Loan Principal (P) = Home Price × (1 − Down Payment % ÷ 100)</p>

<p class="formula-block">Monthly P&amp;I = P × [ r(1 + r)<sup>n</sup> ÷ ((1 + r)<sup>n</sup> − 1) ]</p>

<p class="formula-block">Total Monthly Payment = Monthly P&amp;I + (Annual Property Tax + Insurance) ÷ 12</p>

Here **r** is the monthly interest rate (annual rate ÷ 12) and **n** is the total number of monthly payments (years × 12). The formula is the same reducing-balance maths behind every fixed-rate loan; our [EMI Calculator](/finance/emi-calculator/) uses it for car and personal loans, and the guide to [EMI versus flat interest rates](/guides/emi-vs-flat-interest-rate/) explains why a flat-rate quote with the same headline number costs much more.

### Worked Example (the calculator defaults)

Buy a home for **USD 375,000** with a **20% down payment (USD 75,000)** at **6.5% annual interest** over **30 years (360 months)**:

1. **Mortgage Loan Amount (P):** 375,000 − 75,000 = **USD 300,000**
2. **Monthly Interest Rate (r):** 6.5% ÷ 12 = 0.5417%
3. **Monthly P&I Payment:** **USD 1,896.20**
4. **Total Interest Over 30 Years:** about **USD 382,633** — more than the amount borrowed, which is normal over long terms and exactly why the levers below matter.

## How Each Payment Splits: Amortization

Your payment stays fixed, but its ingredients change. Interest is charged on the remaining balance, so early payments are mostly interest and late payments are mostly principal. This schedule is called **amortization**:

| Payment | Balance Before | Interest Part | Principal Part |
| :--- | ---: | ---: | ---: |
| Month 1 | 300,000 | 1,625 | 271 |
| Month 60 | 281,206 | 1,523 | 373 |
| Month 120 | 254,844 | 1,380 | 516 |
| Month 180 | 218,391 | 1,183 | 713 |
| Month 360 | 1,886 | 10 | 1,886 |

Balance checkpoints for the same loan show how slowly equity builds at first, then accelerates:

| After | Remaining Balance | Principal Repaid |
| :--- | ---: | ---: |
| 1 year | 296,647 | 3,353 |
| 5 years | 280,833 | 19,167 |
| 10 years | 254,328 | 45,672 |
| 20 years | 166,996 | 133,004 |
| 30 years | 0 | 300,000 |

Two practical consequences follow. First, selling or refinancing in the early years means most of what you paid was interest, not equity. Second, extra principal payments are most powerful early, because every unit of principal removed stops generating interest for the rest of the term.

## What a 1% Rate Change Does

Small rate differences are not small money. Same 300,000 loan, same 30-year term:

| Annual Rate | Monthly Payment | Total Interest |
| :--- | ---: | ---: |
| 5.5% | 1,703 | 313,212 |
| **6.5%** | **1,896** | **382,633** |
| 7.5% | 2,098 | 455,152 |

One percentage point either way moves the payment by roughly 200 a month and total interest by about 70,000. Shopping between lenders, improving your credit profile, or waiting for a better rate environment can be worth more than negotiating the house price.

## 15 vs 20 vs 25 vs 30 Years

Stretching the term lowers the monthly payment but raises lifetime interest sharply:

| Term | Monthly Payment | Total Interest |
| :--- | ---: | ---: |
| 15 years | 2,613 | 170,398 |
| 20 years | 2,237 | 236,813 |
| 25 years | 2,026 | 307,686 |
| **30 years** | **1,896** | **382,633** |

Notice the trade-off: going from 15 to 30 years cuts the payment by about 27%, yet total interest more than doubles. If cash flow is tight, a longer term with voluntary extra payments gives flexibility — you can pay like a 15-year loan in good months and fall back to the minimum when needed, provided there is no prepayment penalty. Compare scenarios quickly with the [Loan Calculator](/finance/loan-calculator/), which models extra payments directly.

## Down Payment Effect

On the 375,000 home at 6.5% over 30 years:

| Down Payment | Loan Amount | Monthly Payment | Total Interest |
| :--- | ---: | ---: | ---: |
| 0% | 375,000 | 2,370 | 478,292 |
| 10% | 337,500 | 2,133 | 430,463 |
| **20%** | **300,000** | **1,896** | **382,633** |
| 30% | 262,500 | 1,659 | 334,804 |
| 40% | 225,000 | 1,422 | 286,975 |

Every extra 10% down (37,500) cuts the payment by about 237 a month. The trade-off is liquidity: money locked in a down payment cannot cover emergencies, so keep a cash buffer. If you are saving toward a deposit, the [Savings Goal Calculator](/finance/savings-goal-calculator/) works out the monthly amount needed to reach it by a target date. Buying a car instead? The [Auto Loan Calculator](/finance/auto-loan-calculator/) separates deposit, amount financed and total cost the same way.

## Extra Monthly Payments

Adding a fixed extra amount to principal each month on the example loan:

| Extra / Month | Loan Cleared In | Interest Saved |
| :--- | :--- | ---: |
| 100 | about 26.0 years | about 60,995 |
| 200 | about 23.1 years | about 103,449 |
| 500 | about 17.5 years | about 179,759 |

Confirm with your lender that extra amounts are applied to principal immediately and that no early-settlement fee applies. Our guide on [extra mortgage payments](/guides/extra-mortgage-payments-save-interest/) walks through the maths in full, and the [Mortgage Payoff Calculator](/finance/mortgage-payoff-calculator/) models a target payoff date.

## How Much Mortgage Can You Afford?

A widely used general rule of thumb — the **28/36 rule** — suggests keeping total housing costs (payment, taxes, insurance, HOA) at or below about **28% of gross monthly income**, and all debt payments below about **36%**. Earning 6,800 gross a month, that points to housing costs around 1,904 or less — about the example payment on this page, before taxes and insurance. This is general guidance, not financial advice: your other debts, job stability, dependants and local costs all matter, and lenders apply their own criteria. The [House Affordability Calculator](/finance/house-affordability-calculator/) works backwards from income or a fixed budget to a maximum price, and the guide [how much house can you afford](/guides/how-much-house-can-you-afford/) explains the rule in full.

## What the Payment Excludes

This calculator covers principal, interest, and optional annual property tax plus insurance spread monthly. It does **not** include closing costs such as stamp duty, registration, valuation and legal fees; HOA or service charges; maintenance and repairs; or private mortgage insurance where a lender requires it for small down payments. Budget those separately so the first year holds no surprises.

## Choosing 15 vs 30 Years: A Decision Framework

The table above shows the cost; the decision is about cash flow and flexibility:

- **Choose 15 years if** the higher payment (2,613 on the example loan) still leaves room for an emergency fund and retirement saving. You pay 212,235 less interest and own the home outright in half the time.
- **Choose 30 years if** the 15-year payment would stretch the budget. The required payment drops by 717 a month, and nothing stops you paying extra voluntarily in good months — flexibility a 15-year contract does not give back in a bad month, provided there is no prepayment penalty.
- **The investing argument, honestly:** investing that 717-a-month difference for 15 years at an *assumed* 7% annual return (not guaranteed, before tax and fees) grows to about 227,300. But the 15-year borrower then has no payment at all for the following 15 years, while the 30-year borrower still owes. Compare total positions at the same date, not just the investment pot, and remember the mortgage saving is guaranteed while market returns are not.

## Refinancing: The Break-Even Test

Refinancing only wins if you keep the new loan long enough for monthly savings to repay the closing costs: **break-even months = closing costs ÷ monthly saving**. Example, using this page's loan after 5 years (balance about 280,833, payment 1,896.20, 25 years left), refinanced at an assumed 5.5% with 6,000 closing costs:

| New loan | New payment | Saving / month | Break-even | Total interest from now |
| :--- | ---: | ---: | ---: | ---: |
| Keep current (6.5%, 25 yrs left) | 1,896 | — | — | 288,028 |
| Refinance 5.5%, new 30 years | 1,595 | 302 | about 20 months | 293,201 |
| Refinance 5.5%, 25 years | 1,725 | 172 | about 35 months | 236,535 |

The trap is in row two: resetting to a fresh 30-year term cuts the payment most, yet total interest *rises* above keeping the old loan, because five extra years of interest outweigh the lower rate. Refinancing into the same remaining term (25 years) is the honest comparison. Rates and closing costs here are labelled assumptions for the example, not market quotes.

## Quick Answers: Common Mortgage Payment Examples

**How much is a $300,000 mortgage per month?** At an assumed 6.5% fixed rate over 30 years, principal and interest are **$1,896.20 a month**, with $382,633 total interest. The same loan over 15 years is $2,613.32 a month but only $170,398 interest — $212,235 less. Taxes and insurance are extra; add them above for the full PITI payment.

| Loan amount (6.5%, 30 years) | Monthly principal & interest | Total interest |
| :--- | ---: | ---: |
| $200,000 | $1,264.14 | $255,089 |
| $300,000 | $1,896.20 | $382,633 |
| $400,000 | $2,528.27 | $510,178 |

**How much does the rate change the payment?** On $300,000 over 30 years, 5.5% costs $1,703.37 a month and 7.5% costs $2,097.64 — each 1% of rate moves the payment by roughly $195–$200 a month at this loan size. That is why comparing offers by rate *and* fees matters; the [Refinance Calculator](/finance/refinance-calculator/) tests whether switching an existing loan pays, and our guide on [how much house you can afford](/guides/how-much-house-can-you-afford/) works backwards from income.

## Paying points: the break-even I check before believing a lower rate

A lender can offer the same USD 300,000, 30-year loan at 6.5% with no points, or at 6.25% if you pay one point up front. One point is 1% of the loan, so USD 3,000 on this example. The monthly principal-and-interest payment falls from USD 1,896.20 to USD 1,847.15, a saving of USD 49.05 a month.

Divide the upfront cost by the monthly saving: USD 3,000 ÷ USD 49.05 = about **61 months**, a little over five years, just to break even — before counting what that USD 3,000 could have earned elsewhere, and before any tax treatment, which depends on your country and circumstances. If you expect to sell, refinance or repay inside five years, the "lower rate" is the more expensive loan. If you will keep it well past 61 months, points start to win. That is why I compare quotes by break-even date, not by the headline rate alone. This calculator does not add points for you; run both rates, note the two payments, and do this one division before signing.

## Assumptions & Limitations

- Models a **fixed-rate** reducing-balance mortgage. With adjustable-rate mortgages or floating-rate finance linked to a benchmark plus a lender spread, payments reset when benchmark rates change.
- Interest is calculated monthly on the outstanding balance; lenders using daily interest may differ by a small amount.
- Figures are planning estimates, not a loan offer. Always confirm the rate, fees and prepayment terms in the lender's own disclosure before signing.

## Sources

The formulas, thresholds and methods above follow these references:

- [Consumer Financial Protection Bureau (CFPB)](https://www.consumerfinance.gov/) — US consumer-finance regulator; guidance on loans, mortgages and the cost of credit.
- [U.S. Department of Housing and Urban Development (HUD)](https://www.hud.gov/) — home-buying and mortgage guidance, including taxes and insurance in monthly payments.
