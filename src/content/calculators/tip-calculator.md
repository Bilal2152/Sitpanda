---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="tipCurrency">Currency</label>
        <div class="input-row">
          <select id="tipCurrency">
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
        <label for="tipBill">Bill Amount (before tax)</label>
        <div class="input-row">
          <span class="input-prefix" id="tipCurr1">USD</span>
          <input type="number" id="tipBill" value="100" min="0" step="any">
        </div>
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label for="tipPercent">Tip Percentage</label>
          <div class="input-row">
            <input type="number" id="tipPercent" value="15" min="0" step="any">
            <span class="input-suffix">%</span>
          </div>
        </div>
        <div class="form-group">
          <label for="tipPeople">Number of People</label>
          <div class="input-row">
            <input type="number" id="tipPeople" value="4" min="1" step="1">
          </div>
        </div>
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label for="tipTax">Tax Percentage (optional)</label>
          <div class="input-row">
            <input type="number" id="tipTax" value="0" min="0" step="any">
            <span class="input-suffix">%</span>
          </div>
        </div>
        <div class="form-group">
          <label for="tipRound">Round Per Person</label>
          <div class="input-row">
            <select id="tipRound">
              <option value="none" selected>Exact amount</option>
              <option value="up">Round up to whole unit</option>
            </select>
          </div>
        </div>
      </div>
      <p class="data-source-note">Tip customs vary by country: 15–20% is standard in the US, while many other countries include a service charge in the bill.</p>
    </div>
    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Each Person Pays</div>
      <div class="result-primary-value" id="resTipPerPerson">USD 28.75</div>
      <div class="result-breakdown">
        <div class="breakdown-row"><span>Tip Amount</span><strong id="resTipAmount">USD 15.00</strong></div>
        <div class="breakdown-row"><span>Tax Amount</span><strong id="resTipTax">USD 0.00</strong></div>
        <div class="breakdown-row"><span>Total Bill</span><strong id="resTipTotal">USD 115.00</strong></div>
      </div>
      <p class="data-source-note" id="tipSplitNote" hidden></p>
      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyTipResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetTipForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How much is a 15% tip on a $100 bill split 4 ways?"
    a: "The tip is 0.15 × $100 = $15.00, making the total $115.00. Split between 4 people, each pays $115.00 ÷ 4 = $28.75."
  - q: "Should I tip on the pre-tax or post-tax amount?"
    a: "Common practice is to tip on the pre-tax subtotal, which is what this calculator does: tip and tax are each calculated on the bill amount you enter. Tipping on the post-tax total is also acceptable and slightly more generous."
  - q: "What is a standard tip percentage?"
    a: "In the United States, 15–20% for table service is standard, with 20% common for good service. In much of Europe and Asia a service charge may already be included, and rounding up is enough. Always check the bill for an included service charge first."
  - q: "How does rounding up per person work?"
    a: "Each person's share is rounded up to the next whole dollar (an exact whole dollar stays as it is), which makes collecting cash easier and adds a little extra to the tip. For example, $28.75 per person becomes $29.00."
---

## How to Use the Tip & Bill Split Calculator

1. **Enter the bill amount** before tax, exactly as printed on the receipt subtotal.
2. **Choose a tip percentage** — 15% is a common baseline, 20% for great service, 10% for counter service in many places.
3. **Enter how many people are splitting** and, if your receipt adds tax separately, the **tax percentage**.
4. Optionally **round each share up** to a whole dollar so nobody is hunting for coins.

## Tip Formula

<p class="formula-block">Tip = Bill × (Tip % ÷ 100)</p>

<p class="formula-block">Per Person = (Bill + Tip + Tax) ÷ People</p>

### Worked Examples

- **Dinner for four:** A $100 bill with a 15% tip adds $15.00, for a $115.00 total. Each of the 4 people pays **$28.75**.
- **With tax:** A $200 bill, 20% tip and 10% tax: tip = $40.00, tax = $20.00, total = $260.00. Split 5 ways, each person pays **$52.00**.
- **Quick mental maths:** For a 20% tip, move the decimal point one place left (10%) and double it. On $86, 10% is $8.60, so 20% is $17.20. For 15%, take 10% plus half of it: $8.60 + $4.30 = $12.90.

## Tipping Around the World

Tipping is cultural, not universal. In the US and Canada, servers rely on tips as a major part of income, so 15–20% is expected. In many European countries service is included and leaving small change or rounding up is normal. In Japan and South Korea, tipping is uncommon and can even cause confusion. Wherever you are, check whether the bill already includes a "service charge" — paying a full tip on top of an included charge means tipping twice. For splitting other shared costs, the [Percentage Calculator](/math/percentage-calculator/) and [Discount Calculator](/everyday/discount-calculator/) cover the related maths.

## Splitting Fairly in Practice

Equal splits work when everyone ordered similarly, but groups often mix appetisers, drinks and mains unevenly. A practical compromise is to split shared items equally and keep expensive extras — a bottle of wine, a premium steak — on the orderer's share. If the restaurant adds a service charge, treat it as the tip unless service was exceptional; adding a full 15–20% on top is double-tipping. For delivery, tipping the driver is separate from any platform service fee, which usually does not go to the driver. When one person pays by card for the whole table, the per-person figure from this calculator is exactly what each friend should transfer — rounding up avoids a trail of small debts.

## Assumptions & Limitations

- The split is equal. If one person ordered much more than the others, an itemised split is fairer.
- Tip and tax are both calculated on the pre-tax bill amount you enter.
- Amounts are shown to the cent. When the total does not divide evenly, a note under the results gives the cent-exact split (for example one person pays $33.34 and two pay $33.33 on a $100 bill split 3 ways) so the shares sum to the total exactly. Rounding up per person collects slightly more than the total, which effectively increases the tip.
