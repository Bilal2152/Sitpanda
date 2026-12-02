---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="zakatCurrency">Currency</label>
        <div class="input-row">
          <select id="zakatCurrency">
            <option value="PKR" selected>PKR (Pakistani Rupee)</option>
            <option value="USD">USD (US Dollar)</option>
            <option value="GBP">GBP (British Pound)</option>
            <option value="SAR">SAR (Saudi Riyal)</option>
            <option value="AED">AED (UAE Dirham)</option>
            <option value="INR">INR (Indian Rupee)</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="nisabStandard">Nisab Benchmark Standard</label>
        <div class="input-row">
          <select id="nisabStandard">
            <option value="silver" selected>Silver Nisab (52.5 Tola / 612.36 g) — Recommended for Cash/Mixed Wealth</option>
            <option value="gold">Gold Nisab (7.5 Tola / 87.48 g)</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="goldRateGram">Current 24K Gold Rate (per Gram)</label>
        <div class="input-row">
          <span class="input-prefix" id="pfxGoldRate">PKR</span>
          <input type="number" id="goldRateGram" value="24000" min="0" step="10">
        </div>
      </div>

      <div class="form-group">
        <label for="silverRateGram">Current Silver Rate (per Gram)</label>
        <div class="input-row">
          <span class="input-prefix" id="pfxSilverRate">PKR</span>
          <input type="number" id="silverRateGram" value="300" min="0" step="1">
        </div>
      </div>

      <div class="form-group">
        <label for="zakatCash">Cash in Hand & Bank Balances</label>
        <div class="input-row">
          <span class="input-prefix" id="pfxCash">PKR</span>
          <input type="number" id="zakatCash" value="500000" min="0" step="1000">
        </div>
      </div>

      <div class="form-group">
        <label for="zakatGoldGrams">Gold Owned (in Grams — 1 Tola = 11.6638 g)</label>
        <div class="input-row">
          <input type="number" id="zakatGoldGrams" value="0" min="0" step="0.1">
          <span class="input-suffix">grams</span>
        </div>
      </div>

      <div class="form-group">
        <label for="zakatSilverGrams">Silver Owned (in Grams — 1 Tola = 11.6638 g)</label>
        <div class="input-row">
          <input type="number" id="zakatSilverGrams" value="0" min="0" step="1">
          <span class="input-suffix">grams</span>
        </div>
      </div>

      <div class="form-group">
        <label for="zakatInvestments">Shares, Mutual Funds, Prize Bonds & Business Stock</label>
        <div class="input-row">
          <span class="input-prefix" id="pfxInv">PKR</span>
          <input type="number" id="zakatInvestments" value="0" min="0" step="1000">
        </div>
      </div>

      <div class="form-group">
        <label for="zakatDebts">Deductible Immediate Debts & Due Bills</label>
        <div class="input-row">
          <span class="input-prefix" id="pfxDebt">PKR</span>
          <input type="number" id="zakatDebts" value="0" min="0" step="1000">
        </div>
      </div>

      <p class="data-source-note" id="zakatSourceNote">Loading Nisab reference dataset...</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Total Zakat Payable (2.5%)</div>
      <div class="result-primary-value" id="resZakatPayable">PKR 12,500</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Eligibility Status</span>
          <strong id="resZakatStatus">Above Nisab (Zakat Due)</strong>
        </div>
        <div class="breakdown-row">
          <span>Applicable Nisab Threshold</span>
          <strong id="resNisabThreshold">PKR 183,708</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Zakatable Assets</span>
          <strong id="resTotalAssets">PKR 500,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Less: Deductible Liabilities</span>
          <strong id="resTotalDebts">PKR 0</strong>
        </div>
        <div class="breakdown-row">
          <span>Net Zakatable Wealth</span>
          <strong id="resNetWealth">PKR 500,000</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyZakatResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetZakatForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "What is the Nisab threshold for Zakat in grams and tola?"
    a: "The Gold Nisab is 87.48 grams (7.5 Tola) of gold, while the Silver Nisab is 612.36 grams (52.5 Tola) of silver. If your net zakatable wealth meets or exceeds Nisab for one full lunar year (Hawl), 2.5% Zakat is obligatory."
  - q: "Should I use the Gold Nisab or Silver Nisab standard?"
    a: "If you hold only gold, the Gold Nisab (7.5 Tola) applies. If you hold cash, bank savings, investments, or a mix of gold and cash, most scholars—especially in South Asia (Hanafi jurisprudence)—recommend using the lower Silver Nisab (52.5 Tola) so more wealth benefits those in need."
  - q: "How much Zakat is due on PKR 1,000,000?"
    a: "Since PKR 1,000,000 exceeds the Nisab threshold, 2.5% Zakat is due, which equals PKR 25,000 (1,000,000 ÷ 40)."
---

## How to Use the Zakat Calculator

1. **Select Currency & Nisab Benchmark:** Pick your local currency and choose between **Silver Nisab (52.5 Tola / 612.36 g)** or **Gold Nisab (7.5 Tola / 87.48 g)**.
2. **Verify Today's Gold & Silver Per-Gram Rates:** Enter the current 24K gold and pure silver rate per gram in your city (need to convert from Tola? Divide the per-Tola rate by `11.6638`, or check our [Tola to Gram Gold Converter](/pakistan/tola-gold-converter/)).
3. **Enter Zakatable Assets:** Input your cash in hand, bank savings accounts, gold weight in grams, silver weight in grams, and liquid investments/trade inventory.
4. **Deduct Immediate Liabilities:** Enter short-term debts, unpaid bills, or loan installments due right now.

## Zakat Formula & Nisab Rules

$$\text{Net Zakatable Wealth} = (\text{Cash} + \text{Gold Value} + \text{Silver Value} + \text{Investments/Stock}) - \text{Immediate Debts}$$

If $\text{Net Zakatable Wealth} \ge \text{Nisab Threshold}$ for one complete lunar year (*Hawl*):

$$\text{Zakat Payable} = \text{Net Zakatable Wealth} \times 2.5\% \quad \left(\text{or } \frac{\text{Net Wealth}}{40}\right)$$

### Worked Example

Suppose a saver holds **PKR 450,000** in a bank account and **10 grams** of gold (valued at **PKR 24,000/g = PKR 240,000**), with **PKR 40,000** in immediate credit card/personal debt due:

1. **Total Zakatable Assets:** $\text{PKR } 450,000 + \text{PKR } 240,000 = \text{PKR } 690,000$
2. **Net Zakatable Wealth:** $\text{PKR } 690,000 - \text{PKR } 40,000 = \mathbf{\text{PKR } 650,000}$
3. **Nisab Comparison (Silver @ PKR 300/g):** $612.36 \times 300 = \text{PKR } 183,708$ (Net wealth exceeds Nisab)
4. **Zakat Payable (2.5%):** $\text{PKR } 650,000 \times 0.025 = \mathbf{\text{PKR } 16,250}$

## Assumptions & Limitations

- Personal residence, primary vehicle, household furniture, and everyday clothing are **exempt** from Zakat and should not be entered as assets.
- For long-term loans (such as a multi-year home mortgage), most scholars permit deducting only the current year's upcoming principal/installments rather than the entire multi-decade balance.
- Consult a qualified Islamic scholar for complex business receivables, agricultural *Ushr*, or specific jewelry rulings.

## Frequently Asked Questions

### What is the Nisab threshold for Zakat in grams and tola?
Gold Nisab is **87.48 grams (7.5 Tola)** and Silver Nisab is **612.36 grams (52.5 Tola)**.

### Should I use the Gold Nisab or Silver Nisab standard?
For cash, savings, and mixed wealth, using the **Silver Nisab (52.5 Tola)** is widely recommended as it sets a lower threshold and ensures more eligible wealth reaches the poor.

### How much Zakat is due on PKR 1,000,000?
2.5% of PKR 1,000,000 equals **PKR 25,000** ($\text{PKR } 1,000,000 \div 40$).
