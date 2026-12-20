---
ui: |
  <div class="calc-split"><div class="calc-inputs"><div class="form-group"><label for="hrAge">Age</label><div class="input-row"><input type="number" id="hrAge" value="40" step="any"><span class="input-suffix">years</span></div></div><div class="form-group"><label for="hrResting">Resting Heart Rate (optional, 0 = skip)</label><div class="input-row"><input type="number" id="hrResting" value="60" step="any"><span class="input-suffix">bpm</span></div></div><div class="form-group"><label for="hrMethod">Max Heart Rate Formula</label><div class="input-row"><select id="hrMethod"><option value="tanaka" selected>Tanaka (208 − 0.7 × age)</option><option value="classic">Classic (220 − age)</option></select></div></div><p class="data-source-note">Maximum heart rate formulas are population estimates — your true maximum can differ by 10+ bpm. Zones are training guidance, not medical advice.</p></div><div class="result-panel" aria-live="polite"><div class="result-primary-label">Estimated Max Heart Rate</div><div class="result-primary-value" id="resHrMax">180 bpm</div><div class="result-breakdown"><div class="breakdown-row"><span>Zone 1 · 50–60% (recovery)</span><strong id="resHrZ1">120–132 bpm</strong></div><div class="breakdown-row"><span>Zone 2 · 60–70% (fat burn / base)</span><strong id="resHrZ2">132–144 bpm</strong></div><div class="breakdown-row"><span>Zone 3 · 70–80% (aerobic)</span><strong id="resHrZ3">144–156 bpm</strong></div><div class="breakdown-row"><span>Zone 4 · 80–90% (threshold)</span><strong id="resHrZ4">156–168 bpm</strong></div><div class="breakdown-row"><span>Zone 5 · 90–100% (peak)</span><strong id="resHrZ5">168–180 bpm</strong></div></div><div class="calc-actions"><button type="button" class="btn-copy" id="copyHrResult">📋 Copy Result</button><button type="button" class="btn-reset" id="resetHrForm">↺ Reset</button></div></div></div>
faqs:
  - q: "What are the heart rate zones for a 40-year-old with resting heart rate 60?"
    a: "Tanaka estimates max heart rate at 208 \u2212 0.7 \u00d7 40 = 180 bpm. With a resting rate of 60, heart-rate reserve is 120, so Karvonen zones are: Zone 1 (50\u201360%) 120\u2013132, Zone 2 132\u2013144, Zone 3 144\u2013156, Zone 4 156\u2013168 and Zone 5 (90\u2013100%) 168\u2013180 bpm."
  - q: "Tanaka or 220 minus age \u2014 which max heart rate formula is better?"
    a: "Tanaka (208 \u2212 0.7 \u00d7 age), derived from a large meta-analysis, fits adults over 40 better; 220 \u2212 age tends to overestimate maximum for younger people and underestimate it for older people. Both are estimates with wide individual variation \u2014 a supervised maximal test is the only exact measure."
  - q: "Why does resting heart rate change the zones?"
    a: "The Karvonen method works from heart-rate reserve (max \u2212 resting), so fitter people with lower resting rates get zones anchored to their actual range. Enter 0 to skip resting heart rate and the zones become simple percentages of maximum instead."
  - q: "Which zone should most training be in?"
    a: "For general fitness and endurance, most volume is usually Zone 2 (conversational pace), with small amounts of Zone 4\u20135 interval work. Beginners, and anyone with a heart condition or on rate-limiting medication, should get medical clearance before high-intensity training."
---

## How to Use the Heart Rate Zones Calculator

1. Enter your **age** and, if you know it, your **resting heart rate** (measure on waking; enter 0 to skip).
2. Choose the **Tanaka** formula (recommended for most adults) or the classic 220 − age.
3. Read your **estimated maximum heart rate** and the five training zones in beats per minute.

## Formulas Used

<p class="formula-block">Tanaka Max HR = 208 − 0.7 × Age; Zone HR = Resting + % × (Max − Resting)</p>

The second formula is the **Karvonen method**: zones are percentages of heart-rate reserve (maximum minus resting), added back to resting rate. It personalises zones to fitness — two 40-year-olds with resting rates of 50 and 75 get different zone boundaries despite the same estimated maximum. Without a resting rate, zones fall back to straight percentages of maximum.

### Worked Example

At **40** with a resting rate of **60 bpm**, Tanaka gives a maximum of 208 − 28 = **180 bpm** and a reserve of 120. Zone 2 (60–70%) is therefore 60 + 0.6 × 120 to 60 + 0.7 × 120 = **132–144 bpm** — the conversational "base building" range where most endurance training happens. Zone 5 (90–100%) is **168–180 bpm**, sustainable only in short intervals. If your watch shows you drifting above Zone 2 on an easy run, slowing down is the correct response, not a failure.

## Training With Zones

Zones turn vague effort ("run easy", "run hard") into numbers you can hold. A common pattern is roughly 80% of weekly time in Zones 1–2 and 20% in Zones 4–5, which builds aerobic capacity without accumulating fatigue. Heat, dehydration, caffeine, illness and poor sleep all raise heart rate at the same pace, so treat zone boundaries as guides and cross-check with how the effort feels — if Zone 2 pace feels hard, it is not Zone 2 today. Chest straps read more accurately than wrist sensors during intervals.

## Assumptions & Limitations

- Maximum heart rate formulas are population estimates; individual values vary by 10+ bpm.
- Beta blockers and other medication lower heart rate and invalidate these zones.
- This is general fitness information, not medical advice; get clearance before maximal efforts, especially with any heart condition. Pair with the [Calorie Calculator](/health/calorie-calculator/) and [Water Intake Calculator](/health/water-intake-calculator/).

## Sources

The formulas, thresholds and methods above follow these references:

- [American Heart Association (AHA)](https://www.heart.org/) — target heart-rate zones and exercise intensity guidance.
- [Centers for Disease Control and Prevention (CDC)](https://www.cdc.gov/) — physical-activity intensity and heart-rate guidance.

