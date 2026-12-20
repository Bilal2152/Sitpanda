---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="cookCategory">Category</label>
        <div class="input-row">
          <select id="cookCategory">
            <option value="volume" selected>Volume (cups, spoons, ml)</option>
            <option value="weight">Weight (grams, ounces)</option>
            <option value="temperature">Oven Temperature</option>
          </select>
        </div>
      </div>
      <div class="form-group">
        <label for="cookValue">Amount</label>
        <div class="input-row">
          <input type="number" id="cookValue" value="1" step="any">
        </div>
      </div>
      <div class="form-group">
        <label for="cookFrom">From</label>
        <div class="input-row">
          <select id="cookFrom">
            <option value="tsp">Teaspoons (tsp)</option>
            <option value="tbsp">Tablespoons (tbsp)</option>
            <option value="floz">Fluid Ounces (fl oz)</option>
            <option value="cup" selected>US Cups</option>
            <option value="pint">US Pints</option>
            <option value="ml">Millilitres (ml)</option>
            <option value="liter">Litres (L)</option>
          </select>
        </div>
      </div>
      <div class="form-group">
        <button type="button" class="btn-secondary" id="swapCookUnits">⇅ Swap Units</button>
      </div>
      <div class="form-group">
        <label for="cookTo">To</label>
        <div class="input-row">
          <select id="cookTo">
            <option value="tsp">Teaspoons (tsp)</option>
            <option value="tbsp">Tablespoons (tbsp)</option>
            <option value="floz">Fluid Ounces (fl oz)</option>
            <option value="cup">US Cups</option>
            <option value="pint">US Pints</option>
            <option value="ml" selected>Millilitres (ml)</option>
            <option value="liter">Litres (L)</option>
          </select>
        </div>
      </div>
      <p class="data-source-note">US cup = 236.59 ml. Note an Australian/metric cup is 250 ml — check which your recipe uses.</p>
    </div>
    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label" id="resCookLabel">1 cup in ml</div>
      <div class="result-primary-value" id="resCookPrimary">236.59 ml</div>
      <div class="result-breakdown">
        <div class="breakdown-row"><span>Reverse</span><strong id="resCookReverse">1 ml = 0.00422675 cup</strong></div>
        <div class="breakdown-row"><span>Formula</span><strong id="resCookFormula">1 cup × 236.588237 = 236.59 ml</strong></div>
      </div>
      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyCookResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetCookForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How many millilitres are in a cup?"
    a: "A US cup is exactly 236.588 ml, usually rounded to 237 ml or 240 ml in recipes. A metric cup (Australia, New Zealand) is 250 ml. This calculator uses the US definition and labels it clearly."
  - q: "How many tablespoons are in a cup?"
    a: "16 tablespoons make 1 US cup, and 3 teaspoons make 1 tablespoon, so a cup is also 48 teaspoons. A tablespoon is 14.79 ml and a teaspoon is 4.93 ml."
  - q: "Can I convert cups of flour to grams here?"
    a: "Not directly, deliberately: a cup of flour weighs about 120 g spooned and levelled but can exceed 150 g scooped and packed, so any single number would be misleading. Weigh dry ingredients for baking accuracy, and use this converter for volume-to-volume and weight-to-weight conversions."
  - q: "What is Gas Mark 4 in Celsius and Fahrenheit?"
    a: "Gas Mark 4 is 350 °F, which is about 177 °C — most recipes round it to 180 °C. From Gas Mark 1 = 275 °F (about 140 °C) each mark adds 25 °F; below that, the conventional fractional marks are Gas Mark ½ = 250 °F and Gas Mark ¼ = 225 °F, the lowest mark."
---

## How to Use the Cooking Converter

1. **Pick a category:** volume for cups, spoons and millilitres; weight for grams and ounces; temperature for oven settings.
2. **Enter the amount** from your recipe — fractions work as decimals, so half a cup is 0.5.
3. **Choose From and To units**, or press Swap to reverse the conversion instantly.

## Conversion Constants

<p class="formula-block">1 US cup = 236.588 ml · 1 tbsp = 14.787 ml · 1 tsp = 4.929 ml · 1 fl oz = 29.574 ml</p>

<p class="formula-block">1 oz = 28.3495 g · 1 lb = 453.592 g · °F = °C × 9/5 + 32</p>

These are the exact defined values: the US gallon is 3.785411784 litres, a cup is a sixteenth of a gallon, and the international pound is exactly 453.59237 grams.

### Worked Examples

- **Baking liquid:** 1 US cup of milk is **236.59 ml**. Half a cup is 118.29 ml, and a quarter cup is 59.15 ml — close enough to 60 ml for most recipes.
- **Butter by weight:** 500 g of butter is 500 ÷ 28.3495 = **17.64 oz**, just over 1 lb (453.59 g). A US stick of butter is 4 oz, about 113 g.
- **Oven temperature:** A recipe calling for 180 °C needs 180 × 9/5 + 32 = **356 °F**, conventionally rounded to 350 °F or Gas Mark 4. Fan ovens usually run 20 °C lower than the stated conventional temperature.

## Why No Cups-to-Grams for Ingredients?

Volume-to-weight conversion depends on density, and density depends on the ingredient and how it is packed. A cup of water is 237 g, a cup of granulated sugar about 200 g, a cup of flour anywhere from 120 g to 160 g. Publishing one number per ingredient invites exactly the wrong-value problem this site avoids, so this converter sticks to exact volume, weight and temperature conversions. For serious baking, a kitchen scale removes the guesswork entirely. For non-kitchen units, the [Unit Converter](/everyday/unit-converter/) covers length, area, speed and more.

## Assumptions & Limitations

- Cups, pints and fluid ounces are US measures. Imperial (UK) pints and fluid ounces differ — an imperial pint is 568 ml versus 473 ml for a US pint.
- Gas Mark conversion is approximate by convention: Gas Mark ¼ = 225 °F, ½ = 250 °F, 1 = 275 °F, and each mark above 1 adds 25 °F. There is no Gas Mark below ¼, so cooler temperatures are shown as below Gas Mark ¼ rather than as a negative mark. Oven thermostats are imprecise anyway; an oven thermometer beats any chart.
- Spoon measures assume level spoons. Heaped tablespoons of flour or cocoa can hold nearly double.
