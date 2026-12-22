---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="dcMode">Calculation Type</label>
        <div class="input-row">
          <select id="dcMode">
            <option value="add" selected>Add or subtract days, weeks, months, years</option>
            <option value="between">Days between two dates</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="dcStart">Start Date</label>
        <div class="input-row">
          <input type="date" id="dcStart" value="2026-12-22">
        </div>
      </div>

      <div class="form-group">
        <label for="dcDirection">Add or Subtract (first mode)</label>
        <div class="input-row">
          <select id="dcDirection">
            <option value="add" selected>Add to the start date</option>
            <option value="subtract">Subtract from the start date</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="dcYears">Years</label>
        <div class="input-row">
          <input type="number" id="dcYears" value="0" min="0" max="500" step="1">
        </div>
      </div>

      <div class="form-group">
        <label for="dcMonths">Months</label>
        <div class="input-row">
          <input type="number" id="dcMonths" value="0" min="0" max="6000" step="1">
        </div>
      </div>

      <div class="form-group">
        <label for="dcWeeks">Weeks</label>
        <div class="input-row">
          <input type="number" id="dcWeeks" value="0" min="0" max="26000" step="1">
        </div>
      </div>

      <div class="form-group">
        <label for="dcDays">Days</label>
        <div class="input-row">
          <input type="number" id="dcDays" value="90" min="0" max="182500" step="1">
        </div>
      </div>

      <div class="form-group">
        <label for="dcEnd">End Date (days-between mode)</label>
        <div class="input-row">
          <input type="date" id="dcEnd" value="2027-03-22">
        </div>
      </div>

      <p class="data-source-note">Exact Gregorian calendar calculation, including leap years and month-end clamping (31 January + 1 month = 28 February in a non-leap year).</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label" id="resDcLabel">Date After Adding</div>
      <div class="result-primary-value" id="resDcPrimary">Monday, 22 March 2027</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Weekday / End Date</span>
          <strong id="resDcWeekday">Monday</strong>
        </div>
        <div class="breakdown-row">
          <span>Offset Applied</span>
          <strong id="resDcDetail">+ 90 days</strong>
        </div>
        <div class="breakdown-row">
          <span>Distance From Start</span>
          <strong id="resDcSpan">90 days after the start date</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyDcResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetDcForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "What date is 90 days after 22 December 2026?"
    a: "90 days after Tuesday, 22 December 2026 is Monday, 22 March 2027. December contributes 9 remaining days to 31 December, January adds 31 (40), February 2027 adds 28 (68), and 22 more days reach 22 March (90)."
  - q: "How many days are there between 22 December 2026 and 22 March 2027?"
    a: "There are 90 days between the two dates — 12 weeks and 6 days, or exactly 3 calendar months. Switch the Calculation Type to 'Days between two dates' and the calculator shows all three figures."
  - q: "What is 31 January plus one month?"
    a: "31 January 2026 plus one month is 28 February 2026. February 2026 has only 28 days, so the result clamps to the last day of the target month instead of spilling into March. The same rule gives 29 February 2024 plus one year = 28 February 2025."
  - q: "Does the calculator handle leap years and daylight saving time?"
    a: "Yes. It uses the real Gregorian calendar, so February has 29 days in leap years such as 2024 and 2028. All arithmetic is done on whole UTC calendar days, so daylight-saving changes and your time zone can never shift the answer by an hour or a day."
  - q: "In what order are years, months, weeks and days applied?"
    a: "Years and months are applied first as whole calendar months, with month-end clamping if the target month is shorter. Weeks and days are then applied as exact day counts (one week is always 7 days). This order is stated so combined offsets always give the same, predictable result."
---

## How to Use the Date Calculator

1. **Choose the Calculation Type:** Pick **Add or subtract** to find the date a given number of years, months, weeks or days before or after a start date, or **Days between two dates** to count the span between two dates.
2. **Enter the Start Date:** For example, the day a contract is signed, a course begins, or a payment is due.
3. **Add or Subtract an Offset:** In the first mode, choose Add or Subtract, then enter any combination of years, months, weeks and days — for instance, 90 days for a typical notice period, or 3 months for a quarterly deadline. Leave the units you do not need at 0.
4. **Or Enter an End Date:** In days-between mode, enter the second date to see the span in days, in weeks and days, and as a calendar years, months and days breakdown. If the end date is earlier than the start date, the result is shown as a negative number of days.
5. **Read the Result:** The headline shows the resulting date with its weekday, or the number of days between the dates. Results update as you type, and the Share button copies a link that restores your exact inputs.

This is useful for delivery estimates, visa and warranty expiry dates, subscription renewals, project deadlines, and working out what date falls exactly 30, 60 or 90 days from today.

<div class="formula-block">Result date = Start date ± (years × 12 + months) calendar months, then ± (weeks × 7 + days) exact days</div>

## How the Calculation Works

Years and months are calendar units, so they are applied first: the calculator moves the start date forward or backward by the total number of months, keeping the same day of the month where possible. When the target month is shorter — adding one month to 31 January, or one year to 29 February — the day **clamps** to the last day of the target month rather than overflowing into the month after. Weeks and days are exact counts, so they are applied afterwards as a fixed number of days. All of this is done with UTC date arithmetic on whole calendar days, which means leap years are handled by the real Gregorian calendar and daylight-saving changes can never add or remove an hour and shift the answer.

In days-between mode, both dates are converted to exact calendar day counts and subtracted, so a span crossing **29 February** is one day longer than the same span in a non-leap year. The weeks figure is the total divided by 7 with the remainder shown as extra days, and the years, months and days breakdown subtracts calendar units, borrowing the exact length of the preceding month when needed.

### Worked Examples

- **Default example:** **22 December 2026 + 90 days = Monday, 22 March 2027.** December has 9 days left after the 22nd, January adds 31 (40 in total), February 2027 adds 28 (68), and 22 more days land on 22 March (90). The same pair of dates in days-between mode gives **90 days — 12 weeks, 6 days, or exactly 3 calendar months**.
- **Month-end clamping:** **31 January 2026 + 1 month = 28 February 2026**, because February 2026 has 28 days and the result clamps to its last day instead of becoming 3 March.
- **Leap day plus one year:** **29 February 2024 + 1 year = 28 February 2025**, because 2025 is not a leap year and has no 29 February to land on.
- **Subtracting:** **22 March 2027 − 90 days = 22 December 2026**, exactly reversing the default example.

## Assumptions & Limitations

- Uses the standard **Gregorian calendar** and whole calendar days only; times of day are ignored, so results are dates, not moments.
- Month and year offsets clamp to the end of a shorter target month (31 January + 1 month = 28 or 29 February). Some contracts and legal rules instead roll over to the next month or count from a fixed anniversary — check the exact rule for court, visa, tenancy or contractual deadlines.
- Offsets must be whole numbers within the stated limits, and the resulting year must stay between 1 and 9999; otherwise the calculator shows an error and clears the results rather than showing a wrong date.
- This calculator counts every calendar day, including weekends. For business-day deadlines, use the [Working Days Calculator](/date/working-days-calculator/) instead.

## Sources

- [timeanddate.com](https://www.timeanddate.com/) — calendar, leap-year and date-arithmetic references.
- [ISO 8601 date and time format](https://www.iso.org/iso-8601-date-and-time-format.html) — the YYYY-MM-DD date format used by the date inputs and shareable links.
