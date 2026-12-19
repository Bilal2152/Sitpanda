---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="ddStart">Start Date</label>
        <div class="input-row">
          <input type="date" id="ddStart" value="2026-01-01">
        </div>
      </div>

      <div class="form-group">
        <label for="ddEnd">End Date</label>
        <div class="input-row">
          <input type="date" id="ddEnd" value="2026-12-20">
        </div>
      </div>

      <div class="form-group">
        <label for="ddInclusive">Include Both Endpoints?</label>
        <div class="input-row">
          <select id="ddInclusive">
            <option value="no" selected>No — count the days between</option>
            <option value="yes">Yes — count both the start and end dates</option>
          </select>
        </div>
      </div>

      <p class="data-source-note">Exact Gregorian calendar calculation, including leap years and varying month lengths.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Days Between Dates</div>
      <div class="result-primary-value" id="resDdDays">353 days</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>In Weeks</span>
          <strong id="resDdWeeks">50 weeks, 3 days</strong>
        </div>
        <div class="breakdown-row">
          <span>Calendar Breakdown</span>
          <strong id="resDdBreakdown">0 years, 11 months, 19 days</strong>
        </div>
        <div class="breakdown-row">
          <span>Counting Both Endpoints</span>
          <strong id="resDdInclusive">354 days if counting both endpoints</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyDdResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetDdForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How many days are there between January 1, 2026 and December 20, 2026?"
    a: "There are 353 days between the two dates. December 20 is day 354 of the non-leap year 2026, and subtracting January 1 (day 1) gives 354 − 1 = 353 days. Counting both endpoints gives 354 days."
  - q: "What does including both endpoints mean?"
    a: "The standard difference counts how many midnights you cross going from the start date to the end date, so the same date twice gives 0 days. Including both endpoints adds 1, so the same date twice gives 1 day. Use the inclusive count for things like hotel nights versus days of a trip, leave days, or event durations that cover both the first and last day."
  - q: "How does the calculator handle leap years?"
    a: "It uses the real Gregorian calendar, so February has 29 days in leap years such as 2024 and 2028 and 28 days in other years. For example, December 20, 2025 to December 20, 2026 is 365 days, while a span crossing February 29 is one day longer."
  - q: "Why is the years, months, and days breakdown different from simply dividing by 365?"
    a: "Months have 28 to 31 days, so the breakdown subtracts calendar years and months first and then counts the remaining days, borrowing the exact length of the preceding month when needed. Dividing total days by 365 or 30 would only give an approximation."
---

## How to Use the Date Difference Calculator

1. **Enter the Start Date:** Pick the first date, such as the day a contract begins, a course starts, or a trip departs.
2. **Enter the End Date:** Pick the second date, such as a deadline, an expiry date, or the day you return. The end date must be on or after the start date.
3. **Choose Whether to Include Both Endpoints:** Leave this on **No** for the standard difference — how many days you must wait, or how many nights fall between the dates. Choose **Yes** when both the first and last day should be counted, such as total days of an event, a leave period covering both dates, or a rental charged per calendar day touched.
4. **Read the Breakdown:** The headline shows the total in **days**, with the same span also expressed in **weeks and days** and as a calendar **years, months, and days** breakdown.

This is useful for counting days until an exam, visa validity, notice periods, and project timelines. Results update as you type, so you can quickly find which deadline gives you exactly 90 days.

<div class="formula-block">Days between = End date − Start date (add 1 if counting both endpoints)</div>

## How the Calculation Works

Both dates are converted to exact calendar day counts using UTC date arithmetic, so daylight-saving changes and your local time zone can never add or remove an hour and shift the answer. Subtracting the two day counts gives the total days, which automatically accounts for leap years: a span crossing **February 29** is one day longer than the same span in a non-leap year. Weeks are the total divided by 7, with the remainder shown as extra days. The years, months, and days breakdown subtracts calendar units instead: if the end day is smaller than the start day, it borrows the exact number of days in the preceding month (28, 29, 30, or 31); if the end month is then smaller than the start month, it borrows 12 months from the year count. When you include both endpoints, one day is added to the total and the weeks and breakdown are adjusted to match, so every figure stays consistent.

### Worked Examples

- **Default example:** From **January 1, 2026** to **December 20, 2026** is **353 days** — 2026 is not a leap year, December 20 is its 354th day, and 354 − 1 = 353. That is **50 weeks, 3 days**, or **0 years, 11 months, 19 days**. Counting both endpoints gives **354 days**.
- **Exactly one year:** From **December 20, 2025** to **December 20, 2026** is **365 days**, a breakdown of **1 year, 0 months, 0 days**, because the span contains no February 29.
- **Same day:** Entering the same date twice gives **0 days** between, or **1 day** if you include both endpoints — the difference between "nights stayed" and "days of the trip".

## Assumptions & Limitations

- Uses the standard **Gregorian calendar** and whole calendar days only; times of day are ignored, so two dates are compared date-to-date, not hour-to-hour.
- The end date must be on or after the start date. If it is earlier, the calculator shows an error and clears the results rather than showing a negative span — swap the dates to measure the gap.
- Legal and official deadlines sometimes count days differently (for example, excluding the first day, or skipping weekends and public holidays). This calculator counts every calendar day, so check the exact counting rule for court, visa, or contractual deadlines.
