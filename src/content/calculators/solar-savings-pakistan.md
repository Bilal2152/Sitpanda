---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="solCurrency">Currency</label>
        <div class="input-row">
          <select id="solCurrency">
            <option value="USD" selected>USD ($)</option>
            <option value="EUR">EUR (€)</option>
            <option value="GBP">GBP (£)</option>
            <option value="AED">AED (UAE Dirham)</option>
            <option value="SAR">SAR (Saudi Riyal)</option>
            <option value="PKR">PKR (Pakistani Rupee)</option>
            <option value="INR">INR (Indian Rupee)</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="solMonthlyUnits">Average Monthly Electricity Usage</label>
        <div class="input-row">
          <input type="number" id="solMonthlyUnits" value="900" min="50" max="50000" step="10">
          <span class="input-suffix">kWh / mo</span>
        </div>
      </div>

      <div class="form-group">
        <label for="solTariff">Grid Electricity Rate per kWh</label>
        <div class="input-row">
          <input type="number" id="solTariff" value="0.16" min="0.01" step="0.01">
          <span class="input-suffix" id="solCurr1">USD / kWh</span>
        </div>
      </div>

      <div class="form-group">
        <label for="solSunHours">Peak Sun Hours per Day (Location Average)</label>
        <div class="input-row">
          <input type="number" id="solSunHours" value="4.5" min="2" max="8" step="0.1">
          <span class="input-suffix">hrs / day</span>
        </div>
      </div>

      <div class="form-group">
        <label for="solOffset">Target Bill Offset (%)</label>
        <div class="input-row">
          <input type="number" id="solOffset" value="100" min="20" max="150" step="5">
          <span class="input-suffix">%</span>
        </div>
      </div>

      <div class="form-group">
        <label for="solCostPerKw">Estimated Installed Cost per kW</label>
        <div class="input-row">
          <input type="number" id="solCostPerKw" value="1800" min="100" step="50">
          <span class="input-suffix" id="solCurr2">USD / kW</span>
        </div>
      </div>

      <p class="data-source-note">Accounts for an 80% real-world system performance ratio (inverter, wiring, and temperature losses).</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Recommended Solar System Size</div>
      <div class="result-primary-value" id="resSolSize">8.33 kW</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Estimated Daily Generation</span>
          <strong id="resSolDailyKwh">30.0 kWh / day</strong>
        </div>
        <div class="breakdown-row">
          <span>Estimated Monthly Savings</span>
          <strong id="resSolMonthlySave">USD 144</strong>
        </div>
        <div class="breakdown-row">
          <span>Estimated Annual Savings</span>
          <strong id="resSolYearlySave">USD 1,728</strong>
        </div>
        <div class="breakdown-row">
          <span>Estimated System Cost</span>
          <strong id="resSolTotalCost">USD 15,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Estimated Payback Period</span>
          <strong id="resSolPayback">8.7 Years</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copySolResult">📋 Copy Estimate</button>
        <button type="button" class="btn-reset" id="resetSolForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How do I calculate what size solar system I need?"
    a: "Divide your target daily kWh consumption (Monthly kWh ÷ 30) by your area's peak sun hours and divide by 0.80 (the standard performance ratio) to account for inverter and heat losses."
  - q: "How many kWh units does a 1kW solar system generate per day?"
    a: "Depending on sunlight and panel tilt, a 1kW solar array generates roughly 3.5 to 5.0 kWh per day (105 to 150 kWh per month) after system losses."
  - q: "How is solar payback period calculated?"
    a: "Divide total net installation cost (after any tax credits or rebates) by your annual electricity bill savings."
---

## How to Size a Solar PV System & Estimate Savings

1. **Select Your Currency & Monthly Usage:** Choose your currency (**USD, EUR, GBP, AED, SAR, PKR, or INR**) and enter your average monthly electricity consumption in **kWh** from your utility bill.
2. **Enter Your Grid Electricity Tariff:** Input your average price per kWh (or calculate it first using our [Electricity Bill & kWh Cost Calculator](/everyday/electricity-bill-pakistan/)).
3. **Set Peak Sun Hours:** Use **3.5–4.0 hrs/day** for northern Europe/UK, **4.5–5.5 hrs/day** for most US states and South Asia, or **5.5–6.5 hrs/day** for the Middle East and sunny desert climates.
4. **Review kW Size & Payback:** See the recommended **kW capacity**, monthly/annual savings, and estimated break-even timeline.

## Solar Sizing & ROI Formulas

- **Daily Target kWh** = (Monthly kWh ÷ 30) × (Offset % ÷ 100)
- **System Size (kW)** = Daily Target kWh ÷ (Peak Sun Hours × 0.80)
- **Payback Period (Years)** = (System Size in kW × Cost per kW) ÷ Annual Bill Savings

## Assumptions & Disclaimer

- Standard **0.80** performance ratio reflects real-world DC-to-AC inverter efficiency, dust, shading, and temperature derating.
- Net-metering export credits and government solar tax rebates vary by utility and country; deduct any local subsidy from your cost per kW for exact payback.

## Frequently Asked Questions

### How do I calculate what size solar system I need?
Divide daily kWh usage by `(Peak Sun Hours × 0.80)`. For example, `30 kWh/day` at `4.5` sun hours requires `30 ÷ 3.6 = 8.33 kW`.

### How many kWh units does a 1kW solar system generate per day?
Typically **3.6 to 4.8 kWh/day** in sunny regions (`4.5–6.0` peak sun hours).
