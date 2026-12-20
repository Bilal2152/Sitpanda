---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group"><label for="rngMin">Minimum</label><div class="input-row"><input type="number" id="rngMin" value="1" step="1"></div></div>
      <div class="form-group"><label for="rngMax">Maximum</label><div class="input-row"><input type="number" id="rngMax" value="100" step="1"></div></div>
      <div class="form-group"><label for="rngCount">How Many Numbers</label><div class="input-row"><input type="number" id="rngCount" value="5" step="1"></div></div>
      <div class="form-group"><label for="rngUnique">Unique Numbers Only</label><div class="input-row"><input type="checkbox" id="rngUnique" style="width:22px;height:22px;margin:10px 14px;"></div></div>
      <p class="data-source-note">Generated with your browser's cryptographic random source (crypto.getRandomValues) — never Math.random. Numbers are not put in the share link.</p>
    </div>
    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Your Random Numbers</div>
      <div class="result-primary-value" id="resRngNumbers">—</div>
      <div class="result-breakdown">
        <div class="breakdown-row"><span>Range</span><strong id="resRngRange">1 – 100</strong></div>
        <div class="breakdown-row"><span>Count</span><strong id="resRngCount">5</strong></div>
        <div class="breakdown-row"><span>Unique</span><strong id="resRngUnique">No</strong></div>
      </div>
      <div class="calc-actions">
        <button type="button" class="btn-copy" id="regenRng">🎲 Generate Again</button>
        <button type="button" class="btn-copy" id="copyRngResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetRngForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How does this random number generator work?"
    a: "It draws bytes from your browser's cryptographic random source, crypto.getRandomValues, and maps them into your range using rejection sampling. That removes modulo bias, so every number in the range is equally likely — unlike quick Math.random tricks, which are neither uniform at the edges nor unpredictable."
  - q: "Can I generate unique numbers without repeats?"
    a: "Yes. Tick Unique Numbers Only and every generated number will be different, which suits raffle draws, lottery picks and sampling. The count cannot exceed the size of the range — asking for 10 unique numbers between 1 and 5 shows an error instead of looping forever."
  - q: "Are the generated numbers included in the share link?"
    a: "No. The share link carries only your settings — minimum, maximum, count and the unique toggle — never the generated numbers themselves, exactly like our password generator. Anyone opening the link generates their own fresh numbers."
  - q: "What ranges and counts are supported?"
    a: "Minimum and maximum can be any whole numbers, including negatives, as long as the minimum does not exceed the maximum. You can generate up to 1,000 numbers at once. Very large ranges are handled with 32-bit cryptographic draws and rejection sampling."
---

## How to Use the Random Number Generator

1. **Set the Range:** Enter a minimum and maximum — 1 to 100 by default, but negatives and large ranges work too. Both ends are inclusive, so 1 and 100 can both appear.
2. **Choose a Count:** Generate from 1 to 1,000 numbers at once, and tick **Unique Numbers Only** when repeats must be impossible, such as drawing raffle winners or lottery lines.
3. **Generate Again:** Press the button for a fresh set. Copy the result with one click; the share link preserves your settings only, never the numbers drawn.

Fair randomness matters for classroom picks, giveaways, games, sampling and testing. A biased generator quietly favours some outcomes, which is why this tool uses the same cryptographic source and rejection sampling as our password generator.

## How the Randomness Works

<p class="formula-block">Draw a cryptographic random value, reject it if it falls in the biased remainder, then map it into [min, max]</p>

Your browser's `crypto.getRandomValues` supplies unpredictable bytes from the operating system. Naively taking a remainder would favour small values whenever the range does not divide the byte space evenly — modulo bias. Rejection sampling discards values in that uneven remainder and redraws, so every number in your range has exactly equal probability. `Math.random` is never used: it is predictable and unsuitable for draws anyone might contest.

### Worked Examples

- **A classroom pick:** Minimum **1**, maximum **30**, count **1** chooses one student from a class of thirty, each with probability exactly 1/30.
- **Lottery-style draw:** Minimum **1**, maximum **49**, count **6**, unique ticked, produces six different numbers — no duplicates, every combination equally likely.
- **A dice roll:** Minimum **1**, maximum **6**, count **2** simulates two dice; leave unique unticked, because real dice can both land on the same face.

## Assumptions & Limitations

- Minimum, maximum and count must be whole numbers, the minimum must not exceed the maximum, and the count is capped at 1,000 to keep the page responsive. With unique numbers, the count also cannot exceed the range size.
- Random means random: streaks, repeats (when unique is off) and clusters are expected behaviour, not faults. Past draws never influence future ones, so no number is ever "due".
- Generated numbers live only in the result box. They are never written into the share URL, stored, or sent anywhere — refreshing or sharing the link generates a brand-new set from the same settings.
