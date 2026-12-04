---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="zakatNisabStandard">Nisab Standard</label>
        <div class="input-row">
          <select id="zakatNisabStandard">
            <option value="silver" selected>Silver Nisab (612.36g / 52.5 Tola — Recommended for Cash)</option>
            <option value="gold">Gold Nisab (87.48g / 7.5 Tola)</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="zakatCurrency">Currency</label>
        <div class="input-row">
          <select id="zakatCurrency">
            <option value="USD" selected>USD ($)</option>
            <option value="GBP">GBP (£)</option>
            <option value="EUR">EUR (€)</option>
            <option value="AED">AED (UAE Dirham)</option>
            <option value="SAR">SAR (Saudi Riyal)</option>
            <option value="PKR">PKR (Pakistani Rupee)</option>
            <option value="INR">INR (Indian Rupee)</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="zakatCash">Cash in Hand & Bank Accounts</label>
        <div class="input-row">
          <input type="number" id="zakatCash" value="10000" min="0" step="100">
          <span class="input-suffix" id="zakatCurr1">USD</span>
        </div>
      </div>

      <div class="form-group">
        <label for="zakatGold">Gold Value (Jewelry, Bars, Coins)</label>
        <div class="input-row">
          <input type="number" id="zakatGold" value="0" min="0" step="100">
          <span class="input-suffix" id="zakatCurr2">USD</span>
        </div>
      </div>

      <div class="form-group">
        <label for="zakatSilver">Silver Value</label>
        <div class="input-row">
          <input type="number" id="zakatSilver" value="0" min="0" step="50">
          <span class="input-suffix" id="zakatCurr3">USD</span>
        </div>
      </div>

      <div class="form-group">
        <label for="zakatInvestments">Investments, Stocks, Crypto & Business Inventory</label>
        <div class="input-row">
          <input type="number" id="zakatInvestments" value="0" min="0" step="100">
          <span class="input-suffix" id="zakatCurr4">USD</span>
        </div>
      </div>

      <div class="form-group">
        <label for="zakatLiabilities">Deductible Debts & Immediate Liabilities (Subtract)</label>
        <div class="input-row">
          <input type="number" id="zakatLiabilities" value="0" min="0" step="100">
          <span class="input-suffix" id="zakatCurr5">USD</span>
        </div>
      </div>

      <p class="data-source-note">Zakat rate: 2.5% (1/40th) on net Zakatable assets held for one full lunar (Hijri) year above Nisab.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Total Zakat Payable (2.5%)</div>
      <div class="result-primary-value" id="resZakatDue">USD 250</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Total Zakatable Assets</span>
          <strong id="resZakatAssets">USD 10,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Less: Deductible Liabilities</span>
          <strong id="resZakatDebt">USD 0</strong>
        </div>
        <div class="breakdown-row">
          <span>Net Zakatable Wealth</span>
          <strong id="resZakatNet">USD 10,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Applicable Nisab Threshold</span>
          <strong id="resZakatNisab">USD 650</strong>
        </div>
        <div class="breakdown-row">
          <span>Eligibility Status</span>
          <strong id="resZakatStatus">Above Nisab (Zakat Obligatory)</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyZakatResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetZakatForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How is the 2.5% Zakat calculated on cash and savings?"
    a: "Add all cash on hand, bank savings/checking balances, gold, silver, investments, and business inventory held for one lunar year, subtract immediate due debts, and multiply the net balance by 0.025 (2.5% or divide by 40)."
  - q: "What is the Nisab threshold for Zakat?"
    a: "Nisab equals the current market value of 612.36 grams (52.5 Tola) of silver or 87.48 grams (7.5 Tola) of gold. For individuals holding cash or mixed assets, the Silver Nisab threshold is recommended."
  - q: "How much is Zakat on 10,000 USD or 100,000 PKR?"
    a: "At 2.5%, Zakat on 10,000 USD is 250 USD, and Zakat on 100,000 PKR (1 lakh) is 2,500 PKR, provided total combined wealth equals or exceeds the Nisab threshold."
  - q: "Which assets are exempt from Zakat?"
    a: "Your primary residence, personal vehicle, household furniture, everyday clothing, and tools of trade are exempt from Zakat."
---

## How to Calculate Zakat Worldwide (Cash, Gold & Investments)

1. **Select Nisab Standard & Currency:** Choose **Silver Nisab (612.36g / 52.5 Tola)** for cash or mixed wealth, and pick your local currency (**USD, GBP, EUR, AED, SAR, PKR, or INR**).
2. **Enter Cash & Bank Balances:** Include cash on hand, checking and savings accounts, and digital wallet balances.
3. **Add Gold, Silver & Investments:** Enter the current resale market value of gold, silver, stocks, mutual funds, and business inventory held for resale. (Convert gold weight first with our [Tola to Gram & Troy Ounce Converter](/everyday/tola-gold-converter/)).
4. **Deduct Immediate Liabilities:** Subtract short-term debts, unpaid bills, or liabilities due on your Zakat anniversary date.

## Zakat Quick Reference Table (2.5% Rate)

| Net Eligible Savings | Zakat Formula ($2.5\%$) | Zakat Payable |
| :--- | :--- | :--- |
| **1,000** | $1,000 \times 0.025$ | **25** |
| **5,000** | $5,000 \times 0.025$ | **125** |
| **10,000** | $10,000 \times 0.025$ | **250** |
| **50,000** | $50,000 \times 0.025$ | **1,250** |
| **100,000** | $100,000 \times 0.025$ | **2,500** |

## Zakat Formula & Nisab Rules

$$\text{Net Zakatable Wealth} = (\text{Cash} + \text{Gold} + \text{Silver} + \text{Investments}) - \text{Immediate Debts}$$

$$\text{Zakat Payable} = \text{Net Zakatable Wealth} \times 2.5\% \quad \left(\text{or } \frac{\text{Net Wealth}}{40}\right)$$

- **Gold Nisab:** `87.48 grams` (`2.8125 troy oz` / `7.5 Tola`)
- **Silver Nisab:** `612.36 grams` (`19.6875 troy oz` / `52.5 Tola`)

## Assumptions & Disclaimer

- Nisab values fluctuate daily with global gold and silver spot prices; confirm current local bullion rates before paying Zakat.
- Planning annual income alongside Zakat? Try our [Salary & Wage Converter](/finance/salary-calculator/).

## Frequently Asked Questions

### How is the 2.5% Zakat calculated on cash and savings?
Sum all cash, bank balances, gold, silver, and investments, deduct immediate debts, and multiply by `0.025` (`2.5%`).

### What is the Nisab threshold for Zakat?
Nisab equals **612.36g (52.5 Tola) of silver** or **87.48g (7.5 Tola) of gold**.

### How much is Zakat on 10,000 USD or 100,000 PKR?
`2.5%` of `10,000` is **`250`**, and `2.5%` of `100,000` is **`2,500`**, provided your total net wealth exceeds Nisab.
