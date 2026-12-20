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
          <span id="homePriceLabel">USD 15,000,000</span>
        </label>
        <div class="input-row">
          <span class="input-prefix" id="pfxHomePrice">USD</span>
          <input type="number" id="homePrice" value="15000000" min="100000" step="100000">
        </div>
        <input type="range" id="homePriceSlider" aria-label="Home / Property Price slider" min="1000000" max="100000000" step="500000" value="15000000">
      </div>

      <div class="form-group">
        <label for="downPaymentPercent">
          <span>Down Payment (%)</span>
          <span id="downPaymentLabel">20% (USD 3,000,000)</span>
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
          <span id="mortRateLabel">14.5%</span>
        </label>
        <div class="input-row">
          <input type="number" id="mortRate" value="14.5" min="0" max="40" step="0.1">
          <span class="input-suffix">% / yr</span>
        </div>
        <input type="range" id="mortRateSlider" aria-label="Annual Mortgage Interest Rate slider" min="1" max="30" step="0.25" value="14.5">
      </div>

      <div class="form-group">
        <label for="mortTermYears">
          <span>Mortgage Term (Years)</span>
          <span id="mortTermLabel">15 Years</span>
        </label>
        <div class="input-row">
          <input type="number" id="mortTermYears" value="15" min="1" max="35" step="1">
          <span class="input-suffix">Years</span>
        </div>
        <input type="range" id="mortTermSlider" aria-label="Mortgage Term (Years) slider" min="3" max="30" step="1" value="15">
      </div>

      <div class="form-group">
        <label for="annualTaxIns">Optional Annual Property Tax & Home Insurance</label>
        <div class="input-row">
          <span class="input-prefix" id="pfxTaxIns">USD</span>
          <input type="number" id="annualTaxIns" value="0" min="0" step="5000">
          <span class="input-suffix">/ yr</span>
        </div>
      </div>

      <p class="data-source-note">Calculates Principal & Interest (P&I) plus monthly escrow for property tax and insurance.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Total Monthly Mortgage Payment</div>
      <div class="result-primary-value" id="resMortTotalMonthly">USD 163,860</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Principal & Interest (P&I)</span>
          <strong id="resMortPI">USD 163,860</strong>
        </div>
        <div class="breakdown-row">
          <span>Monthly Tax & Insurance</span>
          <strong id="resMortEscrow">USD 0</strong>
        </div>
        <div class="breakdown-row">
          <span>Mortgage Loan Amount</span>
          <strong id="resMortLoanAmt">USD 12,000,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Down Payment Amount</span>
          <strong id="resMortDownAmt">USD 3,000,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Interest Paid</span>
          <strong id="resMortTotalInterest">USD 17,494,812</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyMortResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetMortForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How is a monthly mortgage payment calculated?"
    a: "Your base Principal & Interest (P&I) payment is computed using M = P × [r(1 + r)^n] / [(1 + r)^n − 1], where P is the home price minus your down payment, r is the monthly interest rate, and n is total months. Annual property tax and insurance divided by 12 are then added."
  - q: "How much mortgage can I afford?"
    a: "A common general rule of thumb is to keep total housing costs — mortgage payment plus taxes, insurance and HOA fees — at or below about 28% of gross monthly income, and total debts below about 36%. On a gross income of 500,000 a month, 28% is 140,000. This is general guidance, not financial advice; lenders also weigh credit history, job stability and existing debts."
  - q: "Is a 15-year or 30-year mortgage better?"
    a: "A 15-year mortgage has a higher monthly payment but far less total interest. On a 12,000,000 loan at 14.5%, 15 years costs about 163,860 a month and 17.49 million in interest, while 30 years costs about 146,947 a month but 40.90 million in interest. Choose based on monthly cash flow versus lifetime cost."
  - q: "How much down payment is typically required for a home loan?"
    a: "Many lenders ask for 10% to 30% of the property value, depending on the lender, loan type and your credit profile. A larger down payment shrinks the loan, the monthly payment and total interest, and may avoid mortgage insurance where that applies."
  - q: "Do extra mortgage payments save money?"
    a: "Yes, if your lender applies them to principal and charges no prepayment penalty. Adding 10,000 a month to the example loan above (12,000,000 at 14.5% over 15 years) clears it in about 12.5 years instead of 15 and saves roughly 3.5 million in interest."
  - q: "What is included in a mortgage payment?"
    a: "Principal and interest are always included. Many payments also escrow property taxes and homeowners insurance monthly (together called PITI), and some include private mortgage insurance (PMI) or HOA fees. This calculator covers principal, interest, and optional annual tax and insurance spread over 12 months."
  - q: "What does this mortgage calculator not include?"
    a: "It does not include closing costs, stamp duty or registration fees, valuation and legal charges, HOA fees, maintenance, or rate changes on adjustable-rate loans. It models a fixed rate for the whole term, so treat the result as a planning estimate, not a lender quote."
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

Buy a home for **USD 15,000,000** with a **20% down payment (USD 3,000,000)** at **14.5% annual interest** over **15 years (180 months)**:

1. **Mortgage Loan Amount (P):** 15,000,000 − 3,000,000 = **USD 12,000,000**
2. **Monthly Interest Rate (r):** 14.5% ÷ 12 = 1.2083%
3. **Monthly P&I Payment:** **USD 163,860**
4. **Total Interest Over 15 Years:** about **USD 17,494,812** — more than the amount borrowed, which is normal at double-digit rates over long terms and exactly why the levers below matter.

## How Each Payment Splits: Amortization

Your payment stays fixed, but its ingredients change. Interest is charged on the remaining balance, so early payments are mostly interest and late payments are mostly principal. This schedule is called **amortization**:

| Payment | Balance Before | Interest Part | Principal Part |
| :--- | ---: | ---: | ---: |
| Month 1 | 12,000,000 | 145,000 | 18,860 |
| Month 60 | 10,390,412 | 125,551 | 38,309 |
| Month 120 | 7,043,144 | 85,105 | 78,755 |
| Month 180 | 161,904 | 1,956 | 161,904 |

Balance checkpoints for the same loan show how slowly equity builds at first, then accelerates:

| After | Remaining Balance | Principal Repaid |
| :--- | ---: | ---: |
| 1 year | 11,758,015 | 241,985 |
| 5 years | 10,352,102 | 1,647,898 |
| 10 years | 6,964,389 | 5,035,611 |
| 15 years | 0 | 12,000,000 |

Two practical consequences follow. First, selling or refinancing in the early years means most of what you paid was interest, not equity. Second, extra principal payments are most powerful early, because every unit of principal removed stops generating interest for the rest of the term.

## What a 1% Rate Change Does

Small rate differences are not small money. Same 12,000,000 loan, same 15-year term:

| Annual Rate | Monthly Payment | Total Interest |
| :--- | ---: | ---: |
| 13.5% | 155,798 | 16,043,681 |
| **14.5%** | **163,860** | **17,494,812** |
| 15.5% | 172,079 | 18,974,191 |

One percentage point either way moves the payment by roughly 8,000 a month and total interest by about 1.45 million. Shopping between lenders, improving your credit profile, or waiting for a better rate environment can be worth more than negotiating the house price.

## 15 vs 20 vs 25 vs 30 Years

Stretching the term lowers the monthly payment but raises lifetime interest sharply:

| Term | Monthly Payment | Total Interest |
| :--- | ---: | ---: |
| **15 years** | **163,860** | **17,494,812** |
| 20 years | 153,600 | 24,863,936 |
| 25 years | 149,060 | 32,717,865 |
| 30 years | 146,947 | 40,900,816 |

Notice the diminishing returns: going from 15 to 30 years cuts the payment by only about 10%, yet total interest more than doubles. If cash flow is tight, a longer term with voluntary extra payments gives flexibility — you can pay like a 15-year loan in good months and fall back to the minimum when needed, provided there is no prepayment penalty. Compare scenarios quickly with the [Loan Calculator](/finance/loan-calculator/), which models extra payments directly.

## Down Payment Effect

On the 15,000,000 home at 14.5% over 15 years:

| Down Payment | Loan Amount | Monthly Payment | Total Interest |
| :--- | ---: | ---: | ---: |
| 0% | 15,000,000 | 204,825 | 21,868,523 |
| 10% | 13,500,000 | 184,343 | 19,681,671 |
| **20%** | **12,000,000** | **163,860** | **17,494,812** |
| 30% | 10,500,000 | 143,378 | 15,307,966 |
| 40% | 9,000,000 | 122,895 | 13,121,114 |

Every extra 10% down (1,500,000) cuts the payment by about 20,482 a month. The trade-off is liquidity: money locked in a down payment cannot cover emergencies, so keep a cash buffer. If you are saving toward a deposit, the [Savings Goal Calculator](/finance/savings-goal-calculator/) works out the monthly amount needed to reach it by a target date. Buying a car instead? The [Auto Loan Calculator](/finance/auto-loan-calculator/) separates deposit, amount financed and total cost the same way.

## Extra Monthly Payments

Adding a fixed extra amount to principal each month on the example loan:

| Extra / Month | Loan Cleared In | Interest Saved |
| :--- | :--- | ---: |
| 5,000 | about 13.6 years | about 1,983,427 |
| 10,000 | about 12.5 years | about 3,500,165 |
| 20,000 | about 10.8 years | about 5,703,133 |

Confirm with your lender that extra amounts are applied to principal immediately and that no early-settlement fee applies.

## How Much Mortgage Can You Afford?

A widely used general rule of thumb — the **28/36 rule** — suggests keeping total housing costs (payment, taxes, insurance, HOA) at or below about **28% of gross monthly income**, and all debt payments below about **36%**. Earning 500,000 gross a month, that points to housing costs around 140,000 or less. This is general guidance, not financial advice: your other debts, job stability, dependants and local costs all matter, and lenders apply their own criteria.

## What the Payment Excludes

This calculator covers principal, interest, and optional annual property tax plus insurance spread monthly. It does **not** include closing costs such as stamp duty, registration, valuation and legal fees; HOA or service charges; maintenance and repairs; or private mortgage insurance where a lender requires it for small down payments. Budget those separately so the first year holds no surprises.

## Assumptions & Limitations

- Models a **fixed-rate** reducing-balance mortgage. With adjustable-rate mortgages or floating-rate finance linked to a benchmark plus a lender spread, payments reset when benchmark rates change.
- Interest is calculated monthly on the outstanding balance; lenders using daily interest may differ by a small amount.
- Figures are planning estimates, not a loan offer. Always confirm the rate, fees and prepayment terms in the lender's own disclosure before signing.

## Sources

The formulas, thresholds and methods above follow these references:

- [Consumer Financial Protection Bureau (CFPB)](https://www.consumerfinance.gov/) — US consumer-finance regulator; guidance on loans, mortgages and the cost of credit.
- [U.S. Department of Housing and Urban Development (HUD)](https://www.hud.gov/) — home-buying and mortgage guidance, including taxes and insurance in monthly payments.
