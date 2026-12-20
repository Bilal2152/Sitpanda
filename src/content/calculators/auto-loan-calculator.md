---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="autoCurrency">Currency</label>
        <div class="input-row">
          <select id="autoCurrency">
            <option value="USD" selected>USD (US Dollar)</option>
            <option value="GBP">GBP (British Pound)</option>
            <option value="EUR">EUR (Euro)</option>
            <option value="AED">AED (UAE Dirham)</option>
            <option value="SAR">SAR (Saudi Riyal)</option>
            <option value="INR">INR (Indian Rupee)</option>
            <option value="PKR">PKR (Pakistani Rupee)</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="autoPrice">Car Price</label>
        <div class="input-row">
          <span class="input-prefix" id="pfxAutoPrice">USD</span>
          <input type="number" id="autoPrice" value="4000000" min="0" step="any">
        </div>
      </div>

      <div class="form-group">
        <label for="autoDownPct">Down Payment</label>
        <div class="input-row">
          <input type="number" id="autoDownPct" value="20" min="0" max="90" step="any">
          <span class="input-suffix">% of price</span>
        </div>
      </div>

      <div class="form-group">
        <label for="autoRate">Annual Interest / Profit Rate</label>
        <div class="input-row">
          <input type="number" id="autoRate" value="18" min="0" max="50" step="any">
          <span class="input-suffix">% / yr</span>
        </div>
      </div>

      <div class="form-group">
        <label for="autoTerm">Loan Term</label>
        <div class="input-row">
          <input type="number" id="autoTerm" value="60" min="1" max="120" step="1">
          <span class="input-suffix">months</span>
        </div>
      </div>

      <p class="data-source-note">Bank and leasing rates vary by lender, car, and your profile — enter the rate you have actually been quoted. Insurance, registration, and processing fees are not included.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Monthly Payment</div>
      <div class="result-primary-value" id="resAutoMonthly">USD 81,259</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Loan Amount</span>
          <strong id="resAutoLoan">USD 3,200,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Down Payment</span>
          <strong id="resAutoDown">USD 800,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Interest</span>
          <strong id="resAutoInterest">USD 1,675,538</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Cost of Car</span>
          <strong id="resAutoTotalCost">USD 5,675,538</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyAutoResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetAutoForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How is a car loan monthly payment calculated?"
    a: "The down payment is subtracted from the car price to give the loan amount, which is repaid in equal monthly instalments using the EMI formula. For a USD 4,000,000 car with 20% down, the loan is USD 3,200,000; at 18% annual interest over 60 months the monthly payment is USD 81,259."
  - q: "How much down payment should I make on a car loan?"
    a: "A larger down payment means a smaller loan, lower monthly payments, and much less total interest, but it ties up more cash upfront. Many lenders finance up to a set share of the car's value and require the rest as down payment, so check your lender's limit. Try 20%, 30%, and 50% here to compare the monthly payment against the cash needed on day one."
  - q: "Does a longer loan term make a car cheaper?"
    a: "No — it makes each monthly payment smaller but increases the total interest paid, because the balance is outstanding for longer. Stretching the term is a cash-flow decision, not a saving. Compare the Total Interest and Total Cost figures here at, say, 36, 60, and 84 months before choosing."
  - q: "What costs does this auto loan calculator leave out?"
    a: "Insurance (often mandatory for financed cars), registration and transfer fees, bank processing charges, and any tracker or documentation costs are excluded. Add those to the down payment side of your budget, and confirm the exact rate, fees, and early-settlement terms with your bank, since quoted rates vary."
---

## How to Use the Auto Loan Calculator

1. **Select Currency:** Choose **USD** (the default), **GBP**, **EUR**, **AED**, **SAR**, **INR**, or **PKR**. The maths is identical in every currency.
2. **Enter the Car Price:** The full on-road price you have agreed with the seller, before financing. The default example uses **USD 4,000,000**.
3. **Set the Down Payment:** Enter it as a percentage of the price — **20%** in the example, which is USD 800,000 upfront. Raising the down payment shrinks the loan and every figure that follows from it.
4. **Enter the Interest Rate:** The annual rate your bank or leasing company quoted, **18%** in the example. Rates vary widely by lender, car age, and borrower profile, so use your actual quote rather than the default.
5. **Set the Loan Term:** How many months you will repay over — **60 months** (five years) in the example. A longer term lowers the monthly payment but raises the total interest.
6. **Read the Result:** The headline figure is your fixed monthly payment. The breakdown shows the loan amount, the down payment amount, the total interest over the full term, and the true total cost of the car including financing.

## Auto Loan Formula

The loan amount is what remains after the down payment, and it is repaid as an equated monthly instalment (EMI) at a monthly rate **r = Annual Rate ÷ 1,200** over **n** months:

<p class="formula-block">Loan Amount = Car Price × (1 − Down Payment % ÷ 100)</p>

<p class="formula-block">Monthly Payment = Loan × r × (1 + r)<sup>n</sup> ÷ [(1 + r)<sup>n</sup> − 1]</p>

<p class="formula-block">Total Interest = Monthly Payment × n − Loan Amount</p>

If the rate is 0% — an interest-free family loan, for example — the payment is simply the loan divided by the number of months.

### Worked Examples

- **Default example:** A **USD 4,000,000** car with **20% down** means **USD 800,000** upfront and a loan of **USD 3,200,000**. At **18%** over **60 months** (r = 1.5% per month), the payment is **USD 81,259 per month**. Total interest comes to **USD 1,675,538**, so the car ultimately costs **USD 5,675,538** — over 40% more than its sticker price.
- **Smaller car, bigger deposit:** A **USD 2,500,000** car with **30% down** (USD 750,000) leaves a loan of USD 1,750,000. At **18%** over **36 months**, the payment is **USD 63,267 per month**, total interest is **USD 527,601**, and the total cost is **USD 3,027,601**.
- **Interest-free loan:** The default car at **0%** over 60 months costs exactly 3,200,000 ÷ 60 ≈ **USD 53,333 per month** with **USD 0** interest and a total cost of **USD 4,000,000** — a useful baseline showing how much of the default payment is interest.

## Assumptions & Limitations

- The rate is treated as a fixed annual rate converted to a monthly rate (annual ÷ 12), with equal end-of-month payments. Floating-rate loans, where the rate resets with a market benchmark rate, will see payments change over time; re-run the calculator at the new rate to estimate the effect.
- **Insurance, registration, transfer, processing, and documentation fees are not included**, and financed cars usually require comprehensive insurance. Budget for those separately, on top of the down payment.
- Bank rates, maximum financing share, and maximum term vary by lender, vehicle, and borrower, and Islamic auto financing structures rentals differently from conventional interest. Confirm the exact figures and early-settlement charges with your bank before committing.
- Inputs are validated (price above zero, down payment 0–90%, rate 0–50%, term 1–120 whole months) and amounts are rounded to the nearest whole currency unit for display, so multiplying the rounded monthly payment by the term may differ from the totals by a few units.

## Sources

The formulas, thresholds and methods above follow these references:

- [Consumer Financial Protection Bureau (CFPB)](https://www.consumerfinance.gov/) — US consumer-finance regulator; guidance on loans, mortgages and the cost of credit.
- [U.S. Federal Trade Commission (FTC)](https://www.ftc.gov/) — consumer-protection guidance on financing offers and total cost.
