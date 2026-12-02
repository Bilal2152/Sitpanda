---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="discoProvider">Electricity Provider (DISCO)</label>
        <div class="input-row">
          <select id="discoProvider">
            <option value="KE" selected>K-Electric (Karachi)</option>
            <option value="LESCO">LESCO (Lahore)</option>
            <option value="PESCO">PESCO (Peshawar)</option>
            <option value="IESCO">IESCO (Islamabad / Rawalpindi)</option>
            <option value="MEPCO">MEPCO (Multan)</option>
            <option value="FESCO">FESCO (Faisalabad)</option>
            <option value="GEPCO">GEPCO (Gujranwala)</option>
            <option value="HESCO">HESCO / SEPCO / QESCO</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="consumerCategory">Consumer Slab Status</label>
        <div class="input-row">
          <select id="consumerCategory">
            <option value="unprotected" selected>Unprotected Residential Consumer</option>
            <option value="protected">Protected Residential (≤ 200 units consistently)</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="unitsConsumed">
          <span>Units Consumed (kWh)</span>
          <span id="unitsRangeLabel">280 Units</span>
        </label>
        <div class="input-row">
          <input type="number" id="unitsConsumed" value="280" min="0" max="5000" step="1">
          <span class="input-suffix">kWh</span>
        </div>
        <input type="range" id="unitsSlider" min="0" max="1000" step="5" value="280">
      </div>

      <div class="form-group">
        <label for="fpaRate">Optional Fuel Price Adjustment (FPA per unit)</label>
        <div class="input-row">
          <span class="input-prefix">PKR</span>
          <input type="number" id="fpaRate" value="0" step="0.1">
        </div>
      </div>

      <p class="data-source-note" id="elecSourceNote">Loading NEPRA residential tariff slabs...</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Estimated Total Payable Bill</div>
      <div class="result-primary-value" id="resElecTotal">PKR 0</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Base Cost of Electricity</span>
          <strong id="resElecBase">PKR 0</strong>
        </div>
        <div class="breakdown-row">
          <span>Fuel Price Adjustment (FPA)</span>
          <strong id="resElecFpa">PKR 0</strong>
        </div>
        <div class="breakdown-row">
          <span>Est. Govt Taxes, Duty & Surcharges</span>
          <strong id="resElecTax">PKR 0</strong>
        </div>
        <div class="breakdown-row">
          <span>Effective Average Rate / Unit</span>
          <strong id="resElecAvgRate">PKR 0.00</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyElecResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetElecForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "What is the difference between Protected and Unprotected electricity consumers in Pakistan?"
    a: "Protected residential consumers are those whose monthly consumption remained at or below 200 units (kWh) for six consecutive months, qualifying them for subsidized lower slab rates. Exceeding 200 units shifts the meter into the Unprotected category."
  - q: "Does the NEPRA electricity tariff differ between K-Electric, LESCO, and PESCO?"
    a: "Under Pakistan's uniform national residential tariff policy, base per-unit slab rates are harmonized across K-Electric and ex-WAPDA DISCOs (LESCO, PESCO, IESCO, MEPCO), though monthly Fuel Price Adjustments (FPA) can differ slightly."
  - q: "Why is my final electricity bill higher than the base unit rate multiplied by units?"
    a: "In addition to base energy charges, Pakistani electricity bills include Electricity Duty, GST/Sales Tax, Income Tax (above threshold bills), Financing Cost (FC) Surcharge, PTV Fee, and monthly Fuel Price Adjustments (FPA)."
---

## How to Use the Pakistan Electricity Bill Calculator

1. **Select Your DISCO:** Pick your regional electricity distribution company (**K-Electric**, **LESCO**, **PESCO**, **IESCO**, **MEPCO**, **FESCO**, **GEPCO**, or **HESCO/SEPCO/QESCO**).
2. **Choose Slab Status:** Select **Unprotected** (standard residential) or **Protected** (if your last 6 consecutive bills stayed at or below 200 kWh).
3. **Enter Monthly Units (kWh):** Type the units consumed from your meter reading or drag the slider.
4. **Optional FPA:** Enter the current month's NEPRA-notified Fuel Price Adjustment per unit (can be positive or negative) for closer accuracy.

## How Pakistani Residential Slab Billing Works

Residential electricity tariffs in Pakistan follow a **progressive slab structure**:

- **Units 1–100** are billed at the first tier rate.
- **Units 101–200** are billed at the second tier rate, and so on up to **700+ units**.
- Under NEPRA tariff rules, once a consumer crosses certain consumption thresholds (such as moving above 200 or 300 units), **previous slab benefits** may be adjusted or shifted to higher slab rates depending on the active tariff schedule.

### Worked Example (280 Unprotected Units)

Suppose an unprotected household consumes **280 kWh** in a month:

1. **First 100 units** billed at the 1–100 unprotected rate.
2. **Next 100 units (101–200)** billed at the 101–200 unprotected rate.
3. **Remaining 80 units (201–280)** billed at the 201–300 unprotected rate.
4. **Taxes & Surcharges:** Govt taxes, FC surcharge, electricity duty, and PTV fee are added on top of base energy charges to arrive at the estimated total bill.

## Assumptions & Limitations

- Base slab figures come from our versioned NEPRA residential tariff reference dataset and apply to **single-phase / standard residential connections** (excluding Time-of-Use peak/off-peak commercial or three-phase ToU schedules).
- Monthly **Quarterly Tariff Adjustments (QTA)**, variable **FPA**, and **withholding income tax** (applicable when monthly bills exceed statutory thresholds for non-filers) can cause minor differences compared to your printed bill.
- For reducing high monthly electricity bills with solar net metering, check our [Solar Savings Calculator Pakistan](/pakistan/solar-savings-pakistan/).

## Frequently Asked Questions

### What is the difference between Protected and Unprotected electricity consumers in Pakistan?
A **Protected** consumer maintains usage at or below **200 units per month for 6 consecutive months**, receiving subsidized rates. Going above 200 units moves the account into the **Unprotected** tariff category.

### Does the NEPRA electricity tariff differ between K-Electric, LESCO, and PESCO?
Base residential slab rates are uniform across Pakistan under NEPRA's national tariff schedule, while monthly Fuel Price Adjustments (FPA) vary between K-Electric and ex-WAPDA DISCOs.

### Why is my final electricity bill higher than the base unit rate multiplied by units?
Your printed bill adds Electricity Duty, General Sales Tax (GST), FC Surcharge, PTV Fee, and monthly Fuel Price Adjustments on top of the base unit energy cost.
