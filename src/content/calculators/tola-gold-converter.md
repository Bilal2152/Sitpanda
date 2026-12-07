---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="goldUnit">Select Weight Unit</label>
        <div class="input-row">
          <select id="goldUnit">
            <option value="tola" selected>Tola (11.6638 g)</option>
            <option value="gram">Grams (g)</option>
            <option value="masha">Masha (1/12 Tola)</option>
            <option value="ratti">Ratti (1/96 Tola)</option>
            <option value="oz">Troy Ounce (31.1035 g)</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="goldWeight">Weight Value</label>
        <div class="input-row">
          <input type="number" id="goldWeight" value="1" min="0" step="any">
          <span class="input-suffix" id="goldUnitSuffix">Tola</span>
        </div>
      </div>

      <div class="form-group">
        <label for="goldRatePerTola">Today's Gold Rate per Tola (Optional — PKR)</label>
        <div class="input-row">
          <span class="input-prefix">PKR</span>
          <input type="number" id="goldRatePerTola" min="0" step="500" placeholder="Enter local Sarafa rate (e.g. 280000)">
        </div>
      </div>

      <p class="data-source-note">1 Tola = 11.6638 Grams = 12 Mashas = 96 Rattis • Gold Zakat Nisab = 7.5 Tola (87.48 g)</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Weight in Grams</div>
      <div class="result-primary-value" id="resGoldGrams">11.6638 g</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Tola</span>
          <strong id="resGoldTola">1.0000</strong>
        </div>
        <div class="breakdown-row">
          <span>Masha</span>
          <strong id="resGoldMasha">12.00</strong>
        </div>
        <div class="breakdown-row">
          <span>Ratti</span>
          <strong id="resGoldRatti">96.00</strong>
        </div>
        <div class="breakdown-row">
          <span>Troy Ounce (oz t)</span>
          <strong id="resGoldOz">0.3750</strong>
        </div>
        <div class="breakdown-row">
          <span>Estimated Value (PKR)</span>
          <strong id="resGoldValue">Enter rate above</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyGoldResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetGoldForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How many grams are in 1 Tola of gold in Pakistan?"
    a: "1 standard Pakistani Tola equals exactly 11.6638038 grams (commonly rounded to 11.664 grams), which is equal to 3/8 of a Troy Ounce."
  - q: "How many Mashas and Rattis are in 1 Tola?"
    a: "1 Tola equals 12 Mashas, and 1 Masha equals 8 Rattis—meaning 1 Tola contains exactly 96 Rattis."
  - q: "How much is the Gold Nisab for Zakat in Tola and Grams?"
    a: "The Islamic Nisab threshold for gold is 7.5 Tola, which equals 87.48 grams (87.4785 grams) of pure 24K gold."
---

## How to Use the Tola to Gram Gold Converter

1. **Choose Input Unit:** Select whether your jewelry or bullion weight is in **Tola**, **Grams**, **Masha**, **Ratti**, or **Troy Ounces**.
2. **Enter Weight:** Type the numeric weight (decimals supported, e.g., `2.5` Tola or `18.5` Grams).
3. **Optional Market Rate:** Because bullion prices change daily across Karachi, Lahore, and Islamabad Sarafa markets, the rate field starts blank. Enter today's local 24K or 22K gold rate per Tola in PKR to estimate the total value of your gold weight.

## Traditional South Asian Gold Weight Units

In Pakistan, India, and across South Asian bullion markets, jewelers weigh gold using traditional sub-units derived from the **Tola**:

| Unit | Equivalent in Tola | Equivalent in Grams | Relationship |
| :--- | :--- | :--- | :--- |
| **1 Tola** | 1.0000 Tola | **11.6638 g** | Exactly $\frac{3}{8}$ (0.375) of a Troy Ounce |
| **1 Masha** | $\frac{1}{12}$ Tola (0.0833) | **0.9720 g** | 12 Mashas = 1 Tola |
| **1 Ratti** | $\frac{1}{96}$ Tola (0.0104) | **0.1215 g** | 8 Rattis = 1 Masha (96 Rattis = 1 Tola) |
| **1 Troy Ounce** | 2.6667 Tola | **31.1035 g** | International bullion pricing standard |

### Worked Example (Illustrative Market Rate)

Suppose you have a gold bracelet weighing **2 Tola and 6 Masha** (`2.5` Tola) and you enter an **illustrative example gold rate** of **PKR 280,000 per Tola** (check your local Sarafa bazaar rate for live pricing):

1. **Weight in Grams:** $2.5 \times 11.6638 = \mathbf{29.1595\text{ grams}}$
2. **Weight in Masha:** $2.5 \times 12 = \mathbf{30\text{ Masha}}$
3. **Weight in Ratti:** $2.5 \times 96 = \mathbf{240\text{ Ratti}}$
4. **Illustrative Value:** $2.5 \times \text{PKR } 280,000 = \mathbf{\text{PKR } 700,000}$

## Assumptions & Limitations

- Conversions use the official **11.6638038 grams per Tola** standard (exact $\frac{3}{8}$ Troy Ounce). Some local retail jewelers round 1 Tola to `11.66 g` or `11.664 g`.
- Jewelry valuation depends on karat purity (**24K**, **22K**, or **21K**), stone weight deductions, and jeweler making charges (*mazdoori*), which are not deducted automatically.
- For annual Zakat assessment on gold jewelry and cash combined, use our [Zakat Calculator](/finance/zakat-calculator/).

## Frequently Asked Questions

### How many grams are in 1 Tola of gold in Pakistan?
1 standard Tola equals **11.6638 grams** (12 Mashas or 96 Rattis).

### How many Mashas and Rattis are in 1 Tola?
There are **12 Mashas** in 1 Tola, and **8 Rattis** in 1 Masha, making **96 Rattis** per Tola.

### How much is the Gold Nisab for Zakat in Tola and Grams?
The Nisab threshold for gold is **7.5 Tola**, which converts to **87.48 grams** of fine gold.
