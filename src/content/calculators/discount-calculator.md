---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="discCurrency">Currency</label>
        <div class="input-row">
          <select id="discCurrency">
            <option value="USD" selected>USD (US Dollar)</option>
            <option value="GBP">GBP (British Pound)</option>
            <option value="EUR">EUR (Euro)</option>
            <option value="AED">AED (UAE Dirham)</option>
            <option value="SAR">SAR (Saudi Riyal)</option>
            <option value="INR">INR (Indian Rupee)</option>
            <option value="PKR">PKR (Pakistani Rupee)</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="discPrice">Original Price</label>
        <div class="input-row">
          <span class="input-prefix" id="pfxDiscPrice">USD</span>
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
      <div class="result-primary-value" id="resDiscSale">USD 4,000</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>You Save</span>
          <strong id="resDiscSave">USD 1,000</strong>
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
        <button type="button" class="btn-copy" id="copyDiscResult">Copy Result</button>
        <button type="button" class="btn-reset" id="resetDiscForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How do you calculate a discount price?"
    a: "Multiply the original price by the discount percentage to find the saving, then subtract it. For 20% off USD 5,000: saving = 0.20 × 5,000 = USD 1,000, so the sale price is USD 4,000."
  - q: "Do stacked discounts add up, like 20% plus an extra 10% equals 30%?"
    a: "No. Each discount applies to the already-reduced price. USD 5,000 with 20% off becomes USD 4,000, and a further 10% off that is USD 3,600 — a 28% effective discount, not 30%."
  - q: "What does the price multiplier mean?"
    a: "It is the share of the original price you still pay. A 20% discount has a 0.80× multiplier, so you pay 80% of the original price: 0.80 × USD 5,000 = USD 4,000."
  - q: "Can a discount be more than 100%?"
    a: "No. A 100% discount makes the item free, so anything above 100% would mean the seller pays you. This calculator accepts discount percentages from 0% to 100%."
---

## How to Use the Discount Calculator

1. **Select Currency:** Choose **USD** (the default), **GBP**, **EUR**, **AED**, **SAR**, **INR**, or **PKR**. The maths is identical in every currency.
2. **Enter the Original Price:** The full price before any sale or promotion, in the selected currency. Changing the currency relabels the amount — it does not convert it — so re-enter the price in the new currency.
3. **Enter the Discount Percentage:** The percentage off, from 0% to 100% — for example, enter 20 for a "20% OFF" sale.
4. **Read the Result:** The panel shows the final sale price you pay, how much you save, the discount rate, and the price multiplier you can use to check other items in the same sale quickly.

## Discount Formula

<p class="formula-block">You Save = Original Price × (Discount % ÷ 100)</p>

<p class="formula-block">Sale Price = Original Price − You Save = Original Price × (1 − Discount % ÷ 100)</p>

The term in brackets is the **price multiplier**: at 20% off it is 0.80, meaning you pay 80% of the original price. Multiplying any price by 0.80 gives its sale price in that promotion without redoing the full calculation.

### Worked Examples

- **Standard sale:** An item priced at **USD 5,000** with **20% off** saves 0.20 × 5,000 = **USD 1,000**, so you pay **USD 4,000**.
- **Stacked discounts do not add up:** A shop offers 20% off, plus an extra 10% off at the till. That is **not** 30% off. First 5,000 → **4,000**, then 10% off 4,000 takes it to **3,600**. Your total saving is USD 1,400 on USD 5,000, an effective discount of **28%** — because the second discount applies to the reduced price, not the original. To check a stacked offer yourself, run this calculator twice, using each sale price as the next original price, or multiply the multipliers: 0.80 × 0.90 = 0.72, and 0.72 × 5,000 = 3,600.
- **Half price:** **50% off** a **USD 2,400** item saves USD 1,200 and leaves a sale price of **USD 1,200** (multiplier 0.50×).

## Stacked discounts and tax: the order the till actually uses

Shops rarely give one clean percentage. Take a USD 129.99 jacket with 25% off, then an extra 10% at the till, then 8% sales tax. The discounts multiply, they do not add: USD 129.99 × 0.75 × 0.90 = **USD 87.74**, an effective discount of 32.5%, not 35%. Tax is then charged on the discounted price: USD 87.74 × 1.08 = **USD 94.76** to pay.

Two checks save real money here. First, "30% + 20%" is 44% off, because the second discount applies to what is left: 100 × 0.70 × 0.80 = 56. Second, work backwards when a sale price is shown without the original: USD 80 after 20% off means the original was USD 80 ÷ 0.80 = USD 100, not USD 80 × 1.20 = USD 96. This calculator handles one percentage at a time, honestly labelled; for stacked offers, run it twice, feeding the first sale price in as the new original.

## Assumptions & Limitations

- The original price must be greater than zero and the discount must be between 0% and 100%. A 100% discount correctly returns a sale price of USD 0.
- Sales tax, delivery charges, and cashback are not included. If tax is charged on the discounted price, apply it to the sale price shown here; if a store taxes the original price, your final bill will be higher.
- Sale price and saving are reconciled to the cent, so they always add back up to the original price exactly — for example, 33% off USD 99.99 is a sale price of USD 66.99 plus a saving of USD 33.00. Cents are shown only when an amount has them. Stores may round at the till, so the amount charged can differ by a cent or two.
