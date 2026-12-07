---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="salAmount">Salary / Wage Amount</label>
        <div class="input-row">
          <input type="number" id="salAmount" value="100000" min="0" step="100">
          <select id="salCurrency" style="max-width:95px;">
            <option value="PKR" selected>PKR</option>
            <option value="USD">USD ($)</option>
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
      <div class="result-primary-value" id="resSalYearly">PKR 1,200,000</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Monthly Salary (÷ 12)</span>
          <strong id="resSalMonthly">PKR 100,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Bi-Weekly Pay (÷ 26)</span>
          <strong id="resSalBiweekly">PKR 46,154</strong>
        </div>
        <div class="breakdown-row">
          <span>Weekly Pay (÷ 52)</span>
          <strong id="resSalWeekly">PKR 23,077</strong>
        </div>
        <div class="breakdown-row">
          <span>Daily Wage (Per Working Day)</span>
          <strong id="resSalDaily">PKR 4,615</strong>
        </div>
        <div class="breakdown-row">
          <span>Hourly Wage Rate</span>
          <strong id="resSalHourly">PKR 576.92</strong>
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
  - q: "How much is $30 or $33 an hour per year?"
    a: "Working a standard 40-hour week for 52 weeks (2,080 hours/year), $30/hour equals $62,400 per year ($5,200/month), and $33.03/hour equals $68,702.40 per year ($5,725.20/month) before taxes."
  - q: "How do I convert annual salary to bi-weekly pay?"
    a: "Divide your annual gross salary by 26 (since there are 52 weeks in a year and bi-weekly pay occurs every 2 weeks). For example, 112,000 per year divided by 26 equals 4,307.69 per bi-weekly paycheck."
  - q: "How do I calculate Pakistani income tax on my monthly or annual salary?"
    a: "Once you convert your pay into monthly or annual gross PKR here, enter that figure into our Pakistan Salary Tax Calculator to see exact FBR tax slabs and net take-home pay."
---

## How to Use the Salary & Wage Converter

1. **Enter Pay Amount & Currency:** Type your current salary or wage and choose **PKR, USD, GBP, EUR, AED, or SAR**.
2. **Select Pay Frequency:** Pick whether your entered figure is **Hourly, Daily, Weekly, Bi-Weekly, Monthly, or Yearly**.
3. **Adjust Weekly Schedule:** Set your **Working Hours per Week** (default `40` hours; use `48` hours if you work 6 days × 8 hours) and **Working Days per Week** (`5` or `6`).
4. **View All 6 Pay Frequencies Instantly:** Compare hourly, daily, weekly, bi-weekly, monthly, and annual gross equivalents side by side.

## Salary Conversion Formulas (Standard 52-Week Year)

To avoid rounding errors between 4-week and 4.33-week months, all conversions first compute your **Annual Salary** using a 52-week year:

$$\text{Annual Salary} = \begin{cases} \text{Hourly Rate} \times \text{Hours/Week} \times 52 \\ \text{Daily Rate} \times \text{Days/Week} \times 52 \\ \text{Weekly Pay} \times 52 \\ \text{Bi-Weekly Pay} \times 26 \\ \text{Monthly Salary} \times 12 \end{cases}$$

From **Annual Salary**, every other period is derived consistently:

- **Monthly:** $\frac{\text{Annual}}{12}$
- **Bi-Weekly:** $\frac{\text{Annual}}{26}$
- **Weekly:** $\frac{\text{Annual}}{52}$
- **Daily:** $\frac{\text{Annual}}{52 \times \text{Days/Week}}$
- **Hourly:** $\frac{\text{Annual}}{52 \times \text{Hours/Week}}$

### Worked Examples

- **Example 1 (Pakistan Monthly to Per-Day Salary):** A monthly salary of **PKR 100,000** equals **PKR 1,200,000/year**. On a 5-day workweek (`260` working days/year), your daily rate is **PKR 4,615.38/day** and hourly rate is **PKR 576.92/hour**.
- **Example 2 (Hourly to Yearly Wage):** Earning **33.03/hour** at `40` hours/week equals $33.03 \times 2,080 = \mathbf{68,702.40/year}$ (**5,725.20/month**).
- **Example 3 (Annual to Bi-Weekly Pay):** An annual salary of **112,000/year** divided by `26` pay periods equals **4,307.69 bi-weekly**.

## Assumptions & Related Tools

- Figures represent **gross pay** before income tax, EOBI/provident fund, or health insurance deductions.
- Need net take-home pay in Pakistan after FBR slabs? Use our [Pakistan Salary Tax Calculator](- Need net take-home pay in Pakistan after FBR slabs? Use our [Pakistan Salary Tax Calculator](/finance/salary-tax-pakistan/).
).

## Frequently Asked Questions

### How do I calculate per-day salary from monthly salary?
Multiply monthly pay by `12` and divide by your annual working days (`260` for 5 days/week or `312` for 6 days/week).

### How much is $30 or $33 an hour per year?
At `40` hours/week (`2,080` hours/year), `$30/hr` = **`$62,400/year`** and `$33.03/hr` = **`$68,702.40/year`**.

### How do I convert annual salary to bi-weekly pay?
Divide your annual gross salary by **`26`** (`52 weeks ÷ 2`).
