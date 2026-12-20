---
ui: |
  <div class="calc-split"><div class="calc-inputs"><div class="form-group"><label for="tzDateTime">Date & time</label><div class="input-row"><input type="datetime-local" id="tzDateTime" value="2026-12-20T12:00"></div></div><div class="form-group"><label for="tzFrom">From time zone</label><div class="input-row"><select id="tzFrom"><option value="UTC">UTC</option><option value="Asia/Karachi" selected>Karachi (PKT)</option><option value="Asia/Dubai">Dubai (GST)</option><option value="Asia/Kolkata">India (IST)</option><option value="Europe/London">London</option><option value="Europe/Paris">Paris / Berlin</option><option value="America/New_York">New York</option><option value="America/Chicago">Chicago</option><option value="America/Denver">Denver</option><option value="America/Los_Angeles">Los Angeles</option><option value="Asia/Singapore">Singapore</option><option value="Asia/Tokyo">Tokyo</option><option value="Australia/Sydney">Sydney</option><option value="Pacific/Auckland">Auckland</option></select></div></div><div class="form-group"><label for="tzTo">To time zone</label><div class="input-row"><select id="tzTo"><option value="UTC" selected>UTC</option><option value="Asia/Karachi">Karachi (PKT)</option><option value="Asia/Dubai">Dubai (GST)</option><option value="Asia/Kolkata">India (IST)</option><option value="Europe/London">London</option><option value="Europe/Paris">Paris / Berlin</option><option value="America/New_York">New York</option><option value="America/Chicago">Chicago</option><option value="America/Denver">Denver</option><option value="America/Los_Angeles">Los Angeles</option><option value="Asia/Singapore">Singapore</option><option value="Asia/Tokyo">Tokyo</option><option value="Australia/Sydney">Sydney</option><option value="Pacific/Auckland">Auckland</option></select></div></div><p class="data-source-note">Uses your browser’s IANA time-zone database, so daylight-saving changes are handled for the exact date entered.</p></div><div class="result-panel" aria-live="polite"><div class="result-primary-label">Converted Time</div><div class="result-primary-value" id="resTzTime">07:00</div><div class="result-breakdown"><div class="breakdown-row"><span>Date there</span><strong id="resTzDate">20 December 2026</strong></div><div class="breakdown-row"><span>From</span><strong id="resTzFrom">Asia/Karachi</strong></div><div class="breakdown-row"><span>To</span><strong id="resTzTo">UTC</strong></div><div class="breakdown-row"><span>UTC instant</span><strong id="resTzUtc">2026-12-20 07:00 UTC</strong></div></div><p class="data-source-note" id="tzDstNote" hidden></p><div class="calc-actions"><button type="button" class="btn-copy" id="copyTzResult">📋 Copy Result</button><button type="button" class="btn-reset" id="resetTzForm">↺ Reset</button></div></div></div>
faqs:
  - q: "What is 12:00 Karachi time in UTC?"
    a: "07:00 UTC on the same day. Karachi (Asia/Karachi) stays on UTC+5 all year, so subtract five hours."
  - q: "Does the converter handle daylight saving?"
    a: "Yes. It uses the browser's IANA time-zone database for the exact date entered, so London, New York, Sydney and other zones use the offset in force that day."
  - q: "Why can the converted date differ?"
    a: "Zones east of the starting city are ahead and zones far west can still be on the previous day. The result always shows the date in the target zone."
  - q: "What is the UTC instant row for?"
    a: "It is the single unambiguous moment both wall times describe. Quoting UTC in meeting invites avoids daylight-saving and ambiguous-hour mistakes."
---

## How to Use the Time Zone Converter

1. Enter the **date and time** as it reads on the clock in the starting city.
2. Choose the **from** and **to** time zones.
3. Read the converted time, the date there (it may be a day ahead or behind), and the underlying UTC instant.

## How It Works

<p class="formula-block">Local wall time → UTC instant (via the zone's offset on that date) → target zone wall time</p>

Offsets are not fixed: London is UTC+0 in winter and UTC+1 in summer, New York moves between UTC−5 and UTC−4, and Sydney's daylight saving runs in the opposite season. This converter therefore asks the browser's built-in IANA time-zone database (the same data your operating system uses) for each zone's offset **on the exact date entered**, converts through UTC, and formats the result in the target zone. No offset table is hard-coded, so historical and future rule changes are handled as far as your browser knows them.

### Worked Example

**12:00 on 20 December 2026 in Karachi** (Asia/Karachi, UTC+5 year-round) is **07:00 UTC** the same day, 02:00 in New York (EST, UTC−5 in December) and 16:00 in Dubai (UTC+4). The same noon in July would still be 07:00 UTC from Karachi, but New York would read 03:00 because of daylight saving — which is why the date matters, not just the hour. For a meeting across the date line, converting Auckland to Los Angeles can land on the previous calendar day; the date line in the result makes that explicit.

## Assumptions & Limitations

- A wall time inside a spring-forward gap (for example 02:30 on the night clocks jump) does not exist. When you enter one, a note under the result says so and the UTC instant shown is the resolved moment — double-check it is the one you meant.
- Ambiguous autumn times occur twice; a note under the result flags them and the first occurrence is shown — state UTC in invitations to be safe.
- Zone rules can change by government decision; keep your browser updated. Related: [Time Duration Calculator](/date/time-calculator/), [Working Days Calculator](/date/working-days-calculator/), [Date Difference Calculator](/date/date-difference-calculator/).

## Planning Meetings Across Zones

For recurring meetings, pick the zone that observes daylight saving as the anchor and warn participants that the other side's local time will shift twice a year — a weekly Karachi–New York call at 12:00 Karachi is 02:00 in New York in winter but 03:00 in summer. Sending invitations with the UTC instant included removes ambiguity entirely. When converting for travel, remember arrival times on tickets are always local to the destination, and a westbound long-haul flight can land at an earlier clock time than it departed.

## Sources

The formulas, thresholds and methods above follow these references:

- [IANA Time Zone Database](https://www.iana.org/time-zones) — the zone rules and offsets used via the browser Intl API.
