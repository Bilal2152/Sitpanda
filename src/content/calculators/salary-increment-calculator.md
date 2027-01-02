---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="incRegion">1. Select your region first</label>
        <select id="incRegion">
          <option value="global" selected>Global — percentage increment / pay raise</option>
          <option value="pakistan">Pakistan — Government BPS annual increment</option>
          <option value="asia">Asia — salary hike percentage</option>
          <option value="us">United States — COLA + merit raise</option>
        </select>
        <p class="data-source-note" id="incRegionNote">Global mode: enter salary and increment percentage. Pakistan BPS, Asia hike and US COLA tables are labelled by country below — pick your region so you never read another country's figures as yours.</p>
      </div>
      <div id="incGlobalFields">
        <div class="form-group"><label for="incSalary">Current Monthly Salary</label><div class="input-row"><input type="number" id="incSalary" value="60000" min="1" step="1000"></div></div>
        <div class="form-group"><label for="incPercent">Increment / Raise (%)</label><div class="input-row"><input type="number" id="incPercent" value="10" min="0" step="0.5"><span class="input-suffix">%</span></div></div>
      </div>
      <div id="incBpsFields" hidden>
        <div class="form-group"><label for="incGrade">Pakistan BPS Grade (Federal)</label><select id="incGrade"><option value="1">BPS-1</option><option value="2">BPS-2</option><option value="3">BPS-3</option><option value="4">BPS-4</option><option value="5">BPS-5</option><option value="6">BPS-6</option><option value="7">BPS-7</option><option value="8">BPS-8</option><option value="9">BPS-9</option><option value="10">BPS-10</option><option value="11">BPS-11</option><option value="12">BPS-12</option><option value="13">BPS-13</option><option value="14">BPS-14</option><option value="15">BPS-15</option><option value="16" selected>BPS-16</option><option value="17">BPS-17</option><option value="18">BPS-18</option><option value="19">BPS-19</option><option value="20">BPS-20</option><option value="21">BPS-21</option><option value="22">BPS-22</option></select></div>
        <div class="form-group"><label for="incBasic">Your Current Basic Pay (Rs, from payslip)</label><div class="input-row"><span class="input-suffix">Rs</span><input type="number" id="incBasic" value="33720" min="1" step="10"></div><p class="data-source-note">Enter the basic pay on your payslip — not gross pay. Example: basic Rs 39,520 in BPS-16 becomes Rs 42,240 after the Rs 2,720 December increment. If your basic is not an exact stage, the result warns and still calculates from your entered figure.</p></div>
        <div class="form-group"><label for="incScheme">Pay Scale Scheme</label><select id="incScheme"><option value="2026" selected>BPS-2026 (from 1 July 2026)</option><option value="2022">Retained BPS-2022</option></select></div>
        <div class="form-group"><label for="incStageStart">Stage Start Date (joining / promotion)</label><div class="input-row"><input type="date" id="incStageStart" value="2026-01-01"></div><p class="data-source-note">Six-month rule: at your stage on or before 1 June to get that year's 1 December increment.</p></div>
      </div>
      <div id="incColaFields" hidden>
        <div class="form-group"><label for="incColaSalary">Current Monthly Salary (USD)</label><div class="input-row"><span class="input-suffix">$</span><input type="number" id="incColaSalary" value="5000" min="1" step="100"></div></div>
        <div class="form-group"><label for="incColaPct">COLA (%)</label><div class="input-row"><input type="number" id="incColaPct" value="2.8" min="0" step="0.1"><span class="input-suffix">%</span></div><p class="data-source-note">2.8% is the US Social Security COLA for 2026 — edit it to your employer's figure if different.</p></div>
        <div class="form-group"><label for="incMeritPct">Merit Raise (%)</label><div class="input-row"><input type="number" id="incMeritPct" value="0" min="0" step="0.5"><span class="input-suffix">%</span></div></div>
        <div class="form-group"><label for="incInflation">Inflation (%)</label><div class="input-row"><input type="number" id="incInflation" value="3" min="0" step="0.1"><span class="input-suffix">%</span></div></div>
      </div>
    </div>
    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Your New Salary</div>
      <div class="result-primary-value" id="resIncVerdict">A 10% increment on 60,000 is 66,000 — 6,000 more a month.</div>
      <div class="result-breakdown">
        <div class="breakdown-row"><span>Current Salary / Basic Pay</span><strong id="resIncCurrent">60,000</strong></div>
        <div class="breakdown-row"><span>Increment Amount</span><strong id="resIncAmount">6,000</strong></div>
        <div class="breakdown-row"><span>ARA-2026 Before → After (Pakistan)</span><strong id="resIncAra">—</strong></div>
        <div class="breakdown-row"><span>New Monthly Salary / Basic</span><strong id="resIncNew">66,000</strong></div>
        <div class="breakdown-row"><span>Monthly Gain</span><strong id="resIncGainMonthly">6,000</strong></div>
        <div class="breakdown-row"><span>Annual Gain</span><strong id="resIncGainAnnual">72,000</strong></div>
        <div class="breakdown-row"><span>Increment %</span><strong id="resIncPercent">10.00%</strong></div>
        <div class="breakdown-row"><span>Note</span><strong id="resIncNote">Gross, before tax</strong></div>
      </div>
      <div class="calc-actions"><button type="button" class="btn-copy" id="copyIncResult">Copy Result</button><button type="button" class="btn-reset" id="resetIncForm">↺ Reset</button></div>
    </div>
  </div>
  <div class="compare-panel">
    <h2 id="incTableTitle">Global — increment percentage table</h2>
    <p class="compare-sub" id="incTableSub">Country-wise table for the region selected above. Change the region at the top and this table changes with it.</p>
    <div class="compare-table-wrap"><table class="compare-table"><caption id="incTableCaption">Increment table for the selected region.</caption><thead><tr><th scope="col" id="incTh1">Increment</th><th scope="col" id="incTh2">Monthly gain</th><th scope="col" id="incTh3">New salary</th></tr></thead><tbody id="incTableBody"></tbody></table></div>
  </div>
faqs:
  - q: "How do I calculate a salary increment percentage?"
    a: "Increment amount = current salary x increment percentage / 100. A 10% increment on 60,000 is 6,000 more a month, so the new salary is 66,000. To reverse it, divide the increase by the old salary and multiply by 100."
  - q: "How much is the Pakistan BPS-16 December increment?"
    a: "Under BPS-2026, BPS-16 gets Rs 2,720 added to basic pay on 1 December, plus 7% Ad-hoc Relief Allowance-2026 on that increment (Rs 190.40), a total monthly gain of Rs 2,910.40 before tax. Source: Finance Division OM F.1(2)IMP/2026 dated 21 July 2026."
  - q: "My basic pay is Rs 39,520 — what will it become after the increment?"
    a: "Add your grade's December increment to your current basic pay. In BPS-16 under BPS-2026 that is Rs 39,520 + Rs 2,720 = Rs 42,240 new basic pay. ARA-2026 is 7% of basic pay, so it rises from Rs 2,766.40 to Rs 2,956.80 a month. Enter your own payslip basic pay in Pakistan mode — you do not need to know your stage."
  - q: "Who gets the December annual increment in Pakistan?"
    a: "Federal employees who have completed at least six months at their stage by 1 December — in practice, joined, promoted or fixed at the stage on or before 1 June. Start after 1 June and your first increment is the following 1 December."
  - q: "What is the 2026 COLA percentage?"
    a: "The US Social Security cost-of-living adjustment for 2026 is 2.8%. Some pages still show 2.5%, which was the 2025 figure. An employer COLA raise may differ — enter your own percentage in US mode."
  - q: "Is increment the same as hike, raise and COLA?"
    a: "The maths is the same; the words differ by place. Increment and hike are common in Pakistan and India, pay raise and salary increase in the US, pay rise in the UK and Australia, and COLA is a cost-of-living adjustment meant to keep pay level with inflation."
  - q: "Is the result take-home pay?"
    a: "No. Results are gross salary or basic pay before tax and deductions. Pakistan BPS figures are basic pay plus the stated allowance only; frozen percentage allowances such as house rent do not rise with the December increment."
---

## Select your region first

Increment, hike, pay raise and COLA are the same maths in different words — but the official figures differ by country. **Choose Pakistan, Asia, United States or Global at the top of the calculator** and the inputs and the country-wise table below change to match, so you never read another country's chart as your own. Pakistan BPS 2026 is live; more country schemes will be added only when their official rules are verified.

## How to calculate a salary increment percentage

<div class="formula-block">Increment amount = salary x percentage / 100 · New salary = salary + increment amount</div>

Worked example (the Global defaults): **10% on 60,000 = 6,000 more a month, new salary 66,000, annual gain 72,000.** A 3% raise adds 1,800, a 5% raise adds 3,000, and a 20% hike adds 12,000 on the same salary. Convert the result between hourly, monthly and yearly pay with the [Salary Converter](/finance/salary-calculator/).

## Pay raise calculator: what a 3%, 5% or 10% raise adds

In the United States this is called a pay raise or salary increase; in Pakistan and India, an increment or hike. Either way, compare the percentage with inflation: a 3% raise when prices rose 3% keeps you level, it does not move you ahead. US mode below separates COLA, merit and inflation so you can see the real raise.

## Pakistan: annual increment chart 2026 (BPS 1-22, 1 December)

Federal Basic Pay Scales 2026 replaced BPS-2022 from 1 July 2026 (Finance Division OM F.1(2)IMP/2026, 21 July 2026). The annual increment falls due on **1 December** every year. December 2026 increments run from Rs 520 (BPS-1) to Rs 10,470 (BPS-22), plus 7% Ad-hoc Relief Allowance-2026 on the increment. Official chart, basic pay only:

| Grade | BPS-2026 minimum | 1 December increment | BPS-2026 maximum |
|---|---|---|---|
| BPS-1 | Rs 16,280 | Rs 520 | Rs 31,880 |
| BPS-2 | Rs 16,600 | Rs 590 | Rs 34,300 |
| BPS-3 | Rs 17,130 | Rs 700 | Rs 38,130 |
| BPS-4 | Rs 17,650 | Rs 800 | Rs 41,650 |
| BPS-5 | Rs 18,300 | Rs 910 | Rs 45,600 |
| BPS-6 | Rs 18,930 | Rs 1,010 | Rs 49,230 |
| BPS-7 | Rs 19,590 | Rs 1,100 | Rs 52,590 |
| BPS-8 | Rs 20,290 | Rs 1,210 | Rs 56,590 |
| BPS-9 | Rs 20,990 | Rs 1,310 | Rs 60,290 |
| BPS-10 | Rs 21,680 | Rs 1,430 | Rs 64,580 |
| BPS-11 | Rs 22,410 | Rs 1,580 | Rs 69,810 |
| BPS-12 | Rs 23,750 | Rs 1,720 | Rs 75,350 |
| BPS-13 | Rs 25,420 | Rs 1,880 | Rs 81,820 |
| BPS-14 | Rs 27,060 | Rs 2,090 | Rs 89,760 |
| BPS-15 | Rs 28,730 | Rs 2,380 | Rs 100,130 |
| BPS-16 | Rs 33,720 | Rs 2,720 | Rs 115,320 |
| BPS-17 | Rs 54,140 | Rs 4,110 | Rs 136,340 |
| BPS-18 | Rs 68,330 | Rs 5,120 | Rs 170,730 |
| BPS-19 | Rs 105,510 | Rs 5,450 | Rs 214,510 |
| BPS-20 | Rs 123,090 | Rs 8,040 | Rs 235,650 |
| BPS-21 | Rs 136,680 | Rs 8,920 | Rs 261,560 |
| BPS-22 | Rs 146,770 | Rs 10,470 | Rs 293,350 |

Worked examples: **BPS-16 at the minimum** — basic Rs 33,720 + Rs 2,720 = new basic Rs 36,440. **Your own payslip basic works the same way: Rs 39,520 + Rs 2,720 = Rs 42,240 new basic**, and ARA-2026 at 7% of the new basic is Rs 2,956.80 a month (Rs 2,766.40 before, so Rs 190.40 more). Total monthly gain either way is **Rs 2,910.40** before tax. If an entered basic does not sit exactly on a stage — Rs 39,520 is between BPS-16 stage 2 (Rs 39,160) and stage 3 (Rs 41,880), which can happen with personal pay or a different scheme — the calculator says so and still calculates from your entered basic, never from a guessed stage. Provincial and autonomous-body figures can differ; this page shows Federal scales only, plainly labelled. Read [who gets the December increment and who waits](/guides/annual-increment-december-who-gets-it/).

## December increment eligibility: the six-month rule

You need at least six months at your stage by 1 December — joined, promoted or stage-fixed **on or before 1 June**. Start on 15 July and your first increment is 1 December the following year. At the scale maximum there is no next stage; the increment is treated as personal pay under existing orders, and the calculator warns instead of silently adding a stage. Percentage allowances, including house rent, were frozen at their 30 June 2026 level, so they do not rise with the increment.

## COLA calculator: cost-of-living adjustment vs inflation

US mode: **USD 5,000 a month with 2.8% COLA becomes USD 5,140** — USD 140 more a month, USD 1,680 a year. Against 3% inflation that is a real change of about -0.19%: slightly behind prices. Add a merit raise on top and the two combine multiplicatively, not by simple addition. This is an employer-raise calculator, not a Social Security benefit calculator.

## Increment vs hike vs raise vs COLA — same maths, different names

- **Increment / hike:** Pakistan and India, appraisal and annual scale increments.
- **Pay raise / salary increase:** United States. **Pay rise:** UK and Australia.
- **COLA:** cost-of-living adjustment, meant to offset inflation.

## The month your increment lands is worth money too

Two employees on PKR 100,000 a month both receive a 5% increment. The increase is PKR 5,000 a month, PKR 60,000 over a full year. If one increment takes effect in January and the other is delayed to February, the second employee receives PKR 55,000 of extra pay in that calendar year — **PKR 5,000 less** — even though both can truthfully say they got "a 5% raise this year". Compounding widens it further: five annual 5% increments take PKR 100,000 to PKR 127,628, while five flat PKR 5,000 additions reach only PKR 125,000.

When comparing offers or checking a payslip, ask three things: the percentage, the effective date, and whether arrears are paid for any delay. A smaller percentage paid from an earlier month can beat a larger one that starts late. Enter the monthly figure here, then multiply by the months actually remaining in the year to see what you will really receive.

## Assumptions & Limitations

- **Gross, not take-home:** tax and deductions are separate — see the [Income Tax Estimator](/finance/income-tax-calculator/).
- **Pakistan = Federal BPS only** in this version; provinces issue their own notifications.
- **Dated official figures:** BPS-2026 chart from OM F.1(2)IMP/2026 (21 July 2026); US COLA 2.8% for 2026. Rates are re-checked each budget, never taken from news posts alone.
