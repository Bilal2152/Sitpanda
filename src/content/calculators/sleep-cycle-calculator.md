---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group"><label for="sleepMode">I Want To</label><div class="input-row"><select id="sleepMode"><option value="wake" selected>Wake up at…</option><option value="bed">Go to bed at…</option></select></div></div>
      <div class="form-group"><label for="sleepTime">Time</label><div class="input-row"><input type="time" id="sleepTime" value="07:00"></div></div>
      <p class="data-source-note">Based on 90-minute sleep cycles plus 15 minutes to fall asleep. An estimate — real cycles vary from person to person.</p>
    </div>
    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Best Time (5 Cycles, 7h 30m Sleep)</div>
      <div class="result-primary-value" id="resSleepPrimary">23:15</div>
      <div class="result-breakdown">
        <div class="breakdown-row"><span>6 Cycles (9h Sleep)</span><strong id="resSleep6">21:45</strong></div>
        <div class="breakdown-row"><span>4 Cycles (6h Sleep)</span><strong id="resSleep4">00:45</strong></div>
        <div class="breakdown-row"><span>Time to Fall Asleep Allowed</span><strong id="resSleepLatency">15 minutes</strong></div>
        <div class="breakdown-row"><span>Mode</span><strong id="resSleepMode">Wake up at 07:00</strong></div>
      </div>
      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copySleepResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetSleepForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "What time should I go to bed to wake up at 7:00?"
    a: "Counting back five 90-minute cycles (7 hours 30 minutes of sleep) plus 15 minutes to fall asleep gives 23:15 the night before. Six cycles means bed at 21:45, and four cycles means 00:45. Waking at the end of a cycle usually feels easier than waking mid-cycle."
  - q: "Why 90-minute sleep cycles?"
    a: "Sleep progresses through stages in cycles averaging about 90 minutes in adults. Waking during deep sleep causes grogginess, while waking near a cycle boundary, in lighter sleep, tends to feel more natural. Individual cycles range roughly from 70 to 120 minutes, so treat the times as estimates."
  - q: "How many sleep cycles do I need?"
    a: "Most adults do well with five or six cycles — 7.5 to 9 hours of actual sleep. Four cycles (6 hours) is a short night suitable only occasionally. Consistently needing an alarm and feeling unrefreshed suggests aiming for the earlier bedtime."
  - q: "Does the 15 minutes to fall asleep matter?"
    a: "Yes — the calculator adds it so the cycles start when you are actually asleep, not when you get into bed. If you typically fall asleep faster or slower, shift the suggested bedtime by the difference."
---

## How to Use the Sleep Cycle Calculator

1. **Choose Your Anchor:** Select whether you must **wake up at** a fixed time (the default, 07:00) or plan to **go to bed at** a fixed time, then enter that time.
2. **Read the Three Options:** The headline time gives five full sleep cycles — 7 hours 30 minutes of sleep — with six-cycle (9 hours) and four-cycle (6 hours) alternatives below. All include 15 minutes to fall asleep.
3. **Pick and Adjust:** Choose the option that fits your evening, and shift it a few minutes if you know you fall asleep unusually fast or slowly.

Waking mid-cycle, especially from deep sleep, is a common cause of morning grogginess even after a long night. Timing your alarm to a cycle boundary is a simple, free improvement many people notice within a few days.

## Sleep Cycle Formula

<p class="formula-block">Bedtime = wake time − (cycles × 90 minutes) − 15 minutes to fall asleep</p>

Adult sleep cycles average about 90 minutes, moving from light sleep through deep sleep and REM. The calculator counts whole cycles backwards from your wake time (or forwards from your bedtime) and adds a 15-minute allowance for falling asleep, so the cycles themselves are undisturbed.

### Worked Examples

- **Waking at 07:00 (the default):** Five cycles means lights-out at **23:15**; six cycles means **21:45** for a full 9 hours; four cycles means **00:45** for a short 6-hour night.
- **Going to bed at 23:00:** Allowing 15 minutes to fall asleep, five cycles end at **06:45**, six cycles at **08:15**, and four cycles at **05:15** — useful for setting an alarm that matches your bedtime.
- **An early start:** Waking at **05:30** with five cycles means bed at **21:45**; many people find protecting that bedtime easier than relying on coffee the next morning.

## Assumptions & Limitations

- This is an estimate, not medical advice. Real sleep cycles vary between roughly 70 and 120 minutes and change across the night, with age, and with health, medication, alcohol and caffeine. Persistent sleep problems deserve a clinician, not a calculator.
- The 15-minute fall-asleep allowance is an average. If you regularly take 30 minutes or more to drift off, move the suggested bedtime earlier by the difference; the cycle maths then stays correct.
- Total sleep still matters more than cycle timing: five or six cycles suits most adults, and regularly sleeping four cycles (6 hours) accumulates sleep debt no alarm timing can fix.
