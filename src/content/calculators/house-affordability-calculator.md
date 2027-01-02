---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="haMode">1. How should we set your housing budget?</label>
        <select id="haMode">
          <option value="income" selected>From income — 28/36 rule (editable)</option>
          <option value="budget">Fixed monthly budget — I know my payment</option>
        </select>
        <p class="data-source-note">The 28/36 rule is a US/Canada-style lender guideline: housing under about 28% of gross income, all debts under about 36%. Both percentages are editable below, and the fixed-budget mode works anywhere.</p>
      </div>
      <div class="form-group"><label for="haIncome">2. Gross Annual Income (before tax)</label><div class="input-row"><input type="number" id="haIncome" value="120000" min="0" step="any"><span class="input-suffix">/ year</span></div><p class="data-source-note">Household income a lender would count. Amounts are in USD and are never converted — use your own currency's numbers and read the result in that currency.</p></div>
      <div class="form-group"><label for="haDebts">Other Monthly Debts</label><div class="input-row"><input type="number" id="haDebts" value="500" min="0" step="any"><span class="input-suffix">/ month</span></div><p class="data-source-note">Car loan, student loan, minimum card payments — not rent, utilities or subscriptions.</p></div>
      <div class="form-group"><label for="haBudget">Fixed Monthly Housing Budget</label><div class="input-row"><input type="number" id="haBudget" value="2800" min="0" step="any"><span class="input-suffix">/ month</span></div><p class="data-source-note">Used only in fixed-budget mode: the all-in payment (principal, interest, tax, insurance, HOA, mortgage insurance) you can sustain.</p></div>
      <div class="form-group"><label for="haFront">Housing Ratio</label><div class="input-row"><input type="number" id="haFront" value="28" min="0" max="100" step="any"><span class="input-suffix">% of gross</span></div></div>
      <div class="form-group"><label for="haBack">Total-Debt Ratio</label><div class="input-row"><input type="number" id="haBack" value="36" min="0" max="100" step="any"><span class="input-suffix">% of gross</span></div></div>
      <div class="form-group"><label for="haDown">3. Down Payment Cash</label><div class="input-row"><input type="number" id="haDown" value="75000" min="0" step="any"><span class="input-suffix">cash</span></div><p class="data-source-note">Cash you will put down, not counting closing costs or your emergency fund. Under 20% of the price, mortgage insurance is added below.</p></div>
      <div class="form-group"><label for="haRate">Mortgage Rate</label><div class="input-row"><input type="number" id="haRate" value="6.5" min="0" step="any"><span class="input-suffix">% / year</span></div><p class="data-source-note">Example rate, not a live quote — enter the rate you expect to be offered. Test a point higher if your rate can change.</p></div>
      <div class="form-group"><label for="haYears">Loan Term</label><div class="input-row"><input type="number" id="haYears" value="30" min="1" max="50" step="any"><span class="input-suffix">years</span></div></div>
      <div class="form-group"><label for="haTaxPct">Property Tax</label><div class="input-row"><input type="number" id="haTaxPct" value="1.1" min="0" step="any"><span class="input-suffix">% of price / year</span></div><p class="data-source-note">Varies enormously by location — 1.1% is an example. Use your local rate; set 0 where there is no annual property tax.</p></div>
      <div class="form-group"><label for="haInsurance">Home Insurance</label><div class="input-row"><input type="number" id="haInsurance" value="150" min="0" step="any"><span class="input-suffix">/ month</span></div></div>
      <div class="form-group"><label for="haHoa">HOA / Service Charges</label><div class="input-row"><input type="number" id="haHoa" value="0" min="0" step="any"><span class="input-suffix">/ month</span></div></div>
      <div class="form-group"><label for="haPmiPct">Mortgage Insurance (if under 20% down)</label><div class="input-row"><input type="number" id="haPmiPct" value="0.5" min="0" step="any"><span class="input-suffix">% of loan / year</span></div><p class="data-source-note">Example US PMI rate. Set 0 if your loan type or country has no such charge.</p></div>
      <div class="form-group"><label for="haClosingPct">Closing Costs</label><div class="input-row"><input type="number" id="haClosingPct" value="2" min="0" step="any"><span class="input-suffix">% of price</span></div></div>
    </div>
    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">How Much House You Can Afford</div>
      <div class="result-primary-value" id="resHaVerdict">On USD 120,000.00 a year, you can afford about USD 412,241.37 — a USD 337,241.37 loan at USD 2,800.00 a month all-in.</div>
      <div class="result-breakdown">
        <div class="breakdown-row"><span>Maximum Home Price</span><strong id="resHaPrice">USD 412,241.37</strong></div>
        <div class="breakdown-row"><span>Loan Amount</span><strong id="resHaLoan">USD 337,241.37</strong></div>
        <div class="breakdown-row"><span>Down Payment</span><strong id="resHaDown">USD 75,000.00 (18.19% of price)</strong></div>
        <div class="breakdown-row"><span>Principal &amp; Interest</span><strong id="resHaPI">USD 2,131.59</strong></div>
        <div class="breakdown-row"><span>Property Tax</span><strong id="resHaTax">USD 377.89</strong></div>
        <div class="breakdown-row"><span>Insurance + HOA</span><strong id="resHaInsHoa">USD 150.00</strong></div>
        <div class="breakdown-row"><span>Mortgage Insurance</span><strong id="resHaPmi">USD 140.52</strong></div>
        <div class="breakdown-row"><span>Total Monthly Payment</span><strong id="resHaTotal">USD 2,800.00</strong></div>
        <div class="breakdown-row"><span>Debt Ratios</span><strong id="resHaDti">28.00% housing · 33.00% with other debts</strong></div>
        <div class="breakdown-row"><span>Cash to Close</span><strong id="resHaCash">USD 83,244.83 (down USD 75,000.00 + closing USD 8,244.83)</strong></div>
        <div class="breakdown-row"><span>Note</span><strong id="resHaNote">Limited by the 28% housing ratio; estimate only, not a lender approval</strong></div>
      </div>
      <div class="calc-actions"><button type="button" class="btn-copy" id="copyHaResult">Copy Result</button><button type="button" class="btn-reset" id="resetHaForm">↺ Reset</button></div>
    </div>
  </div>
  <div class="compare-panel">
    <h2 id="haTableTitle">How much house at different incomes</h2>
    <p class="compare-sub">Same down payment, rate, term, tax, insurance and debts as above — only the income (or budget) changes. Your row is the one matching your inputs.</p>
    <div class="compare-table-wrap"><table class="compare-table"><caption>Maximum price, loan and all-in monthly payment at different incomes.</caption><thead><tr><th scope="col">Income / budget</th><th scope="col">Maximum price</th><th scope="col">Loan</th><th scope="col">All-in monthly</th></tr></thead><tbody id="haTableBody"></tbody></table></div>
  </div>
faqs:
  - q: "How much house can I afford on a 120,000 salary?"
    a: "With the defaults on this page — 500 a month of other debts, 75,000 down, 6.5% over 30 years, property tax 1.1% of price, insurance 150 a month and mortgage insurance 0.5% of the loan — about USD 412,241. The 28% housing cap is 2,800 a month and it binds before the 36% total-debt cap (3,100 after debts). The payment splits into 2,131.59 principal and interest, 377.89 tax, 150 insurance and 140.52 mortgage insurance. Change any input and the answer updates."
  - q: "What is the 28/36 rule?"
    a: "A guideline used especially in US and Canadian lending: housing costs below about 28% of gross monthly income, and housing plus all other debt payments below about 36%. On 120,000 a year (10,000 a month gross) that is a 2,800 housing cap and a 3,600 total-debt cap. It is a screening guideline, not an approval rule — lenders also check credit, employment, reserves and the property, and many countries use different tests. Both percentages are editable on this page."
  - q: "How much house can I afford with a 2,400 monthly budget?"
    a: "In fixed-budget mode with 75,000 down at 6.5% over 30 years, 1.1% tax and 150 insurance, exactly USD 375,000 — a 300,000 loan at 2,389.95 a month all-in. That is the 20%-down point: any higher price drops the down payment under 20%, mortgage insurance switches on for the whole loan, and the payment jumps past 2,400. This calculator handles that jump exactly instead of smoothing over it."
  - q: "Does the down payment change how much house I can afford?"
    a: "Yes, three ways: a bigger down payment means a smaller loan for the same price, it can remove mortgage insurance at 20%, and it is cash you no longer hold. At a 2,800 budget with this page's other defaults, 20,000 down affords about USD 363,828, 75,000 down about USD 412,241, and 150,000 down about USD 497,158. Keep closing costs and an emergency fund separate from the down payment."
  - q: "What income do I need for a 375,000 house?"
    a: "With 20% down (75,000), 6.5% over 30 years, 1.1% property tax and 150 insurance, the all-in payment is 2,389.95 a month. At the 28% guideline that needs gross income of about 8,536 a month, roughly 102,400 a year, before other debts. Our guide to how much house you can afford walks through this example in full."
  - q: "Should I buy the maximum this calculator shows?"
    a: "Treat it as a ceiling, not a target. It ignores take-home pay, childcare, maintenance (often around 1% of value a year), savings goals and job security, and tax and insurance can rise even when the loan payment is fixed. Many buyers are comfortable well below the lender-style maximum — use the fixed-budget mode with a payment that still lets you save."
---

## How much house can you afford? Start from the payment

Most house hunting starts with a listing price. Affordability starts at the other end: **the monthly payment you can carry for years**, turned back into a price. This calculator does that reversal. It sets a monthly housing budget — from your income using the 28/36 guideline, or a fixed budget you choose — then solves for the highest price whose **all-in** payment (principal, interest, property tax, insurance, HOA and mortgage insurance) fits that budget, given your down payment cash, rate and term. The default example: **USD 120,000 a year, USD 500 of other debts and USD 75,000 down affords about USD 412,241** at the example 6.5% rate. Our guide, [How Much House Can You Afford?](/guides/how-much-house-can-you-afford/), explains each part; once you have a price, the [Mortgage Calculator](/finance/mortgage-calculator/) shows its full amortisation.

## The 28/36 rule, and the fixed-budget alternative

<div class="formula-block">Housing budget = the lower of (28% of gross monthly income) and (36% of gross monthly income − other monthly debts)</div>

The 28/36 rule is a long-standing guideline in US and Canadian lending, not a law of nature: housing under about 28% of gross income, all debts under about 36%. On USD 120,000 a year, gross monthly income is USD 10,000, so the caps are USD 2,800 for housing and USD 3,600 for all debts; with USD 500 of other debts, the housing budget is the lower figure, **USD 2,800**. If your debts were USD 1,500 instead, the total-debt cap would bind at USD 2,100 and the maximum price would fall to about USD 334,936. Both percentages are editable — some lenders allow higher ratios, and other countries stress-test differently. If you already know the payment you can sustain, **fixed-budget mode** skips the ratios entirely and works anywhere in the world.

## From budget to price: the maths

<div class="formula-block">Budget = (price − down) × annuity factor + price × tax rate ÷ 12 + insurance + HOA + mortgage insurance</div>

Principal and interest follow the standard annuity formula — monthly payment = loan × r ÷ (1 − (1 + r)^−n) — so this page inverts it: every 1,000 borrowed at 6.5% over 30 years costs USD 6.32 a month, and the solver finds the price at which principal, interest, tax (a percentage of price), insurance, HOA and mortgage insurance exactly fill the budget. Mortgage insurance is the awkward part: on US conventional loans it typically applies when the down payment is under 20% of the price, so it switches off exactly at the price where your cash is 20%. That makes the payment jump at that point, and a budget can fall inside the jump. Example: a USD 2,400 budget with USD 75,000 down affords **exactly USD 375,000** at USD 2,389.95 a month — one step higher and mortgage insurance on the whole loan pushes the payment past USD 2,400. Tools that ignore the jump overstate the maximum; this one caps at the true figure and tells you why.

## How much house at different incomes

Same defaults as the calculator (USD 500 other debts, USD 75,000 down, 6.5%, 30 years, 1.1% tax, USD 150 insurance, 0.5% mortgage insurance where it applies):

| Gross income | Housing budget | Maximum price | Loan | All-in monthly |
|---|---|---|---|---|
| USD 80,000 | USD 1,866.67 | USD 302,696.24 | USD 227,696.24 | USD 1,866.67 |
| USD 100,000 | USD 2,333.33 | USD 367,176.59 | USD 292,176.59 | USD 2,333.33 |
| USD 120,000 | USD 2,800.00 | USD 412,241.37 | USD 337,241.37 | USD 2,800.00 |
| USD 150,000 | USD 3,500.00 | USD 503,696.65 | USD 428,696.65 | USD 3,500.00 |

Notice the down payment percentage falls as income rises — the same USD 75,000 cash is 24.78% of the USD 80,000-income house but only 14.89% of the USD 150,000-income house, which is why mortgage insurance appears in the higher rows.

## Down payment, rate and cash to close

At the USD 2,800 budget, the down payment moves the maximum a lot: **USD 20,000 down affords about USD 363,828; USD 75,000 down USD 412,241; USD 150,000 down USD 497,158** — but the last ties up cash that may be your emergency fund. The rate matters just as much: at 5.5% the same budget affords about **USD 443,160**, at 7.5% about **USD 385,042**, so test a rate above today's if yours can change. And the price is not the cash: closing costs at an example 2% add USD 8,244.83 on the default example, for **USD 83,244.83 cash to close** before moving costs and reserves. Saving towards the deposit? The [Savings Goal Calculator](/finance/savings-goal-calculator/) turns a target into a monthly amount, and [Rent vs Buy](/finance/rent-vs-buy-calculator/) checks whether buying at this price beats renting over your likely stay.

## Affordable means still having cash after the keys

A lender's maximum and a household's safe maximum are different numbers, and the gap is usually cash left after closing. Suppose the payment maths says USD 2,800 a month fits your income. Six months of that payment held back as a reserve is USD 16,800 — before moving costs, immediate repairs, furniture, or the first insurance and tax adjustments. If the down payment and closing costs consume every saved dollar, the house is affordable on paper and fragile in real life: one job gap or boiler failure goes straight onto a credit card.

My order of operations is reserve first, deposit second. Decide the emergency fund you refuse to touch, subtract it from savings, and only then let this calculator turn the remainder into a price. If the resulting price disappoints, that is useful information, not a failed calculation — it is the difference between buying a house and buying a monthly emergency.

## Assumptions & Limitations

- **Estimate, not approval:** lenders also weigh credit history, employment, reserves, the property and their own ratio limits; a pre-approval is the only firm figure.
- **Example figures, labelled:** 6.5% rate, 1.1% property tax, USD 150 insurance and 0.5% mortgage insurance are editable examples, not live quotes or local rules — replace them with your local numbers. Set tax or mortgage insurance to 0 where they do not apply.
- **28/36 is a guideline:** US/Canada-style, editable above. It uses gross income and ignores take-home pay, living costs, maintenance and savings goals — the maximum is a ceiling, not a recommendation.
- **Fixed-rate maths:** the payment is solved at the rate entered for the whole term; variable rates, fees rolled into the loan, and tax or insurance rises are yours to stress-test by editing the inputs.
- **Currency:** amounts are shown in USD and never converted; enter figures in your own currency and read the answer in that currency.
