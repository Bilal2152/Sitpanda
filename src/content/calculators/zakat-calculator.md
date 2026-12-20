---
slug: zakat-calculator
silo: finance
title: "Zakat Calculator — Nisab, Gold, Silver & Cash"
shortTitle: "Zakat Calculator"
h1: "Zakat Calculator — Nisab, Gold, Silver & Cash"
metaDescription: "Calculate 2.5% annual Zakat on cash, gold, silver, and investments using your local per-gram gold (87.48g) or silver (612.36g) Nisab thresholds."
answerBox: "Zakat is 2.5% (1/40th) of net zakatable wealth held for one full lunar year (Hawl) once it meets or exceeds the Nisab threshold—87.48 grams of pure gold or 612.36 grams of pure silver."
lastReviewed: "2026-12-20"
keywords: ["zakat calculator", "zakat nisab calculator", "gold silver nisab", "2.5 percent zakat", "zakat on cash and gold"]
ui: |
  <form class="calc-form" id="zakatForm" onsubmit="return false;">
    <div class="calc-split">
      <div class="calc-inputs">
        <div class="form-grid-2">
          <div class="input-group">
            <label for="zakatCurrency">Currency</label>
            <select id="zakatCurrency">
              <option value="PKR" selected>PKR</option>
              <option value="USD">USD ($)</option>
              <option value="GBP">GBP (£)</option>
              <option value="EUR">EUR (€)</option>
              <option value="AED">AED (Dirham)</option>
              <option value="SAR">SAR (Riyal)</option>
              <option value="INR">INR (₹)</option>
            </select>
          </div>
          <div class="input-group">
            <label for="zakatNisabStandard">Nisab Standard</label>
            <select id="zakatNisabStandard">
              <option value="silver" selected>Silver Nisab (612.36g)</option>
              <option value="gold">Gold Nisab (87.48g)</option>
            </select>
          </div>
        </div>

        <div class="form-grid-2">
          <div class="input-group">
            <label for="zakatSilverPerGram">Silver Price / Gram (Required for Silver Nisab)</label>
            <div class="input-row">
              <span class="input-prefix" id="zakatCurrRate1">PKR</span>
              <input type="number" id="zakatSilverPerGram" min="0" step="any" value="409" placeholder="e.g. 409">
            </div>
          </div>
          <div class="input-group">
            <label for="zakatGoldPerGram">Gold 24K Price / Gram (Required for Gold Nisab)</label>
            <div class="input-row">
              <span class="input-prefix" id="zakatCurrRate2">PKR</span>
              <input type="number" id="zakatGoldPerGram" min="0" step="any" value="33285" placeholder="e.g. 33285">
            </div>
          </div>
        </div>

        <div class="input-group">
          <label for="zakatRateDate">Market Rate Date</label>
          <input type="date" id="zakatRateDate" value="2026-12-19">
        </div>

        <p class="data-source-note">Example rates prefilled in PKR — the default currency is PKR to match these examples: gold PKR 33,285/g, silver PKR 409/g (silver Nisab ≈ PKR 250,455). If you switch currency, replace both rates with your local per-gram rate in that currency before paying Zakat.</p>

        <div class="input-group">
          <label for="zakatCash">Cash in Hand &amp; Bank Balances</label>
          <div class="input-row">
            <span class="input-prefix" id="zakatCurr1">PKR</span>
            <input type="number" id="zakatCash" min="0" step="any" placeholder="0">
          </div>
        </div>

        <div class="form-grid-2">
          <div class="input-group">
            <label for="zakatGold">Gold Value (Jewelry / Bullion)</label>
            <div class="input-row">
              <span class="input-prefix" id="zakatCurr2">PKR</span>
              <input type="number" id="zakatGold" min="0" step="any" placeholder="0">
            </div>
          </div>
          <div class="input-group">
            <label for="zakatSilver">Silver Value</label>
            <div class="input-row">
              <span class="input-prefix" id="zakatCurr3">PKR</span>
              <input type="number" id="zakatSilver" min="0" step="any" placeholder="0">
            </div>
          </div>
        </div>

        <div class="form-grid-2">
          <div class="input-group">
            <label for="zakatInvestments">Shares, Mutual Funds &amp; Business Stock</label>
            <div class="input-row">
              <span class="input-prefix" id="zakatCurr4">PKR</span>
              <input type="number" id="zakatInvestments" min="0" step="any" placeholder="0">
            </div>
          </div>
          <div class="input-group">
            <label for="zakatLiabilities">Short-Term Debts &amp; Due Bills</label>
            <div class="input-row">
              <span class="input-prefix" id="zakatCurr5">PKR</span>
              <input type="number" id="zakatLiabilities" min="0" step="any" placeholder="0">
            </div>
          </div>
        </div>

        <div class="calc-actions">
          <button type="button" class="btn-reset" id="resetZakatForm">Clear All</button>
          <button type="button" class="btn-copy" id="copyZakatResult">Copy Summary</button>
        </div>
      </div>

      <div class="result-panel" aria-live="polite">
        <div class="result-primary">
          <span class="result-primary-label">Annual Zakat Payable (2.5%)</span>
          <div class="result-primary-value" id="resZakatDue">—</div>
          <span class="result-sub" id="resZakatStatus">Enter your assets to calculate — example rates prefilled; replace with your local rate</span>
        </div>

        <div class="result-breakdown">
          <div class="breakdown-row">
            <span>Total Zakatable Assets</span>
            <strong id="resZakatAssets">—</strong>
          </div>
          <div class="breakdown-row">
            <span>Less: Deductible Liabilities</span>
            <strong id="resZakatDebt">—</strong>
          </div>
          <div class="breakdown-row">
            <span>Net Zakatable Wealth</span>
            <strong id="resZakatNet">—</strong>
          </div>
          <div class="breakdown-row">
            <span>Applicable Nisab Threshold</span>
            <strong id="resZakatNisab">PKR 250,455</strong>
          </div>
          <div class="breakdown-row">
            <span>Rate Reference Date</span>
            <strong id="resZakatDate">—</strong>
          </div>
        </div>
      </div>
    </div>
  </form>
faqs:
  - q: "What is the exact Nisab weight for Gold and Silver?"
    a: "The Gold Nisab is 87.48 grams of pure 24K gold, and the Silver Nisab is 612.36 grams of pure silver. Multiply these gram weights by your local per-gram market rate to get the cash Nisab in your currency."
  - q: "What happens if my savings are below the Nisab threshold?"
    a: "If your net zakatable wealth after subtracting immediate due debts is less than the applicable Nisab threshold, no Zakat is obligatory (PKR 0 due). For example, at an example silver rate of PKR 409/gram, the Silver Nisab is PKR 250,455—someone with PKR 100,000 in savings owes zero Zakat."
  - q: "Should I use the Silver Nisab or Gold Nisab for cash savings?"
    a: "Most scholars recommend using the Silver Nisab (612.36g) when calculating Zakat on cash and mixed assets because its lower threshold ensures more eligible wealth is shared with those in need."
  - q: "Are personal homes, daily-use vehicles, and household furniture subject to Zakat?"
    a: "No. Personal residences, everyday clothing, household appliances, and vehicles used for personal transport are exempt from Zakat unless held specifically for commercial resale."
---

## How Zakat Is Calculated

Zakat is an annual obligation of **2.5% (1/40th)** on net zakatable wealth that remains at or above the **Nisab** threshold for one complete Islamic lunar year (*Hawl*, 354 days). Because gold and silver prices fluctuate daily, entering your local bullion market's current per-gram price ensures your Nisab threshold matches the exact date of your calculation. The calculator defaults to PKR only because its prefilled example gold and silver rates are in PKR; switch the currency selector and enter your local per-gram rates to calculate in any other currency.

### Standard Zakat Formula

<p class="formula-block">Net Zakatable Wealth = (Cash + Gold + Silver + Investments) − Due Liabilities</p>

<p class="formula-block">Nisab (Silver Standard) = 612.36 × Silver Price per Gram<br>Nisab (Gold Standard) = 87.48 × Gold 24K Price per Gram</p>

<p class="formula-block">Zakat Payable = Net Zakatable Wealth × 2.5% &nbsp;if Net Wealth ≥ Nisab<br>Zakat Payable = 0 &nbsp;if Net Wealth &lt; Nisab</p>

---

## Illustrative Worked Example (PKR)

Using an **example silver rate of PKR 409 per gram** (replace it with your local rate) under the **Silver Nisab (612.36g)** standard:

1. **Calculate Silver Nisab:** 612.36 g × PKR 409 = PKR 250,455.24
2. **Sum Zakatable Assets:**
   * Cash & bank savings: **PKR 450,000**
   * Gold jewelry value: **PKR 120,000**
   * Short-term credit card / utility debt due: **PKR 20,000**
3. **Net Zakatable Wealth:** PKR 450,000 + PKR 120,000 - PKR 20,000 = PKR 550,000
4. **Compare Against Nisab:** Since PKR 550,000 ≥ PKR 250,455, Zakat is obligatory.
5. **Annual Zakat Due (2.5%):** PKR 550,000 × 0.025 = **PKR 13,750**

*(Note: If your net wealth were PKR 100,000 at the same silver rate, it would fall below the PKR 250,455 Nisab threshold and **PKR 0** Zakat would be due.)*

---

## Important Limitations & Guidance

* **Hawl (One Lunar Year):** Wealth must stay above Nisab across one full Hijri year. Temporary dips below Nisab during the year may reset the lunar cycle depending on your school of jurisprudence (*fiqh*).
* **Long-Term Loans vs. Immediate Bills:** Only debts and installments currently due or payable within the current cycle are deducted—do not subtract the entire multi-year principal of a long-term mortgage.
* **Scholar Consultation:** For complex business inventory, agricultural produce (*Ushr*), or retirement/provident fund rules, consult a qualified Islamic scholar.

## Sources

The formulas, thresholds and methods above follow these references:

- [AAOIFI (Accounting and Auditing Organization for Islamic Financial Institutions)](https://aaoifi.com/) — Shari'ah standards body whose Zakat standard covers Nisab and zakatable assets.
- [Zakat Foundation of America](https://www.zakat.org/) — Zakat guidance on the 2.5% rate, Nisab thresholds and Hawl.
