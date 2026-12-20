---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group"><label for="cdTarget">Target Date &amp; Time</label><div class="input-row"><input type="datetime-local" id="cdTarget" value="2027-01-01T00:00"></div></div>
      <p class="data-source-note">The countdown updates every second. Past dates show the time elapsed since the event.</p>
    </div>
    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Time Remaining</div>
      <div class="result-primary-value" id="resCdPrimary">—</div>
      <div class="result-breakdown">
        <div class="breakdown-row"><span>Status</span><strong id="resCdStatus">Remaining</strong></div>
        <div class="breakdown-row"><span>Hours / Minutes / Seconds</span><strong id="resCdHms">—</strong></div>
        <div class="breakdown-row"><span>Total Hours</span><strong id="resCdTotalHours">—</strong></div>
        <div class="breakdown-row"><span>Weeks &amp; Days</span><strong id="resCdWeeks">—</strong></div>
      </div>
      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyCdResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetCdForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How many days are left until 1 January 2027?"
    a: "Count from today to 1 January 2027: from 20 December 2026 that is 12 days. The calculator does this for any date and time, breaking the remainder into days, hours, minutes and seconds, and updating every second so the figure is always live."
  - q: "What happens if I pick a date in the past?"
    a: "The calculator switches to elapsed mode and shows how long ago the moment was — for example, a target one day in the past reads as 1 day ago with the status Elapsed. That makes it useful for anniversaries and 'days since' questions too."
  - q: "Does the countdown handle leap years and month lengths?"
    a: "Yes. It subtracts exact timestamps rather than assuming 30-day months, so February in a leap year, months with 31 days, and daylight-saving shifts in your local time are all accounted for automatically."
  - q: "Can I share a countdown link?"
    a: "Yes. The Share button copies a link containing your target date and time, so anyone opening it sees the same live countdown to the same moment, computed against their own clock."
---

## How to Use the Countdown Calculator

1. **Pick the Moment:** Choose the target date and time — an exam, wedding, holiday, product launch, or New Year. The default counts down to 1 January 2027.
2. **Watch It Tick:** The headline shows whole days remaining, with the hours, minutes and seconds remainder, total hours, and a weeks-and-days view below. Everything updates every second.
3. **Share the Link:** Copy a share link so friends, students or customers see the identical countdown to the identical moment.

A live countdown turns an abstract deadline into something concrete: "12 days left" motivates revision, packing, and preparation far better than a date circled on a calendar. Past dates flip into elapsed mode, answering "how long since" with the same precision.

## Countdown Formula

<p class="formula-block">Remaining = target timestamp − now &nbsp;·&nbsp; days = ⌊remaining ÷ 86,400,000 ms⌋</p>

The calculator subtracts the current time from your target as exact timestamps, then splits the difference into whole days plus an hours-minutes-seconds remainder. Because real timestamps are used, leap years, 31-day months and daylight-saving changes are handled correctly with no special cases. Total hours and weeks are derived from the same difference, so every figure agrees.

### Worked Examples

- **New Year 2027 (the default):** From **20 December 2026** to **1 January 2027** is **12 days** — the classic end-of-year countdown, ticking down second by second.
- **An exam in 45 days:** The weeks view shows **6 weeks, 3 days**, which is often the more useful planning unit: six full revision weeks plus a final long weekend.
- **A past anniversary:** A target **365 days** ago reads as elapsed time, letting you verify exactly how long it has been since a launch, a move, or a milestone.

## Assumptions & Limitations

- The countdown uses your device's clock and local time zone. If your clock is wrong, the countdown is wrong by the same amount; a shared link opened in another time zone counts to the same local wall-clock time you entered.
- Whole days are counted in 24-hour blocks from the current time, not calendar midnights. A target tomorrow at noon, viewed today at 6 pm, is 0 whole days and 18 hours away — check the hours row for same-week precision.
- An empty or invalid date shows an error and blanks the results. Very distant dates are supported, but the further ahead the target, the more the seconds display is decoration rather than information.
