---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="siCurrency">Currency</label>
        <div class="input-row">
          <select id="siCurrency">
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
        <label for="siPrincipal">Principal Amount</label>
        <div class="input-row">
          <span class="input-prefix" id="pfxSiPrincipal">USD</span>
          <input type="number" id="siPrincipal" value="100000" min="0" step="1000">
        </div>
      </div>

      <div class="form-group">
        <label for="siRate">Annual Interest Rate</label>
        <div class="input-row">
          <input type="number" id="siRate" value="10" min="0" max="100" step="0.1">
          <span class="input-suffix">% / yr</span>
        </div>
      </div>

      <div class="form-group">
        <label for="siYears">Time Period (Years)</label>
        <div class="input-row">
          <input type="number" id="siYears" value="3" min="0" max="50" step="any">
          <span class="input-suffix">Years</span>
        </div>
      </div>

      <p class="data-source-note">Simple interest is charged only on the original principal — interest does not earn interest. Decimals are allowed, so 2.5 years means 2 years and 6 months.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Total Amount (Principal + Interest)</div>
      <div class="result-primary-value" id="resSiTotal">USD 130,000</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Total Simple Interest</span>
          <strong id="resSiInterest">USD 30,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Average Interest per Month</span>
          <strong id="resSiMonthly">USD 833</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copySiResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetSiForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "What is the simple interest formula?"
    a: "Simple Interest = Principal × Rate × Time ÷ 100, where the rate is the annual percentage and time is measured in years. The total amount is then Principal + Interest. For example, USD 100,000 at 10% per year for 3 years earns 100,000 × 10 × 3 ÷ 100 = USD 30,000, for a total of USD 130,000."
  - q: "What is the difference between simple interest and compound interest?"
    a: "Simple interest is always calculated on the original principal only, so it grows by the same amount every year. Compound interest is calculated on the principal plus previously earned interest, so it grows faster over time. USD 100,000 at 10% for 3 years earns USD 30,000 with simple interest but USD 33,100 when compounded yearly."
  - q: "How do I enter a period shorter than one year?"
    a: "Enter the time as a decimal fraction of a year: 6 months is 0.5 years, 3 months is 0.25 years, and 18 months is 1.5 years. For example, USD 200,000 at 12% for 0.5 years earns 200,000 × 12 × 0.5 ÷ 100 = USD 12,000."
  - q: "Where is simple interest commonly used?"
    a: "Simple interest is commonly used for short-term personal loans, some car and consumer financing, late-payment charges, and informal lending between individuals. Most bank deposits, savings accounts, and long-term investments instead use compound interest, so always check which method a lender or bank is quoting."
---

## How to Use the Simple Interest Calculator

1. **Select Currency:** Choose **USD** (the default), **GBP**, **EUR**, **AED**, **SAR**, **INR**, or **PKR**. The maths is identical in every currency.
2. **Enter the Principal:** Type the original amount borrowed, lent, or deposited in **USD** — for example, `100000`.
3. **Enter the Annual Rate:** Type the yearly interest rate as a percentage, such as `10` for 10% per year. A rate of `0` is allowed and simply returns your principal.
4. **Enter the Time Period:** Type the duration in years. Decimals are allowed, so enter `0.5` for 6 months, `1.5` for 18 months, or `2.5` for 2 years and 6 months.
5. **Read Your Result:** Instantly see the **total amount** (principal plus interest), the **total interest** earned or owed, and the **average interest per month** spread evenly across the whole period.

## Simple Interest Formula

Simple interest is calculated only on the original principal. It does not add earned interest back into the balance, so the interest earned in each year is exactly the same:

<p class="formula-block">Simple Interest (I) = P × r × t ÷ 100</p>

<p class="formula-block">Total Amount (A) = P + I = P × (1 + r × t ÷ 100)</p>

Here **P** is the principal amount, **r** is the annual interest rate in percent, and **t** is the time in years. The average monthly interest shown in the result is the total interest divided by the number of months (`t × 12`), which is useful for comparing a lump-sum interest charge with a monthly payment.

### Worked Examples

- **Default Example:** A principal of **USD 100,000** at **10% per year** for **3 years** earns I = 100,000 × 10 × 3 ÷ 100 = **USD 30,000** in interest. The total amount is 100,000 + 30,000 = **USD 130,000**, and the average interest works out to 30,000 ÷ 36 months ≈ **USD 833 per month**.
- **Short-Term Loan:** Borrowing **USD 200,000** at **12% per year** for **6 months** (`0.5` years) costs I = 200,000 × 12 × 0.5 ÷ 100 = **USD 12,000**, so you repay **USD 212,000** in total.
- **Fractional Period:** Depositing **USD 50,000** at **8% per year** for **2.5 years** earns I = 50,000 × 8 × 2.5 ÷ 100 = **USD 10,000**, giving a total of **USD 60,000**.

## Simple vs Compound Interest

The same **USD 100,000 at 10% for 3 years** grows to **USD 130,000** with simple interest, because each year adds the same USD 10,000. Compounded yearly instead, the balance would be 100,000 × 1.10³ = **USD 133,100** — an extra **USD 3,100**, because each year's interest also earns interest in the following years. That gap widens quickly at higher rates and longer periods, which is why the compounding method matters so much for savings and long-term loans. To model interest-on-interest growth with monthly deposits, use our [Compound Interest Calculator](/finance/compound-interest-calculator/).

## Assumptions & Limitations

- The rate is assumed to stay **fixed** for the entire period, and interest is calculated on the original principal only — there are no partial repayments, deposits, or withdrawals during the term.
- Taxes on profit, bank charges, processing fees, and penalties are not included, so the amount you actually receive or repay may differ.
- Results are rounded to the nearest whole currency unit for display; the underlying calculation keeps full precision.
- Always confirm whether a lender quotes simple or compound interest, and whether the quoted rate is annual or monthly, before comparing offers.

## Sources

The formulas, thresholds and methods above follow these references:

- [Investor.gov (U.S. Securities and Exchange Commission)](https://www.investor.gov/) — SEC investor-education site; compound growth, saving and investment-return basics.
- [Consumer Financial Protection Bureau (CFPB)](https://www.consumerfinance.gov/) — US consumer-finance regulator; guidance on loans, mortgages and the cost of credit.
