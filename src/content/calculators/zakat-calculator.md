---
slug: zakat-calculator
silo: finance
title: "Zakat Calculator (2.5% Gold & Silver Nisab) | SitPanda"
shortTitle: "Zakat Calculator"
h1: "Zakat Calculator — Live Gold & Silver Nisab"
metaDescription: "Calculate 2.5% annual Zakat on cash, gold, silver, and investments using live per-gram Gold (87.48g) or Silver (612.36g) Nisab thresholds."
answerBox: "Zakat is 2.5% (1/40th) of net zakatable wealth held for one full lunar year (Hawl) once it meets or exceeds the Nisab threshold—87.48 grams of pure gold or 612.36 grams of pure silver."
lastReviewed: "2026-12-08"
keywords: ["zakat calculator", "zakat nisab calculator", "gold silver nisab", "2.5 percent zakat", "zakat on cash and gold"]
ui: |
  <form class="calc-form" id="zakatForm" onsubmit="return false;">
    <div class="calc-grid">
      <div class="calc-inputs">
        <div class="input-row">
          <div class="input-group">
            <label for="zakatCurrency">Currency</label>
            <select id="zakatCurrency">
              <option value="PKR" selected>PKR (Pakistani Rupee)</option>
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

        <div class="input-row">
          <div class="input-group">
            <label for="zakatSilverPerGram">Silver Price / Gram (Required for Silver Nisab)</label>
            <div class="input-wrap">
              <span class="input-prefix" id="zakatCurrRate1">PKR</span>
              <input type="number" id="zakatSilverPerGram" min="0" step="any" placeholder="e.g. 310">
            </div>
          </div>
          <div class="input-group">
            <label for="zakatGoldPerGram">Gold 24K Price / Gram (Required for Gold Nisab)</label>
            <div class="input-wrap">
              <span class="input-prefix" id="zakatCurrRate2">PKR</span>
              <input type="number" id="zakatGoldPerGram" min="0" step="any" placeholder="e.g. 24000">
            </div>
          </div>
        </div>

        <div class="input-group">
          <label for="zakatRateDate">Market Rate Date</label>
          <input type="date" id="zakatRateDate">
        </div>

        <div class="input-group">
          <label for="zakatCash">Cash in Hand &amp; Bank Balances</label>
          <div class="input-wrap">
            <span class="input-prefix" id="zakatCurr1">PKR</span>
            <input type="number" id="zakatCash" min="0" step="any" placeholder="0">
          </div>
        </div>

        <div class="input-row">
          <div class="input-group">
            <label for="zakatGold">Gold Value (Jewelry / Bullion)</label>
            <div class="input-wrap">
              <span class="input-prefix" id="zakatCurr2">PKR</span>
              <input type="number" id="zakatGold" min="0" step="any" placeholder="0">
            </div>
          </div>
          <div class="input-group">
            <label for="zakatSilver">Silver Value</label>
            <div class="input-wrap">
              <span class="input-prefix" id="zakatCurr3">PKR</span>
              <input type="number" id="zakatSilver" min="0" step="any" placeholder="0">
            </div>
          </div>
        </div>

        <div class="input-row">
          <div class="input-group">
            <label for="zakatInvestments">Shares, Mutual Funds &amp; Business Stock</label>
            <div class="input-wrap">
              <span class="input-prefix" id="zakatCurr4">PKR</span>
              <input type="number" id="zakatInvestments" min="0" step="any" placeholder="0">
            </div>
          </div>
          <div class="input-group">
            <label for="zakatLiabilities">Short-Term Debts &amp; Due Bills</label>
            <div class="input-wrap">
              <span class="input-prefix" id="zakatCurr5">PKR</span>
              <input type="number" id="zakatLiabilities" min="0" step="any" placeholder="0">
            </div>
          </div>
        </div>

        <div class="calc-actions">
          <button type="button" class="btn-secondary" id="resetZakatForm">Clear All</button>
          <button type="button" class="btn-primary" id="copyZakatResult">Copy Summary</button>
        </div>
      </div>

      <div class="calc-results" aria-live="polite">
        <div class="result-primary-card">
          <span class="result-label">Annual Zakat Payable (2.5%)</span>
          <div class="result-primary-value" id="resZakatDue">—</div>
          <span class="result-sub" id="resZakatStatus">Enter today's per-gram rate and your assets to calculate</span>
        </div>

        <div class="result-breakdown">
          <div class="result-row">
            <span>Total Zakatable Assets</span>
            <strong id="resZakatAssets">—</strong>
          </div>
          <div class="result-row">
            <span>Less: Deductible Liabilities</span>
            <strong id="resZakatDebt">—</strong>
          </div>
          <div class="result-row">
            <span>Net Zakatable Wealth</span>
            <strong id="resZakatNet">—</strong>
          </div>
          <div class="result-row">
            <span>Applicable Nisab Threshold</span>
            <strong id="resZakatNisab">Enter metal rate/g</strong>
          </div>
          <div class="result-row">
            <span>Rate Reference Date</span>
            <strong id="resZakatDate">—</strong>
          </div>
        </div>
      </div>
    </div>
  </form>
faqs:
  - q: "What is the exact Nisab weight for Gold and Silver?"
    a: "According to classical Islamic jurisprudence (AAOIFI & State Bank of Pakistan Zakat standards), the Gold Nisab is 87.48 grams (7.5 tolas) of pure 24K gold, and the Silver Nisab is 612.36 grams (52.5 tolas) of pure silver. Multiply these gram weights by today's local per-gram market rate to get the exact cash Nisab."
  - q: "What happens if my savings are below the Nisab threshold?"
    a: "If your net zakatable wealth after subtracting immediate due debts is less than the applicable Nisab threshold, no Zakat is obligatory (PKR 0 due). For example, if silver is PKR 310/gram, the Silver Nisab is PKR 189,832—someone with PKR 100,000 in savings owes zero Zakat."
  - q: "Should I use the Silver Nisab or Gold Nisab for cash savings?"
    a: "Most scholars recommend using the Silver Nisab (612.36g) when calculating Zakat on cash and mixed assets because its lower threshold ensures more eligible wealth is shared with those in need."
  - q: "Are personal homes, daily-use vehicles, and household furniture subject to Zakat?"
    a: "No. Personal residences, everyday clothing, household appliances, and vehicles used for personal transport are exempt from Zakat unless held specifically for commercial resale."
---

## How Zakat Is Calculated

Zakat is an annual obligation of **2.5% (1/40th)** on net zakatable wealth that remains at or above the **Nisab** threshold for one complete Islamic lunar year (*Hawl*, 354 days). Because gold and silver prices fluctuate daily, entering your local bullion market's current per-gram price ensures your Nisab threshold matches the exact date of your calculation.

### Standard Zakat Formula

$$\text{Net Zakatable Wealth} = (\text{Cash} + \text{Gold} + \text{Silver} + \text{Investments}) - \text{Due Liabilities}$$

$$\text{Applicable Nisab} = \begin{cases} 612.36 \times \text{Silver Price per Gram} & \text{(Silver Standard)} \\ 87.48 \times \text{Gold 24K Price per Gram} & \text{(Gold Standard)} \end{cases}$$

$$\text{Zakat Payable} = \begin{cases} \text{Net Zakatable Wealth} \times 0.025 & \text{if Net Wealth} \ge \text{Nisab} \\ 0 & \text{if Net Wealth} < \text{Nisab} \end{cases}$$

---

## Illustrative Worked Example (PKR)

Suppose on **8 December 2026**, you check your local bullion rate and enter an illustrative silver rate of **PKR 310 per gram** under the **Silver Nisab (612.36g)** standard:

1. **Calculate Silver Nisab:** $612.36\text{ g} \times \text{PKR } 310 = \text{PKR } 189,831.60$
2. **Sum Zakatable Assets:**
   * Cash & bank savings: **PKR 450,000**
   * Gold jewelry value: **PKR 120,000**
   * Short-term credit card / utility debt due: **PKR 20,000**
3. **Net Zakatable Wealth:** $\text{PKR } 450,000 + \text{PKR } 120,000 - \text{PKR } 20,000 = \text{PKR } 550,000$
4. **Compare Against Nisab:** Since $\text{PKR } 550,000 \ge \text{PKR } 189,832$, Zakat is obligatory.
5. **Annual Zakat Due (2.5%):** $\text{PKR } 550,000 \times 0.025 = \mathbf{\text{PKR } 13,750}$

*(Note: If your net wealth were PKR 100,000 at the same silver rate, it would fall below the PKR 189,832 Nisab threshold and **PKR 0** Zakat would be due.)*

---

## Important Limitations & Guidance

* **Hawl (One Lunar Year):** Wealth must stay above Nisab across one full Hijri year. Temporary dips below Nisab during the year may reset the lunar cycle depending on your school of jurisprudence (*fiqh*).
* **Long-Term Loans vs. Immediate Bills:** Only debts and installments currently due or payable within the current cycle are deducted—do not subtract the entire multi-year principal of a long-term mortgage.
* **Scholar Consultation:** For complex business inventory, agricultural produce (*Ushr*), or retirement/provident fund rules, consult a qualified Islamic scholar.
