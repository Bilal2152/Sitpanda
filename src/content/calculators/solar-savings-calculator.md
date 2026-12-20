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
            <option value="PKR">PKR</option>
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
          <input type="number" id="solOffset" value="100" min="1" max="100" step="5">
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

      <p class="data-source-note">Accounts for an 80% real-world system performance ratio (inverter, wiring, and temperature losses). Every generated kWh is valued at your full retail tariff — see Assumptions below.</p>
      <p class="data-source-note" id="solPresetNote">Tariff and cost presets are illustrative December 2026 figures, not live rates — replace them with your bill tariff and installer quote. Changing currency only applies a preset while those fields are untouched; your edited values are kept.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Recommended Solar System Size</div>
      <div class="result-primary-value" id="resSolSize">8.22 kW</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Estimated Daily Generation</span>
          <strong id="resSolDailyKwh">29.6 kWh / day</strong>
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
          <strong id="resSolTotalCost">USD 14,795</strong>
        </div>
        <div class="breakdown-row">
          <span>Estimated Payback Period</span>
          <strong id="resSolPayback">8.6 Years</strong>
        </div>
      </div>

      <p class="data-source-note" id="solPaybackNote" hidden></p>
      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copySolResult">📋 Copy Estimate</button>
        <button type="button" class="btn-reset" id="resetSolForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How do I calculate what size solar system I need?"
    a: "Divide your target daily kWh consumption (Monthly kWh × 12 ÷ 365) by your area's peak sun hours and divide by 0.80 (the standard performance ratio) to account for inverter and heat losses."
  - q: "How many kWh units does a 1kW solar system generate per day?"
    a: "Depending on sunlight and panel tilt, a 1 kW solar array generates roughly 3.5 to 5.0 kWh per day (about 107 to 152 kWh per month) after system losses."
  - q: "How is solar payback period calculated?"
    a: "Divide total net installation cost (after any tax credits or rebates) by your annual electricity bill savings. This values every generated kWh at the full retail tariff and ignores degradation, maintenance, financing and tariff changes, so treat it as a best-case estimate."
---

## How to Size a Solar PV System & Estimate Savings

1. **Select Your Currency & Monthly Usage:** Choose your currency (**USD, EUR, GBP, AED, SAR, PKR, or INR**) and enter your average monthly electricity consumption in **kWh** from your utility bill.
2. **Enter Your Grid Electricity Tariff:** Input your average price per kWh from your utility bill (divide the bill total by the kWh used if only the total is shown). Financing a system? Compare repayments with our [Loan Calculator](/finance/loan-calculator/), or model savings growth with our [Compound Interest Calculator](/finance/compound-interest-calculator/).
3. **Set Peak Sun Hours:** Use **3.5–4.0 hrs/day** for northern Europe/UK, **4.5–5.5 hrs/day** for most US states and South Asia, or **5.5–6.5 hrs/day** for the Middle East and sunny desert climates.
4. **Review kW Size & Payback:** See the recommended **kW capacity**, monthly/annual savings, and estimated break-even timeline.

## Solar Sizing & ROI Formulas

- **Daily Target kWh** = (Monthly kWh × 12 ÷ 365) × (Offset % ÷ 100) — a 365-day year, not 30-day months
- **System Size (kW)** = Daily Target kWh ÷ (Peak Sun Hours × 0.80)
- **Payback Period (Years)** = (System Size in kW × Cost per kW) ÷ Annual Bill Savings

<div class="formula-block">System Size (kW) = Daily Target kWh ÷ (Peak Sun Hours × 0.80) · Payback (Years) = Total Cost ÷ Annual Savings</div>

## Assumptions & Disclaimer

- Standard **0.80** performance ratio reflects real-world DC-to-AC inverter efficiency, dust, shading, and temperature derating.
- **Every generated kWh is valued at your full retail tariff** — that assumes 100% self-consumption or full-rate net metering. If you export surplus power at a lower feed-in rate, or your bill includes fixed charges solar cannot offset, real savings will be lower and payback longer.
- The estimate includes **no panel degradation, maintenance or inverter replacement, financing interest, or future tariff escalation** — degradation and upkeep lengthen payback, rising tariffs shorten it.
- Currency presets (tariff and cost per kW) are **illustrative figures set in December 2026, not live rates or quotes**. Changing currency applies a preset only while you have not edited those fields; once edited, your values are kept and the note under the inputs shows what the preset would have been.
- Net-metering export credits and government solar tax rebates vary by utility and country; deduct any local subsidy from your cost per kW for a closer payback.

