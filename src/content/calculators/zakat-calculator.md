---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="zakatNisabStandard">Nisab Standard</label>
        <div class="input-row">
          <select id="zakatNisabStandard">
            <option value="silver" selected>Silver Nisab (52.5 Tola / 612.36g — Recommended for Cash)</option>
            <option value="gold">Gold Nisab (7.5 Tola / 87.48g)</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="zakatCurrency">Currency</label>
        <div class="input-row">
          <select id="zakatCurrency">
            <option value="PKR" selected>PKR (Pakistani Rupee)</option>
            <option value="USD">USD ($)</option>
            <option value="SAR">SAR (Saudi Riyal)</option>
            <option value="AED">AED (UAE Dirham)</option>
            <option value="GBP">GBP (£)</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="zakatCash">Cash in Hand & Bank Accounts</label>
        <div class="input-row">
          <input type="number" id="zakatCash" value="500000" min="0" step="1000">
          <span class="input-suffix" id="zakatCurr1">PKR</span>
        </div>
      </div>

      <div class="form-group">
        <label for="zakatGold">Gold Value (Jewelry, Bars, Coins)</label>
        <div class="input-row">
          <input type="number" id="zakatGold" value="0" min="0" step="1000">
          <span class="input-suffix" id="zakatCurr2">PKR</span>
        </div>
      </div>

      <div class="form-group">
        <label for="zakatSilver">Silver Value</label>
        <div class="input-row">
          <input type="number" id="zakatSilver" value="0" min="0" step="500">
          <span class="input-suffix" id="zakatCurr3">PKR</span>
        </div>
      </div>

      <div class="form-group">
        <label for="zakatInvestments">Investments, Shares, Prize Bonds & Business Inventory</label>
        <div class="input-row">
          <input type="number" id="zakatInvestments" value="0" min="0" step="1000">
          <span class="input-suffix" id="zakatCurr4">PKR</span>
        </div>
      </div>

      <div class="form-group">
        <label for="zakatLiabilities">Deductible Debts & Immediate Liabilities (Subtract)</label>
        <div class="input-row">
          <input type="number" id="zakatLiabilities" value="0" min="0" step="1000">
          <span class="input-suffix" id="zakatCurr5">PKR</span>
        </div>
      </div>

      <p class="data-source-note">Zakat rate: 2.5% (1/40th) on net Zakatable assets held for one full lunar (Hijri) year above Nisab.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Total Zakat Payable (2.5%)</div>
      <div class="result-primary-value" id="resZakatDue">PKR 12,500</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Total Zakatable Assets</span>
          <strong id="resZakatAssets">PKR 500,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Less: Deductible Liabilities</span>
          <strong id="resZakatDebt">PKR 0</strong>
        </div>
        <div class="breakdown-row">
          <span>Net Zakatable Wealth</span>
          <strong id="resZakatNet">PKR 500,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Applicable Nisab Threshold</span>
          <strong id="resZakatNisab">PKR 165,000</strong>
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
  - q: "How much is Zakat on 1 lakh (100,000) Pakistani Rupees?"
    a: "Zakat on 1 lakh (PKR 100,000) is PKR 2,500 (2.5%), provided your total combined wealth (cash, gold, silver, and investments) equals or exceeds the current Nisab threshold for one lunar year."
  - q: "What is the Nisab threshold for Zakat in Pakistan?"
    a: "Nisab is equal to the market value of 52.5 Tola (612.36 grams) of silver or 7.5 Tola (87.48 grams) of gold. For individuals holding cash or mixed assets, the Silver Nisab threshold is recommended so more wealth reaches those in need."
  - q: "How do you calculate Zakat on cash and bank savings?"
    a: "Add all cash in hand, bank savings/current balances, foreign currency, and digital wallet balances on your annual Zakat date, subtract immediate due debts, and divide the remaining net amount by 40 (or multiply by 0.025)."
  - q: "Is Zakat payable on personal gold jewelry in Pakistan?"
    a: "According to the Hanafi school of thought followed by the majority in Pakistan, Zakat is obligatory on all gold and silver jewelry owned by an adult—even if worn regularly—if total wealth meets the Nisab threshold."
---

## How to Calculate Zakat in Pakistan (Cash, Gold & Savings)

1. **Choose Nisab Standard & Currency:** Select **Silver Nisab (52.5 Tola)** if you hold cash, savings, or mixed assets, and keep currency set to **PKR**.
2. **Enter Cash & Bank Balances:** Include cash at home, bank accounts, prize bonds, and mobile wallet balances.
3. **Add Gold, Silver & Business Assets:** Enter the current resale market value of gold (in Tola/grams) and any business inventory or shares held for resale. (Convert gold weight first using our [Tola to Gram Gold Converter](/pakistan/tola-gold-converter/)).
4. **Subtract Immediate Debts:** Deduct short-term loans, unpaid utility bills, or immediate liabilities due on your Zakat date.

## Zakat Quick Reference Table (PKR Amounts)

Because Zakat is fixed at **2.5% ($\frac{1}{40}$)** of net eligible wealth above Nisab, here is how much Zakat applies to common PKR savings amounts:

| Net Eligible Savings (PKR) | Zakat Calculation ($2.5\%$) | Zakat Payable (PKR) |
| :--- | :--- | :--- |
| **PKR 100,000 (1 Lakh)** | $100,000 \times 0.025$ | **PKR 2,500** |
| **PKR 250,000 (2.5 Lakh)** | $250,000 \times 0.025$ | **PKR 6,250** |
| **PKR 500,000 (5 Lakh)** | $500,000 \times 0.025$ | **PKR 12,500** |
| **PKR 1,000,000 (10 Lakh)** | $1,000,000 \times 0.025$ | **PKR 25,000** |
| **PKR 2,500,000 (25 Lakh)** | $2,500,000 \times 0.025$ | **PKR 62,500** |

## Zakat Formula & Nisab Rules

$$\text{Net Zakatable Wealth} = (\text{Cash} + \text{Gold} + \text{Silver} + \text{Investments/Inventory}) - \text{Immediate Debts}$$

$$\text{Zakat Payable} = \text{Net Zakatable Wealth} \times 2.5\% \quad \left(\text{or } \frac{\text{Net Wealth}}{40}\right)$$

- **Gold Nisab:** `7.5 Tola` (`87.48 grams`)
- **Silver Nisab:** `52.5 Tola` (`612.36 grams`) — officially notified each year before Ramadan in Pakistan (e.g., State Bank of Pakistan Nisab notification).

## Assumptions & Religious Disclaimer

- Personal residence, primary vehicle, household furniture, and everyday clothing are **exempt** from Zakat.
- Nisab values fluctuate daily with local gold and silver bullion rates in Karachi/Lahore Sarafa markets; verify the exact day's silver/gold rate before paying.
- Calculating annual income tax alongside Zakat? Check our [Pakistan Salary Tax Calculator](/pakistan/salary-tax-pakistan/).

## Frequently Asked Questions

### How much is Zakat on 1 lakh (100,000) Pakistani Rupees?
**PKR 2,500** (`2.5%` of `100,000`), assuming your total combined Zakatable wealth is above the Nisab threshold.

### What is the Nisab threshold for Zakat in Pakistan?
Nisab equals the value of **52.5 Tola of silver** or **7.5 Tola of gold**. Most scholars in Pakistan advise using the **Silver Nisab** whenever cash or mixed assets are owned.

### How do you calculate Zakat on cash and bank savings?
Sum all cash and bank balances on your Zakat anniversary date, deduct immediate debts owed, and multiply the net balance by `0.025` (`2.5%`).

### Is Zakat payable on personal gold jewelry in Pakistan?
Yes, under Hanafi jurisprudence practiced widely in Pakistan, Zakat is due on personal gold and silver jewelry every lunar year once total wealth reaches Nisab.
