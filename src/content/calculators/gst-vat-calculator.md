---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="gstMode">Calculation Mode</label>
        <div class="input-row">
          <select id="gstMode">
            <option value="add" selected>Add tax to price (price excludes tax)</option>
            <option value="extract">Extract tax from price (price includes tax)</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="gstAmount">Amount</label>
        <div class="input-row">
          <span class="input-prefix">PKR</span>
          <input type="number" id="gstAmount" value="10000" min="0" step="any">
        </div>
      </div>

      <div class="form-group">
        <label for="gstRate">GST / VAT Rate</label>
        <div class="input-row">
          <input type="number" id="gstRate" value="18" min="0" max="100" step="any">
          <span class="input-suffix">%</span>
        </div>
      </div>

      <p class="data-source-note">Pakistan's standard GST rate on goods is 18% (Sales Tax Act 1990, section 3(1); unchanged by the Finance Act 2026, reviewed 20 Dec 2026). Services are taxed provincially, typically at 15–16%. The rate is editable because reduced, zero-rated, and exempt categories exist. This calculator is not tax advice.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label" id="resGstPrimaryLabel">Total incl. Tax</div>
      <div class="result-primary-value" id="resGstPrimary">PKR 11,800</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Tax Amount</span>
          <strong id="resGstTax">PKR 1,800</strong>
        </div>
        <div class="breakdown-row">
          <span>Net Amount (excl. Tax)</span>
          <strong id="resGstNet">PKR 10,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Tax Rate</span>
          <strong id="resGstRate">18.00%</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyGstResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetGstForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How do I add 18% GST to a price in Pakistan?"
    a: "Multiply the tax-exclusive price by 18% to find the tax, then add it. On PKR 10,000 the GST is 0.18 × 10,000 = PKR 1,800, so the total including tax is PKR 11,800. Pakistan's standard GST rate on goods is 18% under section 3(1) of the Sales Tax Act 1990."
  - q: "How do I extract GST from a tax-inclusive price?"
    a: "Divide the inclusive price by 1.18 (for an 18% rate) to get the net price, then subtract. PKR 11,800 ÷ 1.18 = PKR 10,000 net, so the tax inside it is PKR 1,800. Do not simply take 18% of PKR 11,800 — that gives PKR 2,124, which overstates the tax."
  - q: "Is the GST rate 18% on everything in Pakistan?"
    a: "No. The standard 18% rate applies to goods, while services are taxed by the provinces, typically at 15–16% depending on the province and service. Some goods are reduced-rate, zero-rated, or exempt, which is why the rate field in this calculator is editable. Check the rate that applies to your supply, and treat this tool as arithmetic help, not tax advice."
  - q: "What is the difference between GST and VAT?"
    a: "They are both consumption taxes charged on the value added at each stage of supply, with businesses generally claiming credit for tax paid on inputs. Pakistan calls its federal tax on goods GST (general sales tax); many other countries call the equivalent tax VAT. The add and extract arithmetic in this calculator is identical for both."
---

## How to Use the GST / VAT Calculator

1. **Choose the Mode:** Pick **Add tax to price** when your amount excludes tax and you want the final total, or **Extract tax from price** when the amount already includes tax — for example, a shelf price or a paid invoice — and you want to split out the tax inside it.
2. **Enter the Amount:** In add mode this is the net, tax-exclusive price; in extract mode it is the gross, tax-inclusive price. The default example uses **PKR 10,000**.
3. **Enter the Rate:** The default is **18%**, Pakistan's standard GST rate on goods. Change it for provincial services tax (typically **15–16%**), a reduced rate, or another country's VAT rate.
4. **Read the Result:** The headline figure is the total including tax in add mode, or the price excluding tax in extract mode. The breakdown always shows the tax amount, the net amount, and the rate used.

## GST / VAT Formulas

Adding tax to a net price is a straightforward percentage:

<p class="formula-block">Tax Amount = Net Price × (Rate ÷ 100)</p>

<p class="formula-block">Total incl. Tax = Net Price + Tax Amount = Net Price × (1 + Rate ÷ 100)</p>

Extracting tax reverses that multiplication by dividing instead:

<p class="formula-block">Net Price = Total incl. Tax ÷ (1 + Rate ÷ 100)</p>

<p class="formula-block">Tax Amount = Total incl. Tax − Net Price</p>

At 18%, the divisor is **1.18**. This matters because the tax is 18% of the *net* price, not 18% of the inclusive total — the most common GST mistake is applying the percentage to the wrong base.

### Worked Examples

- **Adding 18% GST (defaults):** A product priced at **PKR 10,000** before tax carries 0.18 × 10,000 = **PKR 1,800** of GST, so the customer pays **PKR 11,800** in total.
- **Extracting 18% GST:** An invoice total of **PKR 11,800** including tax splits into 11,800 ÷ 1.18 = **PKR 10,000** net plus **PKR 1,800** tax. Taking 18% of 11,800 would wrongly give PKR 2,124. Similarly, a tax-inclusive **PKR 10,000** contains about **PKR 8,475** net and **PKR 1,525** tax.
- **Provincial services tax at 15%:** A **PKR 10,000** service fee at a 15% provincial rate adds 0.15 × 10,000 = **PKR 1,500**, for a total of **PKR 11,500**. Set the rate field to 15 (or 16, where that applies) to reproduce this.

## Assumptions & Limitations

- Pakistan's standard GST rate on goods is **18%** under section 3(1) of the Sales Tax Act 1990, unchanged by the Finance Act 2026 (reviewed **20 Dec 2026**). Services fall under provincial revenue authorities and are typically taxed at **15–16%**, varying by province and service type.
- Reduced-rate, zero-rated, and exempt categories exist, and further levies or withholding may apply to specific supplies. The rate is editable for exactly this reason; confirm the rate for your goods or services before invoicing.
- This calculator performs the arithmetic only and is **not tax advice**. It does not determine whether a supply is taxable, who must register, or what input tax credit can be claimed.
- Amounts are rounded to the nearest rupee for display, so the net amount plus tax may differ from the total by a rupee on awkward figures. The amount must be greater than zero and the rate between 0% and 100%.
