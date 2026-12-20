---
ui: |
  <div class="calc-split"><div class="calc-inputs"><div class="form-group"><label for="ohmV">Voltage (V)</label><div class="input-row"><input type="number" id="ohmV" value="12" step="any" placeholder="leave blank if unknown"><span class="input-suffix">volts</span></div></div><div class="form-group"><label for="ohmI">Current (I)</label><div class="input-row"><input type="number" id="ohmI" value="2" step="any" placeholder="leave blank if unknown"><span class="input-suffix">amps</span></div></div><div class="form-group"><label for="ohmR">Resistance (R)</label><div class="input-row"><input type="number" id="ohmR" value="" step="any" placeholder="leave blank if unknown"><span class="input-suffix">ohms Ω</span></div></div><div class="form-group"><label for="ohmP">Power (P)</label><div class="input-row"><input type="number" id="ohmP" value="" step="any" placeholder="leave blank if unknown"><span class="input-suffix">watts</span></div></div><p class="data-source-note">Fill in exactly two values and leave the other two blank — the calculator solves for the rest.</p></div><div class="result-panel" aria-live="polite"><div class="result-primary-label">Resistance</div><div class="result-primary-value" id="resOhmPrimary">6 Ω</div><div class="result-breakdown"><div class="breakdown-row"><span>Voltage</span><strong id="resOhmV">12 V</strong></div><div class="breakdown-row"><span>Current</span><strong id="resOhmI">2 A</strong></div><div class="breakdown-row"><span>Resistance</span><strong id="resOhmR">6 Ω</strong></div><div class="breakdown-row"><span>Power</span><strong id="resOhmP">24 W</strong></div></div><div class="calc-actions"><button type="button" class="btn-copy" id="copyOhmResult">📋 Copy Result</button><button type="button" class="btn-reset" id="resetOhmForm">↺ Reset</button></div></div></div>
faqs:
  - q: "What resistance draws 2 amps from 12 volts?"
    a: "R = V / I = 12 / 2 = 6 ohms, and the power dissipated is P = V × I = 24 watts."
  - q: "How do I find current from power and resistance?"
    a: "I = sqrt(P / R). For 24 W across 6 ohms that is sqrt(4) = 2 amps, and voltage is sqrt(P × R) = 12 volts."
  - q: "Why must I enter exactly two values?"
    a: "Two knowns determine the other two uniquely. With one value the circuit is under-determined, and with three or four the entries can contradict each other."
  - q: "Does Ohm's law work for AC?"
    a: "For purely resistive loads, yes, using RMS voltage and current. Motors and other reactive loads also need impedance and power factor, which this calculator does not model."
---

## How to Use the Ohm's Law Calculator

Enter **exactly two** of voltage, current, resistance and power, and leave the other two blank. The calculator solves for the remaining pair and shows all four values. Entering one, three or four values shows an error instead of guessing which to trust.

## Formulas Used

<p class="formula-block">V = I × R;  P = V × I = I² × R = V² ÷ R</p>

Any two quantities determine the other two. From voltage and current, resistance is V ÷ I and power is V × I. From resistance and power, current is √(P ÷ R) and voltage is √(P × R). The calculator applies whichever pair you provide, with all values required to be positive — zero or negative entries error rather than producing infinite or imaginary results.

### Worked Example

A **12 V** supply driving **2 A** implies resistance R = 12 ÷ 2 = **6 Ω** and power P = 12 × 2 = **24 W**. Working backwards, a 6 Ω heater dissipating 24 W draws √(24 ÷ 6) = 2 A at √(24 × 6) = 12 V — the same circuit. For a 230 V mains heater rated 2,000 W, current is 2000 ÷ 230 ≈ 8.7 A and hot resistance is 230² ÷ 2000 ≈ 26.5 Ω, which is why such heaters need a suitably rated circuit.

## Assumptions & Limitations

- Ohm's law in this form applies to DC circuits and resistive AC loads; motors, capacitors and inductors need impedance and power factor.
- Resistance changes with temperature — a cold lamp filament can measure a tenth of its hot resistance.
- Mains electricity is dangerous. These calculations do not replace qualified electrical work or local wiring codes. Related: [Solar Savings Calculator](/everyday/solar-savings-calculator/), [Scientific Calculator](/math/scientific-calculator/), [Unit Converter](/everyday/unit-converter/).

## Choosing Wire and Fuses

Current, not voltage, heats wires: the power lost in a cable is I² × R, so doubling current quadruples heating. That is why high-power loads at low voltage — a 1,200 W inverter on a 12 V battery draws about 100 A — need very thick cables and close fusing, while the same power at 230 V draws only about 5.2 A. A fuse should be rated above normal operating current but below the cable's safe capacity, and it protects the wiring, not the appliance. When in doubt, size up the cable and consult local codes.

## Sources

The formulas, thresholds and methods above follow these references:

- [National Institute of Standards and Technology (NIST)](https://www.nist.gov/) — SI electrical units: volt, ampere, ohm and watt.
