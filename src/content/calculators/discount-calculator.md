---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="discPrice">Original Price</label>
        <div class="input-row">
          <span class="input-prefix">PKR</span>
          <input type="number" id="discPrice" value="5000" min="0" step="any">
        </div>
      </div>

      <div class="form-group">
        <label for="discPercent">Discount Percentage</label>
        <div class="input-row">
          <input type="number" id="discPercent" value="20" min="0" max="100" step="any">
          <span class="input-suffix">%</span>
        </div>
      </div>

      <p class="data-source-note">Stacked discounts multiply, they do not add: 20% off followed by 10% off is 28% off in total, not 30%.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Sale Price</div>
      <div class="result-primary-value" id="resDiscSale">PKR 4,000</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>You Save</span>
          <strong id="resDiscSave">PKR 1,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Discount Rate</span>
          <strong id="resDiscRate">20.00%</strong>
        </div>
        <div class="breakdown-row">
          <span>Price Multiplier</span>
          <strong id="resDiscMultiplier">0.80×</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyDiscResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetDiscForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How do you calculate a discount price?"
    a: "Multiply the original price by the discount percentage to find the saving, then subtract it. For 20% off PKR 5,000: saving = 0.20 × 5,000 = PKR 1,000, so the sale price is PKR 4,000."
  - q: "Do stacked discounts add up, like 20% plus an extra 10% equals 30%?"
    a: "No. Each discount applies to the already-reduced price. PKR 5,000 with 20% off becomes PKR 4,000, and a further 10% off that is PKR 3,600 — a 28% effective discount, not 30%."
  - q: "What does the price multiplier mean?"
    a: "It is the share of the original price you still pay. A 20% discount has a 0.80× multiplier, so you pay 80% of the original price: 0.80 × PKR 5,000 = PKR 4,000."
  - q: "Can a discount be more than 100%?"
    a: "No. A 100% discount makes the item free, so anything above 100% would mean the seller pays you. This calculator accepts discount percentages from 0% to 100%."
---

## How to Use the Discount Calculator

1. **Enter the Original Price:** The full price before any sale or promotion, in PKR.
2. **Enter the Discount Percentage:** The percentage off, from 0% to 100% — for example, enter 20 for a "20% OFF" sale.
3. **Read the Result:** The panel shows the final sale price you pay, how much you save, the discount rate, and the price multiplier you can use to check other items in the same sale quickly.

## Discount Formula

<p class="formula-block">You Save = Original Price × (Discount % ÷ 100)</p>

<p class="formula-block">Sale Price = Original Price − You Save = Original Price × (1 − Discount % ÷ 100)</p>

The term in brackets is the **price multiplier**: at 20% off it is 0.80, meaning you pay 80% of the original price. Multiplying any price by 0.80 gives its sale price in that promotion without redoing the full calculation.

### Worked Examples

- **Standard sale:** An item priced at **PKR 5,000** with **20% off** saves 0.20 × 5,000 = **PKR 1,000**, so you pay **PKR 4,000**.
- **Stacked discounts do not add up:** A shop offers 20% off, plus an extra 10% off at the till. That is **not** 30% off. First 5,000 → **4,000**, then 10% off 4,000 takes it to **3,600**. Your total saving is PKR 1,400 on PKR 5,000, an effective discount of **28%** — because the second discount applies to the reduced price, not the original. To check a stacked offer yourself, run this calculator twice, using each sale price as the next original price, or multiply the multipliers: 0.80 × 0.90 = 0.72, and 0.72 × 5,000 = 3,600.
- **Half price:** **50% off** a **PKR 2,400** item saves PKR 1,200 and leaves a sale price of **PKR 1,200** (multiplier 0.50×).

## Assumptions & Limitations

- The original price must be greater than zero and the discount must be between 0% and 100%. A 100% discount correctly returns a sale price of PKR 0.
- Sales tax, delivery charges, and cashback are not included. If tax is charged on the discounted price, apply it to the sale price shown here; if a store taxes the original price, your final bill will be higher.
- Results are rounded for display: amounts to the nearest whole currency unit and the discount rate to two decimal places. Stores may round to the nearest whole unit or five units at the till, so the amount charged can differ by a unit or two.
