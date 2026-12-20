---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="unitCategory">Category</label>
        <div class="input-row">
          <select id="unitCategory">
            <option value="length" selected>Length</option>
            <option value="weight">Weight</option>
            <option value="temperature">Temperature</option>
            <option value="area">Area</option>
            <option value="volume">Volume</option>
            <option value="speed">Speed</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="unitValue">Value to Convert</label>
        <div class="input-row">
          <input type="number" id="unitValue" value="100" step="any">
        </div>
      </div>

      <div class="form-group">
        <label for="unitFrom">From</label>
        <div class="input-row">
          <select id="unitFrom">
            <option value="mm">Millimetres (mm)</option>
            <option value="cm">Centimetres (cm)</option>
            <option value="m">Metres (m)</option>
            <option value="km" selected>Kilometres (km)</option>
            <option value="inch">Inches (inch)</option>
            <option value="foot">Feet (foot)</option>
            <option value="yard">Yards (yard)</option>
            <option value="mile">Miles (mile)</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <button type="button" class="btn-secondary" id="swapUnits">⇅ Swap Units</button>
      </div>

      <div class="form-group">
        <label for="unitTo">To</label>
        <div class="input-row">
          <select id="unitTo">
            <option value="mm">Millimetres (mm)</option>
            <option value="cm">Centimetres (cm)</option>
            <option value="m">Metres (m)</option>
            <option value="km">Kilometres (km)</option>
            <option value="inch">Inches (inch)</option>
            <option value="foot">Feet (foot)</option>
            <option value="yard">Yards (yard)</option>
            <option value="mile" selected>Miles (mile)</option>
          </select>
        </div>
      </div>

      <p class="data-source-note">Exact definitions are used throughout: 1 inch = 2.54 cm, 1 mile = 1.609344 km, 1 pound = 0.45359237 kg, and 1 US gallon = 3.785411784 litres.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label" id="resUnitLabel">100 km in mile</div>
      <div class="result-primary-value" id="resUnitPrimary">62.1371 mile</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Reverse Rate</span>
          <strong id="resUnitReverse">1 mile = 1.609344 km</strong>
        </div>
        <div class="breakdown-row">
          <span>Formula</span>
          <strong id="resUnitFormula">100 km × 0.62137119 = 62.1371 mile</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyUnitResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetUnitForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How many miles are in 100 kilometres?"
    a: "Divide by the exact definition of a mile, 1.609344 km: 100 ÷ 1.609344 = 62.1371 miles. The reverse rate is 1 mile = 1.609344 km, so multiplying miles by 1.609344 converts back to kilometres."
  - q: "How do I convert kilograms to pounds?"
    a: "One pound is defined as exactly 0.45359237 kg, so divide kilograms by 0.45359237, or multiply by about 2.20462262. For example, 70 kg × 2.20462262 = 154.3236 pounds."
  - q: "Is the gallon here a US gallon or an imperial gallon?"
    a: "It is the US gallon, defined as exactly 3.785411784 litres. The imperial gallon used historically in the UK is larger, at 4.54609 litres, so check which gallon a fuel or recipe figure refers to before converting."
  - q: "Why does temperature conversion add 32 instead of just multiplying?"
    a: "Celsius and Fahrenheit have different zero points as well as different degree sizes, so the conversion is affine: °F = °C × 9/5 + 32. That offset is why 0°C is 32°F, 100°C is 212°F, and −40 is the one temperature that is the same on both scales."
---

## How to Use the Unit Converter

1. **Choose a Category:** Pick length, weight, temperature, area, volume, or speed. The From and To lists update to show only units in that category, with a sensible pair preselected — for example, kilograms to pounds for weight, or Celsius to Fahrenheit for temperature.
2. **Enter the Value:** Type the amount you want to convert, such as 100. Decimals are supported, and temperature values may be negative.
3. **Pick From and To Units:** Select the unit you have and the unit you want, or press **Swap Units** to reverse the direction instantly. The headline result, the reverse rate for one unit back the other way, and the exact formula used all update as you type.

## Conversion Formula

<div class="formula-block">Converted Value = Value × (From-Unit Factor ÷ To-Unit Factor)</div>

Every unit except temperature is defined by an exact factor relative to a base unit — metres for length, kilograms for weight, square metres for area, litres for volume, and metres per second for speed. Converting therefore means scaling into the base unit and back out again, which collapses to the single multiplier shown in the Formula row. Temperature is the exception because its scales have different zero points, so it uses an offset as well as a scale: °F = °C × 9/5 + 32 and K = °C + 273.15.

### Worked Examples

- **Kilometres to miles:** **100 km** ÷ 1.609344 = **62.1371 mile**, using the multiplier 0.62137119 shown in the formula row. The reverse rate, 1 mile = 1.609344 km, converts any mileage back.
- **Kilograms to pounds:** **1 kg** ÷ 0.45359237 = **2.2046 pound**, so a 70 kg person weighs 70 × 2.20462262 = **154.3236 pounds**.
- **Celsius to Fahrenheit:** **100°C** × 9/5 + 32 = **212.0000 °F**, the boiling point of water at sea level. At **−40°C** the same formula gives **−40.0000 °F**, the point where the two scales meet.
- **Litres to US gallons:** **1 US gallon** is exactly **3.785411784 litres**, so 10 litres ÷ 3.785411784 = **2.6417 US gallon** — useful when comparing fuel prices quoted per gallon with consumption in litres per 100 km.

## Assumptions & Limitations

- Exact international definitions are used: 1 inch = 2.54 cm, 1 foot = 0.3048 m, 1 mile = 1.609344 km, 1 pound = 0.45359237 kg, 1 acre = 4,046.8564224 m², 1 US gallon = 3.785411784 litres, and 1 knot = 1.852 km/h. A tonne is the metric tonne of 1,000 kg, not a US ton (907.18474 kg) or imperial ton (1,016.0469088 kg).
- Only temperature may be negative; a negative length, weight, area, volume, or speed is rejected with an error and the results are blanked rather than showing a meaningless answer. Temperatures below absolute zero (−273.15 °C / −459.67 °F / 0 K) do not occur physically and are rejected with an error, with the results blanked.
- The headline result is rounded to four decimal places, while the reverse rate and multiplier keep up to eight significant figures. For very small results that would round to 0.0000, extra significant figures are shown instead so a real value is never displayed as zero.
