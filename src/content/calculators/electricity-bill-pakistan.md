---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="elecCurrency">Currency &amp; Tariff Region</label>
        <div class="input-row">
          <select id="elecCurrency">
            <option value="PKR" selected>PKR — Pakistan (NEPRA / K-Electric / DISCOs 2026)</option>
            <option value="USD">USD ($) — Standard kWh Rate</option>
            <option value="EUR">EUR (€) — Standard kWh Rate</option>
            <option value="GBP">GBP (£) — Standard kWh Rate</option>
            <option value="AED">AED — UAE Tiered / Flat Rate</option>
            <option value="SAR">SAR — Saudi Tiered / Flat Rate</option>
            <option value="INR">INR (₹) — Standard kWh Rate</option>
          </select>
        </div>
      </div>

      <div class="form-group" id="elecPkCategoryGroup">
        <label for="elecConsumerCategory">Consumer Category (Tariff A-1)</label>
        <div class="input-row">
          <select id="elecConsumerCategory">
            <option value="unprotected" selected>Unprotected Residential (Non-Telescopic Slabs)</option>
            <option value="protected">Protected Residential (≤ 200 Units for 6 Months)</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="elecUnits">Monthly Electricity Consumed (kWh Units)</label>
        <div class="input-row">
          <input type="number" id="elecUnits" value="350" min="0" max="100000" step="5">
          <span class="input-suffix">kWh</span>
        </div>
      </div>

      <div class="form-group" id="elecSanctionedLoadGroup">
        <label for="elecSanctionedLoad">Sanctioned Load (kW — Used for 2026 Fixed Charge)</label>
        <div class="input-row">
          <input type="number" id="elecSanctionedLoad" value="2" min="1" max="50" step="1">
          <span class="input-suffix">kW</span>
        </div>
      </div>

      <div class="form-group" id="elecFpaGroup">
        <label for="elecFpaRate">FPA + Quarterly Tariff Adjustment (QTA) per Unit</label>
        <div class="input-row">
          <span class="input-prefix">PKR</span>
          <input type="number" id="elecFpaRate" value="1.19" step="0.01">
          <span class="input-suffix">/ kWh</span>
        </div>
      </div>

      <div class="form-group" id="elecFilerGroup">
        <label for="elecFilerStatus">FBR Active Taxpayer (ATL) Status</label>
        <div class="input-row">
          <select id="elecFilerStatus">
            <option value="filer" selected>Active Filer (0% Advance Income Tax)</option>
            <option value="nonfiler">Non-Filer (7.5% Income Tax if Bill ≥ PKR 25,000)</option>
          </select>
        </div>
      </div>

      <div class="form-group" id="elecRateGroup" style="display:none;">
        <label for="elecUnitRate">Rate per kWh Unit</label>
        <div class="input-row">
          <input type="number" id="elecUnitRate" value="0.16" min="0" step="0.01">
          <span class="input-suffix" id="elecRateCurr">USD / kWh</span>
        </div>
      </div>

      <div class="form-group" id="elecFixedGroup" style="display:none;">
        <label for="elecFixedCharge">Monthly Fixed / Standing Charge</label>
        <div class="input-row">
          <input type="number" id="elecFixedCharge" value="12" min="0" step="1">
          <span class="input-suffix" id="elecFixedCurr">USD</span>
        </div>
      </div>

      <div class="form-group" id="elecTaxGroup" style="display:none;">
        <label for="elecTaxPct">Taxes, Fuel Adjustment &amp; Surcharges (%)</label>
        <div class="input-row">
          <input type="number" id="elecTaxPct" value="8" min="0" max="100" step="0.5">
          <span class="input-suffix">%</span>
        </div>
      </div>

      <p class="data-source-note" id="elecSourceNote">Official 2026 NEPRA / K-Electric Uniform Tariff Schedule (S.R.O. 279(I)/2026) • Includes 1.5% ED, 18% GST &amp; PKR 35 PTV Fee.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Estimated Monthly Electricity Bill</div>
      <div class="result-primary-value" id="resElecTotal">PKR 16,668</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Base Energy Charge (Slab Rate)</span>
          <strong id="resElecEnergy">PKR 12,761</strong>
        </div>
        <div class="breakdown-row">
          <span>Fixed Capacity Charge (Per kW)</span>
          <strong id="resElecFixed">PKR 800</strong>
        </div>
        <div class="breakdown-row">
          <span>FPA &amp; QTA Adjustments</span>
          <strong id="resElecFpa">PKR 417</strong>
        </div>
        <div class="breakdown-row">
          <span>Taxes &amp; Duties (ED + GST + TV + WHT)</span>
          <strong id="resElecTax">PKR 2,690</strong>
        </div>
        <div class="breakdown-row">
          <span>Effective All-In Cost per kWh</span>
          <strong id="resElecEffective">PKR 47.62 / kWh</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyElecResult">📋 Copy Bill</button>
        <button type="button" class="btn-reset" id="resetElecForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "What is the difference between Protected and Unprotected electricity consumers in Pakistan?"
    a: "Under NEPRA rules, a residential consumer is Protected only if monthly consumption stays at or below 200 units for 6 consecutive months. Protected users pay PKR 10.54/unit (1–100) and PKR 13.01/unit (101–200) with one previous slab benefit. If consumption exceeds 200 units even once, the meter becomes Unprotected for 6 months and every unit is billed at the full slab rate."
  - q: "How are fixed charges calculated on Pakistani electricity bills in 2026?"
    a: "Under S.R.O. 279(I)/2026 (effective February 2026), residential fixed charges are billed per kilowatt (kW) of sanctioned load: PKR 200–300/kW for Protected users and PKR 275–675/kW for Unprotected users depending on the monthly consumption slab."
  - q: "When does the 7.5% Advance Income Tax apply on residential electricity bills?"
    a: "Under Section 235 of the Income Tax Ordinance, 7.5% advance income tax applies to residential bills of PKR 25,000 or more ONLY if the consumer is not on FBR's Active Taxpayers List (ATL)."
  - q: "Do K-Electric and LESCO/IESCO/MEPCO follow the same residential tariff slabs?"
    a: "Yes. Under the Federal Government's Uniform Tariff Policy (S.R.O. 279(I)/2026), K-Electric and all state-owned DISCOs (LESCO, IESCO, MEPCO, FESCO, PESCO, HESCO, SEPCO, QESCO) apply the exact same base residential slabs and fixed charges."
---

## Pakistan Electricity Bill Tariff Schedule (2026)

Under the **Federal Government Uniform Tariff Notification (`S.R.O. 279(I)/2026`, February 2026)**, **K-Electric** and all **XWDISCOs** apply uniform residential base slabs (`Tariff A-1`, sanctioned load below 5 kW) plus per-kW fixed charges:

| Consumer Category | Monthly Units Slab | Base Unit Rate (PKR/kWh) | Fixed Charge (PKR/kW/Month) |
| :--- | :--- | :--- | :--- |
| **Protected** (≤ 200 units for 6 mos) | 1 – 100 units | **10.54** | 200 |
| **Protected** (≤ 200 units for 6 mos) | 101 – 200 units | **13.01** (100 @ 10.54 + balance @ 13.01) | 300 |
| **Unprotected** | 1 – 100 units | **22.44** | 275 |
| **Unprotected** | 101 – 200 units | **28.91** | 300 |
| **Unprotected** | 201 – 300 units | **33.10** | 350 |
| **Unprotected** | 301 – 400 units | **36.46** | 400 |
| **Unprotected** | 401 – 500 units | **38.95** | 500 |
| **Unprotected** | 501 – 600 units | **40.22** | 675 |
| **Unprotected** | 601 – 700 units | **41.85** | 675 |
| **Unprotected** | Above 700 units | **47.20** | 675 |

### Taxes & Government Levies Included in PKR Mode

1. **Fuel Price Adjustment (FPA) & Quarterly Tariff Adjustment (QTA):** Applied per kWh based on monthly NEPRA notifications (default `PKR 1.19/kWh` per NEPRA's December 2026 QTA determination).
2. **Electricity Duty (ED):** `1.5%` on variable energy charges.
3. **General Sales Tax (GST):** `18%` on energy charges, fixed charges, FPA/QTA, and Electricity Duty.
4. **PTV License Fee:** `PKR 35` flat per domestic meter.
5. **Advance Income Tax (Section 235):** `7.5%` on gross monthly bills of `PKR 25,000` or more for **Non-Filers** (`0%` for Active FBR Filers).

## Worked Example (350 Units — Unprotected Residential, 2 kW Load, Active Filer)

1. **Base Energy Charge:** 350 units × PKR 36.46 = **PKR 12,761**
2. **Fixed Capacity Charge:** 2 kW × PKR 400 = **PKR 800**
3. **QTA / FPA Adjustment:** 350 × PKR 1.19 = **PKR 417**
4. **Taxes & Duties:**
   * Electricity Duty (1.5% of PKR 13,178) = PKR 198
   * GST (18% of PKR 14,176) = PKR 2,552
   * PTV Fee = PKR 35 | Filer Income Tax = PKR 0
5. **Estimated Total Bill:** **PKR 16,763** (**PKR 47.89 / kWh** all-in)

<div class="formula-block">Total Bill = Energy Charge + Fixed Charge + Fuel Price Adjustment + Electricity Duty + GST + PTV Fee (+ 7.5% advance income tax for non-filers above the threshold)</div>

## Related Tools

* Want to cut high slab bills with rooftop solar under NEPRA 2026 Net Billing rules? Use our [Solar Savings & Payback Calculator](/everyday/solar-savings-pakistan/).
