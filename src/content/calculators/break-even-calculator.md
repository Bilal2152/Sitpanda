---
ui: |
  <div class="calc-split"><div class="calc-inputs"><div class="form-group"><label for="beCurrency">Currency</label><div class="input-row"><select id="beCurrency"><option value="USD" selected>USD (US Dollar)</option><option value="GBP">GBP (British Pound)</option><option value="EUR">EUR (Euro)</option><option value="AED">AED (UAE Dirham)</option><option value="SAR">SAR (Saudi Riyal)</option><option value="INR">INR (Indian Rupee)</option><option value="PKR">PKR (Pakistani Rupee)</option></select></div></div><div class="form-group"><label for="beFixed">Fixed Costs (per period)</label><div class="input-row"><span class="input-prefix" id="pfxBeFixed">USD</span><input type="number" id="beFixed" value="50000" step="any"></div></div><div class="form-group"><label for="bePrice">Selling Price per Unit</label><div class="input-row"><span class="input-prefix" id="pfxBePrice">USD</span><input type="number" id="bePrice" value="50" step="any"></div></div><div class="form-group"><label for="beVar">Variable Cost per Unit</label><div class="input-row"><span class="input-prefix" id="pfxBeVar">USD</span><input type="number" id="beVar" value="30" step="any"></div></div><p class="data-source-note">Fixed costs are what you pay even if you sell nothing — rent, salaries, insurance. Variable cost is what each extra unit costs to make or buy.</p></div><div class="result-panel" aria-live="polite"><div class="result-primary-label">Break-Even Point</div><div class="result-primary-value" id="resBeUnits">2,500 units</div><div class="result-breakdown"><div class="breakdown-row"><span>Break-even revenue</span><strong id="resBeRevenue">USD 125,000</strong></div><div class="breakdown-row"><span>Contribution margin per unit</span><strong id="resBeMargin">USD 20</strong></div><div class="breakdown-row"><span>Contribution margin ratio</span><strong id="resBeRatio">40.00%</strong></div></div><div class="calc-actions"><button type="button" class="btn-copy" id="copyBeResult">📋 Copy Result</button><button type="button" class="btn-reset" id="resetBeForm">↺ Reset</button></div></div></div>
faqs:
  - q: "How many units break even with $50,000 fixed costs, $50 price and $30 variable cost?"
    a: "Each unit contributes $50 \u2212 $30 = $20 toward fixed costs, so break-even is $50,000 \u00f7 $20 = 2,500 units, which is $125,000 of revenue. Sell one unit more and you are in profit; one less and you make a loss."
  - q: "What if my price is below my variable cost?"
    a: "Then every sale loses money and no volume can break even \u2014 the calculator shows an error instead of a negative unit count. You must raise the price, cut the variable cost, or both, before volume can help."
  - q: "How do I use break-even for a target profit?"
    a: "Add the target profit to fixed costs and divide by the contribution margin. For a $20,000 profit in the example: ($50,000 + $20,000) \u00f7 $20 = 3,500 units. The same formula prices safety margins \u2014 sales above break-even divided by total sales."
  - q: "What counts as fixed versus variable cost?"
    a: "Fixed costs do not change with volume in the period: rent, salaried staff, insurance, software. Variable costs scale per unit: materials, packaging, per-sale commissions, shipping. Semi-variable costs like utilities should be split or treated as fixed for a conservative estimate."
---

## How to Use the Break-Even Calculator

1. **Select your currency** and enter **fixed costs** for the period — rent, salaries and other costs you pay even at zero sales.
2. Enter the **selling price per unit** and the **variable cost per unit** (materials, packaging, commissions).
3. Read the **break-even units** and **revenue**: the sales level where profit is exactly zero.

## Break-Even Formula

<p class="formula-block">Break-Even Units = Fixed Costs ÷ (Price per Unit − Variable Cost per Unit)</p>

The denominator is the **contribution margin**: what each sale contributes toward fixed costs after its own variable cost. Dividing fixed costs by that contribution gives the number of sales needed to cover them. If price is at or below variable cost, the contribution is zero or negative and break-even is impossible at any volume — the calculator says so rather than printing a meaningless negative quantity.

### Worked Example

With fixed costs of **$50,000**, a price of **$50** and variable cost of **$30**, each unit contributes **$20**, so break-even is $50,000 ÷ $20 = **2,500 units**, or **$125,000** of revenue. The contribution margin ratio is 40%, meaning every $100 of sales contributes $40 toward fixed costs and then profit. Cutting variable cost to $25 raises the contribution to $25 and drops break-even to 2,000 units — often easier than finding 500 extra customers, which is why break-even analysis is as much a cost tool as a sales target.

## Using Break-Even in Decisions

Break-even frames pricing (what price makes a realistic volume profitable?), capacity (can you even produce the break-even quantity?), and risk (how far can sales fall before losses start — the margin of safety). Re-run it whenever rent, wages or material prices change, and run a pessimistic version with lower price or higher costs before committing to a lease or a production run. For services, treat an hour of billable time as the "unit" and its direct cost as variable cost.

## Assumptions & Limitations

- Price and variable cost per unit are assumed constant; bulk discounts and overtime break that assumption at high volume.
- All units produced are assumed sold; unsold inventory is not modelled.
- This is an educational estimate, not business advice. Price products with the [Profit Margin Calculator](/finance/profit-margin-calculator/) and handle sales tax with the [GST / VAT Calculator](/finance/gst-vat-calculator/).

## Sources

The formulas, thresholds and methods above follow these references:

- [U.S. Small Business Administration (SBA)](https://www.sba.gov/) — break-even analysis guidance for small businesses.
- [Federal Trade Commission (FTC)](https://www.ftc.gov/) — business guidance on pricing and cost claims.

