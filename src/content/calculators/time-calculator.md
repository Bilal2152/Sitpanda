---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="timeMode">Mode</label>
        <div class="input-row">
          <select id="timeMode">
            <option value="duration" selected>Duration between two times</option>
            <option value="add">Add / subtract time</option>
          </select>
        </div>
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label for="timeStart">Start Time</label>
          <div class="input-row">
            <input type="time" id="timeStart" value="09:00">
          </div>
        </div>
        <div class="form-group">
          <label for="timeEnd">End Time (duration mode)</label>
          <div class="input-row">
            <input type="time" id="timeEnd" value="17:30">
          </div>
        </div>
      </div>
      <div class="form-group">
        <label for="timeNextDay">End Time Is</label>
        <div class="input-row">
          <select id="timeNextDay">
            <option value="no" selected>Same day</option>
            <option value="yes">Next day (overnight)</option>
          </select>
        </div>
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label for="timeOp">Operation (add mode)</label>
          <div class="input-row">
            <select id="timeOp">
              <option value="add" selected>Add</option>
              <option value="subtract">Subtract</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label for="timeAddHours">Hours</label>
          <div class="input-row">
            <input type="number" id="timeAddHours" value="2" min="0" step="any">
          </div>
        </div>
      </div>
      <div class="form-group">
        <label for="timeAddMinutes">Minutes</label>
        <div class="input-row">
          <input type="number" id="timeAddMinutes" value="30" min="0" step="any">
        </div>
      </div>
      <p class="data-source-note">Times use the 24-hour clock. For overnight shifts, set the end time to "next day" so 22:00 to 06:00 correctly gives 8 hours.</p>
    </div>
    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label" id="resTimeLabel">Duration</div>
      <div class="result-primary-value" id="resTimePrimary">8h 30m</div>
      <div class="result-breakdown">
        <div class="breakdown-row"><span>Total Minutes</span><strong id="resTimeMinutes">510 minutes</strong></div>
        <div class="breakdown-row"><span>Decimal Hours</span><strong id="resTimeDecimal">8.50 hours</strong></div>
        <div class="breakdown-row"><span>Day</span><strong id="resTimeNote">Same day</strong></div>
      </div>
      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyTimeResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetTimeForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How many hours is 9:00 to 17:30?"
    a: "From 09:00 to 17:30 is 8 hours 30 minutes — 510 minutes, or 8.50 decimal hours. That is a standard working day with a half-hour beyond the 8-hour mark."
  - q: "How do I calculate an overnight shift, like 22:00 to 06:00?"
    a: "Set the end time to 'next day'. The calculator adds 24 hours to the end time: 06:00 next day minus 22:00 is exactly 8 hours. Without that setting, an end before the start is treated as an error rather than silently guessing."
  - q: "How do I convert minutes to decimal hours for payroll?"
    a: "Divide minutes by 60. For example, 510 minutes ÷ 60 = 8.50 hours, and 45 minutes = 0.75 hours. Decimal hours are what timesheets and hourly pay calculations use — multiply by the hourly rate."
  - q: "What time is 2 hours 30 minutes after 09:00?"
    a: "11:30. Switch to add/subtract mode, keep the start at 09:00, and add 2 hours 30 minutes. Subtracting works the same way and correctly wraps into the previous day when needed."
---

## How to Use the Time Duration Calculator

1. **Duration mode:** enter a start and end time to get the gap between them in hours and minutes, total minutes, and decimal hours for timesheets. For overnight shifts, mark the end as **next day**.
2. **Add/subtract mode:** enter a start time and an amount of hours and minutes to find the resulting clock time — handy for deadlines, cooking times, travel arrivals and medication schedules.

## Time Formula

<p class="formula-block">Duration (minutes) = End Time − Start Time (+ 1,440 if next day)</p>

<p class="formula-block">Decimal Hours = Duration (minutes) ÷ 60</p>

All arithmetic is done in minutes since midnight, which avoids the classic base-60 mistakes — 1 hour 50 minutes plus 20 minutes is 2 hours 10 minutes, not 1 hour 70 minutes.

### Worked Examples

- **Working day:** 09:00 to 17:30 is **8h 30m** (510 minutes, 8.50 decimal hours). At $20/hour that is 8.50 × $20 = $170 before tax — the [Salary Calculator](/finance/salary-calculator/) takes it from there.
- **Overnight shift:** 22:00 to 06:00 next day is exactly **8h 00m**. Night-shift premiums usually apply to these hours, so the exact duration matters for pay.
- **Adding time:** A flight departing at 23:45 with a 3h 20m duration lands at **03:05** the next day, before any time-zone change. For date-level gaps, use the [Date Difference Calculator](/date/date-difference-calculator/), and for working patterns the [Working Days Calculator](/date/working-days-calculator/).

## Decimal Hours and Payroll

Employers who pay hourly almost always convert minutes to decimal hours, because payroll systems multiply hours by a rate. The conversion trips people up: 8 hours 30 minutes is 8.50 hours, not 8.30, and 8 hours 45 minutes is 8.75. Common fractions are worth memorising — 15 minutes is 0.25, 20 minutes is 0.33, 40 minutes is 0.67. If you work 37.5 hours a week, that is 37 hours 30 minutes, and overtime thresholds are usually defined in decimal hours too. For freelancers billing in 6-minute units, each unit is exactly 0.1 hours, which is why decimal-friendly tracking saves arguments on invoices. This calculator shows both forms side by side so you can copy whichever your timesheet needs.

## Assumptions & Limitations

- Times are wall-clock times in a single time zone. The calculator does not apply time-zone offsets or daylight-saving changes, so a duration spanning a clock change can differ by an hour in reality.
- Seconds are not included; round start and end times to the nearest minute.
- In duration mode an end time before the start is an error unless you select next day — this prevents silently wrong negative durations on timesheets.
