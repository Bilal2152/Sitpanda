---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="solarCity">City / Solar Irradiance Zone</label>
        <div class="input-row">
          <select id="solarCity">
            <option value="5.2" selected>Karachi / Sindh (5.2 Peak Sun Hours)</option>
            <option value="5.4">Multan / South Punjab / Balochistan (5.4 Peak Sun Hours)</option>
            <option value="4.8">Lahore / Central Punjab (4.8 Peak Sun Hours)</option>
            <option value="4.6">Islamabad / Rawalpindi / Peshawar (4.6 Peak Sun Hours)</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="solarMonthlyUnits">
          <span>Average Monthly Consumption (Units)</span>
          <span id="solarUnitsLabel">700 kWh</span>
        </label>
        <div class="input-row">
          <input type="number" id="solarMonthlyUnits" value="700" min="100" max="10000" step="25">
          <span class="input-suffix">kWh/mo</span>
        </div>
        <input type="range" id="solarUnitsSlider" min="100" max="3000" step="25" value="700">
      </div>

      <div class="form-group">
        <label for="solarAvgTariff">Average Effective Electricity Rate (incl. taxes)</label>
        <div class="input-row">
          <span class="input-prefix">PKR</span>
          <input type="number" id="solarAvgTariff" value="55" min="10" max="150" step="1">
          <span class="input-suffix">/unit</span>
        </div>
      </div>

      <div class="form-group">
        <label for="solarCostPerKw">Estimated Installed Cost per kW</label>
        <div class="input-row">
          <span class="input-prefix">PKR</span>
          <input type="number" id="solarCostPerKw" value="135000" min="50000" max="500000" step="5000">
          <span class="input-suffix">/kW</span>
        </div>
      </div>

      <p class="data-source-note">Assumes ~80% system performance ratio (inverter, heat & dust losses accounted for).</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Recommended Solar System Size</div>
      <div class="result-primary-value" id="resSolarKw">6.0 kW</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Est. Monthly Solar Generation</span>
          <strong id="resSolarGen">749 kWh</strong>
        </div>
        <div class="breakdown-row">
          <span>Est. Monthly Bill Savings</span>
          <strong id="resSolarMonthlySave">PKR 38,500</strong>
        </div>
        <div class="breakdown-row">
          <span>Est. Annual Savings</span>
          <strong id="resSolarAnnualSave">PKR 462,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Est. Total System Cost</span>
          <strong id="resSolarTotalCost">PKR 810,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Estimated Payback Period</span>
          <strong id="resSolarPayback">1.8 Years</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copySolarResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetSolarForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "What size solar system is needed for 700 units per month in Pakistan?"
    a: "A household consuming around 700 units (kWh) per month typically needs a 6 kW solar system in Pakistan, which generates roughly 700 to 780 units per month depending on city sunlight and panel tilt."
  - q: "How many units does a 1 kW solar system produce per day in Pakistan?"
    a: "After accounting for inverter efficiency, wiring losses, summer heat, and dust, a 1 kW solar setup in Pakistan produces an average of 3.7 to 4.3 units (kWh) per day, or about 110 to 130 units per month."
  - q: "What is the typical payback period for solar panels in Pakistan?"
    a: "With high grid electricity tariffs, most residential on-grid solar systems in Pakistan recover their installation cost in approximately 1.8 to 3 years."
---

## How to Use the Pakistan Solar Savings Calculator

1. **Select Your City Zone:** Choose your region so the calculator applies realistic **Peak Sun Hours** (ranging from `4.6` in northern cities to `5.4` in Multan and southern Punjab).
2. **Enter Monthly Units (kWh):** Check your last 12 months of electricity bills and enter your average monthly unit consumption.
3. **Enter Effective Unit Tariff:** Input your average all-inclusive per-unit grid rate (you can check your current rate using our [Pakistan Electricity Bill Calculator](/pakistan/electricity-bill-pakistan/)).
4. **Adjust Installed Cost per kW:** Enter current market quotes per kW (on-grid systems typically cost less per kW than hybrid lithium-battery systems).

## How Solar Sizing & Payback Are Calculated

The calculator determines your required system capacity using real-world derated solar yield:

$$\text{Daily Yield per kW} = \text{Peak Sun Hours} \times 0.80\text{ (Performance Ratio)}$$

$$\text{Recommended Size (kW)} = \frac{\text{Monthly Units}}{\text{Daily Yield per kW} \times 30}$$

### Worked Example (700 kWh/Month in Karachi)

1. **Peak Sun Hours (Karachi):** $5.2\text{ hours/day}$
2. **Net Daily Generation per kW:** $5.2 \times 0.80 = 4.16\text{ kWh/day}$ ($\approx 124.8\text{ kWh/month per kW}$)
3. **Required Capacity:** $700 \div 124.8 = 5.61\text{ kW}$ → rounded to standard **6.0 kW** system
4. **Annual Savings (at PKR 55/unit):** $700 \times 12 \times \text{PKR } 55 = \mathbf{\text{PKR } 462,000/\text{year}}$
5. **Estimated Payback (at PKR 135,000/kW = PKR 810,000):** $\text{PKR } 810,000 \div \text{PKR } 462,000 \approx \mathbf{1.8\text{ years}}$

## Assumptions & Limitations

- Uses an **80% Performance Ratio** to reflect real Pakistani rooftop conditions (high summer ambient temperatures, dust accumulation, and DC-to-AC inverter losses).
- Assumes **NEPRA Net Metering** (typically requiring a 3-phase meter connection for 5 kW+ systems) offsets imported grid units 1-for-1 during off-peak hours; peak-hour grid imports and fixed meter charges may still appear on monthly bills.
- Battery replacement costs (for hybrid setups) and periodic panel cleaning are not included in the payback formula.

## Frequently Asked Questions

### What size solar system is needed for 700 units per month in Pakistan?
A **6 kW** solar system is generally recommended for 700 monthly units, producing roughly 720–780 units per month across major Pakistani cities.

### How many units does a 1 kW solar system produce per day in Pakistan?
On average, **1 kW** produces **3.7 to 4.3 kWh per day** (110–130 units/month) after accounting for heat and dust losses.

### What is the typical payback period for solar panels in Pakistan?
Depending on whether you install an on-grid or hybrid battery system, the payback period typically falls between **1.8 and 3.0 years**.
