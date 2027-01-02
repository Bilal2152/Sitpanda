---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="wdStart">Start Date</label>
        <div class="input-row">
          <input type="date" id="wdStart" value="2026-12-01">
        </div>
      </div>

      <div class="form-group">
        <label for="wdEnd">End Date</label>
        <div class="input-row">
          <input type="date" id="wdEnd" value="2026-12-31">
        </div>
      </div>

      <div class="form-group">
        <label for="wdHolidays">Public Holidays on Weekdays</label>
        <div class="input-row">
          <input type="number" id="wdHolidays" value="0" min="0" step="1">
          <span class="input-suffix">days</span>
        </div>
      </div>

      <p class="data-source-note">Both the start and end dates are counted. Saturdays and Sundays are excluded; enter any weekday public holidays manually.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Working Days</div>
      <div class="result-primary-value" id="resWdWorking">23 days</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Total Calendar Days</span>
          <strong id="resWdTotal">31 days</strong>
        </div>
        <div class="breakdown-row">
          <span>Weekend Days</span>
          <strong id="resWdWeekends">8 days</strong>
        </div>
        <div class="breakdown-row">
          <span>Working Weeks</span>
          <strong id="resWdWeeks">4.6 weeks</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyWdResult">Copy Result</button>
        <button type="button" class="btn-reset" id="resetWdForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How many days until a date without weekends?"
    a: "Set the start date to today and the end date to the date you are counting down to. The result is the number of days until that date without weekends — Saturdays and Sundays are removed, and both the start and end dates are counted. For example, 1 to 31 December 2026 is 31 calendar days but only 23 days without weekends, because 8 of those days fall on a Saturday or Sunday. Enter any weekday public holidays to subtract those too."
  - q: "How many working days are there in December 2026?"
    a: "December 2026 has 23 working days on a Monday-to-Friday schedule. The month runs from Tuesday, December 1 to Thursday, December 31, giving 31 calendar days, of which 8 fall on Saturdays and Sundays, so 31 − 8 = 23 weekdays before any public holidays are deducted."
  - q: "Does this calculator count both the start and end dates?"
    a: "Yes. The range is inclusive, so if you enter the same weekday as both the start and end date, the result is 1 working day. This matches how leave periods, project schedules, and delivery windows are usually counted when both the first and last day are working days."
  - q: "How do I account for public holidays?"
    a: "Enter the number of public holidays that fall on weekdays inside your date range in the holidays field, and they will be subtracted from the weekday count. Public holidays vary by country, region, and year, and some move each year, so check the official holidays for your area and period and enter the count manually. Do not count a holiday that already falls on a Saturday or Sunday."
  - q: "What if my employer works on Saturdays?"
    a: "This calculator assumes a Monday-to-Friday week, so Saturdays are excluded. Some employers run a six-day week with Saturday as a working day; in that case add the Saturdays in your range back to the result, or treat the weekend-days figure as Sundays plus Saturdays and adjust accordingly."
---

## How to Use the Working Days Calculator

1. **Enter the Start Date:** Pick the first day of the period, such as the day a project begins, leave starts, or a delivery window opens.
2. **Enter the End Date:** Pick the last day of the period. It must be on or after the start date, and **both dates are counted** — a single weekday entered twice gives 1 working day.
3. **Enter Weekday Public Holidays:** Type how many public holidays fall on **Monday to Friday** within your range. Leave this at **0** if there are none, and do not count holidays that already fall on a weekend.
4. **Read the Results:** The headline shows the **working days**, with the total calendar days, weekend days, and the equivalent working weeks (working days ÷ 5) in the breakdown.

This is useful for planning leave, estimating project timelines, counting billable days, and checking how many office days remain before a deadline.

<div class="formula-block">Working days = Calendar days (both endpoints counted) − Saturdays − Sundays − Weekday public holidays</div>

## How the Calculation Works

The calculator first counts every calendar day from the start date to the end date **inclusive**, using UTC date arithmetic so time zones and daylight-saving changes can never shift a day. It then works out how many of those days fall on a Saturday or Sunday and subtracts them, leaving the Monday-to-Friday weekdays. Finally, it subtracts the weekday public holidays you entered. The **working weeks** figure simply divides the final working-day count by 5, so 23 working days is 4.6 working weeks. Because public holidays vary by country, region, and year — and some move annually or are confirmed at short notice — the calculator does not guess them; you enter the count for your exact period, which keeps the result accurate wherever you are.

### Worked Examples

- **Default example:** From **December 1, 2026** (a Tuesday) to **December 31, 2026** (a Thursday) there are **31 calendar days**. Eight of them are Saturdays or Sundays, leaving **23 working days**, or **4.6 working weeks**, with no holidays deducted.
- **With holidays:** If two public holidays fall on weekdays in that same month, enter **2** in the holidays field and the result becomes 23 − 2 = **21 working days** (4.2 working weeks), while the total and weekend figures stay the same.
- **One week:** Monday to the following Sunday inclusive is 7 calendar days with 2 weekend days, giving **5 working days** — exactly 1.0 working week.

## Inclusive or exclusive? The one-day error in every deadline

Ask how many working days run from Monday 4 January to Friday 8 January 2027 and most people answer five — Monday, Tuesday, Wednesday, Thursday, Friday. A subtraction of dates gives four, because it measures the gap between the endpoints, not the days inside the range. Neither is wrong; they answer different questions. Payroll periods, notice periods, delivery promises and leave balances usually count both endpoints, while "how many days until" questions usually exclude the start day.

Before trusting any working-day figure, decide which convention your situation uses and whether public holidays in the relevant country are removed — this calculator counts Monday to Friday and lets you account for holidays separately. For scale, January 2027 contains 21 weekdays and December 2026 contains 23, before holidays. If a deadline matters, write the convention next to the number: "5 working days, inclusive, excluding public holidays" cannot be misunderstood later.

## Assumptions & Limitations

- Assumes a **Monday-to-Friday** working week. Some employers treat **Saturday as a working day**; if yours does, add the Saturdays in your range back to the result.
- Public holidays are **entered manually**, because holiday dates vary by country, region, and year. Only count holidays falling on weekdays — a holiday on a Saturday or Sunday is already excluded.
- The holiday count cannot exceed the number of weekdays in the range; if it does, the calculator shows an error instead of a negative result.
- Half days, company-specific closures, and optional holidays are not modelled. For the plain gap between two dates, use our [Date Difference Calculator](/date/date-difference-calculator/).
