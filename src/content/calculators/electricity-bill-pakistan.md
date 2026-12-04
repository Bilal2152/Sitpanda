---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="elecCurrency">Currency & Billing Mode</label>
        <div class="input-row">
          <select id="elecCurrency">
            <option value="USD" selected>USD ($) — Standard kWh Rate</option>
            <option value="EUR">EUR (€) — Standard kWh Rate</option>
            <option value="GBP">GBP (£) — Standard kWh Rate</option>
            <option value="AED">AED — UAE Tiered / Flat Rate</option>
            <option value="SAR">SAR — Saudi Tiered / Flat Rate</option>
            <option value="INR">INR (₹) — Standard kWh Rate</option>
            <option value="PKR">PKR — Pakistan Residential Slabs</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="elecUnits">Monthly Electricity Consumed (kWh Units)</label>
        <div class="input-row">
          <input type="number" id="elecUnits" value="450" min="0" max="100000" step="10">
          <span class="input-suffix">kWh</span>
        </div>
      </div>

      <div class="form-group" id="elecRateGroup">
        <label for="elecUnitRate">Rate per kWh Unit</label>
        <div class="input-row">
          <input type="number" id="elecUnitRate" value="0.16" min="0" step="0.01">
          <span class="input-suffix" id="elecRateCurr">USD / kWh</span>
        </div>
      </div>

      <div class="form-group">
        <label for="elecFixedCharge">Monthly Fixed / Standing Charge</label>
        <div class="input-row">
          <input type="number" id="elecFixedCharge" value="12" min="0" step="1">
          <span class="input-suffix" id="elecFixedCurr">USD</span>
        </div>
      </div>

      <div class="form-group">
        <label for="elecTaxPct">Taxes, Fuel Adjustment & Surcharges (%)</label>
        <div class="input-row">
          <input type="number" id="elecTaxPct" value="8" min="0" max="100" step="0.5">
          <span class="input-suffix">%</span>
        </div>
      </div>

      <p class="data-source-note">Select PKR to automatically apply progressive Pakistan residential slab rates, or use any currency with your utility's kWh tariff.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Estimated Monthly Electricity Bill</div>
      <div class="result-primary-value" id="resElecTotal">USD 90.72</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Energy Usage Charge</span>
          <strong id="resElecEnergy">USD 72.00</strong>
        </div>
        <div class="breakdown-row">
          <span>Fixed / Standing Charge</span>
          <strong id="resElecFixed">USD 12.00</strong>
        </div>
        <div class="breakdown-row">
          <span>Taxes & Surcharges</span>
          <strong id="resElecTax">USD 6.72</strong>
        </div>
        <div class="breakdown-row">
          <span>Effective All-In Cost per kWh</span>
          <strong id="resElecEffective">USD 0.20 / kWh</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyElecResult">📋 Copy Bill</button>
        <button type="button" class="btn-reset" id="resetElecForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How do I calculate my monthly electricity bill from kWh units?"
    a: "Multiply your total consumed kilowatt-hours (kWh) by your utility's per-kWh rate, add any monthly fixed standing/meter charge, and apply local electricity taxes or fuel surcharges."
  - q: "What is a kilowatt-hour (kWh)?"
    a: "One kilowatt-hour (1 kWh or 1 unit) equals using a 1,000-watt appliance continuously for 1 hour (or a 100-watt bulb for 10 hours)."
  - q: "How can I reduce high monthly electricity bills?"
    a: "Shift heavy loads (AC, water heater, dryer) away from peak hours, upgrade to inverter appliances, or offset daytime consumption with rooftop solar panels."
---

## How to Estimate Your Monthly Electricity Bill

1. **Choose Currency or Regional Slab Mode:** Pick your currency (**USD, EUR, GBP, AED, SAR, INR, or PKR**). Selecting **PKR** automatically applies progressive residential slab rates.
2. **Enter Consumed Units (kWh):** Check the difference between your current and previous meter readings (or use last month's kWh total).
3. **Verify Tariff, Fixed Charge & Taxes:** Adjust your per-kWh energy rate, monthly standing charge, and applicable VAT/GST/fuel surcharge percentage.
4. **Compare All-In Cost per kWh:** View your total estimated bill and effective all-in cost per unit.

## Electricity Bill Formula

- **Energy Charge** = Consumed kWh × Rate per kWh
- **Total Bill** = (Energy Charge + Fixed Charge) × (1 + Tax % ÷ 100)

## Assumptions & Related Tools

- Actual utility bills may vary slightly due to time-of-use (peak/off-peak) metering, seasonal fuel cost adjustments, or municipal levies.
- Want to see how much rooftop solar can cut this bill? Try our [Solar System Size & Savings Calculator](/everyday/solar-savings-pakistan/).

## Frequently Asked Questions

### How do I calculate my monthly electricity bill from kWh units?
Multiply `kWh × Rate per kWh`, add fixed monthly meter charges, and include applicable utility taxes.

### What is a kilowatt-hour (kWh)?
`1 kWh` equals `1,000 watts` of electrical power consumed for `1 hour`.
