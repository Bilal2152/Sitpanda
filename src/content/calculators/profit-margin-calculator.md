---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="pmCurrency">Currency</label>
        <div class="input-row">
          <select id="pmCurrency">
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
        <label for="pmCost">Cost Price</label>
        <div class="input-row">
          <span class="input-prefix" id="pfxPmCost">USD</span>
          <input type="number" id="pmCost" value="800" min="0" step="any">
        </div>
      </div>

      <div class="form-group">
        <label for="pmSelling">Selling Price</label>
        <div class="input-row">
          <span class="input-prefix" id="pfxPmSelling">USD</span>
          <input type="number" id="pmSelling" value="1000" min="0" step="any">
        </div>
      </div>

      <p class="data-source-note">Margin is profit as a share of the selling price; markup is profit as a share of cost. They are not the same number.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Gross Profit</div>
      <div class="result-primary-value" id="resPmProfit">USD 200</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Gross Margin (of Selling Price)</span>
          <strong id="resPmMargin">20.00%</strong>
        </div>
        <div class="breakdown-row">
          <span>Markup (on Cost)</span>
          <strong id="resPmMarkup">25.00%</strong>
        </div>
        <div class="breakdown-row">
          <span>Status</span>
          <strong id="resPmStatus">Profit</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyPmResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetPmForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "What is the difference between profit margin and markup?"
    a: "Margin divides profit by the selling price, while markup divides profit by the cost price. Buying at USD 800 and selling at USD 1,000 gives USD 200 profit: that is a 25% markup on cost but only a 20% margin on the selling price."
  - q: "How do you calculate gross profit margin?"
    a: "Subtract the cost price from the selling price to get profit, then divide by the selling price and multiply by 100: Margin = [(Selling − Cost) ÷ Selling] × 100."
  - q: "Can profit margin be negative?"
    a: "Yes. If you sell below cost, profit, margin, and markup are all negative. Selling an item that cost USD 1,000 for USD 800 is a USD 200 loss, a −25% margin, and a −20% markup."
  - q: "What margin do I get if I add a 50% markup to my cost?"
    a: "A 50% markup does not give a 50% margin. Cost USD 100 with 50% markup sells for USD 150, so the USD 50 profit is 50 ÷ 150 = 33.33% of the selling price — a 33.33% margin."
---

## How to Use the Profit Margin Calculator

1. **Select Currency:** Choose **USD** (the default), **GBP**, **EUR**, **AED**, **SAR**, **INR**, or **PKR**. The maths is identical in every currency.
2. **Enter the Cost Price:** What you paid for the item, including purchase price and any direct cost of getting it ready to sell, in USD.
3. **Enter the Selling Price:** The price your customer actually pays, after any discount you give at the counter.
4. **Read the Result:** The panel shows your gross profit amount, your gross margin as a percentage of the selling price, your markup as a percentage of cost, and whether the sale is a profit, a loss, or break-even.

## Profit Margin vs Markup: The Key Difference

Margin and markup describe the same profit from two different bases, and confusing them is one of the most common pricing mistakes in small shops and online stores. **Markup** answers: "How much did I add on top of my cost?" **Margin** answers: "How much of every unit of revenue I take in is actually profit?" Because the selling price is larger than the cost whenever you make a profit, the margin percentage is always smaller than the markup percentage for the same sale.

<p class="formula-block">Gross Profit = Selling Price − Cost Price</p>

<p class="formula-block">Gross Margin % = (Gross Profit ÷ Selling Price) × 100</p>

<p class="formula-block">Markup % = (Gross Profit ÷ Cost Price) × 100</p>

### Worked Examples

- **A 25% markup is a 20% margin:** You buy an item for **USD 800** and sell it for **USD 1,000**. Profit is USD 200. Markup = 200 ÷ 800 = **25.00%**, but margin = 200 ÷ 1,000 = **20.00%**. If you planned your expenses assuming "25% profit" on sales revenue, you would overestimate your earnings — only 0.20 of every 1 unit taken in is profit.
- **Selling at a loss:** You buy for **USD 1,000** but have to clear stock at **USD 800**. Profit is **−USD 200**, margin is −200 ÷ 800 = **−25.00%**, and markup is −200 ÷ 1,000 = **−20.00%**. The status shows **Loss**.
- **Break-even:** Cost and selling price are both **USD 1,000**. Profit, margin, and markup are all zero, and the status shows **Break-even** — you recovered your cost but earned nothing.

## Assumptions & Limitations

- This is a **gross** margin: it covers only the direct cost of the item. Rent, salaries, delivery, packaging, payment fees, taxes, and returns must still come out of this profit before you reach net profit.
- Both prices must be greater than zero. Enter the cost and selling price for a single unit, or totals for a batch — the percentages are identical either way as long as both figures cover the same quantity.
- Results are rounded for display: profit to the nearest whole currency unit and percentages to two decimal places.

## Sources

The formulas, thresholds and methods above follow these references:

- [U.S. Small Business Administration (SBA)](https://www.sba.gov/) — small-business guidance on pricing, margins and markup.
- [U.S. Federal Trade Commission (FTC)](https://www.ftc.gov/) — consumer-protection guidance on financing offers and total cost.
