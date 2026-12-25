---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="snCurrency">Currency</label>
        <div class="input-row">
          <select id="snCurrency">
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
        <label for="snPrincipal">Initial Amount Available Today (cash)</label>
        <div class="input-row"><span class="input-prefix" id="pfxSnPrincipal">USD</span><input type="number" id="snPrincipal" value="10000" min="0" step="1000"></div>
        <input type="range" id="snPrincipalSlider" aria-label="Initial amount slider" min="0" max="100000" step="1000" value="10000">
        <p class="data-source-note">Money you have today. Starting now invests it today; waiting holds it as cash earning 0% until the delay ends.</p>
      </div>
      <div class="form-group">
        <label for="snMonthly">Monthly Contribution</label>
        <div class="input-row"><span class="input-prefix" id="pfxSnMonthly">USD</span><input type="number" id="snMonthly" value="500" min="0" step="50"></div>
        <input type="range" id="snMonthlySlider" aria-label="Monthly contribution slider" min="0" max="5000" step="50" value="500">
      </div>
      <div class="form-group">
        <label for="snRate">Expected Annual Return (assumed)</label>
        <div class="input-row"><input type="number" id="snRate" value="8" min="0" max="50" step="0.1"><span class="input-suffix">% / yr</span></div>
        <input type="range" id="snRateSlider" aria-label="Expected annual return slider" min="0" max="30" step="0.25" value="8">
      </div>
      <div class="form-group">
        <label for="snYears">Years Until Your Goal</label>
        <div class="input-row"><input type="number" id="snYears" value="20" min="1" max="50" step="1"><span class="input-suffix">Years</span></div>
        <input type="range" id="snYearsSlider" aria-label="Years until goal slider" min="1" max="40" step="1" value="20">
      </div>
      <div class="form-group">
        <label for="snDelay">Delay If You Wait</label>
        <div class="input-row"><input type="number" id="snDelay" value="5" min="0" max="20" step="1"><span class="input-suffix">Years</span></div>
        <input type="range" id="snDelaySlider" aria-label="Delay slider" min="0" max="20" step="1" value="5">
      </div>
      <div class="form-group">
        <label for="snCompoundFreq">Compounding Frequency</label>
        <div class="input-row">
          <select id="snCompoundFreq">
            <option value="12" selected>Monthly (12×/yr)</option>
            <option value="4">Quarterly (4×/yr)</option>
            <option value="2">Semi-annually (2×/yr)</option>
            <option value="1">Annually (1×/yr)</option>
          </select>
        </div>
      </div>
      <p class="data-source-note">Assumes a constant return, end-of-month contributions, no tax, fees, or inflation. Illustrative, not financial advice.</p>
    </div>
    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Cost of Waiting</div>
      <div class="result-primary-value" id="resSnVerdict">Waiting 5 years leaves you USD 137,690 behind (40.1% less) at the same goal date.</div>
      <div class="result-breakdown">
        <div class="breakdown-row"><span>Start Now — Future Value</span><strong id="resSnNowValue">USD 343,778</strong></div>
        <div class="breakdown-row"><span>Wait — Future Value</span><strong id="resSnWaitValue">USD 206,088</strong></div>
        <div class="breakdown-row"><span>Gap</span><strong id="resSnGap">USD 137,690</strong></div>
        <div class="breakdown-row"><span>of which Contributions Never Made</span><strong id="resSnExtraContrib">USD 30,000</strong></div>
        <div class="breakdown-row"><span>of which Growth Never Earned</span><strong id="resSnExtraGrowth">USD 107,690</strong></div>
        <div class="breakdown-row"><span>Start Now — Put In / Growth</span><strong><span id="resSnNowPutIn">USD 130,000</span> / <span id="resSnNowGrowth">USD 213,778</span></strong></div>
        <div class="breakdown-row"><span>Wait — Put In / Growth</span><strong><span id="resSnWaitPutIn">USD 100,000</span> / <span id="resSnWaitGrowth">USD 106,088</span></strong></div>
        <div class="breakdown-row"><span>Catch-Up Monthly Amount After Waiting</span><strong id="resSnCatchUp">USD 898 / month for 15 years</strong></div>
      </div>
      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copySnResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetSnForm">↺ Reset</button>
      </div>
    </div>
  </div>
  <div class="compare-panel">
    <h3>What each year of delay costs</h3>
    <p class="compare-sub">Same goal date, same monthly amount — only the start date moves. Delay gets more expensive, not less: the first year costs far less than the jump from 5 to 10 years.</p>
    <div class="compare-table-wrap">
      <table class="compare-table">
        <caption>Future value by years of delay, under the assumptions entered above.</caption>
        <thead><tr><th scope="col">Delay</th><th scope="col">Future value</th><th scope="col">Put in</th><th scope="col">Growth</th><th scope="col">Gap vs start now</th></tr></thead>
        <tbody id="snTableBody"></tbody>
      </table>
    </div>
  </div>
faqs:
  - q: "How much does waiting 5 years to invest cost?"
    a: "In the default example (10,000 start, 500 a month, assumed 8% a year, 20 years to the goal), starting now reaches about 343,778 and waiting 5 years reaches about 206,088 — 137,690 less. Of that gap, 30,000 is contributions the waiter never made and 107,690 is growth that never happened."
  - q: "What if I wait 5 years but invest for the full 20 years anyway?"
    a: "Then the nominal ending value is the same — but you reach it 5 years later. This calculator holds the goal date fixed, because most goals (a retirement age, a house deposit date) do not move just because you started late. Inflation also means the later amount buys less."
  - q: "How much more per month to catch up after waiting?"
    a: "At the defaults, about 898 a month for the remaining 15 years instead of 500 — roughly 80% more every month. The catch-up amount rises steeply with delay; compare delay 1, 5 and 10 in the table on this page."
  - q: "Is the gap just the money I did not put in?"
    a: "No. At the defaults you put in 30,000 less by waiting, but end 137,690 behind — the other 107,690 is compound growth on the early contributions and on your initial amount. With a lump sum only (10,000, no monthly amount) waiting still costs about 16,199 of growth."
  - q: "Does starting small now beat starting bigger later?"
    a: "Often, yes: 200 a month for 30 years at an assumed 8% reaches about 298,072, while waiting 5 years needs about 313 a month for 25 years to reach the same amount. Time is the exponent; the amount is only a multiplier."
  - q: "What return should I assume?"
    a: "The 8% default is an illustration, not a promise — real returns vary and can be negative. Try 4% (the default gap falls to about 64,365) and a rate you consider conservative; the conclusion that delay costs more than the contributions skipped holds at any positive return."
  - q: "What does this calculator not include?"
    a: "Tax, fees, inflation, pay rises that let you contribute more later, and market ups and downs. It assumes a constant return and end-of-month contributions. Use the Inflation Calculator for today's-money values, and treat the result as a planning illustration, not financial advice."
  - q: "My savings are already invested — does this apply?"
    a: "The initial amount here is cash available today that the waiter leaves uninvested. If your existing pot is already growing and only new monthly contributions would be delayed, your cost of waiting is smaller than shown; set the initial amount to 0 to model the monthly part alone."
---

## How to Use the Start Now vs Wait 5 Years Calculator

1. **Enter the Initial Amount Available Today:** Cash you could invest now. Starting now invests it today; waiting holds it as cash earning 0% until the delay ends, then invests it.
2. **Enter the Monthly Contribution:** The same amount in both scenarios. The catch-up amount — what the waiter would need instead — is worked out for you.
3. **Enter the Expected Return:** An assumption, not a promise. The 8% default matches our [Compound Interest Calculator](/finance/compound-interest-calculator/) so the two pages agree exactly.
4. **Enter Years Until Your Goal and the Delay:** Both scenarios end on the same date. Waiting 5 years inside a 20-year horizon means investing for 15 years.
5. **Read the Gap Honestly:** The gap is always split into contributions never made plus growth never earned, so the headline never overstates the case.

<div class="formula-block">Future value = P × (1+i)^N + PMT × [((1+i)^N − 1) ÷ i], where i is the effective monthly rate and N is months invested — 240 starting now, 180 after a 5-year wait inside a 20-year horizon</div>

## How the Calculation Works

The one design rule that makes this honest is a **fixed end date**. Both scenarios finish on the same day, `years` from today, so waiting means fewer months invested. If the waiter instead invested for the full period and simply finished later, the nominal result would be identical by construction — that answers a different question and hides the cost.

The gap is then decomposed, always: **gap = extra contributions paid in + extra growth earned**. The early starter ends ahead partly because they put in more cash, and saying so plainly is what separates this page from a scare headline.

### Worked Example (the defaults on this page)

**10,000 today plus 500 a month at an assumed 8% a year, compounded monthly, 20 years to the goal:**

| Delay | Future value | Put in | Growth | Gap vs start now |
|---|---|---|---|---|
| 0 years | 343,778 | 130,000 | 213,778 | 0 |
| 1 year | 311,684 | 124,000 | 187,684 | 32,095 |
| 2 years | 282,049 | 118,000 | 164,049 | 61,729 |
| 3 years | 254,685 | 112,000 | 142,685 | 89,093 |
| 5 years | 206,088 | 100,000 | 106,088 | 137,690 |
| 10 years | 113,669 | 70,000 | 43,669 | 230,109 |

Waiting 5 years leaves you **137,690 behind — 30,000 of contributions never made and 107,690 of growth never earned**, ending with about 59.9% as much. To still reach 343,778 after the wait takes about **898 a month instead of 500** for the remaining 15 years. Notice the non-linearity: the first year of delay costs 32,095 of ending value, while sliding from 5 to 10 years costs a further 92,419.

A smaller example tells the same story: 200 a month for 30 years at 8% reaches about 298,072; wait 5 years and the same goal needs about 313 a month. Read the background in our [compound interest guide](/guides/compound-interest-explained/).

## Assumptions & Limitations

- The return is a constant assumed rate. Real markets vary year to year and can fall; negative returns are out of scope in this version, so test a conservative rate like 4% as well.
- Contributions are end-of-month, matching the Compound Interest Calculator exactly — the start-now figure here must always equal that page's result for the same inputs.
- The initial amount is cash available today. If your pot is already invested and only monthly contributions would pause, set the initial amount to 0 to model that part alone; your true cost of waiting is smaller than the full figure.
- Tax, fees, inflation, employer matching, and future pay rises are not modelled. A waiter who later earns more is exactly what the catch-up amount quantifies.
- Whole years only for horizon and delay, keeping month counts exact. Results are planning illustrations under your assumptions, not financial advice.
