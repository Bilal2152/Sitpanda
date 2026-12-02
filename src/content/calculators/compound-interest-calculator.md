---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="ciCurrency">Currency</label>
        <div class="input-row">
          <select id="ciCurrency">
            <option value="PKR" selected>PKR (Pakistani Rupee)</option>
            <option value="USD">USD (US Dollar)</option>
            <option value="GBP">GBP (British Pound)</option>
            <option value="EUR">EUR (Euro)</option>
            <option value="AED">AED (UAE Dirham)</option>
            <option value="INR">INR (Indian Rupee)</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="ciPrincipal">
          <span>Initial Deposit (Principal)</span>
          <span id="ciPrincipalLabel">PKR 100,000</span>
        </label>
        <div class="input-row">
          <span class="input-prefix" id="pfxCiPrincipal">PKR</span>
          <input type="number" id="ciPrincipal" value="100000" min="0" step="1000">
        </div>
        <input type="range" id="ciPrincipalSlider" min="0" max="10000000" step="10000" value="100000">
      </div>

      <div class="form-group">
        <label for="ciMonthlyAdd">
          <span>Monthly Contribution</span>
          <span id="ciMonthlyLabel">PKR 10,000 / mo</span>
        </label>
        <div class="input-row">
          <span class="input-prefix" id="pfxCiMonthly">PKR</span>
          <input type="number" id="ciMonthlyAdd" value="10000" min="0" step="500">
        </div>
        <input type="range" id="ciMonthlySlider" min="0" max="500000" step="1000" value="10000">
      </div>

      <div class="form-group">
        <label for="ciRate">
          <span>Expected Annual Return / Interest Rate</span>
          <span id="ciRateLabel">12.0%</span>
        </label>
        <div class="input-row">
          <input type="number" id="ciRate" value="12" min="0" max="50" step="0.1">
          <span class="input-suffix">% / yr</span>
        </div>
        <input type="range" id="ciRateSlider" min="1" max="30" step="0.25" value="12">
      </div>

      <div class="form-group">
        <label for="ciYears">
          <span>Investment Period (Years)</span>
          <span id="ciYearsLabel">10 Years</span>
        </label>
        <div class="input-row">
          <input type="number" id="ciYears" value="10" min="1" max="50" step="1">
          <span class="input-suffix">Years</span>
        </div>
        <input type="range" id="ciYearsSlider" min="1" max="40" step="1" value="10">
      </div>

      <div class="form-group">
        <label for="ciCompoundFreq">Compounding Frequency</label>
        <div class="input-row">
          <select id="ciCompoundFreq">
            <option value="12" selected>Monthly (12x / year)</option>
            <option value="4">Quarterly (4x / year)</option>
            <option value="2">Semi-Annually (2x / year)</option>
            <option value="1">Annually (1x / year)</option>
          </select>
        </div>
      </div>

      <p class="data-source-note">Models end-of-month recurring deposits compounded at your chosen interval.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Future Investment Value</div>
      <div class="result-primary-value" id="resCiFutureValue">PKR 2,630,425</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Initial Deposit</span>
          <strong id="resCiInitial">PKR 100,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Monthly Contributions</span>
          <strong id="resCiContributions">PKR 1,200,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Principal Invested</span>
          <strong id="resCiTotalPrincipal">PKR 1,300,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Compound Interest Earned</span>
          <strong id="resCiInterestEarned">PKR 1,330,425</strong>
        </div>
        <div class="breakdown-row">
          <span>Effective Annual Rate (APY)</span>
          <strong id="resCiApy">12.68%</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyCiResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetCiForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "What is the compound interest formula?"
    a: "For a lump sum principal P, the compound interest formula is A = P(1 + r/n)^(nt), where r is the annual nominal interest rate, n is the number of compounding periods per year, and t is the number of years. When monthly contributions are added, each deposit compounds for the remaining duration."
  - q: "How does compounding frequency affect investment returns?"
    a: "More frequent compounding (monthly or quarterly versus annually) generates slightly higher returns because earned interest is added to your principal sooner and begins earning interest itself—reflected in a higher Effective Annual Rate (APY)."
  - q: "What is the Rule of 72 in compound investing?"
    a: "The Rule of 72 is a quick mental shortcut to estimate how many years it takes to double a lump-sum investment: divide 72 by your annual interest rate. For example, at 12% annual return, your money doubles in roughly 72 ÷ 12 = 6 years."
---

## How to Use the Compound Interest Calculator

1. **Select Currency:** Choose **PKR**, **USD**, **GBP**, **EUR**, **AED**, or **INR**.
2. **Enter Initial Deposit:** Input your starting lump-sum savings or investment balance (set to `0` if starting purely with monthly savings).
3. **Set Monthly Contribution:** Enter how much you plan to save and invest each month.
4. **Enter Annual Rate & Years:** Set your expected annual return rate (`%`) and investment horizon in years.
5. **Select Compounding Frequency:** Choose **Monthly**, **Quarterly**, **Semi-Annually**, or **Annually** to see your **Future Value** and **APY**.

## Compound Interest Mathematical Formula

For an initial deposit $P$ compounded $n$ times per year at annual rate $r$ over $t$ years:

$$A_{\text{principal}} = P \left(1 + \frac{r}{n}\right)^{nt}$$

For recurring monthly contributions ($PMT$), the effective monthly growth rate $i = \left(1 + \frac{r}{n}\right)^{n/12} - 1$ compounds each deposit across $N = 12t$ months:

$$A_{\text{contributions}} = PMT \times \frac{(1 + i)^N - 1}{i}$$

$$\text{Total Future Value} = A_{\text{principal}} + A_{\text{contributions}}$$

### Worked Example

Suppose you start with **PKR 100,000** and invest **PKR 10,000 every month** for **10 years** at **12% annual return** compounded monthly:

1. **Total Principal Put In:** $\text{PKR } 100,000 + (\text{PKR } 10,000 \times 120\text{ months}) = \mathbf{\text{PKR } 1,300,000}$
2. **Total Compound Growth Earned:** **PKR 1,330,425** (more than doubling your invested cash)
3. **Final Portfolio Value:** **PKR 2,630,425**

## Assumptions & Limitations

- Assumes a **constant annual rate of return** over the entire investment period. Real-world mutual funds, equities, and money-market funds fluctuate from year to year.
- Withholding taxes on profit/dividends, capital gains tax (CGT), fund management fees, and inflation are not deducted from the nominal future value.
- Want to see how much your future savings will actually buy after inflation? Check our [Inflation Calculator](/finance/inflation-calculator/).

## Frequently Asked Questions

### What is the compound interest formula?
The lump-sum compound formula is $A = P(1 + \frac{r}{n})^{nt}$, combined with the future value of an annuity series when recurring monthly deposits are included.

### How does compounding frequency affect investment returns?
Compounding more frequently (such as **monthly** instead of **annually**) increases your **Effective Annual Rate (APY)** because interest earns interest sooner.

### What is the Rule of 72 in compound investing?
Divide **72** by your annual return percentage to estimate doubling time—for example, at **9%**, an investment doubles in roughly $72 \div 9 = \mathbf{8\text{ years}}$.
