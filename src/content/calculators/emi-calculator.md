---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="emiCurrency">Currency</label>
        <div class="input-row">
          <select id="emiCurrency">
            <option value="PKR" selected>PKR (Pakistani Rupee)</option>
            <option value="INR">INR (Indian Rupee)</option>
            <option value="USD">USD (US Dollar)</option>
            <option value="AED">AED (UAE Dirham)</option>
            <option value="GBP">GBP (British Pound)</option>
            <option value="SAR">SAR (Saudi Riyal)</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="emiPrincipal">
          <span>Financed Amount (Principal)</span>
          <span id="emiPrincipalLabel">PKR 500,000</span>
        </label>
        <div class="input-row">
          <span class="input-prefix" id="pfxEmiPrincipal">PKR</span>
          <input type="number" id="emiPrincipal" value="500000" min="1000" step="1000">
        </div>
        <input type="range" id="emiPrincipalSlider" min="10000" max="10000000" step="10000" value="500000">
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
        <input type="range" id="emiRateSlider" min="0" max="36" step="0.25" value="16">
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
        <input type="range" id="emiTenureSlider" min="3" max="84" step="1" value="36">
      </div>

      <p class="data-source-note">Computes Equated Monthly Installment (EMI) on a reducing-balance basis.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Monthly EMI</div>
      <div class="result-primary-value" id="resEmiMonthly">PKR 17,579</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Principal Amount</span>
          <strong id="resEmiPrincipal">PKR 500,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Interest Payable</span>
          <strong id="resEmiInterest">PKR 132,828</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Amount Payable</span>
          <strong id="resEmiTotal">PKR 632,828</strong>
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
---

## How to Use the EMI Calculator

1. **Select Currency:** Choose **PKR**, **INR**, **USD**, **AED**, **GBP**, or **SAR**.
2. **Enter Financed Amount (Principal):** Input the net amount being financed after subtracting any upfront down payment or trade-in value.
3. **Enter Annual Interest Rate:** Input the bank or financing company's annual markup/interest rate (`%`). Set to `0%` for zero-markup installment plans.
4. **Choose Tenure in Months or Years:** Enter `12`, `24`, `36`, `48`, or `60` months (or switch to years) to view your exact **Monthly EMI**.

## EMI Mathematical Formula

$$\text{EMI} = P \times \frac{r(1 + r)^n}{(1 + r)^n - 1}$$

Where:
- **$P$** = Financed principal amount
- **$r$** = Monthly interest rate ($\frac{\text{Annual Rate}}{12 \times 100}$)
- **$n$** = Total number of monthly installments

### Worked Example

Suppose you finance a vehicle or appliance worth **PKR 500,000** at **16% annual markup** for **36 months (3 years)**:

1. **Monthly Interest Rate ($r$):** $16\% \div 12 = 1.3333\%$ ($0.013333$)
2. **Monthly EMI:** **PKR 17,579**
3. **Total Amount Payable:** $\text{PKR } 17,578.56 \times 36 = \mathbf{\text{PKR } 632,828}$
4. **Total Interest Cost:** $\text{PKR } 632,828 - \text{PKR } 500,000 = \mathbf{\text{PKR } 132,828}$

## Assumptions & Limitations

- Uses the standard **reducing-balance** method used by commercial banks and regulated auto/personal finance institutions. Some retail buy-now-pay-later or dealer installment schemes quote "flat markup rates," which cost roughly $1.8\times$ to $1.9\times$ more in effective interest than the same reducing rate.
- Processing fees, FED (Federal Excise Duty), comprehensive vehicle/device insurance, and late payment charges are excluded.
- Want to simulate paying extra each month to close your debt early? Try our [Loan Calculator](/finance/loan-calculator/).

## Frequently Asked Questions

### What does EMI stand for and how is it calculated?
EMI stands for **Equated Monthly Installment**, calculated via $\text{EMI} = P \times \frac{r(1+r)^n}{(1+r)^n - 1}$ so each monthly payment covers both accrued monthly interest and principal reduction.

### Does a longer EMI tenure reduce total cost?
A longer tenure lowers each individual monthly EMI, but increases the **total interest** paid because the principal remains outstanding for more months.

### What is the difference between reducing-balance EMI and flat-rate EMI?
Reducing-balance EMI calculates interest only on the declining unpaid balance each month, whereas flat-rate plans charge interest on the original principal throughout the entire loan.
