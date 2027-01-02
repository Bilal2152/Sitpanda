---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="otRegion">1. Select your region first</label>
        <select id="otRegion">
          <option value="global" selected>Global — custom contract multiplier</option>
          <option value="us">United States — FLSA time and a half over 40 hours</option>
          <option value="pakistan">Pakistan — double ordinary rate</option>
          <option value="asia">Asia — India, UAE, Saudi Arabia presets</option>
        </select>
        <p class="data-source-note" id="otRegionNote">Global mode: enter the multiplier your contract pays — 1.5 is time and a half, 2 is double time, 1.25 is time and a quarter. Pick a region above for its statutory preset.</p>
      </div>
      <div class="form-group" id="otAsiaRow" hidden>
        <label for="otAsiaPreset">Asia country preset</label>
        <select id="otAsiaPreset">
          <option value="india" selected>India — factory double rate (2x)</option>
          <option value="uae">UAE — ordinary overtime (1.25x)</option>
          <option value="uae-night">UAE — night / rest day / holiday (1.5x)</option>
          <option value="saudi">Saudi Arabia (1.5x)</option>
          <option value="custom">Custom multiplier</option>
        </select>
      </div>
      <div class="form-group"><label for="otPay">2. Your Pay (from your payslip)</label><div class="input-row"><input type="number" id="otPay" value="20" min="0" step="any"><select id="otBasis" aria-label="Pay basis"><option value="hourly" selected>per hour</option><option value="monthly">per month (salary)</option></select></div><p class="data-source-note">Hourly rate if you know it; monthly salary if that is what your payslip shows. The amount is never converted between currencies — region only sets the label.</p></div>
      <div class="form-group"><label for="otNormalHours">Normal Hours per Week</label><div class="input-row"><input type="number" id="otNormalHours" value="40" min="1" max="168" step="any"><span class="input-suffix">hours</span></div><p class="data-source-note">Used only to turn a monthly salary into an hourly rate: salary x 12 / (52 x normal hours). 48 gives the common 208-hour month.</p></div>
      <div class="form-group"><label for="otPeriod">3. Hours in One Period</label><select id="otPeriod"><option value="week" selected>One week</option><option value="month">One month</option></select></div>
      <div class="form-group"><label for="otRegularHours">Regular Hours</label><div class="input-row"><input type="number" id="otRegularHours" value="40" min="0" step="any"><span class="input-suffix">hours</span></div></div>
      <div class="form-group"><label for="otOvertimeHours">Overtime Hours</label><div class="input-row"><input type="number" id="otOvertimeHours" value="5" min="0" step="any"><span class="input-suffix">hours</span></div><p class="data-source-note">Decimal hours: 45 minutes is 0.75 hours, not 0.45. Count each hour once.</p></div>
      <div class="form-group"><label for="otDoubleHours">Double-Time Hours (2x, if any)</label><div class="input-row"><input type="number" id="otDoubleHours" value="0" min="0" step="any"><span class="input-suffix">hours</span></div></div>
      <div class="form-group"><label for="otMultiplier">Overtime Multiplier</label><div class="input-row"><input type="number" id="otMultiplier" value="1.5" min="0" step="any"><span class="input-suffix">x rate</span></div><p class="data-source-note">Preset by your region; edit it if your contract pays more. Below your region's legal floor, the result warns instead of silently accepting it.</p></div>
    </div>
    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Your Overtime Pay</div>
      <div class="result-primary-value" id="resOtVerdict">40 regular hours + 5 overtime hours at 1.5x pays 950.00 for the week — overtime rate 30.00 an hour.</div>
      <div class="result-breakdown">
        <div class="breakdown-row"><span>Overtime Rate</span><strong id="resOtRate">30.00 / hour</strong></div>
        <div class="breakdown-row"><span>Regular Pay</span><strong id="resOtRegularPay">800.00</strong></div>
        <div class="breakdown-row"><span>Overtime Pay</span><strong id="resOtOvertimePay">150.00</strong></div>
        <div class="breakdown-row"><span>Double-Time Pay</span><strong id="resOtDoublePay">0.00</strong></div>
        <div class="breakdown-row"><span>Total Gross Pay</span><strong id="resOtTotal">950.00</strong></div>
        <div class="breakdown-row"><span>Premium Above Straight Time</span><strong id="resOtPremium">50.00</strong></div>
        <div class="breakdown-row"><span>Effective Hourly Rate</span><strong id="resOtEffective">21.11 / hour</strong></div>
        <div class="breakdown-row"><span>If Every Period Looked Like This</span><strong id="resOtEquiv">950.00 / week · 4,116.67 / month · 49,400.00 / year</strong></div>
        <div class="breakdown-row"><span>Note</span><strong id="resOtNote">Gross pay, before tax and deductions</strong></div>
      </div>
      <div class="calc-actions"><button type="button" class="btn-copy" id="copyOtResult">Copy Result</button><button type="button" class="btn-reset" id="resetOtForm">↺ Reset</button></div>
    </div>
  </div>
  <div class="compare-panel">
    <h2 id="otTableTitle">Global — time and a half and double time table</h2>
    <p class="compare-sub" id="otTableSub">Country-wise table: global multipliers at common hourly rates. Select Pakistan or Asia at the top for double-rate and country presets.</p>
    <div class="compare-table-wrap"><table class="compare-table"><caption id="otTableCaption">Time and a half and double time at common hourly rates.</caption><thead><tr><th scope="col" id="otTh1">Hourly rate</th><th scope="col" id="otTh2">Overtime rate at 1.5x</th><th scope="col" id="otTh3">Double time (2x)</th><th scope="col" id="otTh4">40 regular + 5 overtime hours</th></tr></thead><tbody id="otTableBody"></tbody></table></div>
  </div>
faqs:
  - q: "How do I calculate overtime pay?"
    a: "Overtime pay = hourly rate x multiplier x overtime hours. At 20 an hour, time and a half is 30 an hour, so 5 overtime hours pay 150. Add regular pay (40 x 20 = 800) and the week pays 950 gross. For double time, multiply by 2 instead of 1.5."
  - q: "What is time and a half at $20 an hour?"
    a: "USD 30 an hour — the rate plus half of itself. Five overtime hours at that rate pay USD 150, of which USD 100 is ordinary pay for the extra hours and USD 50 is the premium. A 45-hour week at USD 20 pays USD 950 before tax."
  - q: "When does overtime start in the United States?"
    a: "Under the federal Fair Labor Standards Act, covered non-exempt workers get at least 1.5 times their regular rate for hours over 40 in a workweek. A workweek is a fixed 168-hour period and hours cannot be averaged across two weeks. Some states add daily overtime; California pays 1.5x past 8 hours a day and double time past 12. Source: US Department of Labor and California DIR, checked 27 December 2026."
  - q: "What is the overtime rate in Pakistan?"
    a: "Twice the ordinary rate of pay for hours past 9 in a day or 48 in a week in a factory (Factories Act 1934, section 47), and double the ordinary rate of wages under the shops and establishments laws. Example: Rs 52,000 a month at 48 normal hours a week is Rs 250 an hour, so each overtime hour pays Rs 500 and 20 overtime hours add Rs 10,000. Labour is a provincial subject, so check your province and contract."
  - q: "How is overtime calculated from a monthly salary?"
    a: "Divide the monthly salary by the normal hours in a month to get the hourly rate, then apply the multiplier. This calculator uses salary x 12 / (52 x normal weekly hours) and shows the divisor: at 48 normal hours that is 208 hours a month, so Rs 52,000 a month is Rs 250 an hour. If your contract uses a different divisor, change normal hours until the divisor matches."
  - q: "Is overtime pay taxed? What is no tax on overtime?"
    a: "Overtime is part of gross pay and is taxed like other wages. In the United States, for tax years 2025 to 2028, you may deduct qualified overtime compensation — only the premium half that the FLSA requires, up to USD 12,500 a year (USD 25,000 joint), phasing out above USD 150,000 modified adjusted gross income. This calculator shows gross pay and the premium split; it does not apply the deduction. Source: IRS, checked 27 December 2026."
  - q: "What counts in the regular rate?"
    a: "More than the base hourly rate in many systems. In the US the regular rate includes most bonuses, commissions and shift differentials. In Pakistan the ordinary rate is contract remuneration excluding housing and amenities, employer pension or provident fund contributions, travel allowance, and gratuity or bonus. Enter the rate that applies to you; the calculator uses the rate you enter."
---

## Select your region first

Overtime is the same maths everywhere — rate x multiplier x hours — but the legal multiplier is not. **Choose Global, United States, Pakistan or Asia at the top of the calculator** and the multiplier, normal hours and country-wise table change to match, so you never read another country's rule as your own. The defaults are the global example: **20 an hour, 40 regular hours and 5 overtime hours at time and a half pays 950 for the week.** Your pay amount is never changed or converted when you switch region — only the preset and the currency label change. Rates below were checked on 27 December 2026; a contract can always pay more than the legal floor, and this page is general information, not legal advice. Read the [overtime pay guide](/guides/overtime-pay-explained/) for the full walkthrough.

## How to calculate overtime pay

<div class="formula-block">Overtime rate = hourly rate x multiplier · Total gross = regular hours x rate + overtime hours x overtime rate + double-time hours x rate x 2</div>

Three steps. **First, find the hourly rate** — from your payslip if you are hourly, or monthly salary x 12 / (52 x normal weekly hours) if you are salaried; the working shows the divisor so you can check it. **Second, split the hours** into regular, overtime and double-time using the rule that applies to you, counting each hour once and writing minutes as decimals (45 minutes = 0.75 hours). **Third, price each group at its own rate and add them.** The result also separates the **premium above straight time** — the extra over paying every hour at the plain rate — because that premium, not the whole overtime amount, is what payslip checks and the US tax deduction are about. Convert the result between hourly, monthly and yearly pay with the [Salary Converter](/finance/salary-calculator/).

## Time and a half and double time table

Time and a half means the rate plus half of itself; double time means twice the rate. At common hourly rates, with overtime after 40 hours:

| Hourly rate | Time and a half (1.5x) | Double time (2x) | 45-hour week |
|---|---|---|---|
| 15.00 | 22.50 | 30.00 | 712.50 |
| 18.00 | 27.00 | 36.00 | 855.00 |
| 20.00 | 30.00 | 40.00 | 950.00 |
| 25.00 | 37.50 | 50.00 | 1,187.50 |
| 30.00 | 45.00 | 60.00 | 1,425.00 |

Rounding is exact until the final figure: at 15.33 an hour, time and a half is exactly 22.995 an hour, displayed as 23.00 — but 10 overtime hours pay 229.95, not 230.00. This calculator keeps the exact rate through the multiplication, the same way payroll does.

## United States: FLSA time and a half, California double time

Federal law (the Fair Labor Standards Act) requires covered, non-exempt workers to be paid **at least 1.5 times their regular rate for hours over 40 in a workweek** — a fixed, recurring 168-hour period; averaging hours across two weeks is not allowed, and there is no federal daily overtime and no federal double time. The regular rate includes most bonuses, commissions and shift differentials, so it can be higher than your base rate. Source: [US Department of Labor, overtime pay](https://www.dol.gov/general/topic/workhours/overtime) and [Fact Sheet #23](https://www.dol.gov/agencies/whd/fact-sheets/23-flsa-overtime-pay).

States can be stricter. California pays 1.5x for hours over 8 in a workday up to 12 and for the first 8 hours on the seventh consecutive day, and **double time past 12 hours in a day and past 8 on that seventh day** — put those hours in the double-time field. Source: [California DIR overtime FAQ](https://dir.ca.gov/dlse/faq_overtime.htm). Worked example: USD 20 an hour, 40 regular + 4 overtime + 2 double-time hours pays 800 + 120 + 80 = **USD 1,000**, a premium of USD 80 above straight time.

For tax years 2025–2028, the federal "no tax on overtime" deduction covers only the premium half the FLSA requires — half your regular rate for each hour over 40 — up to USD 12,500 a year (USD 25,000 joint), phasing out above USD 150,000 modified adjusted gross income. It is a deduction when you file, not tax-free overtime on the payslip, and this tool does not apply it. Source: [IRS, Working Families Tax Cuts](https://www.irs.gov/newsroom/working-families-tax-cuts-tax-deductions-for-working-americans-and-seniors).

## Pakistan: overtime at twice the ordinary rate

Pakistan does not use time and a half. In a factory, a worker past **9 hours in a day or 48 hours in a week** (50 in a seasonal factory) is entitled to pay at **twice the ordinary rate of pay** — [Factories Act 1934, section 47](https://www.wakalat.app/law/factories-act-1934/section-47) — and the shops and establishments laws pay double the ordinary rate of wages for shop, office and commercial staff. Labour is a provincial subject: Sindh, Khyber Pakhtunkhwa and Balochistan have their own factories and shops laws repeating the double rate, with province-specific caps and exclusions, so confirm the law for your workplace.

The ordinary rate is contract remuneration **excluding** the value of housing, utilities, medical care and other amenities, employer pension or provident fund contributions, travel allowance, and gratuity, bonus or profit share. The law sets no formula for turning a monthly salary into an hourly rate; the common convention is 26 days x 8 hours = 208 hours a month, which is exactly 48 normal hours a week in this calculator. Worked example: **Rs 52,000 a month / 208 = Rs 250 an hour; double rate Rs 500; 20 overtime hours add Rs 10,000, taking the month to Rs 62,000 gross** — a premium of Rs 5,000 above straight time. If your employer pays single rate or time and a half for covered overtime, select Pakistan above and the result will warn that the multiplier is below the double-rate floor.

## Asia: overtime rates by country

There is no single Asia rate, which is why Asia mode is a preset list, not one number:

| Country | Overtime rule (checked 27 December 2026) | Preset |
|---|---|---|
| India | Twice the ordinary rate of wages past 9 hours a day or 48 a week in a factory — [Factories Act 1948, section 59](https://indiankanoon.org/doc/187550959/); ordinary rate is basic wages plus allowances, excluding bonus and overtime itself | 2x |
| UAE | 125% of the basic hourly rate; 150% for 10pm–4am, weekly rest day and public holidays (Federal Decree-Law No. 33 of 2021, Article 19); 48-hour week | 1.25x / 1.5x |
| Saudi Arabia | Hourly wage plus 50% of the basic hourly wage for overtime hours (Labour Law, Article 107) — exactly 1.5x when basic pay equals the wage | 1.5x |

India worked example: **INR 26,000 a month / 208 = INR 125 an hour; double rate INR 250; 10 overtime hours add INR 2,500.** UAE example: AED 40 basic an hour, 4 ordinary overtime hours at 1.25x pay AED 200 on top of AED 1,920 regular pay. Gulf monthly divisors in local practice (often salary / 30 / 8) differ from the 208-hour month — if your contract uses one, enter your hourly rate directly or adjust normal hours until the shown divisor matches your contract. India's new labour codes carry the twice-the-rate rule forward while state rules are still being notified; check your state's current position.

## Premium vs straight time: the payslip check

Every overtime hour contains two parts: ordinary pay for the extra hour, plus the premium. Five hours at time and a half on 20 an hour pay 150, but only 50 of that is premium — 100 is what those hours would pay at the plain rate. That split is how you check a payslip: if overtime shows as a separate line, compare it with the overtime pay here; if only the premium shows, compare it with the premium line. It is also why "overtime is taxed more" is mostly a myth — the whole amount is wages; a bigger week simply withholds more. See the [Income Tax Estimator](/finance/income-tax-calculator/) for how brackets apply, and the [Salary Increment Calculator](/finance/salary-increment-calculator/) when the question is a raise rather than extra hours.

## Daily versus weekly overtime: the same 48 hours, different pay

Consider four 12-hour shifts in a week: 48 hours total. Under a weekly rule that pays time-and-a-half after 40 hours, 8 hours are overtime. Under a daily rule that pays time-and-a-half after 8 hours in a day, each shift contains 4 overtime hours, so 16 hours are overtime — double the premium hours for exactly the same week. At USD 20 an hour, the weekly rule pays 40 × 20 + 8 × 30 = USD 1,040, while the daily rule pays 32 × 20 + 16 × 30 = USD 1,120, a USD 80 difference. Some contracts apply both rules but pay whichever is greater, not both added together.

This is why I ask which trigger a contract uses before checking a payslip: hours per day, hours per week, or both. Select the region above for the common presets, or use the custom multiplier, then compare the premium line — the extra above straight time — against your payslip. If the premium is half what you expected, a daily-versus-weekly mismatch is the first thing to check.

## Assumptions & Limitations

- **Gross pay only:** tax, pension and other deductions are separate, and no tax deduction is applied inside the tool.
- **You classify the hours:** the calculator prices the regular / overtime / double-time split you enter and warns on the clear cases (US regular hours over 40 in a week, Pakistan/India over 48, multiplier below the region floor). Daily triggers, exemptions, alternative workweeks and sector rules are yours to check.
- **Rate as entered:** bonuses, differentials and allowances that belong in your regular or ordinary rate must be in the rate you type.
- **Dated statutory presets:** FLSA, California, Pakistan, India, UAE and Saudi figures checked 27 December 2026 from the sources linked above; re-checked when rules change, never taken from news posts alone.
