---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="frCurrency">Currency</label>
        <div class="input-row">
          <select id="frCurrency">
            <option value="USD" selected>USD (US Dollar)</option>
            <option value="GBP">GBP (British Pound)</option>
            <option value="EUR">EUR (Euro)</option>
            <option value="AED">AED (UAE Dirham)</option>
            <option value="INR">INR (Indian Rupee)</option>
            <option value="PKR">PKR (Pakistani Rupee)</option>
          </select>
        </div>
      </div>
      <div class="form-group">
        <label for="frPrincipal">Loan Amount</label>
        <div class="input-row"><span class="input-prefix" id="pfxFrPrincipal">USD</span><input type="number" id="frPrincipal" value="500000" min="1" step="1000"></div>
        <input type="range" id="frPrincipalSlider" aria-label="Loan amount slider" min="10000" max="2000000" step="10000" value="500000">
      </div>
      <div class="form-group">
        <label for="frRate">Quoted Annual Rate (same number, both methods)</label>
        <div class="input-row"><input type="number" id="frRate" value="10" min="0" max="100" step="0.1"><span class="input-suffix">% / yr</span></div>
        <input type="range" id="frRateSlider" aria-label="Quoted rate slider" min="0" max="40" step="0.25" value="10">
        <p class="data-source-note">Enter the headline percentage you were quoted. The calculator charges it both ways — flat on the original amount, and reducing on the shrinking balance — so you can see what the quote really means.</p>
      </div>
      <div class="form-group">
        <label for="frMonths">Term</label>
        <div class="input-row"><input type="number" id="frMonths" value="36" min="1" max="600" step="1"><span class="input-suffix">Months</span></div>
        <input type="range" id="frMonthsSlider" aria-label="Term slider" min="6" max="120" step="6" value="36">
      </div>
      <p class="data-source-note">Assumes fixed monthly payments, no fees, no early repayment. Fees and charges change the true cost — compare total repayable, not just the rate.</p>
    </div>
    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">What the Quote Really Means</div>
      <div class="result-primary-value" id="resFrVerdict">10.00% flat is really about 17.92% on a reducing balance — it costs USD 69,191 more in interest over 36 months.</div>
      <div class="result-breakdown">
        <div class="breakdown-row"><span>Flat — Monthly Payment</span><strong id="resFrFlatMonthly">USD 18,056</strong></div>
        <div class="breakdown-row"><span>Flat — Total Interest</span><strong id="resFrFlatInterest">USD 150,000</strong></div>
        <div class="breakdown-row"><span>Flat — Total Repaid</span><strong id="resFrFlatTotal">USD 650,000</strong></div>
        <div class="breakdown-row"><span>Reducing — Monthly EMI</span><strong id="resFrRedMonthly">USD 16,134</strong></div>
        <div class="breakdown-row"><span>Reducing — Total Interest</span><strong id="resFrRedInterest">USD 80,809</strong></div>
        <div class="breakdown-row"><span>Reducing — Total Repaid</span><strong id="resFrRedTotal">USD 580,809</strong></div>
        <div class="breakdown-row"><span>Extra Interest Under Flat</span><strong id="resFrDiff">USD 69,191</strong></div>
        <div class="breakdown-row"><span>Flat Quote = Equivalent Reducing Rate</span><strong id="resFrEquiv">17.92% / yr reducing</strong></div>
        <div class="breakdown-row"><span>Flat Rate That Would Cost the Same</span><strong id="resFrBreakEven">5.39% flat</strong></div>
      </div>
      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyFrResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetFrForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "What is the difference between flat and reducing balance interest?"
    a: "Flat interest is charged on the original loan amount for the whole term, even though you repay principal every month. Reducing-balance interest is charged only on what you still owe, so it shrinks as you repay. On 500,000 over 36 months at a quoted 10%, flat interest is 150,000 while reducing interest is about 80,809 — the same headline rate, 69,191 apart."
  - q: "How do I convert a flat rate to a reducing balance rate?"
    a: "There is no exact one-line formula because the conversion depends on the term, but this calculator solves it exactly for your amount and term: 10% flat over 36 months equals about 17.92% a year on a reducing balance. As a rough rule for 1–5 year loans, multiply the flat rate by about 1.7–1.9, then verify by comparing total interest."
  - q: "Is a flat rate ever cheaper?"
    a: "Only when the flat percentage is much lower — roughly half the reducing rate. In the default example, a flat quote would need to be about 5.39% to cost the same as 10% reducing over 36 months. A dealer offering 9% flat on that loan charges 135,000 in interest, far more than the 80,809 a 10% reducing loan costs, despite the smaller-looking number."
  - q: "Which method do banks use?"
    a: "Banks and regulated lenders almost always charge on the reducing balance, which is how the EMI Calculator on this site works. Flat (also called add-on) rates are most common in dealer finance, hire purchase, and informal lending, where the small percentage is easy to advertise. Always ask which method a quote uses, and compare total repayable."
  - q: "Does the term change the conversion?"
    a: "Yes. The longer the term, the more months you spend having repaid much of the principal while flat interest still charges on the full amount — but the equivalent-rate multiplier actually narrows slightly at longer terms because the reducing EMI spreads principal thinner. At 10% flat, the reducing equivalent is about 17.97% over 12 months, 17.92% over 36 months, and 17.27% over 60 months. The total extra interest, however, grows with term."
  - q: "What does this calculator not include?"
    a: "Fees, insurance, early-repayment charges, and variable rates. A loan with a lower rate but high fees can cost more overall, so compare the total repayable amount in the lender's disclosure. This page compares interest methods only and is not financial advice."
---

Two loan offers can both say "10%" and differ by **69,191** in what you actually repay. The trick is not the percentage — it is what the percentage is charged on. This flat vs reducing balance calculator charges the same quoted rate both ways on the same loan, so you can see the true EMI, the total interest under each method, and the reducing-balance rate your flat quote is really equivalent to. Read the background in our [EMI vs flat interest rate guide](/guides/emi-vs-flat-interest-rate/), and use the [EMI Calculator](/finance/emi-calculator/) for a standard reducing-balance instalment.

## How to Use the Flat vs Reducing Balance Calculator

1. **Enter the Loan Amount:** The principal you would borrow, in your currency. The maths is identical in any currency.
2. **Enter the Quoted Rate:** The headline annual percentage from the offer — the same number is applied flat and reducing, which is exactly the comparison a quote tries to hide.
3. **Enter the Term in Months:** 36 months is a typical car or personal loan; try 12 and 60 to see how the gap changes.
4. **Read the Equivalent Rate:** "10% flat is really about 17.92% reducing" is the number to compare against a bank's reducing quote.
5. **Check the Break-Even Flat Rate:** The flat percentage that would genuinely cost the same — about 5.39% in the default example. Any flat quote above it is the more expensive loan.

<div class="formula-block">Flat interest = Principal × Rate × Years &nbsp;|&nbsp; Reducing EMI = P × r(1+r)ⁿ ÷ ((1+r)ⁿ − 1), r = annual rate ÷ 12, n = months</div>

## How the Calculation Works

With a **flat rate** (also called add-on interest), interest is computed once on the original principal: 500,000 × 10% × 3 years = **150,000**, whatever you repay along the way. Total repaid is 650,000, or **18,056 a month**.

With a **reducing balance**, interest each month is charged only on what you still owe. The EMI formula gives **16,134 a month** and about **80,809** of total interest at the same quoted 10% — because by month 18 you owe only about half the principal, and interest follows the balance down.

The **equivalent reducing rate** is solved numerically: it is the reducing-balance rate whose EMI exactly equals the flat monthly payment. For 10% flat over 36 months that is about **17.92% a year** — roughly 1.79 times the flat quote. The **break-even flat rate** runs the other way: the flat percentage whose total interest equals the reducing loan's, about **5.39%** here.

### Worked Example: 500,000 over 36 months at a quoted 10%

| | 10% flat | 10% reducing balance |
| :--- | :--- | :--- |
| Monthly payment | 18,056 | 16,134 |
| Total repaid | 650,000 | 580,809 |
| Total interest | 150,000 | 80,809 |
| Interest charged on | Full 500,000 throughout | Shrinking balance |

The flat version costs **69,191 more** — about 1,922 extra every month. A dealer offering "only 9% flat" on this loan would charge 135,000 in interest, still far more than the bank's 10% reducing loan. That is why the small flat percentage survives in advertising: it is never compared like for like. Our guide works a second example at 16% — [EMI vs Flat Interest Rate: Which Loan Is Cheaper?](/guides/emi-vs-flat-interest-rate/).

## When Each Method Appears

- **Reducing balance:** bank home, car, and personal loans; credit cards; most regulated lending worldwide. This is the method behind EMI quotes.
- **Flat / add-on:** dealer and hire-purchase finance, some microfinance and informal lending, and any quote that advertises a suspiciously small percentage without naming the method.
- **The question that settles it:** "Is that rate flat or on the reducing balance — and what is the total amount repayable?" Compare totals, never headline percentages across methods.

## Assumptions & Limitations

- Fixed rate and fixed monthly payments for the full term; no fees, insurance, or early-repayment charges. Real offers add these — compare the lender's total repayable figure.
- The equivalent reducing rate is exact for the entered amount and term, but it is an interest-only equivalence; APR disclosures that include fees will differ.
- Whole months only, matching how instalment loans are actually scheduled. Results illustrate the two methods and are not financial advice.
