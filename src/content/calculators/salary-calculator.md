---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="salAmount">Salary / Wage Amount</label>
        <div class="input-row">
          <input type="number" id="salAmount" value="100000" min="0" step="100">
          <select id="salCurrency" aria-label="Salary currency" style="max-width:95px;">
            <option value="PKR">PKR</option>
            <option value="USD" selected>USD ($)</option>
            <option value="GBP">GBP (£)</option>
            <option value="EUR">EUR (€)</option>
            <option value="AED">AED</option>
            <option value="SAR">SAR</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="salFrequency">Pay Frequency</label>
        <div class="input-row">
          <select id="salFrequency">
            <option value="hourly">Hourly</option>
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="biweekly">Bi-Weekly (Every 2 Weeks)</option>
            <option value="monthly" selected>Monthly</option>
            <option value="yearly">Yearly / Annual</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="salHoursPerWeek">Working Hours per Week</label>
        <div class="input-row">
          <input type="number" id="salHoursPerWeek" value="40" min="1" max="112" step="1">
          <span class="input-suffix">hrs/wk</span>
        </div>
      </div>

      <div class="form-group">
        <label for="salDaysPerWeek">Working Days per Week</label>
        <div class="input-row">
          <input type="number" id="salDaysPerWeek" value="5" min="1" max="7" step="1">
          <span class="input-suffix">days/wk</span>
        </div>
      </div>

      <p class="data-source-note">Standard full-time baseline: 52 weeks/year (260 working days/year at 5 days/week, or 2,080 hours/year at 40 hours/week).</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Annual Gross Salary</div>
      <div class="result-primary-value" id="resSalYearly">USD 1,200,000</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Monthly Salary (÷ 12)</span>
          <strong id="resSalMonthly">USD 100,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Bi-Weekly Pay (÷ 26)</span>
          <strong id="resSalBiweekly">USD 46,154</strong>
        </div>
        <div class="breakdown-row">
          <span>Weekly Pay (÷ 52)</span>
          <strong id="resSalWeekly">USD 23,077</strong>
        </div>
        <div class="breakdown-row">
          <span>Daily Wage (Per Working Day)</span>
          <strong id="resSalDaily">USD 4,615</strong>
        </div>
        <div class="breakdown-row">
          <span>Hourly Wage Rate</span>
          <strong id="resSalHourly">USD 576.92</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copySalResult">📋 Copy Breakdown</button>
        <button type="button" class="btn-reset" id="resetSalForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How do I calculate per-day salary from monthly salary?"
    a: "Multiply your monthly salary by 12 to get your annual salary, then divide by total annual working days (260 days for a 5-day workweek, or 312 days for a 6-day workweek). For a 30-day calendar month, divide monthly pay by 30."
  - q: "How much is 30 or33 an hour per year?"
    a: "Working a standard 40-hour week for 52 weeks (2,080 hours/year), 30/hour equals62,400 per year (5,200/month), and33.03/hour equals 68,702.40 per year (5,725.20/month) before taxes."
  - q: "How do I convert annual salary to bi-weekly pay?"
    a: "Divide your annual gross salary by 26 (since there are 52 weeks in a year and bi-weekly pay occurs every 2 weeks). For example, 112,000 per year divided by 26 equals 4,307.69 per bi-weekly paycheck."
  - q: "Does this calculator work out income tax or take-home pay?"
    a: "No — it converts gross pay between hourly, daily, weekly, bi-weekly, monthly, and yearly figures. Income tax, pension, and insurance deductions vary by country and employer, so apply your local rules to the monthly or annual gross figure you get here. To plan what your monthly pay can cover, try our EMI Calculator or Savings Goal Calculator."
---

## How to Use the Salary & Wage Converter

1. **Enter Pay Amount & Currency:** Type your current salary or wage and choose **USD (the default), GBP, EUR, AED, SAR, or PKR**.
2. **Select Pay Frequency:** Pick whether your entered figure is **Hourly, Daily, Weekly, Bi-Weekly, Monthly, or Yearly**.
3. **Adjust Weekly Schedule:** Set your **Working Hours per Week** (default `40` hours; use `48` hours if you work 6 days × 8 hours) and **Working Days per Week** (`5` or `6`).
4. **View All 6 Pay Frequencies Instantly:** Compare hourly, daily, weekly, bi-weekly, monthly, and annual gross equivalents side by side.

## Salary Conversion Formulas (Standard 52-Week Year)

To avoid rounding errors between 4-week and 4.33-week months, all conversions first compute your **Annual Salary** using a 52-week year:

<p class="formula-block">Annual Salary = Hourly Rate × Hours/Week × 52<br>or Daily Rate × Days/Week × 52<br>or Weekly Pay × 52<br>or Bi-Weekly Pay × 26<br>or Monthly Salary × 12</p>

From **Annual Salary**, every other period is derived consistently:

- **Monthly:** (Annual ÷ 12)
- **Bi-Weekly:** (Annual ÷ 26)
- **Weekly:** (Annual ÷ 52)
- **Daily:** (Annual ÷ 52 × Days/Week)
- **Hourly:** (Annual ÷ 52 × Hours/Week)

### Worked Examples

- **Example 1 (Monthly to Per-Day Salary):** A monthly salary of **USD 100,000** equals **USD 1,200,000/year**. On a 5-day workweek (`260` working days/year), your daily rate is **USD 4,615.38/day** and hourly rate is **USD 576.92/hour**.
- **Example 2 (Hourly to Yearly Wage):** Earning **33.03/hour** at `40` hours/week equals 33.03 × 2,080 = **68,702.40/year** (**5,725.20/month**).
- **Example 3 (Annual to Bi-Weekly Pay):** An annual salary of **112,000/year** divided by `26` pay periods equals **4,307.69 bi-weekly**.

## Assumptions & Related Tools

- Figures represent **gross pay** before income tax, pension/provident fund, or health insurance deductions.
- Planning around your monthly pay? Estimate a fixed monthly instalment with our [EMI Calculator](/finance/emi-calculator/), or work out a monthly deposit with our [Savings Goal Calculator](/finance/savings-goal-calculator/).

## Sources

The formulas, thresholds and methods above follow these references:

- [U.S. Bureau of Labor Statistics (BLS)](https://www.bls.gov/) — official wage and hours statistics behind hourly/weekly/annual conversions.
- [U.S. Department of Labor (DOL)](https://www.dol.gov/) — wage-and-hour guidance for pay-period conversions.
