---
ui: |
  <div class="calc-split"><div class="calc-inputs"><div class="form-group"><label for="rpDistance">Distance</label><div class="input-row"><input type="number" id="rpDistance" value="10" step="any"><span class="input-suffix">km</span></div></div><div class="form-group"><label for="rpHours">Time — hours</label><div class="input-row"><input type="number" id="rpHours" value="0" step="any"><span class="input-suffix">h</span></div></div><div class="form-group"><label for="rpMinutes">Time — minutes</label><div class="input-row"><input type="number" id="rpMinutes" value="50" step="any"><span class="input-suffix">min</span></div></div><div class="form-group"><label for="rpSeconds">Time — seconds</label><div class="input-row"><input type="number" id="rpSeconds" value="0" step="any"><span class="input-suffix">sec</span></div></div><p class="data-source-note">Predictions assume you hold the same pace — real race times slow down over longer distances.</p></div><div class="result-panel" aria-live="polite"><div class="result-primary-label">Pace per Kilometre</div><div class="result-primary-value" id="resRpPaceKm">5:00 /km</div><div class="result-breakdown"><div class="breakdown-row"><span>Pace per mile</span><strong id="resRpPaceMile">8:03 /mile</strong></div><div class="breakdown-row"><span>Average speed</span><strong id="resRpSpeed">12.0 km/h</strong></div><div class="breakdown-row"><span>5K at this pace</span><strong id="resRp5k">25:00</strong></div><div class="breakdown-row"><span>Half marathon at this pace</span><strong id="resRpHalf">1:45:29</strong></div><div class="breakdown-row"><span>Marathon at this pace</span><strong id="resRpMarathon">3:30:59</strong></div></div><div class="calc-actions"><button type="button" class="btn-copy" id="copyRpResult">📋 Copy Result</button><button type="button" class="btn-reset" id="resetRpForm">↺ Reset</button></div></div></div>
faqs:
  - q: "What pace is 10 km in 50 minutes?"
    a: "Exactly 5:00 per kilometre (3,000 seconds divided by 10 km), which is about 8:03 per mile and 12.0 km/h average speed."
  - q: "What marathon time does 5:00/km predict?"
    a: "Holding 5:00/km for 42.195 km gives 3:30:59. Real marathon pace is usually slower than 10K pace, so treat this as an upper bound rather than a forecast."
  - q: "How do I convert pace per km to pace per mile?"
    a: "Multiply seconds per kilometre by 1.609344. For example 300 seconds/km becomes about 483 seconds, or 8:03 per mile."
  - q: "Why is my watch pace faster than the race clock?"
    a: "GPS tracks usually measure slightly long on twisty or built-up routes, so the watch thinks you covered more distance. Official times use the measured course distance."
---

## How to Use the Running Pace Calculator

1. Enter the **distance** in kilometres (a marathon is 42.195 km, a half marathon 21.0975 km).
2. Enter your **finish or target time** as hours, minutes and seconds.
3. Read your **pace per kilometre and per mile**, average speed, and what that pace predicts for 5K, half marathon and marathon.

## Formula Used

<p class="formula-block">Pace = total seconds ÷ distance;  Speed = distance ÷ time in hours</p>

Pace per mile multiplies pace per kilometre by 1.609344 (the exact number of kilometres in a mile). Predicted times multiply pace by the race distance, so they answer "what if I held exactly this pace?" — useful for setting a watch target, optimistic as a race forecast.

### Worked Example

Running **10 km in 50:00** is 3,000 seconds ÷ 10 = 300 seconds per kilometre, a **5:00/km** pace. Per mile that is 300 × 1.609344 = 483 seconds, about **8:03/mile**, and the speed is **12.0 km/h**. Holding 5:00/km gives a 25:00 5K, a 1:45:29 half marathon and a 3:30:59 marathon. In practice most runners run a marathon 10–20 seconds per kilometre slower than their 10K pace, so treat the marathon figure as a ceiling, not a promise. A common rule of thumb (Riegel's formula) predicts marathon time from a 10K by raising the distance ratio to the power 1.06, which would put a 50:00 10K runner near 3:50 for the marathon.

## Training With Pace

Easy runs should feel conversational — often 60–90 seconds per kilometre slower than 10K race pace — while tempo runs sit near the pace you could hold for about an hour. Pair pace with heart rate: if the same pace costs more beats than usual, heat, fatigue or illness is likely, and easing off is the right call. See the [Heart Rate Zones Calculator](/health/heart-rate-zones-calculator/) for zone boundaries, the [Calorie Calculator](/health/calorie-calculator/) for fuelling, and the [Unit Converter](/everyday/unit-converter/) for other distance units.

## Assumptions & Limitations

- Even pacing is assumed; hills, wind, heat and crowding all change real splits.
- GPS watches over-measure twisty routes, which flatters pace — measured race courses are the reference.
- This is general fitness information, not coaching or medical advice.

## Splits and Pacing Strategy

Even splits are the simplest pacing strategy: run each kilometre at the same pace the calculator shows. Many runners do slightly better with a small negative split — first half a few seconds per kilometre slower than target, second half faster — because starting too fast is the most common pacing error. For a 50:00 10K target, that means opening near 5:05/km and closing near 4:55/km rather than banking time early. Check splits at kilometre markers rather than constantly watching the watch, and expect pace to drift on hills: effort, not pace, should stay constant uphill.

## Sources

The formulas, thresholds and methods above follow these references:

- [World Athletics](https://worldathletics.org/) — standard race distances (marathon 42.195 km).
- [American College of Sports Medicine (ACSM)](https://www.acsm.org/) — exercise intensity and pace guidance.
