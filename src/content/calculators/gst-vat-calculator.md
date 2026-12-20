---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="gstCurrency">Currency</label>
        <div class="input-row">
          <select id="gstCurrency">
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
          <span class="input-prefix" id="pfxGstAmount">USD</span>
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

      <p class="data-source-note">The 18% rate is an editable example. GST/VAT and sales-tax rates vary by country, region, and category of goods or services, and reduced, zero-rated, and exempt categories exist. Enter the rate that applies to you. This calculator is not tax advice.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label" id="resGstPrimaryLabel">Total incl. Tax</div>
      <div class="result-primary-value" id="resGstPrimary">USD 11,800</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Tax Amount</span>
          <strong id="resGstTax">USD 1,800</strong>
        </div>
        <div class="breakdown-row">
          <span>Net Amount (excl. Tax)</span>
          <strong id="resGstNet">USD 10,000</strong>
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
  - q: "How do I add 18% GST/VAT to a price?"
    a: "Multiply the tax-exclusive price by 18% to find the tax, then add it. On USD 10,000 the GST is 0.18 × 10,000 = USD 1,800, so the total including tax is USD 11,800. The 18% here is an example rate — use the rate that applies in your country and category."
  - q: "How do I extract GST/VAT from a tax-inclusive price?"
    a: "Divide the inclusive price by 1.18 (for an 18% rate) to get the net price, then subtract. USD 11,800 ÷ 1.18 = USD 10,000 net, so the tax inside it is USD 1,800. Do not simply take 18% of USD 11,800 — that gives USD 2,124, which overstates the tax."
  - q: "Is the GST/VAT rate 18% on everything?"
    a: "No. GST/VAT and sales-tax rates vary by country, region, and category of goods or services, and some supplies are reduced-rate, zero-rated, or exempt — which is why the rate field in this calculator is editable and the 18% default is only an example. Check the rate that applies to your supply, and treat this tool as arithmetic help, not tax advice."
  - q: "What is the difference between GST and VAT?"
    a: "They are both consumption taxes charged on the value added at each stage of supply, with businesses generally claiming credit for tax paid on inputs. Some countries call this tax GST (goods and services tax); others call the equivalent tax VAT (value-added tax), and some places use a sales tax instead. The add and extract arithmetic in this calculator is identical for both."
---

## How to Use the GST / VAT Calculator

1. **Select Currency:** Choose **USD** (the default), **GBP**, **EUR**, **AED**, **SAR**, **INR**, or **PKR**. The maths is identical in every currency.
2. **Choose the Mode:** Pick **Add tax to price** when your amount excludes tax and you want the final total, or **Extract tax from price** when the amount already includes tax — for example, a shelf price or a paid invoice — and you want to split out the tax inside it.
3. **Enter the Amount:** In add mode this is the net, tax-exclusive price; in extract mode it is the gross, tax-inclusive price. The default example uses **USD 10,000**.
4. **Enter the Rate:** The default is **18%**, provided as an editable example. Change it to the GST/VAT or sales-tax rate that applies in your country, region, and category.
5. **Read the Result:** The headline figure is the total including tax in add mode, or the price excluding tax in extract mode. The breakdown always shows the tax amount, the net amount, and the rate used.

## GST / VAT Formulas

Adding tax to a net price is a straightforward percentage:

<p class="formula-block">Tax Amount = Net Price × (Rate ÷ 100)</p>

<p class="formula-block">Total incl. Tax = Net Price + Tax Amount = Net Price × (1 + Rate ÷ 100)</p>

Extracting tax reverses that multiplication by dividing instead:

<p class="formula-block">Net Price = Total incl. Tax ÷ (1 + Rate ÷ 100)</p>

<p class="formula-block">Tax Amount = Total incl. Tax − Net Price</p>

At 18%, the divisor is **1.18**. This matters because the tax is 18% of the *net* price, not 18% of the inclusive total — the most common GST mistake is applying the percentage to the wrong base.

### Worked Examples

- **Adding 18% GST/VAT (defaults):** A product priced at **USD 10,000** before tax carries 0.18 × 10,000 = **USD 1,800** of tax, so the customer pays **USD 11,800** in total.
- **Extracting 18% GST/VAT:** An invoice total of **USD 11,800** including tax splits into 11,800 ÷ 1.18 = **USD 10,000** net plus **USD 1,800** tax. Taking 18% of 11,800 would wrongly give USD 2,124. Similarly, a tax-inclusive **USD 10,000** contains about **USD 8,475** net and **USD 1,525** tax.
- **A different rate, at 15%:** A **USD 10,000** service fee at a 15% rate adds 0.15 × 10,000 = **USD 1,500**, for a total of **USD 11,500**. Set the rate field to 15 to reproduce this.

## Assumptions & Limitations

- GST/VAT and sales-tax rates vary by country, region, and category of goods or services. The **18%** default here is an example rate only, not a statement of the rate where you live.
- Reduced-rate, zero-rated, and exempt categories exist, and additional local levies or withholding may apply to specific supplies. The rate is editable for exactly this reason; confirm the rate for your goods or services before invoicing.
- This calculator performs the arithmetic only and is **not tax advice**. It does not determine whether a supply is taxable, who must register, or what input tax credit can be claimed.
- Amounts are rounded to the nearest whole currency unit for display, so the net amount plus tax may differ from the total by one unit on awkward figures. The amount must be greater than zero and the rate between 0% and 100%.

## Sources

The formulas, thresholds and methods above follow these references:

- [OECD](https://www.oecd.org/) — international guidance and statistics on consumption taxes such as GST/VAT.
