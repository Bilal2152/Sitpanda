---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="mortCurrency">Currency</label>
        <div class="input-row">
          <select id="mortCurrency">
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
        <label for="homePrice">
          <span>Home / Property Price</span>
          <span id="homePriceLabel">PKR 15,000,000</span>
        </label>
        <div class="input-row">
          <span class="input-prefix" id="pfxHomePrice">PKR</span>
          <input type="number" id="homePrice" value="15000000" min="100000" step="100000">
        </div>
        <input type="range" id="homePriceSlider" min="1000000" max="100000000" step="500000" value="15000000">
      </div>

      <div class="form-group">
        <label for="downPaymentPercent">
          <span>Down Payment (%)</span>
          <span id="downPaymentLabel">20% (PKR 3,000,000)</span>
        </label>
        <div class="input-row">
          <input type="number" id="downPaymentPercent" value="20" min="0" max="90" step="1">
          <span class="input-suffix">%</span>
        </div>
        <input type="range" id="downPaymentSlider" min="0" max="80" step="1" value="20">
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
        <input type="range" id="mortRateSlider" min="1" max="30" step="0.25" value="14.5">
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
        <input type="range" id="mortTermSlider" min="3" max="30" step="1" value="15">
      </div>

      <div class="form-group">
        <label for="annualTaxIns">Optional Annual Property Tax & Home Insurance</label>
        <div class="input-row">
          <span class="input-prefix" id="pfxTaxIns">PKR</span>
          <input type="number" id="annualTaxIns" value="0" min="0" step="5000">
          <span class="input-suffix">/ yr</span>
        </div>
      </div>

      <p class="data-source-note">Calculates Principal & Interest (P&I) plus monthly escrow for property tax and insurance.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Total Monthly Mortgage Payment</div>
      <div class="result-primary-value" id="resMortTotalMonthly">PKR 163,860</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Principal & Interest (P&I)</span>
          <strong id="resMortPI">PKR 163,860</strong>
        </div>
        <div class="breakdown-row">
          <span>Monthly Tax & Insurance</span>
          <strong id="resMortEscrow">PKR 0</strong>
        </div>
        <div class="breakdown-row">
          <span>Mortgage Loan Amount</span>
          <strong id="resMortLoanAmt">PKR 12,000,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Down Payment Amount</span>
          <strong id="resMortDownAmt">PKR 3,000,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Interest Paid</span>
          <strong id="resMortTotalInterest">PKR 17,494,812</strong>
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
  - q: "How much down payment is typically required for a home loan?"
    a: "Most banks and housing finance institutions require a minimum down payment of 15% to 30% of the property's appraised value, depending on whether you are a salaried applicant, business owner, or overseas buyer."
  - q: "Does a 15-year or 20-year mortgage save more money?"
    a: "A 15-year mortgage has a higher monthly installment than a 20-year or 25-year term, but because you pay down principal faster, you save significantly on cumulative interest over the life of the loan."
---

## How to Use the Mortgage Calculator

1. **Select Currency:** Choose **PKR**, **USD**, **GBP**, **EUR**, **AED**, or **INR**.
2. **Enter Home / Property Price:** Input the total purchase price of the house, apartment, or plot-plus-construction package.
3. **Set Down Payment (%):** Adjust the percentage paid upfront (commonly `20%`–`30%`). The calculator automatically subtracts this to determine your **Mortgage Loan Amount**.
4. **Enter Interest Rate & Term:** Input the annual bank markup/interest rate and tenure in years (typically `10` to `25` years).
5. **Optional Tax & Insurance:** Enter annual property tax and homeowner's insurance to see your complete monthly housing commitment.

## Mortgage Payment Formula (PITI)

Lenders break a complete monthly housing payment into **PITI** (**P**rincipal, **I**nterest, **T**axes, and **I**nsurance):

$$\text{Loan Principal } (P) = \text{Home Price} \times \left(1 - \frac{\text{Down Payment \%}}{100}\right)$$

$$\text{Monthly P\&I} = P \times \frac{r(1 + r)^n}{(1 + r)^n - 1}$$

$$\text{Total Monthly Payment} = \text{Monthly P\&I} + \frac{\text{Annual Property Tax + Insurance}}{12}$$

### Worked Example

Suppose you purchase a home for **PKR 15,000,000** with a **20% down payment (PKR 3,000,000)** at **14.5% annual interest** over **15 years (180 months)**:

1. **Mortgage Loan Amount ($P$):** $\text{PKR } 15,000,000 - \text{PKR } 3,000,000 = \mathbf{\text{PKR } 12,000,000}$
2. **Monthly Interest Rate ($r$):** $14.5\% \div 12 = 1.2083\%$
3. **Monthly P&I Installment:** **PKR 163,860**
4. **Total Interest Over 15 Years:** **PKR 17,494,812**

## Assumptions & Limitations

- Models a **fixed-rate** reducing-balance mortgage. In markets like Pakistan (where home finance is often linked to 1-Year KIBOR + bank spread) or adjustable-rate mortgages (ARMs), monthly payments reset periodically when benchmark rates change.
- Upfront closing costs—such as stamp duty, property registration fees, bank legal/valuation charges, and Takaful/life insurance—are separate from the loan principal.
- Checking plot dimensions before buying? Convert between Marla, Kanal, and Square Yards with our [Marla & Kanal Converter](- Checking plot dimensions before buying? Convert between Marla, Kanal, and Square Yards with our [Marla & Kanal Converter](/everyday/marla-kanal-converter/).
).

## Frequently Asked Questions

### How is a monthly mortgage payment calculated?
It combines your amortized **Principal & Interest (P&I)** on the financed balance plus one-twelfth ($\frac{1}{12}$) of annual property taxes and home insurance.

### How much down payment is typically required for a home loan?
Banks generally require **15% to 30%** upfront equity, financing the remaining **70% to 85%** of the property's assessed value.

### Does a 15-year or 20-year mortgage save more money?
A **15-year** term requires a higher monthly payment but reduces total interest paid substantially compared to a 20-year or 30-year mortgage.
