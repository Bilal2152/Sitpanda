---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="salAmount">Salary / Wage Amount</label>
        <div class="input-row">
          <input type="number" id="salAmount" value="5000" min="0" step="100">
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
      <div class="result-primary-value" id="resSalYearly">USD 60,000</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Monthly Salary (÷ 12)</span>
          <strong id="resSalMonthly">USD 5,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Bi-Weekly Pay (÷ 26)</span>
          <strong id="resSalBiweekly">USD 2,308</strong>
        </div>
        <div class="breakdown-row">
          <span>Weekly Pay (÷ 52)</span>
          <strong id="resSalWeekly">USD 1,154</strong>
        </div>
        <div class="breakdown-row">
          <span>Daily Wage (Per Working Day)</span>
          <strong id="resSalDaily">USD 230.77</strong>
        </div>
        <div class="breakdown-row">
          <span>Hourly Wage Rate</span>
          <strong id="resSalHourly">USD 28.85</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copySalResult">Copy Breakdown</button>
        <button type="button" class="btn-reset" id="resetSalForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How to calculate hourly rate from monthly salary?"
    a: "Multiply the monthly salary by 12, then divide by your annual working hours (hours per week x 52). At 40 hours a week that is 2,080 hours a year: a monthly salary of USD 5,000 is USD 60,000 a year, and 60,000 / 2,080 = USD 28.85 an hour before tax."
  - q: "$24 an hour is how much a month?"
    a: "At 40 hours a week, USD 24 an hour is USD 960 a week, USD 49,920 a year, and 49,920 / 12 = USD 4,160 a month before tax. It is not 24 x 40 x 4, because an average month has about 4.33 weeks, not 4."
  - q: "How do I calculate per-day salary from monthly salary?"
    a: "Multiply your monthly salary by 12 to get your annual salary, then divide by total annual working days (260 days for a 5-day workweek, or 312 days for a 6-day workweek). For a 30-day calendar month, divide monthly pay by 30."
  - q: "How much is 30 or 33.03 an hour per year?"
    a: "Working a standard 40-hour week for 52 weeks (2,080 hours/year), USD 30/hour equals USD 62,400 per year (USD 5,200/month), and USD 33.03/hour equals 68,702.40 per year (5,725.20/month) before taxes."
  - q: "How do I convert annual salary to bi-weekly pay?"
    a: "Divide your annual gross salary by 26 (since there are 52 weeks in a year and bi-weekly pay occurs every 2 weeks). For example, 112,000 per year divided by 26 equals 4,307.69 per bi-weekly paycheck."
  - q: "Does this calculator work out income tax or take-home pay?"
    a: "No — it converts gross pay between hourly, daily, weekly, bi-weekly, monthly, and yearly figures. Income tax, pension, and insurance deductions vary by country and employer, so apply your local rules to the monthly or annual gross figure you get here. To plan what your monthly pay can cover, try our EMI Calculator or Savings Goal Calculator."
  - q: "How many working hours are in a year?"
    a: "A standard full-time schedule of 40 hours a week for 52 weeks is 2,080 hours a year. At 37.5 hours a week it is 1,950 hours, and at 48 hours a week it is 2,496 hours. Paid leave is usually included in these figures for salaried staff."
  - q: "Why is monthly pay not simply weekly pay times four?"
    a: "Because a year has 52 weeks but 12 months, so an average month contains about 4.33 weeks. Weekly pay of USD 1,000 is USD 52,000 a year and USD 4,333 a month — multiplying by 4 gives USD 4,000 and understates monthly income by about 8%."
  - q: "How do I compare a salary offer with hourly contract work?"
    a: "Convert both to the same basis with this calculator, using realistic hours for the salaried role, then add the value of benefits the salary includes — paid leave, pension contributions, insurance — which contract rates must cover out of the hourly figure."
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
- **Daily:** Annual ÷ (52 × Days/Week)
- **Hourly:** Annual ÷ (52 × Hours/Week)

### Worked Examples

- **Example 1 (Monthly to Per-Day Salary):** A monthly salary of **USD 5,000** equals **USD 60,000/year**. On a 5-day workweek (`260` working days/year), your daily rate is **USD 230.77/day** and hourly rate is **USD 28.85/hour**.
- **Example 2 (Hourly to Yearly Wage):** Earning **33.03/hour** at `40` hours/week equals 33.03 × 2,080 = **68,702.40/year** (**5,725.20/month**).
- **Example 3 (Annual to Bi-Weekly Pay):** An annual salary of **112,000/year** divided by `26` pay periods equals **4,307.69 bi-weekly**.


## Hourly Wage to Salary: The Standard Table

At a standard 40-hour week across 52 weeks (2,080 working hours a year), common hourly rates convert as follows. Daily pay assumes an 8-hour day:

| Hourly rate | Daily (8 h) | Weekly | Bi-weekly | Monthly | Yearly |
| --- | ---: | ---: | ---: | ---: | ---: |
| USD 15 | USD 120 | USD 600 | USD 1,200 | USD 2,600 | USD 31,200 |
| USD 20 | USD 160 | USD 800 | USD 1,600 | USD 3,467 | USD 41,600 |
| USD 25 | USD 200 | USD 1,000 | USD 2,000 | USD 4,333 | USD 52,000 |
| USD 30 | USD 240 | USD 1,200 | USD 2,400 | USD 5,200 | USD 62,400 |
| USD 40 | USD 320 | USD 1,600 | USD 3,200 | USD 6,933 | USD 83,200 |
| USD 50 | USD 400 | USD 2,000 | USD 4,000 | USD 8,667 | USD 104,000 |

A quick mental shortcut falls out of the table: at 40 hours a week, annual pay is roughly the hourly rate times 2,000 — USD 25 an hour is about USD 50,000 a year (exactly USD 52,000 before rounding). Monthly pay is the annual figure divided by 12, not weekly pay times 4, because a year holds 52 weeks but only 12 months; multiplying a weekly wage by 4 understates monthly income by about 8%.

## Monthly Salary to Hourly Rate

Going the other way, again at 40 hours a week:

| Monthly salary | Yearly salary | Bi-weekly pay | Equivalent hourly rate |
| --- | ---: | ---: | ---: |
| USD 3,000 | USD 36,000 | USD 1,385 | USD 17.31 |
| USD 5,000 | USD 60,000 | USD 2,308 | USD 28.85 |
| USD 8,000 | USD 96,000 | USD 3,692 | USD 46.15 |
| USD 10,000 | USD 120,000 | USD 4,615 | USD 57.69 |

This is the honest way to compare a salaried offer with hourly or contract work: convert both to the same basis, then adjust for the hours actually worked. A USD 5,000 monthly salary that quietly requires 50 hours a week is really USD 23.08 an hour (USD 60,000 ÷ 2,600 hours), not USD 28.85. The [Income Tax Estimator](/finance/income-tax-calculator/) can then apply your own tax brackets to the annual figure.

## How Hours per Week Change the Answer

The same USD 25 hourly rate produces very different salaries depending on the schedule — which is why this converter asks for your hours instead of assuming:

| Hours per week | Weekly pay | Monthly equivalent | Yearly pay |
| --- | ---: | ---: | ---: |
| 20 | USD 500 | USD 2,167 | USD 26,000 |
| 30 | USD 750 | USD 3,250 | USD 39,000 |
| 37.5 | USD 938 | USD 4,062 | USD 48,750 |
| 40 | USD 1,000 | USD 4,333 | USD 52,000 |
| 48 | USD 1,200 | USD 5,200 | USD 62,400 |
| 60 | USD 1,500 | USD 6,500 | USD 78,000 |

Part-time and compressed schedules are where generic online tables mislead most. If your hours vary, enter your average week; if you are paid for 48 weeks rather than 52 (for example, unpaid leave or seasonal work), scale the yearly figure by 48/52. The [Working Days Calculator](/date/working-days-calculator/) counts exact working days between two dates when a pro-rata calculation needs precision.

## Overtime, and Gross vs Net Pay

Overtime is usually paid at a premium — time-and-a-half is common, though rules vary by country, industry and contract. At USD 25 an hour with 5 overtime hours a week paid at 1.5×, weekly pay is USD 1,188 instead of USD 1,125 at the straight rate: USD 61,750 a year rather than USD 58,500, a USD 3,250 difference this converter will not show unless you enter the blended weekly figure — price the extra hours properly with the [Overtime Pay Calculator](/finance/overtime-pay-calculator/), which selects the multiplier by region (US time and a half, Pakistan and India double rate, Asia presets). Bonuses, commissions, allowances and employer pension contributions are likewise outside a straight conversion.

Finally, every figure here is **gross** pay. Take-home pay is lower after income tax, social contributions, pension deductions and insurance, and the gap depends entirely on where you live and how you are employed. Use the converted annual or monthly gross as the input to your local tax rules, then plan commitments against the net figure — for example with the [EMI Calculator](/finance/emi-calculator/) for a monthly installment or the [Savings Goal Calculator](/finance/savings-goal-calculator/) for a deposit target.

## Assumptions & Related Tools

- Figures represent **gross pay** before income tax, pension/provident fund, or health insurance deductions.
- Planning around your monthly pay? Estimate a fixed monthly instalment with our [EMI Calculator](/finance/emi-calculator/), or work out a monthly deposit with our [Savings Goal Calculator](/finance/savings-goal-calculator/).

## Sources

The formulas, thresholds and methods above follow these references:

- [U.S. Bureau of Labor Statistics (BLS)](https://www.bls.gov/) — official wage and hours statistics behind hourly/weekly/annual conversions.
- [U.S. Department of Labor (DOL)](https://www.dol.gov/) — wage-and-hour guidance for pay-period conversions.
