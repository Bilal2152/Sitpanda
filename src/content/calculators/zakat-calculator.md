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

        <p class="data-source-note" id="zakatRateNote" aria-live="polite">Loading live gold and silver spot rates… If they cannot load, example rates dated 20 December 2026 are prefilled in PKR (gold PKR 33,285/g, silver PKR 409/g, silver Nisab = PKR 250,455.24) — replace them with your local per-gram rate before paying Zakat.</p>
        <div class="calc-actions">
          <button type="button" class="btn-reset" id="zakatRefreshRates">↻ Refresh live rates</button>
        </div>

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
          <span class="result-sub" id="resZakatStatus">Enter your assets to calculate</span>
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
            <strong id="resZakatNisab">PKR 250,455.24</strong>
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
    a: "The Gold Nisab is 87.48 grams of pure 24K gold, and the Silver Nisab is 612.36 grams of pure silver. Multiply these gram weights by the per-gram rate — the calculator prefills the live spot rate where available, or you can enter your local market rate — to get the cash Nisab in your currency."
  - q: "Where do the gold and silver rates come from?"
    a: "When the page loads, the calculator fetches the live spot price from Gold-API.com and converts it from per troy ounce to per gram, showing the source and update time under the rate fields. Spot is the wholesale market price before dealer premiums, so you can overwrite either rate with your local market rate — your entry is never overwritten. For currencies the source does not quote (such as PKR, AED or SAR), the live USD spot is shown labelled as USD and nothing is converted or prefilled; enter your local per-gram rate. If the live load fails, clearly labelled example rates are shown instead."
  - q: "What happens if my savings are below the Nisab threshold?"
    a: "If your net zakatable wealth after subtracting immediate due debts is less than the applicable Nisab threshold, no Zakat is obligatory (PKR 0 due). For example, at an example silver rate of PKR 409/gram, the Silver Nisab is PKR 250,455.24 — someone with PKR 100,000 in savings owes zero Zakat, and even PKR 250,455 exactly is still just below Nisab; Zakat becomes due at PKR 250,455.24, where 2.5% is PKR 6,261.38."
  - q: "Should I use the Silver Nisab or Gold Nisab for cash savings?"
    a: "Many contemporary scholars and Zakat bodies recommend using the Silver Nisab (612.36g) for cash and mixed assets because its lower threshold means more eligible wealth is shared with those in need — AAOIFI Shari'ah Standard No. 35 (Zakah) is the institutional reference for Nisab and zakatable assets, and the Zakat Foundation of America gives the same silver-standard guidance for cash. Schools differ, so follow the scholar or school you trust; this calculator lets you switch standards."
  - q: "Are personal homes, daily-use vehicles, and household furniture subject to Zakat?"
    a: "No. Personal residences, everyday clothing, household appliances, and vehicles used for personal transport are exempt from Zakat unless held specifically for commercial resale."
  - q: "Is Zakat due on rental income and property?"
    a: "A property you live in is exempt. For a property held for rent, most guidance zakats the rental income you still hold on your Zakat date rather than the building itself; property bought for resale is treated as trade stock and zakated on its market value. Confirm your situation with a qualified scholar."
  - q: "How is Zakat calculated on business inventory?"
    a: "Trade goods held for sale are valued at their current market (selling) value on the Zakat date, added to cash and receivables, and debts currently due are deducted. If the net reaches the Nisab, 2.5% is due on the total."
  - q: "Can I pay Zakat in instalments or in advance?"
    a: "Many scholars permit paying Zakat in advance or in instalments during the year, provided the full amount due is paid by the end of the Hawl and the intention is made. Practices differ, so follow the guidance you trust."
---

## How Zakat Is Calculated

Zakat is an annual obligation of **2.5% (1/40th)** on net zakatable wealth that remains at or above the **Nisab** threshold for one complete Islamic lunar year (*Hawl*, 354 days). Because gold and silver prices fluctuate daily, the calculator loads the live spot price (via Gold-API.com, converted from per troy ounce to per gram) so your Nisab threshold matches the date of your calculation — and you can overwrite either rate with your local bullion market's per-gram price, which is never overwritten in return. Your currency is pre-selected from your browser region and can be changed in the selector; for currencies the live source does not quote (such as PKR, AED or SAR) the USD spot is shown labelled as USD, nothing is converted, and you enter your local per-gram rate.

### Standard Zakat Formula

<p class="formula-block">Net Zakatable Wealth = (Cash + Gold + Silver + Investments) − Due Liabilities</p>

<p class="formula-block">Nisab (Silver Standard) = 612.36 × Silver Price per Gram<br>Nisab (Gold Standard) = 87.48 × Gold 24K Price per Gram</p>

<p class="formula-block">Zakat Payable = Net Zakatable Wealth × 2.5% &nbsp;if Net Wealth ≥ Nisab<br>Zakat Payable = 0 &nbsp;if Net Wealth &lt; Nisab</p>

---

## Illustrative Worked Example (PKR)

Using an **example silver rate of PKR 409 per gram, dated 20 December 2026** (an illustration only — replace it with your local rate on the day you calculate) under the **Silver Nisab (612.36g)** standard:

1. **Calculate Silver Nisab:** 612.36 g × PKR 409 = PKR 250,455.24
2. **Sum Zakatable Assets:**
   * Cash & bank savings: **PKR 450,000**
   * Gold jewelry value: **PKR 120,000**
   * Short-term credit card / utility debt due: **PKR 20,000**
3. **Net Zakatable Wealth:** PKR 450,000 + PKR 120,000 - PKR 20,000 = PKR 550,000
4. **Compare Against Nisab:** Since PKR 550,000 ≥ PKR 250,455.24, Zakat is obligatory.
5. **Annual Zakat Due (2.5%):** PKR 550,000 × 0.025 = **PKR 13,750**

*(Note: If your net wealth were PKR 100,000 at the same silver rate, it would fall below the PKR 250,455.24 Nisab threshold and **PKR 0** Zakat would be due.)*

---


## Gold Nisab vs Silver Nisab at the Example Rates

The Nisab can be measured against either metal, and the two thresholds are far apart at today's relative prices. Using this page's prefilled **example rates, dated 20 December 2026** — gold PKR 33,285 per gram and silver PKR 409 per gram, both illustrations only which you should replace with your local rate:

| Standard | Nisab weight | Example rate | Nisab in PKR | Zakat due exactly at Nisab |
| --- | ---: | ---: | ---: | ---: |
| Silver | 612.36 g | PKR 409/g | PKR 250,455.24 | PKR 6,261.38 |
| Gold | 87.48 g | PKR 33,285/g | PKR 2,911,771.80 | PKR 72,794.30 |

The gold threshold is more than eleven times the silver one at these example rates, which is why the choice of standard changes the answer for many households: net wealth of PKR 1,000,000 is well above the silver Nisab (Zakat PKR 25,000) but below the gold Nisab. Many contemporary scholars and Zakat bodies apply the silver standard to cash and mixed assets, as the lower threshold means more wealth reaches eligible recipients (see Sources below); if you follow a scholar or school that uses the gold standard for cash, compare your net wealth against PKR 2,911,771.80 at these example rates instead. Either way, update the per-gram rates on the day you calculate — a stale rate moves the threshold and can flip the result near the boundary.

## Worked Examples by Asset Mix

Each row uses the silver Nisab of PKR 250,455.24 from the example silver rate above; only debts currently due are deducted:

| Situation | Net zakatable wealth | Zakat due (2.5%) |
| --- | ---: | ---: |
| Cash savings PKR 450,000 only | PKR 450,000 | PKR 11,250 |
| Cash 450,000 + gold 120,000 − due debt 20,000 | PKR 550,000 | PKR 13,750 |
| Cash 300,000 + gold 150,000 + silver 50,000 + investments 400,000 − due debts 100,000 | PKR 800,000 | PKR 20,000 |
| Cash 200,000 + trade stock 800,000 − due supplier bills 150,000 | PKR 850,000 | PKR 21,250 |
| Cash savings PKR 100,000 only | PKR 100,000 | PKR 0 (below Nisab) |

Notice the last row: below the Nisab, no Zakat is obligatory at all, however close the amount is — the 2.5% applies to the whole net wealth once the threshold is met, not only to the portion above it. Zakat is due at or above Nisab: at exactly PKR 250,455.24 of net wealth, Zakat of PKR 6,261.38 is due — while PKR 250,455 exactly is 24 paisa below Nisab, so nothing is due. The calculator compares to the cent and shows Nisab to the cent for this reason. For a step-by-step walkthrough of each asset type, see our guide [How to Calculate Zakat on Cash, Gold, Silver & Investments](/guides/zakat-calculation-complete-guide/). For savings, gold and business stock specifically, see [Zakat on Savings, Gold and Business Assets Explained](/guides/zakat-on-savings-gold-and-business-assets/).

## Valuing Gold and Silver You Own

Enter the current market value of metal you hold, not what you paid for it. At the example rates, common holdings are worth:

| Holding | Value at example rate | Zakat on that holding alone |
| --- | ---: | ---: |
| 10 g gold | PKR 332,850 | PKR 8,321 |
| 20 g gold | PKR 665,700 | PKR 16,642 |
| 50 g gold | PKR 1,664,250 | PKR 41,606 |
| 100 g gold | PKR 3,328,500 | PKR 83,212 |
| 500 g silver | PKR 204,500 | PKR 0 (below the PKR 250,455.24 silver Nisab on its own) |
| 1,000 g silver | PKR 409,000 | PKR 10,225 |

The last column assumes the silver Nisab and no other zakatable wealth: 500 g of silver alone (PKR 204,500) is below Nisab, so no Zakat is due on it alone — it only counts once your total net wealth reaches Nisab, when 2.5% applies to the whole amount. Jewellery rules differ between schools of jurisprudence — some exempt personal-use gold jewellery, others zakat it like bullion — so include it according to the guidance you follow. Purity matters too: 22-karat gold contains 22/24 pure gold, so value it at the 22K rate or convert to pure-gold weight first. The [GST / VAT Calculator](/finance/gst-vat-calculator/) can strip tax out of a jeweller's invoice if you need the metal value alone.

## Hawl: The One-Lunar-Year Rule

Zakat is assessed once per Hawl — one complete Islamic lunar year of about 354 days — on wealth that has remained at or above the Nisab. Many people fix a personal Zakat date, often in Ramadan, and value everything they own on that same date each year; income received during the year is then simply included in the balance on that date rather than tracked coin by coin. If wealth dips below the Nisab mid-year, schools differ on whether the Hawl restarts, so treat the calculator's snapshot as the amount due on your chosen date and confirm edge cases with a qualified scholar. Planning the payment alongside other annual obligations is easier with the [Savings Goal Calculator](/finance/savings-goal-calculator/), and if you hold wealth in several currencies, convert each balance at the day's rate before totalling — the [Currency Converter](/finance/currency-converter/) handles the arithmetic with a rate you enter.

## Important Limitations & Guidance

* **Hawl (One Lunar Year):** Wealth must stay at or above Nisab across one full Hijri year. Temporary dips below Nisab during the year may reset the lunar cycle depending on your school of jurisprudence (*fiqh*).
* **Long-Term Loans vs. Immediate Bills:** Only debts and installments currently due or payable within the current cycle are deducted—do not subtract the entire multi-year principal of a long-term mortgage.
* **Scholar Consultation:** For complex business inventory, agricultural produce (*Ushr*), or retirement/provident fund rules, consult a qualified Islamic scholar.

## Sources

The Nisab weights, 2.5% rate and Hawl method above follow these references. The PKR example rates on this page are dated 20 December 2026 and are illustrations only, not live prices:

- [AAOIFI Shari'ah Standards (1–61), including Standard No. 35 (Zakah)](https://aaoifi.com/announcement/draft-english-translation-of-aaoifi-shariah-standards-1-61/?lang=en) — AAOIFI's Zakah standard covers Nisab and zakatable assets; note AAOIFI describes this English translation as a draft, with the Arabic text official.
- [Zakat Foundation of America](https://www.zakat.org/) — Zakat guidance on the 2.5% rate, Nisab thresholds and Hawl.
