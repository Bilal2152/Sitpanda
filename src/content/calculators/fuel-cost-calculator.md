---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="fuelCurrency">Currency</label>
        <div class="input-row">
          <select id="fuelCurrency">
            <option value="USD" selected>USD (US Dollar)</option>
            <option value="GBP">GBP (British Pound)</option>
            <option value="EUR">EUR (Euro)</option>
            <option value="AED">AED (UAE Dirham)</option>
            <option value="SAR">SAR (Saudi Riyal)</option>
            <option value="INR">INR (Indian Rupee)</option>
            <option value="PKR">PKR (Pakistani Rupee)</option>
          </select>
        </div>
      </div>
      <div class="form-group">
        <label for="fuelDistance">Trip Distance (one way)</label>
        <div class="input-row">
          <input type="number" id="fuelDistance" value="300" min="0" step="any">
          <span class="input-suffix">km</span>
        </div>
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label for="fuelEfficiency">Fuel Efficiency</label>
          <div class="input-row">
            <input type="number" id="fuelEfficiency" value="15" min="0" step="any">
          </div>
        </div>
        <div class="form-group">
          <label for="fuelEffUnit">Efficiency Unit</label>
          <div class="input-row">
            <select id="fuelEffUnit">
              <option value="kml" selected>km per litre</option>
              <option value="l100km">litres per 100 km (L/100km)</option>
              <option value="mpg">miles per US gallon (mpg)</option>
            </select>
          </div>
        </div>
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label for="fuelPrice">Fuel Price per Litre</label>
          <div class="input-row">
            <span class="input-prefix" id="fuelCurr1">USD</span>
            <input type="number" id="fuelPrice" value="1.50" min="0" step="any">
          </div>
        </div>
        <div class="form-group">
          <label for="fuelPassengers">People Splitting</label>
          <div class="input-row">
            <input type="number" id="fuelPassengers" value="1" min="1" step="1">
          </div>
        </div>
      </div>
      <div class="form-group">
        <label for="fuelRoundTrip">Round Trip?</label>
        <div class="input-row">
          <select id="fuelRoundTrip">
            <option value="no" selected>No — one way</option>
            <option value="yes">Yes — there and back</option>
          </select>
        </div>
      </div>
      <p class="data-source-note">Use your car's real-world efficiency, not the brochure figure — city driving, air conditioning and a full load all increase consumption.</p>
    </div>
    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Total Fuel Cost</div>
      <div class="result-primary-value" id="resFuelCost">USD 30.00</div>
      <div class="result-breakdown">
        <div class="breakdown-row"><span>Fuel Needed</span><strong id="resFuelLiters">20.00 L</strong></div>
        <div class="breakdown-row"><span>Cost per Person</span><strong id="resFuelPerPerson">USD 30.00</strong></div>
        <div class="breakdown-row"><span>Cost per km</span><strong id="resFuelPerKm">USD 0.10</strong></div>
        <div class="breakdown-row"><span>Total Distance</span><strong id="resFuelDistance">300.0 km</strong></div>
      </div>
      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyFuelResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetFuelForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How much fuel does a 300 km trip use at 15 km per litre?"
    a: "300 ÷ 15 = 20 litres. At $1.50 per litre that is 20 × $1.50 = $30.00 for the one-way trip, or $60.00 return."
  - q: "How do I convert mpg to km per litre?"
    a: "Multiply US mpg by 0.4251. For example, 35 mpg × 0.4251 ≈ 14.9 km/L. This calculator accepts mpg directly and converts using the exact definitions 1 mile = 1.609344 km and 1 US gallon = 3.785411784 litres."
  - q: "Why is my real fuel cost higher than the estimate?"
    a: "Manufacturer efficiency figures are measured in controlled tests. Traffic, short trips, air conditioning, roof racks, under-inflated tyres and aggressive acceleration can each add 5–20%. Measure your own efficiency over a full tank for a realistic input."
  - q: "Does the cost per person include tolls and parking?"
    a: "No — it splits only the fuel cost. Add tolls, parking and any rental charges to the total before dividing, or run the calculator for fuel and split the extras separately."
---

## How to Use the Trip Fuel Cost Calculator

1. **Enter the one-way distance** in kilometres, and choose **Round Trip** if you are coming back the same way.
2. **Enter your fuel efficiency** in km per litre, litres per 100 km (L/100km — the EU consumption unit; lower is better), or miles per US gallon (mpg), matching how your car reports it. Do not enter an L/100km figure as km/L: 6.7 L/100km is about 15 km/L, and confusing them more than doubles the fuel estimate.
3. **Enter the fuel price per litre** where you will actually fill up — prices vary a lot between motorway services and city stations.
4. **Add the number of people splitting** to get a fair per-person share for carpooling or a road trip with friends.

## Fuel Cost Formula

<p class="formula-block">Fuel Needed (L) = Distance (km) ÷ Efficiency (km/L) = Distance (km) × Consumption (L/100km) ÷ 100</p>

<p class="formula-block">Total Cost = Fuel Needed × Price per Litre</p>

For mpg, the calculator first converts distance to miles (1 mile = 1.609344 km exactly) and gallons to litres (1 US gallon = 3.785411784 L exactly), so all modes give the same answer for the same car. L/100km and km/L are exact reciprocals: L/100km = 100 ÷ (km/L), so 15 km/L = 6.67 L/100km. Cost per km is shown to enough decimals to reconcile with the total (for example $0.125/km over 1,000 km is the $125.00 total, not $130).

### Worked Examples

- **Weekend trip:** 300 km at 15 km/L uses 300 ÷ 15 = **20 litres**. At $1.50/L the one-way cost is **$30.00**, which is $0.10 per km. A round trip doubles both figures: 40 litres and $60.00.
- **Splitting with friends:** The same round trip shared by 4 people costs $60.00 ÷ 4 = **$15.00 each** — usually far cheaper than four separate cars or train tickets.
- **Comparing two cars:** Over 1,000 km, a car at 12 km/L uses 83.3 litres while one at 18 km/L uses 55.6 litres. At $1.50/L that is $125.00 versus $83.33 — a $41.67 difference on a single long trip, which is why efficiency matters more than small price differences between stations.

## Reducing Your Fuel Cost

The cheapest litre is the one you do not burn. Keeping tyres at the manufacturer's pressure, removing roof boxes when not in use, and driving smoothly at a steady motorway speed typically save 5–15% — on the 300 km example above, improving from 15 to 17 km/L cuts fuel from 20.0 to 17.6 litres and saves $3.53 per trip. Route choice matters too: a slightly longer motorway route at constant speed often uses less fuel than a shorter stop-start route through towns. When comparing stations, remember that detouring 10 km to save $0.05 per litre on a 40-litre fill saves $2.00 but burns roughly 0.7 litres getting there and back — run both scenarios through the calculator before chasing small price differences.

## Assumptions & Limitations

- Efficiency is treated as constant for the whole trip. Hills, traffic and weather change real consumption, so treat the result as a planning estimate and keep a fuel buffer on long routes.
- Distance is entered in kilometres. If your route planner gives miles, multiply by 1.609344, or use the [Unit Converter](/everyday/unit-converter/).
- Only fuel is included — tolls, parking, depreciation and wear are separate costs. For the full cost of owning the car, see the [Auto Loan Calculator](/finance/auto-loan-calculator/).
