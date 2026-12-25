---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="rvbCurrency">Currency</label>
        <div class="input-row">
          <select id="rvbCurrency">
            <option value="USD" selected>USD (US Dollar)</option>
            <option value="GBP">GBP (British Pound)</option>
            <option value="EUR">EUR (Euro)</option>
            <option value="PKR">PKR (Pakistani Rupee)</option>
            <option value="AED">AED (UAE Dirham)</option>
            <option value="INR">INR (Indian Rupee)</option>
          </select>
        </div>
      </div>
      <div class="form-group">
        <label for="rvbHomePrice">Home Price</label>
        <div class="input-row"><span class="input-prefix" id="pfxRvbHome">USD</span><input type="number" id="rvbHomePrice" value="400000" min="0" step="5000"></div>
      </div>
      <div class="form-group">
        <label for="rvbDownPct">Down Payment</label>
        <div class="input-row"><input type="number" id="rvbDownPct" value="20" min="0" max="100" step="1"><span class="input-suffix">%</span></div>
      </div>
      <div class="form-group">
        <label for="rvbRate">Mortgage Interest Rate</label>
        <div class="input-row"><input type="number" id="rvbRate" value="6.5" min="0" max="50" step="0.1"><span class="input-suffix">% / yr</span></div>
      </div>
      <div class="form-group">
        <label for="rvbTermYears">Mortgage Term</label>
        <div class="input-row"><input type="number" id="rvbTermYears" value="30" min="1" max="50" step="1"><span class="input-suffix">Years</span></div>
      </div>
      <div class="form-group">
        <label for="rvbStayYears">Years You Will Stay</label>
        <div class="input-row"><input type="number" id="rvbStayYears" value="7" min="1" max="30" step="1"><span class="input-suffix">Years</span></div>
      </div>
      <div class="form-group">
        <label for="rvbRent">Monthly Rent (for a similar home)</label>
        <div class="input-row"><span class="input-prefix" id="pfxRvbRent">USD</span><input type="number" id="rvbRent" value="1800" min="0" step="50"></div>
      </div>
      <p class="data-source-note">Assumptions — every one is visible and editable, nothing is hidden:</p>
      <div class="form-group">
        <label for="rvbClosingPct">Closing Costs (buying)</label>
        <div class="input-row"><input type="number" id="rvbClosingPct" value="2" min="0" max="20" step="0.5"><span class="input-suffix">% of price</span></div>
      </div>
      <div class="form-group">
        <label for="rvbSellingPct">Selling Costs (agent fees etc.)</label>
        <div class="input-row"><input type="number" id="rvbSellingPct" value="6" min="0" max="20" step="0.5"><span class="input-suffix">% of sale price</span></div>
      </div>
      <div class="form-group">
        <label for="rvbAppreciation">Home Appreciation</label>
        <div class="input-row"><input type="number" id="rvbAppreciation" value="3" min="-20" max="30" step="0.5"><span class="input-suffix">% / yr</span></div>
      </div>
      <div class="form-group">
        <label for="rvbMaintenance">Maintenance</label>
        <div class="input-row"><input type="number" id="rvbMaintenance" value="1" min="0" max="10" step="0.25"><span class="input-suffix">% of value / yr</span></div>
      </div>
      <div class="form-group">
        <label for="rvbTaxIns">Property Tax & Insurance</label>
        <div class="input-row"><input type="number" id="rvbTaxIns" value="1.5" min="0" max="10" step="0.25"><span class="input-suffix">% of value / yr</span></div>
      </div>
      <div class="form-group">
        <label for="rvbRentIncrease">Rent Increase</label>
        <div class="input-row"><input type="number" id="rvbRentIncrease" value="3" min="-10" max="30" step="0.5"><span class="input-suffix">% / yr</span></div>
      </div>
      <p class="data-source-note">No tax-benefit modelling: mortgage tax relief varies by country, so this global calculator states that plainly instead of assuming one country's rules. Change any assumption and the verdict updates.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Rent vs Buy Verdict</div>
      <div class="result-primary-value" id="resRvbVerdict">Buying costs about USD 4,085 less than renting over 7 years, under these assumptions.</div>
      <div class="result-breakdown">
        <div class="breakdown-row"><span>Total Rent Paid</span><strong id="resRvbRentTotal">USD 165,509</strong></div>
        <div class="breakdown-row"><span>Net Cost of Buying</span><strong id="resRvbBuyNet">USD 161,424</strong></div>
        <div class="breakdown-row"><span>Difference</span><strong id="resRvbDifference">USD 4,085 (buying cheaper)</strong></div>
        <div class="breakdown-row"><span>Break-Even</span><strong id="resRvbBreakEven">Year 7</strong></div>
        <div class="breakdown-row"><span>Monthly Mortgage (P&I)</span><strong id="resRvbMonthlyPI">USD 2,022.62</strong></div>
        <div class="breakdown-row"><span>Loan Balance When You Sell</span><strong id="resRvbBalance">USD 289,332</strong></div>
        <div class="breakdown-row"><span>Home Value When You Sell</span><strong id="resRvbSale">USD 491,950</strong></div>
      </div>
      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyRvbResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetRvbForm">↺ Reset</button>
      </div>
    </div>
  </div>

  <div class="compare-panel">
    <h3>Year by year: renting vs buying</h3>
    <p class="compare-sub">Cumulative cost if you move at the end of each year, under the assumptions above. The break-even year is the first year buying's net cost drops below renting's.</p>
    <div class="compare-table-wrap">
      <table class="compare-table">
        <caption>Rent vs buy cumulative cost by year stayed, under the assumptions entered above.</caption>
        <thead><tr><th scope="col">Year</th><th scope="col">Total rent paid</th><th scope="col">Net cost of buying</th><th scope="col">Difference</th></tr></thead>
        <tbody id="rvbTableBody"></tbody>
      </table>
    </div>
  </div>
faqs:
  - q: "Is it cheaper to rent or buy a 400,000 home with 1,800 monthly rent?"
    a: "Under this page's default assumptions (20% down, 6.5% mortgage over 30 years, 3% yearly appreciation, 2% closing and 6% selling costs, 1% maintenance, 1.5% tax and insurance, rent rising 3% a year), buying costs about 4,085 less than renting over 7 years: total rent 165,509 versus a net buying cost of 161,424. Stay only 5 years and renting is about 11,439 cheaper, because buying and selling costs are spread over too few years. Break-even falls in year 7."
  - q: "What is the break-even year in rent vs buy?"
    a: "The break-even year is the first year in which the net cost of buying — down payment, closing costs, mortgage payments, maintenance, tax and insurance, minus what you get back when you sell — drops below the total rent you would have paid. In the default example that is year 7: at year 6 renting is still about 4,240 cheaper, at year 7 buying is about 4,085 cheaper. If buying never catches up within 30 years under your assumptions, the calculator says so instead of inventing a year."
  - q: "Why is renting cheaper for a short stay?"
    a: "Buying has large fixed costs at both ends: closing costs when you buy (2% by default) and selling costs when you leave (6% by default), plus interest-heavy early mortgage payments that build little equity. Over 5 years in the default example those costs leave renting about 11,439 cheaper. The longer you stay, the more years appreciation and principal repayment have to outweigh the fixed costs."
  - q: "What assumptions does this calculator make?"
    a: "None are hidden: closing costs 2%, selling costs 6%, home appreciation 3% a year, maintenance 1% of home value a year, property tax and insurance 1.5% of value a year, and rent rising 3% a year — all editable inputs with their defaults labelled. Maintenance and tax/insurance are charged each year on that year's starting home value. There is no tax-benefit modelling, because mortgage tax relief varies by country; if your country offers it, buying is somewhat better than shown."
  - q: "Does the calculator include the opportunity cost of the down payment?"
    a: "Not in this version, and it says so rather than hiding it. Money tied up in a down payment could have been invested instead, which favours renting; against that, mortgage payments build equity and rent rises while a fixed-rate payment does not. Use the Compound Interest Calculator linked below to see what your down payment could grow to over the same years, and treat the two results together."
  - q: "What if my home is worth less than the loan when I sell?"
    a: "The calculator shows it honestly: sale proceeds are the sale price after selling costs minus the remaining loan balance, and if that figure is negative it increases the net cost of buying instead of being clamped to zero. Try a negative appreciation rate to see how a falling market pushes the break-even year out."
---

## How to Use the Rent vs Buy Calculator

1. **Enter the Home Price and Down Payment:** For example 400,000 with 20% down. The loan is the rest.
2. **Enter Your Mortgage Rate and Term:** The default is 6.5% over 30 years, a monthly principal-and-interest payment of 2,022.62 on a 320,000 loan.
3. **Enter How Long You Will Stay:** This is the single most important input. The same home can be a bad buy over 5 years and a good buy over 10.
4. **Enter the Monthly Rent** for a similar home, then check the assumptions — closing costs, selling costs, appreciation, maintenance, tax and insurance, and rent increases. Every one is editable; change any of them to match your market.
5. **Read the Verdict and the Table:** The verdict compares total rent with the net cost of buying over your stay, and the year-by-year table shows exactly when buying catches up — the break-even year.

<div class="formula-block">Net cost of buying = down payment + closing costs + mortgage payments + maintenance + tax & insurance − (sale price after selling costs − remaining loan balance)</div>

## How the Calculation Works

Renting is simple: each year's rent is the monthly rent times 12, rising by your rent-increase percentage each year, added up over the stay. Buying is a round trip. You pay the down payment and closing costs up front, then monthly mortgage payments, plus maintenance and property tax/insurance each year charged on that year's starting home value. When you sell, the home is worth the price grown by your appreciation rate, selling costs come off the top, the remaining loan balance is repaid, and whatever is left comes back to you. The net cost of buying is everything you paid minus what came back.

That last step is why the length of stay dominates. Closing and selling costs are fixed percentages paid once, while equity from principal repayment and appreciation builds slowly at first — early mortgage payments are mostly interest. The year-by-year table makes the crossover visible instead of asking you to trust a single verdict.

### Worked Example (the defaults on this page)

A **400,000 home, 20% down (80,000), 6.5% mortgage over 30 years, rent 1,800 a month**, with 2% closing costs, 6% selling costs, 3% appreciation, 1% maintenance, 1.5% tax and insurance, and rent rising 3% a year:

| Stay | Total rent | Net cost of buying | Cheaper |
|---|---|---|---|
| 1 year | 21,600 | 51,415 | Renting by 29,815 |
| 5 years | 114,677 | 126,116 | Renting by 11,439 |
| 6 years | 139,718 | 143,958 | Renting by 4,240 |
| 7 years | 165,509 | 161,424 | **Buying by 4,085** |
| 30 years | 1,027,629 | 379,246 | Buying by 648,383 |

At 7 years the home is worth about 491,950, the loan balance is 289,332, and selling returns about 173,101 after costs and loan repayment. **Break-even is year 7** — move sooner and renting wins under these assumptions, stay longer and buying pulls further ahead.

## Assumptions & Limitations

- Every assumption is an editable input with its default labelled: closing 2%, selling 6%, appreciation 3%/yr, maintenance 1%/yr, tax & insurance 1.5%/yr, rent increase 3%/yr. Your market may differ a lot — the verdict is only as good as these numbers.
- **No tax-benefit modelling.** Mortgage interest relief, capital-gains treatment and stamp duties vary by country, so this global calculator excludes them and says so, instead of silently assuming one country's rules.
- The opportunity cost of the down payment (what it could earn invested instead) is not included in this version; check it with the [Compound Interest Calculator](/finance/compound-interest-calculator/).
- Maintenance and tax/insurance are modelled as smooth yearly percentages of home value; real costs arrive as lumpy repairs and local tax bills.
- Results are planning estimates under the assumptions you enter, not financial advice. The calculator says "under these assumptions" because that is the honest claim — change appreciation to 0% and watch the verdict flip.
