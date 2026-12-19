---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="petrolDistance">Trip Distance (One Way or Round Trip)</label>
        <div class="input-row">
          <input type="number" id="petrolDistance" value="100" min="0" step="any">
          <span class="input-suffix">km</span>
        </div>
      </div>

      <div class="form-group">
        <label for="petrolMileage">Vehicle Fuel Average / Mileage</label>
        <div class="input-row">
          <input type="number" id="petrolMileage" value="14" min="0" step="any">
          <span class="input-suffix">km/L</span>
        </div>
      </div>

      <div class="form-group">
        <label for="petrolPrice">Petrol Price per Litre</label>
        <div class="input-row">
          <span class="input-prefix">PKR</span>
          <input type="number" id="petrolPrice" value="301" min="0" step="any">
          <span class="input-suffix">/ litre</span>
        </div>
      </div>

      <div class="form-group">
        <label for="petrolTrips">Trips per Month</label>
        <div class="input-row">
          <input type="number" id="petrolTrips" value="22" min="0" step="1">
          <span class="input-suffix">trips</span>
        </div>
      </div>

      <p class="data-source-note">Reference price PKR 301/litre: OGRA notification effective 19 December 2026 (reported by Dawn) — replace with today's pump price.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Petrol Cost for This Trip</div>
      <div class="result-primary-value" id="resPetrolCost">PKR 2,150</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Petrol Needed</span>
          <strong id="resPetrolLitres">7.14 L</strong>
        </div>
        <div class="breakdown-row">
          <span>Cost per Kilometre</span>
          <strong id="resPetrolPerKm">PKR 21.50</strong>
        </div>
        <div class="breakdown-row">
          <span>Monthly Petrol Cost</span>
          <strong id="resPetrolMonthly">PKR 47,300</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyPetrolResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetPetrolForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How do I calculate the petrol cost of a trip in Pakistan?"
    a: "Divide the trip distance in kilometres by your vehicle's fuel average in km/litre to get the litres needed, then multiply by the petrol price per litre. For example, 100 km at 14 km/L needs 7.14 litres, which at PKR 301/litre costs PKR 2,150."
  - q: "What petrol price does this calculator use by default?"
    a: "The prefilled reference price is PKR 301/litre, from the OGRA notification effective 19 December 2026 (reported by Dawn). Petrol prices in Pakistan are revised periodically, so replace it with today's pump price for an exact figure."
  - q: "How do I find my car's or bike's real fuel average (km/L)?"
    a: "Fill the tank completely, note the odometer reading, drive as usual, then refill to full and note both the new odometer reading and the litres added. Fuel average = kilometres driven ÷ litres refilled. Repeat over two or three tanks for a reliable average, since city traffic, AC use, and load all affect it."
  - q: "How can I estimate my monthly fuel budget?"
    a: "Enter your regular trip distance (for example, your daily office round trip), your vehicle's fuel average, the current petrol price, and how many times you make that trip in a month. The Monthly Petrol Cost result multiplies the single-trip cost by your trips per month — 22 trips is a typical count of working days."
---

## How to Use the Petrol Cost Calculator

1. **Enter Trip Distance:** Type the distance in kilometres. Use the one-way distance for a single journey, or the full round-trip distance if you want the return journey included — for a daily commute, the round trip is usually the useful figure.
2. **Enter Fuel Average:** Type your vehicle's real-world mileage in km per litre. A small hatchback in city traffic might return around 12–14 km/L, while a 70cc motorcycle can exceed 50 km/L. If you do not know your average, measure it with the full-tank method described in the FAQs below.
3. **Check the Petrol Price:** The price is prefilled at the reference rate of **PKR 301/litre** (OGRA notification effective 19 December 2026, reported by Dawn) — replace with today's pump price, because notified prices change and pump rates can vary slightly by city and outlet.
4. **Enter Trips per Month:** Set how often you make this trip. The default of **22** matches a typical month of working days; set it to **0** if you only want the single-trip cost.
5. **Read the Breakdown:** The headline result is the cost of one trip, with the litres needed, cost per kilometre, and projected monthly spend shown below it. Results update instantly as you type.

## Petrol Cost Formula

<p class="formula-block">Litres Needed = Distance (km) ÷ Fuel Average (km/L)</p>

<p class="formula-block">Trip Cost = Litres Needed × Petrol Price (PKR/litre)</p>

Cost per kilometre is simply the trip cost divided by the distance, and the monthly cost is the trip cost multiplied by your trips per month.

### Worked Examples

- **Daily Commute (defaults):** A **100 km** round trip in a car averaging **14 km/L** needs 100 ÷ 14 = **7.14 litres**. At **PKR 301/litre** that is 7.14 × 301 = **PKR 2,150 per trip**, or **PKR 21.50 per kilometre**. Over **22 working days** the monthly fuel bill comes to 2,150 × 22 = **PKR 47,300**.
- **Longer Highway Trip:** A **350 km** journey at **12 km/L** needs 350 ÷ 12 = **29.17 litres**, costing 29.17 × 301 = **PKR 8,779** — about **PKR 25.08 per kilometre**, noticeably dearer per kilometre than the more economical car above.
- **Value of a Better Fuel Average:** Improving from **14 km/L** to **16 km/L** on the same 100 km trip cuts consumption to 6.25 litres and the cost to **PKR 1,881**, saving about **PKR 269 per trip** or roughly **PKR 5,913 a month** at 22 trips. Gentle acceleration, correct tyre pressure, and switching off the engine in long queues all help close that gap.

## Assumptions & Limitations

- The calculator assumes a constant fuel average over the whole trip. Real consumption rises in stop-and-go city traffic, with the air-conditioner running, on steep gradients, and under heavy load, and usually improves at steady highway speeds.
- Reference price PKR 301/litre: OGRA notification effective 19 December 2026 (reported by Dawn) — replace with today's pump price. The tool does not fetch live prices, so an outdated price gives an outdated answer.
- Only fuel cost is included. Tolls, parking, maintenance, tyres, insurance, and depreciation are excluded, so your true cost per kilometre of owning and running the vehicle is higher than the figure shown.
- Trips per month is treated as a whole number of identical trips; vary the distance or trip count to model a mixed routine.
