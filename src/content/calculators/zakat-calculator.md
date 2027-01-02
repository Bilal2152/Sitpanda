---
slug: zakat-calculator
silo: finance
title: "Zakat Calculator 2026 — Nisab, Gold, Silver, Salary & Cash"
shortTitle: "Zakat Calculator"
h1: "Zakat Calculator 2026 — Nisab, Gold, Silver, Salary & Cash"
metaDescription: "Zakat calculator for 2026: work out 2.5% Zakat on cash, savings, salary, gold and silver against the gold (87.48g) or silver (612.36g) Nisab, with live spot rates."
answerBox: "Zakat is 2.5% (1/40th) of net zakatable wealth held for one full lunar year (Hawl) once it meets or exceeds the Nisab threshold—87.48 grams of pure gold or 612.36 grams of pure silver."
lastReviewed: "2026-12-25"
keywords: ["zakat calculator", "zakat calculator 2026", "how to calculate zakat", "zakat on gold", "zakat on money", "zakat on salary", "zakat on savings", "nisab calculator"]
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
  - q: "How much Zakat on 1 lakh rupees in Pakistan?"
    a: "2.5% of 1 lakh (PKR 100,000) is PKR 2,500 — but only if your total net zakatable wealth reaches the Nisab. At the example silver rate of PKR 409/gram, the silver Nisab is about PKR 250,455, so PKR 100,000 on its own is below Nisab and no Zakat is due on it alone. If that 1 lakh is part of larger savings, gold or other zakatable wealth that together reaches Nisab, then 2.5% applies to the whole net total, including PKR 2,500 for that 1 lakh. Enter your local silver or gold rate in the calculator for today's Nisab."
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
  - q: "How much is the Nisab in 2026?"
    a: "There is no single fixed cash Nisab for 2026, because the Nisab is a weight of metal: 87.48g of gold or 612.36g of silver, priced on the day you calculate. As a dated snapshot, at the USD spot rates on 25 December 2026 (gold $3,638.10 and silver $42.75 per troy ounce via Gold-API.com) the silver Nisab was about $841.65 and the gold Nisab about $10,232.33. Use the live rate loaded in the calculator, or your local per-gram rate, for your own date and currency."
  - q: "Is Zakat due on salary?"
    a: "Salary itself is not taxed monthly for Zakat. What counts is the money you still hold on your Zakat date: if your total net zakatable wealth (saved salary, cash, gold and other assets minus due debts) is at or above the Nisab and has been for a lunar year, 2.5% is due on that total. For example, net savings of 600,000 on your Zakat date owe 15,000, whether the money came from salary or elsewhere. Some people instead pay 2.5% of each salary payment as an advance; practices differ, so follow the guidance you trust."
  - q: "How do I calculate Zakat on savings and cash in the bank?"
    a: "Add cash at home, bank and savings-account balances, and money owed to you that you expect to recover, then deduct debts currently due. If the net is at or above the Nisab, Zakat is 2.5% of the whole net amount: net savings of 300,000 owe 7,500, and 1,000,000 owes 25,000. Profit or interest credited to the account is part of the balance on your Zakat date; how interest itself should be treated is a question for a qualified scholar."
  - q: "How is Zakat calculated on gold jewellery, tolas and karats?"
    a: "Value the pure-gold content at today's rate. One tola is 11.6638 grams, so the gold Nisab of 87.48g is 7.5 tolas, and the silver Nisab of 612.36g is 52.5 tolas. For karats, multiply the weight by karat/24: 20g of 22K gold contains 18.333g of pure gold. At an example 24K rate of PKR 33,285/g that is PKR 610,225, and 2.5% of it is PKR 15,255.62 if your total net wealth reaches the Nisab. Whether personal-use jewellery is zakatable differs between schools; include it according to the guidance you follow."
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

Notice the last row: below the Nisab, no Zakat is obligatory at all, however close the amount is — the 2.5% applies to the whole net wealth once the threshold is met, not only to the portion above it. Zakat is due at or above Nisab: at exactly PKR 250,455.24 of net wealth, Zakat of PKR 6,261.38 is due — while PKR 250,455 exactly is 24 paisa below Nisab, so nothing is due. The calculator compares to the cent and shows Nisab to the cent for this reason. For a step-by-step walkthrough of each asset type, see our guide [How to Calculate Zakat on Cash, Gold, Silver & Investments](/guides/zakat-calculation-complete-guide/). For shop inventory, receivables and partnership shares specifically, see [Zakat on Business Assets: Inventory, Receivables & Debts](/guides/zakat-on-savings-gold-and-business-assets/).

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

## Zakat in 2026: What the Nisab Is Worth

Searches for a "2026 Zakat calculator" usually mean one thing: *what is the Nisab in money right now?* The honest answer is that the Nisab is a weight, not a fixed cash figure — 87.48g of gold or 612.36g of silver — so its cash value moves with metal prices and differs by currency. Any page quoting one fixed 2026 Nisab amount without a date and a rate is quoting a stale number.

As a dated snapshot, at the USD spot prices on **25 December 2026** (gold $3,638.10 and silver $42.75 per troy ounce, via Gold-API.com; one troy ounce is 31.1035g):

| Standard | Nisab weight | Spot rate (25 Dec 2026) | Nisab in USD | Zakat due exactly at Nisab |
| --- | ---: | ---: | ---: | ---: |
| Silver | 612.36 g | $1.37444/g | $841.65 | $21.04 |
| Gold | 87.48 g | $116.96763/g | $10,232.33 | $255.81 |

These are wholesale spot values before dealer premiums, shown to fix the scale — for your own calculation use the live rate the calculator loads, or better, your local market's per-gram rate in your own currency on your Zakat date. The method is identical in every currency: Nisab weight × your per-gram rate. That is also how the PKR example above works (612.36 × PKR 409 = PKR 250,455.24 at the example rate dated 20 December 2026), and the same arithmetic serves GBP, EUR, AED, SAR, INR or any other currency once you enter its per-gram rate — no separate country page is needed, because only the rate changes.

Timing note: many people fix their Zakat date in Ramadan. Ramadan 2026 fell in February–March 2026; the next Ramadan is expected in February 2027, subject to moon sighting. Your obligation runs on your own Hawl date, not the calendar year, so a December calculation like this snapshot is for planning or for a Hawl ending now.

## Zakat on Salary, Savings and Money in the Bank

Zakat is not a monthly tax on salary. It is assessed on the wealth you **hold** on your Zakat date, after a full lunar year at or above the Nisab. Saved salary, cash at home, bank and savings-account balances, and recoverable money owed to you all count together; debts currently due come off. The source of the money does not change the rate:

| Net zakatable wealth on your Zakat date | Zakat due (2.5%) |
| ---: | ---: |
| 250,455.24 (exactly the example silver Nisab above) | 6,261.38 |
| 300,000 | 7,500 |
| 600,000 | 15,000 |
| 1,000,000 | 25,000 |

So if you saved from salary through the year and hold net savings of 600,000 on your Zakat date, the Zakat is 15,000 — the same as if the 600,000 came from a business or a gift held for the year. Two practical points follow. First, money received during the year does not need its own separate anniversary under the common fixed-date method: it is simply part of the balance on your date. Second, if paying in one amount is difficult, many scholars permit advance or instalment payments during the year provided the full amount is paid by the end of the Hawl — 15,000 spread over twelve months is 1,250 a month — but practices differ, so confirm with the scholar you follow. Profit credited to a savings account is part of the balance on the date; the separate question of how interest income itself should be treated needs qualified guidance.

For the step-by-step method with each asset type, see [How to Calculate Zakat on Cash, Gold, Silver & Investments](/guides/zakat-calculation-complete-guide/); to plan saving the amount through the year, the [Savings Goal Calculator](/finance/savings-goal-calculator/) works backwards from a target.

## Zakat on Gold: Tolas, Troy Ounces and Karats

Gold is quoted in different units in different markets, and mixing them up moves the Nisab by large factors. The conversions that matter:

| Unit | Grams | Gold Nisab (87.48g) | Silver Nisab (612.36g) |
| --- | ---: | ---: | ---: |
| 1 tola | 11.6638 g | 7.5 tolas | 52.5 tolas |
| 1 troy ounce | 31.1035 g | 2.81 troy oz | 19.69 troy oz |

Purity matters as much as weight. Karat is parts of pure gold out of 24, so pure-gold weight = total weight × karat/24. For a 20g piece at the example 24K rate of PKR 33,285/g used above:

| 20g piece | Pure gold content | Value at example rate | 2.5% of that value |
| --- | ---: | ---: | ---: |
| 24K | 20.000 g | PKR 665,700 | PKR 16,642.50 |
| 22K | 18.333 g | PKR 610,225 | PKR 15,255.62 |
| 21K | 17.500 g | PKR 582,487.50 | PKR 14,562.19 |
| 18K | 15.000 g | PKR 499,275 | PKR 12,481.88 |

The last column is what that piece contributes **if** your total net wealth reaches the Nisab; below the Nisab nothing is due on any single item. Whether gold jewellery worn for personal use is zakatable at all differs between schools of jurisprudence — some exempt it, others zakat it like bullion — so include or exclude it according to the guidance you follow, and value it by pure-gold content rather than the jeweller's invoice total, which includes making charges and tax. The [Unit Converter](/everyday/unit-converter/) converts tolas, ounces and grams if your scale reports a different unit.

## Near the Nisab line, debts decide — an arithmetic example

The hardest Zakat questions I see are not about the 2.5% rate; they are about which side of the Nisab line a household falls on once debts are counted. Using this page's dated example silver rate of PKR 300 per gram purely for arithmetic, the silver Nisab is 612.36 × 300 = PKR 183,708. A person holding PKR 190,000 in cash and owing PKR 20,000 that is due now has net zakatable wealth of PKR 170,000 on the common approach of deducting due debts — below that example Nisab. Without the debt, the same cash is above it, and 2.5% of PKR 190,000 would be PKR 4,750.

I am showing the arithmetic, not issuing a ruling: which debts are deductible, whether gold or silver Nisab applies to you, and how salary is timed are matters scholars differ on, and this page's sources section names the standard it follows. If you are within a small margin of the line, write down assets, due debts and the rate date, then confirm with a qualified scholar before paying — a one-line summary from any calculator, including mine, is not a fatwa.

## Important Limitations & Guidance

* **Hawl (One Lunar Year):** Wealth must stay at or above Nisab across one full Hijri year. Temporary dips below Nisab during the year may reset the lunar cycle depending on your school of jurisprudence (*fiqh*).
* **Long-Term Loans vs. Immediate Bills:** Only debts and installments currently due or payable within the current cycle are deducted—do not subtract the entire multi-year principal of a long-term mortgage.
* **Scholar Consultation:** For complex business inventory, agricultural produce (*Ushr*), or retirement/provident fund rules, consult a qualified Islamic scholar.

## Sources

The Nisab weights, 2.5% rate and Hawl method above follow these references. The PKR example rates on this page are dated 20 December 2026 and are illustrations only, not live prices:

- [AAOIFI Shari'ah Standards (1–61), including Standard No. 35 (Zakah)](https://aaoifi.com/announcement/draft-english-translation-of-aaoifi-shariah-standards-1-61/?lang=en) — AAOIFI's Zakah standard covers Nisab and zakatable assets; note AAOIFI describes this English translation as a draft, with the Arabic text official.
- [Zakat Foundation of America](https://www.zakat.org/) — Zakat guidance on the 2.5% rate, Nisab thresholds and Hawl.
