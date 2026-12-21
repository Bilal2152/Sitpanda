---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="roiCurrency">Currency</label>
        <div class="input-row">
          <select id="roiCurrency">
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
      <div class="form-grid-2">
        <div class="form-group">
          <label for="roiInitial">Initial Investment</label>
          <div class="input-row">
            <span class="input-prefix" id="roiCurr1">USD</span>
            <input type="number" id="roiInitial" value="10000" min="0" step="any">
          </div>
        </div>
        <div class="form-group">
          <label for="roiFinal">Final Value</label>
          <div class="input-row">
            <span class="input-prefix" id="roiCurr2">USD</span>
            <input type="number" id="roiFinal" value="15000" min="0" step="any">
          </div>
        </div>
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label for="roiYears">Time Period (years)</label>
          <div class="input-row">
            <input type="number" id="roiYears" value="5" min="0" step="any">
            <span class="input-suffix">years</span>
          </div>
        </div>
        <div class="form-group">
          <label for="roiContrib">Additional Contributions</label>
          <div class="input-row">
            <span class="input-prefix" id="roiCurr3">USD</span>
            <input type="number" id="roiContrib" value="0" min="0" step="any">
          </div>
        </div>
      </div>
      <p class="data-source-note">ROI is the total return; CAGR spreads it evenly per year so investments held for different periods can be compared fairly.</p>
    </div>
    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Total Return (ROI)</div>
      <div class="result-primary-value" id="resRoiPercent">50.00%</div>
      <div class="result-breakdown">
        <div class="breakdown-row"><span>CAGR (per year)</span><strong id="resRoiCagr">8.45%</strong></div>
        <div class="breakdown-row"><span>Profit / Loss</span><strong id="resRoiProfit">USD 5,000.00</strong></div>
        <div class="breakdown-row"><span>Total Invested</span><strong id="resRoiInvested">USD 10,000.00</strong></div>
      </div>
      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyRoiResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetRoiForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "What is the ROI on $10,000 growing to $15,000?"
    a: "Profit is $15,000 − $10,000 = $5,000, so ROI = $5,000 ÷ $10,000 = 50%. Over 5 years that is a CAGR of (15,000 ÷ 10,000)^(1/5) − 1 ≈ 8.45% per year."
  - q: "What is the difference between ROI and CAGR?"
    a: "ROI is the total percentage gain over the whole period, ignoring time. CAGR is the constant yearly rate that would produce the same growth, which makes a 3-year investment comparable with a 10-year one. A 50% ROI over 5 years (8.45% CAGR) is weaker than 50% over 2 years (22.47% CAGR)."
  - q: "How are additional contributions handled?"
    a: "Contributions are added to the amount invested, so profit = final value − initial − contributions, and ROI is measured against the total invested. Because the timing of contributions is unknown, CAGR with contributions is an approximation; for exact money-weighted returns you need each contribution date."
  - q: "Does this include dividends, fees and taxes?"
    a: "Only if you include them in the final value. Add reinvested dividends to the final value for a total return, and subtract fees and taxes you paid for a net return. Inflation is also excluded — compare CAGR with inflation using the Inflation Calculator."
---

## How to Use the Investment Return Calculator

1. **Enter your initial investment** and the **final value** today (or when you sold).
2. **Enter the time period in years** — decimals work, so 18 months is 1.5 years.
3. If you **added money along the way**, enter the total of those contributions so they are not counted as profit.

## ROI and CAGR Formulas

<p class="formula-block">ROI = (Final Value − Total Invested) ÷ Total Invested × 100</p>

<p class="formula-block">CAGR = (Final Value ÷ Total Invested)^(1 ÷ Years) − 1</p>

### Worked Examples

- **Steady growth:** $10,000 growing to $15,000 in 5 years is a **50% ROI** and a CAGR of 1.5^(1/5) − 1 ≈ **8.45% per year**. That beats typical inflation but trails long-run stock market averages of roughly 10% nominal.
- **A loss:** $5,000 falling to $4,000 in 2 years is a **−20% ROI** and a CAGR of 0.8^(1/2) − 1 ≈ **−10.56% per year**. Note the asymmetry: recovering from a 20% loss needs a 25% gain, not 20%.
- **Why CAGR matters:** Two investments both return 50% total. One took 2 years (CAGR 22.47%), the other 10 years (CAGR 4.14%). ROI alone calls them equal; CAGR shows the first was far better use of your money and time.

## Comparing Investments Fairly

CAGR is the right yardstick when periods differ, but it hides volatility: two funds can share an 8% CAGR while one swings wildly and the other grows steadily, and the steadier one is usually preferable for the same return. Always compare against a benchmark — a stock fund returning 8% while its index returned 11% has underperformed despite the positive number — and against inflation, since a 4% CAGR with 5% inflation loses purchasing power. Fees compound against you exactly as returns compound for you: a 1% annual fee on a 30-year investment can consume roughly a quarter of the final value compared with a 0.1% fee. Finally, beware cherry-picked start dates; returns measured from a market bottom always flatter the result.

## Assumptions & Limitations

- CAGR assumes smooth, constant growth. Real investments zigzag, and the path matters if you might need the money mid-way.
- With additional contributions, CAGR here treats all money as invested from the start, which understates the true rate if contributions came late. For precise figures with dated cash flows, an XIRR calculation is the right tool.
- Results are nominal: they ignore inflation, taxes and fees unless you adjust the final value. Project future growth with the [Compound Interest Calculator](/finance/compound-interest-calculator/) and set targets with the [Savings Goal Calculator](/finance/savings-goal-calculator/). Past performance does not guarantee future returns.

## Sources

The formulas, thresholds and methods above follow these references:

- [Investor.gov (U.S. Securities and Exchange Commission)](https://www.investor.gov/) — SEC investor-education site; compound growth, saving and investment-return basics.
- [U.S. Securities and Exchange Commission (SEC)](https://www.sec.gov/) — regulator publications on investment performance and returns.
