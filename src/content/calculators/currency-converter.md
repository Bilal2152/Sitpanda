---
ui: |
  <div class="calc-split"><div class="calc-inputs"><div class="form-group"><label for="fxAmount">Amount</label><div class="input-row"><input type="number" id="fxAmount" value="100" step="any"></div></div><div class="form-grid-2"><div class="form-group"><label for="fxFrom">From Currency</label><div class="input-row"><select id="fxFrom"><option value="USD" selected>USD</option><option value="EUR">EUR</option><option value="GBP">GBP</option><option value="AED">AED</option><option value="SAR">SAR</option><option value="INR">INR</option><option value="PKR">PKR</option><option value="JPY">JPY</option><option value="CAD">CAD</option><option value="AUD">AUD</option></select></div></div><div class="form-group"><label for="fxTo">To Currency</label><div class="input-row"><select id="fxTo"><option value="USD">USD</option><option value="EUR" selected>EUR</option><option value="GBP">GBP</option><option value="AED">AED</option><option value="SAR">SAR</option><option value="INR">INR</option><option value="PKR">PKR</option><option value="JPY">JPY</option><option value="CAD">CAD</option><option value="AUD">AUD</option></select></div></div></div><div class="form-group"><label for="fxRate">Exchange Rate (1 unit of From = ? To)</label><div class="input-row"><input type="number" id="fxRate" value="0.92" step="any"></div></div><div class="form-group"><label for="fxFee">Conversion Fee (optional)</label><div class="input-row"><input type="number" id="fxFee" value="0" step="any"><span class="input-suffix">%</span></div></div><p class="data-source-note">Example rate only: 1 USD = 0.92 EUR is prefilled as an illustration. Replace it with the current live rate from your bank or a rate provider before relying on the result — this tool never fetches or claims live rates.</p></div><div class="result-panel" aria-live="polite"><div class="result-primary-label">Converted Amount</div><div class="result-primary-value" id="resFxConverted">EUR 92.00</div><div class="result-breakdown"><div class="breakdown-row"><span>Inverse rate</span><strong id="resFxInverse">1 EUR = 1.0870 USD</strong></div><div class="breakdown-row"><span>Fee charged</span><strong id="resFxFee">EUR 0.00</strong></div><div class="breakdown-row"><span>Amount before fee</span><strong id="resFxGross">EUR 92.00</strong></div><div class="breakdown-row"><span>Rate used (your entry)</span><strong id="resFxRateUsed">1 USD = 0.92 EUR</strong></div></div><div class="calc-actions"><button type="button" class="btn-copy" id="copyFxResult">📋 Copy Result</button><button type="button" class="btn-reset" id="resetFxForm">↺ Reset</button></div></div></div>
faqs:
  - q: "How do I convert 100 USD to EUR at a rate of 0.92?"
    a: "Multiply: 100 \u00d7 0.92 = 92, so 100 USD converts to EUR 92.00 before any fee. The inverse rate is 1 \u00f7 0.92 \u2248 1.0870, meaning 1 EUR buys about 1.0870 USD at the same rate."
  - q: "Why do I have to enter the exchange rate myself?"
    a: "Exchange rates move constantly, and a stale prefilled rate would silently give wrong answers. This calculator therefore uses exactly the rate you enter \u2014 check the current rate with your bank, card provider or a live rate source, type it in, and the conversion is exact for that rate. The prefilled 0.92 is a labelled example only."
  - q: "How is the conversion fee applied?"
    a: "The fee percentage is deducted from the converted amount. Converting 250 at a rate of 1.20 gives 300 before fees; a 2% fee removes 6, leaving 294. Banks and bureaus often hide their margin inside the rate instead \u2014 compare the rate you are offered with the mid-market rate to see the true cost."
  - q: "What is the difference between the buy and sell rate?"
    a: "Providers quote two rates: they buy currency from you at one and sell it to you at a worse one, keeping the spread. Always enter the rate that applies to your direction of conversion \u2014 the one you will actually receive."
---

## How to Use the Currency Converter

1. Enter the **amount**, then choose the **From** and **To** currencies.
2. Enter the **exchange rate** — how many units of the To currency one unit of the From currency buys. The prefilled **1 USD = 0.92 EUR is an example only**; replace it with the current rate from your bank or a live provider.
3. Optionally add a **conversion fee** percentage, and read the converted amount and inverse rate.

## Conversion Formula

<p class="formula-block">Converted = Amount × Rate × (1 − Fee ÷ 100); Inverse Rate = 1 ÷ Rate</p>

Currency conversion is a single multiplication once the rate is known, which is exactly why the rate matters more than the arithmetic. This tool deliberately does not fetch or store rates: a rate fetched yesterday, or hard-coded when the page was written, would produce confident, wrong conversions. You supply the rate you can actually transact at, and the maths is then exact.

### Worked Example

Converting **100 USD** at an entered rate of **0.92** gives 100 × 0.92 = **EUR 92.00**, and the inverse rate is 1 ÷ 0.92 ≈ **1.0870 USD per euro**. With a **2% fee**, converting 250 at 1.20 gives 300 before fees and **294** after. Notice how the fee and a poor rate compound: a bureau offering a rate 3% worse than mid-market plus a 2% fee costs you roughly 5% of your money before you spend any of it.

## Getting a Fair Rate

Compare the rate you are offered with the **mid-market rate** (the midpoint between buy and sell prices on live rate sites): the gap is the provider's margin, whether or not a separate fee is shown. Airport and hotel bureaus are usually the most expensive; bank transfers and specialist providers are usually cheaper, and paying by card in the local currency abroad usually beats accepting the terminal's "pay in your home currency" offer, which embeds a poor rate. Whatever rate you settle on, enter it above to see exactly what you will receive.

## Assumptions & Limitations

- The result is only as current as the rate you enter; the prefilled rate is an example, never a live quote.
- Fees are modelled as a percentage of the converted amount; fixed fees should be subtracted manually.
- Related: price goods across currencies with the [Profit Margin Calculator](/finance/profit-margin-calculator/) and handle sales tax with the [GST / VAT Calculator](/finance/gst-vat-calculator/).

## Sources

The formulas, thresholds and methods above follow these references:

- [Federal Reserve](https://www.federalreserve.gov/) — daily nominal exchange-rate releases (H.10) for major currencies.
- [Bank for International Settlements (BIS)](https://www.bis.org/) — reference material on foreign-exchange markets and rates.

