---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="marlaStandard">Regional Marla Standard</label>
        <div class="input-row">
          <select id="marlaStandard">
            <option value="272.25" selected>272.25 sq ft — Standard British / Revenue (Most Cities)</option>
            <option value="250">250 sq ft — Islamabad (CDA) / Rawalpindi</option>
            <option value="225">225 sq ft — Lahore / DHA / Bahria Town</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="inputUnit">Input Unit</label>
        <div class="input-row">
          <select id="inputUnit">
            <option value="marla" selected>Marla</option>
            <option value="kanal">Kanal</option>
            <option value="sqft">Square Feet (Sq Ft)</option>
            <option value="sqyd">Square Yards (Gaj)</option>
            <option value="sqm">Square Meters (Sq M)</option>
            <option value="acre">Acre (Killa)</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="areaValue">Area Value</label>
        <div class="input-row">
          <input type="number" id="areaValue" value="5" min="0" step="any">
          <span class="input-suffix" id="unitSuffix">Marla</span>
        </div>
      </div>

      <p class="data-source-note" id="marlaNote">1 Kanal = 20 Marlas • 1 Acre = 8 Kanals (160 Marlas)</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Equivalent in Square Feet</div>
      <div class="result-primary-value" id="resSqFt">1,361.25 sq ft</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Marla</span>
          <strong id="resMarla">5.00</strong>
        </div>
        <div class="breakdown-row">
          <span>Kanal</span>
          <strong id="resKanal">0.25</strong>
        </div>
        <div class="breakdown-row">
          <span>Square Yards (Gaj)</span>
          <strong id="resSqYd">151.25</strong>
        </div>
        <div class="breakdown-row">
          <span>Square Meters</span>
          <strong id="resSqM">126.46</strong>
        </div>
        <div class="breakdown-row">
          <span>Acre (Killa)</span>
          <strong id="resAcre">0.0313</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyMarlaResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetMarlaForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How many square feet are in 1 Marla in Pakistan?"
    a: "In Pakistan, 1 Marla equals 272.25 sq ft under the traditional British revenue standard, 250 sq ft in Islamabad (CDA) and parts of Rawalpindi, and 225 sq ft in Lahore, DHA, and Bahria Town."
  - q: "How many Marlas are in 1 Kanal?"
    a: "1 Kanal is always equal to 20 Marlas across Pakistan, regardless of whether the local Marla standard is 225, 250, or 272.25 square feet."
  - q: "How many Square Yards (Gaj) are in 5 Marla and 10 Marla plots?"
    a: "Under the 225 sq ft society standard, 5 Marla is 125 Gaj (1,125 sq ft) and 10 Marla is 250 Gaj (2,250 sq ft). Under the 272.25 sq ft standard, 5 Marla is 151.25 Gaj (1,361.25 sq ft)."
---

## How to Use the Marla & Kanal Converter

1. **Choose Regional Marla Standard:** Select **272.25 sq ft** (standard revenue/fard measurement), **250 sq ft** (Islamabad/Rawalpindi), or **225 sq ft** (Lahore, DHA, and major private housing schemes).
2. **Select Input Unit:** Pick the unit you already know—Marla, Kanal, Square Feet, Square Yards (Gaj), Square Meters, or Acres.
3. **Enter Area Value:** Type the plot size to immediately view conversions across all six Pakistani and international land units.

## Why Marla Size Varies Across Pakistan

Unlike metric units, the **Marla** has three established definitions in Pakistan depending on local land revenue records and urban development authorities:

| Standard | 1 Marla (Sq Ft) | 1 Marla (Gaj / Sq Yd) | 1 Kanal (20 Marlas) | Where Commonly Used |
| :--- | :--- | :--- | :--- | :--- |
| **British / Revenue Standard** | **272.25 sq ft** | 30.25 sq yd | 5,445 sq ft | Agricultural land, older cities, official Fard/Intiqal records |
| **CDA / Capital Standard** | **250.00 sq ft** | 27.78 sq yd | 5,000 sq ft | Islamabad (CDA sectors) and parts of Rawalpindi |
| **Housing Society Standard** | **225.00 sq ft** | 25.00 sq yd | 4,500 sq ft | Lahore (LDA), DHA, and Bahria Town residential plots |

### Worked Example

Suppose you are checking the covered area of a **10 Marla** house in **DHA or Bahria Town (225 sq ft standard)**:

1. **Total Square Feet:** $10 \times 225 = \mathbf{2,250\text{ sq ft}}$
2. **Total Square Yards (Gaj):** $2,250 \div 9 = \mathbf{250\text{ sq yd (Gaj)}}$
3. **Equivalent in Kanal:** $10 \div 20 = \mathbf{0.50\text{ Kanal}}$
4. **Equivalent in Square Meters:** $2,250 \times 0.092903 = \mathbf{209.03\text{ sq m}}$

## Assumptions & Limitations

- **1 Kanal = 20 Marlas** and **1 Acre (Killa) = 8 Kanals (160 Marlas)** remain constant across all three Marla definitions.
- Note that in Karachi, residential plots are primarily measured directly in **Square Yards (Gaj)** (e.g., 120, 240, 400, or 500 Gaj) rather than Marlas; you can select **Square Yards (Gaj)** as your input unit to convert directly to Square Feet or Marlas.
- Always confirm the exact plot dimension on your allotment letter, registry, or society bye-laws before calculating construction FAR or Stamp Duty.

## Frequently Asked Questions

### How many square feet are in 1 Marla in Pakistan?
Depending on the city and authority, 1 Marla equals **272.25 sq ft** (British revenue standard), **250 sq ft** (Islamabad/Rawalpindi), or **225 sq ft** (Lahore, DHA, Bahria Town).

### How many Marlas are in 1 Kanal?
There are always **20 Marlas in 1 Kanal**. Therefore, 1 Kanal equals 5,445 sq ft (at 272.25), 5,000 sq ft (at 250), or 4,500 sq ft (at 225).

### How many Square Yards (Gaj) are in 5 Marla and 10 Marla plots?
At 225 sq ft per Marla, a **5 Marla** plot is **125 Gaj** (1,125 sq ft) and a **10 Marla** plot is **250 Gaj** (2,250 sq ft). At 272.25 sq ft per Marla, 5 Marla equals **151.25 Gaj**.
