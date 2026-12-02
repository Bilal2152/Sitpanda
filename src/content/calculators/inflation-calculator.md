---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="infCurrency">Currency</label>
        <div class="input-row">
          <select id="infCurrency">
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
        <label for="infAmount">
          <span>Current Amount (Today's Value)</span>
          <span id="infAmountLabel">PKR 100,000</span>
        </label>
        <div class="input-row">
          <span class="input-prefix" id="pfxInfAmount">PKR</span>
          <input type="number" id="infAmount" value="100000" min="1" step="1000">
        </div>
        <input type="range" id="infAmountSlider" min="1000" max="10000000" step="10000" value="100000">
      </div>

      <div class="form-group">
        <label for="infRate">
          <span>Annual Inflation Rate (CPI %)</span>
          <span id="infRateLabel">9.5%</span>
        </label>
        <div class="input-row">
          <input type="number" id="infRate" value="9.5" min="0" max="100" step="0.1">
          <span class="input-suffix">% / yr</span>
        </div>
        <input type="range" id="infRateSlider" min="1" max="35" step="0.5" value="9.5">
      </div>

      <div class="form-group">
        <label for="infYears">
          <span>Time Period (Years)</span>
          <span id="infYearsLabel">10 Years</span>
        </label>
        <div class="input-row">
          <input type="number" id="infYears" value="10" min="1" max="50" step="1">
          <span class="input-suffix">Years</span>
        </div>
        <input type="range" id="infYearsSlider" min="1" max="40" step="1" value="10">
      </div>

      <p class="data-source-note">Models annual compounding of Consumer Price Index (CPI) inflation on prices and cash purchasing power.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Future Equivalent Cost (To Match Today's Value)</div>
      <div class="result-primary-value" id="resInfFutureCost">PKR 247,823</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Today's Amount</span>
          <strong id="resInfToday">PKR 100,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Future Purchasing Power of Today's Cash</span>
          <strong id="resInfPurchasingPower">PKR 40,351</strong>
        </div>
        <div class="breakdown-row">
          <span>Cumulative Price Increase</span>
          <strong id="resInfCumulativePct">+147.8%</strong>
        </div>
        <div class="breakdown-row">
          <span>Purchasing Power Lost</span>
          <strong id="resInfValueLost">-59.6%</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyInfResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetInfForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How is future cost with inflation calculated?"
    a: "Future inflation-adjusted cost is calculated using Future Cost = Current Cost × (1 + r)^t, where r is the annual inflation rate (as a decimal) and t is the number of years."
  - q: "How do you calculate the future purchasing power of money?"
    a: "To see what today's uninvested cash will be worth in real goods after t years of inflation, divide the amount by (1 + r)^t: Purchasing Power = Current Amount ÷ (1 + r)^t."
  - q: "Why does inflation erode cash savings over time?"
    a: "When the annual inflation rate exceeds the after-tax return earned on your savings account, the nominal balance may stay the same or grow slowly, but each rupee or dollar buys fewer goods and services every year."
---

## How to Use the Inflation Calculator

1. **Select Currency:** Choose **PKR**, **USD**, **GBP**, **EUR**, **AED**, or **INR**.
2. **Enter Current Amount:** Input today's expense, salary, savings target, or product price.
3. **Set Annual Inflation Rate (%):** Enter the expected average annual Consumer Price Index (CPI) inflation rate (for example, `2.5%`–`3.5%` for USD/EUR long-term averages, or `8%`–`12%` for emerging economies like Pakistan).
4. **Choose Time Period (Years):** Enter the number of years to see both the **Future Equivalent Cost** and the **Future Purchasing Power** of uninvested cash.

## Inflation & Purchasing Power Formulas

$$\text{Future Cost} = P \times (1 + r)^t$$

$$\text{Future Purchasing Power} = \frac{P}{(1 + r)^t}$$

Where:
- **$P$** = Today's amount
- **$r$** = Annual inflation rate ($\frac{\text{Inflation \%}}{100}$)
- **$t$** = Number of years

### Worked Example

Suppose your household monthly expenses today are **PKR 100,000**, and average annual inflation is **9.5%** over the next **10 years**:

1. **Future Equivalent Cost:** $\text{PKR } 100,000 \times (1 + 0.095)^{10} = \mathbf{\text{PKR } 247,823}$ (you will need nearly $2.5\times$ as much income just to maintain the exact same lifestyle).
2. **Purchasing Power of Idle Cash:** $\text{PKR } 100,000 \div (1.095)^{10} = \mathbf{\text{PKR } 40,351}$ (an uninvested PKR 100,000 note loses nearly **60%** of its real buying power).

## Assumptions & Limitations

- Applies a constant **average annual inflation rate** compounded once per year. Actual official CPI inflation fluctuates monthly and annually based on food, energy, housing, and monetary policy cycles.
- Personal inflation rates may differ from national headline CPI depending on your spending mix (healthcare, education, rent, and imported goods often inflate faster than core goods).
- Want to plan investments that outpace inflation? Model your savings growth with our [Compound Interest Calculator](/finance/compound-interest-calculator/).

## Frequently Asked Questions

### How is future cost with inflation calculated?
Multiply today's price by $(1 + r)^t$, where $r$ is the annual inflation rate and $t$ is the number of years.

### How do you calculate the future purchasing power of money?
Divide today's cash amount by $(1 + r)^t$ to find what that sum will buy in today's real terms after $t$ years.

### Why does inflation erode cash savings over time?
Because prices compound upward every year, any cash held at `0%` return loses real buying power at rate $\frac{1}{(1+r)^t}$.
