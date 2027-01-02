---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="ageDob">Date of Birth</label>
        <div class="input-row">
          <input type="date" id="ageDob" value="1995-12-15">
        </div>
      </div>

      <div class="form-group">
        <label for="ageTargetDate">Calculate Age on Date (Default: Today)</label>
        <div class="input-row">
          <input type="date" id="ageTargetDate">
        </div>
      </div>

      <p class="data-source-note">Exact calendar-aware Gregorian calculation accounting for leap years and varying month lengths.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Exact Chronological Age</div>
      <div class="result-primary-value" id="resAgePrimary">30 Years, 11 Months, 17 Days</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Total Months</span>
          <strong id="resAgeMonths">371 Months, 17 Days</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Weeks</span>
          <strong id="resAgeWeeks">1,615 Weeks, 5 Days</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Days Lived</span>
          <strong id="resAgeDays">11,310 Days</strong>
        </div>
        <div class="breakdown-row">
          <span>Next Birthday Countdown</span>
          <strong id="resAgeNextBday">13 Days</strong>
        </div>
        <div class="breakdown-row">
          <span>Day of Week Born</span>
          <strong id="resAgeBornDay">Friday</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyAgeResult">Copy Result</button>
        <button type="button" class="btn-reset" id="resetAgeForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How is exact chronological age in years, months, and days calculated?"
    a: "Exact age compares your birth year, month, and day against the target date using real Gregorian calendar month lengths (28, 29 in leap years, 30, or 31 days) rather than dividing total days by 365."
  - q: "How do I check my exact age on a specific cutoff date for job applications?"
    a: "Enter your Date of Birth in the first field and set the 'Calculate Age on Date' field to the application closing date or official age cutoff date specified in the advertisement."
  - q: "How does a February 29 leap-year birthday work in non-leap years?"
    a: "In standard calendar calculations, someone born on February 29 completes a full year after February 28 passes in common years, celebrating on February 28 or March 1 depending on local legal convention."
---

## How to Use the Exact Age Calculator

1. **Enter Date of Birth:** Select your birth day, month, and year.
2. **Choose Target Date:** By default, the calculator uses **today's date**. You can change this to any past or future date (such as a government exam cutoff date, passport/ID renewal date, or retirement date).
3. **Read Complete Age Breakdown:** View your exact age in **Years, Months, Days**, as well as total weeks, total days, and days remaining until your next birthday.

## Why Calendar-Aware Age Matters

Many simple tools divide total days by `365.25`, which can be off by **1 to 3 days** around leap years and 31-day months. For official applications—such as **FPSC, PPSC, SPSC, KPPSC, university admissions, and visa forms**—exact calendar subtraction is required:

1. **Subtract Days:** If the target day is smaller than the birth day, borrow the exact number of days in the preceding calendar month (`28`, `29`, `30`, or `31`).
2. **Subtract Months:** If the adjusted target month is smaller than the birth month, borrow `12` months from the year count.
3. **Subtract Years:** Subtract the birth year from the adjusted target year.

### Worked Example

Suppose someone was born on **December 15, 1995**, and checks their age on **December 2, 2026**:

1. **Completed Years:** From Dec 15, 1995 to Dec 15, 2025 is **30 years**.
2. **Completed Months:** From Dec 15, 2025 to Nov 15, 2026 is **11 months**.
3. **Remaining Days:** From Nov 15, 2026 to Dec 2, 2026 is **17 days** (since November has 30 days: 30 - 15 + 2 = 17).
4. **Exact Age:** **30 Years, 11 Months, 17 Days** (with **13 days** left until turning 31).

<div class="formula-block">Exact Age = calendar subtraction of Date of Birth from Target Date (borrow days from the preceding month, then 12 months, then years)</div>

## Leap-day birthdays: the date is a convention, the days are exact

If you were born on 29 February 2000, how old are you on 28 February 2027? In completed years, most people would say 26, turning 27 around 1 March, because 2027 has no 29 February. Legal and administrative systems differ: some treat 28 February as the birthday in non-leap years, others 1 March, and the answer can matter for eligibility cut-offs. The exact day count has no such ambiguity: from 29 February 2000 to 28 February 2027 is **9,861 days**, and to 1 March 2027 is 9,862 days.

That is why this calculator reports years, months and days from the calendar rather than dividing by 365.25 and hoping. For a form with a strict age rule, use the convention the issuing authority states; for everything else, the day count is the honest figure, and the birthday celebration is yours to schedule.

## Assumptions & Limitations

- Uses the standard **Gregorian calendar** (local timezone midnight) to prevent daylight-saving or UTC time-zone day shifts.
- Target date must be on or after the Date of Birth; if an earlier date is entered, the calculator prompts you to select a valid target date.

