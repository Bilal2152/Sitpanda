---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="ciCurrency">Currency</label>
        <div class="input-row">
          <select id="ciCurrency">
            <option value="PKR">PKR</option>
            <option value="USD" selected>USD (US Dollar)</option>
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
          <span id="ciPrincipalLabel">USD 100,000</span>
        </label>
        <div class="input-row">
          <span class="input-prefix" id="pfxCiPrincipal">USD</span>
          <input type="number" id="ciPrincipal" value="100000" min="0" step="1000">
        </div>
        <input type="range" id="ciPrincipalSlider" aria-label="Initial Deposit (Principal) slider" min="0" max="10000000" step="10000" value="100000">
      </div>

      <div class="form-group">
        <label for="ciMonthlyAdd">
          <span>Monthly Contribution</span>
          <span id="ciMonthlyLabel">USD 10,000 / mo</span>
        </label>
        <div class="input-row">
          <span class="input-prefix" id="pfxCiMonthly">USD</span>
          <input type="number" id="ciMonthlyAdd" value="10000" min="0" step="500">
        </div>
        <input type="range" id="ciMonthlySlider" aria-label="Monthly Contribution slider" min="0" max="500000" step="1000" value="10000">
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
        <input type="range" id="ciRateSlider" aria-label="Expected Annual Return / Interest Rate slider" min="1" max="30" step="0.25" value="12">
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
        <input type="range" id="ciYearsSlider" aria-label="Investment Period (Years) slider" min="1" max="40" step="1" value="10">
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
      <div class="result-primary-value" id="resCiFutureValue">USD 2,630,426</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Initial Deposit</span>
          <strong id="resCiInitial">USD 100,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Monthly Contributions</span>
          <strong id="resCiContributions">USD 1,200,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Principal Invested</span>
          <strong id="resCiTotalPrincipal">USD 1,300,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Total Compound Interest Earned</span>
          <strong id="resCiInterestEarned">USD 1,330,426</strong>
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
  - q: "How much will 10,000 grow to in 10 years?"
    a: "It depends entirely on the rate. At 10% compounded annually, USD 10,000 becomes about USD 25,937 in 10 years; at 12% compounded monthly it reaches about USD 33,004. Adding monthly contributions grows the balance far faster than the lump sum alone."
  - q: "What is the difference between nominal rate and APY?"
    a: "The nominal rate is the headline annual rate before compounding is accounted for. APY (effective annual rate) includes compounding within the year: a nominal 12% compounded monthly has an APY of 12.68%. Compare savings products by APY, since it reflects what you actually earn over a year."
  - q: "Does compound interest beat inflation?"
    a: "Only if the return exceeds inflation. At 12% nominal growth with 6% inflation, buying power grows at roughly 5.7% a year, so money doubles in real terms in about 12 years rather than 6. Always compare the rate you earn with the inflation rate where you live."
  - q: "When should I start investing to benefit from compounding?"
    a: "As early as you can afford to, because time is the exponent in the formula. Money invested for 30 years at 8% grows about 10 times over, while the same money invested for 20 years grows about 4.7 times — the extra decade more than doubles the outcome."
---

## How to Use the Compound Interest Calculator

1. **Select Currency:** Choose **USD** (the default), **GBP**, **EUR**, **AED**, **INR**, or **PKR**.
2. **Enter Initial Deposit:** Input your starting lump-sum savings or investment balance (set to `0` if starting purely with monthly savings).
3. **Set Monthly Contribution:** Enter how much you plan to save and invest each month.
4. **Enter Annual Rate & Years:** Set your expected annual return rate (`%`) and investment horizon in years.
5. **Select Compounding Frequency:** Choose **Monthly**, **Quarterly**, **Semi-Annually**, or **Annually** to see your **Future Value** and **APY**.

## Compound Interest Mathematical Formula

For an initial deposit P compounded n times per year at annual rate r over t years:

<p class="formula-block">Future Value of Principal = P × (1 + r ÷ n)<sup>n×t</sup></p>

For recurring monthly contributions (PMT), the effective monthly growth rate i = (1 + (r ÷ n))<sup>n/12</sup> - 1 compounds each deposit across N = 12t months:

<p class="formula-block">Future Value of Contributions = PMT × [((1 + i)<sup>N</sup> − 1) ÷ i]</p>

<p class="formula-block">Total Future Value = Principal Growth + Contributions Growth</p>

### Worked Example

Suppose you start with **USD 100,000** and invest **USD 10,000 every month** for **10 years** at **12% annual return** compounded monthly:

1. **Total Principal Put In:** USD 100,000 + (USD 10,000 × 120 months) = **USD 1,300,000**
2. **Total Compound Growth Earned:** **USD 1,330,426** (more than doubling your invested cash)
3. **Final Portfolio Value:** **USD 2,630,426**


## How the Default Plan Grows Year by Year

The calculator opens with USD 100,000 plus USD 10,000 a month at 12% compounded monthly. Growth is slow at first — most of the early balance is money you put in — then interest itself becomes the largest contributor:

| After | Future value | Total put in | Interest earned |
| --- | ---: | ---: | ---: |
| 1 year | USD 239,508 | USD 220,000 | USD 19,508 |
| 3 years | USD 573,846 | USD 460,000 | USD 113,846 |
| 5 years | USD 998,366 | USD 700,000 | USD 298,366 |
| 10 years | USD 2,630,426 | USD 1,300,000 | USD 1,330,426 |
| 15 years | USD 5,595,382 | USD 1,900,000 | USD 3,695,382 |
| 20 years | USD 10,981,809 | USD 2,500,000 | USD 8,481,809 |
| 30 years | USD 38,544,605 | USD 3,700,000 | USD 34,844,605 |

By year 10, interest earned (USD 1,330,426) has overtaken everything you deposited. That crossover is the essence of compounding, and it is why starting earlier usually beats contributing more later — our guide [Compound Interest Explained](/guides/compound-interest-explained/) compares starting at 25 versus 35 in detail. A steady 12% is an illustration, not a promise: real returns vary year to year, and the [Investment Return Calculator](/finance/investment-return-calculator/) can sanity-check what a past investment actually earned.

## Monthly Contributions Do the Heavy Lifting

Keeping the USD 100,000 start, 12% rate and 10-year horizon, only the monthly contribution changes:

| Monthly contribution | Future value | Total put in | Interest earned |
| --- | ---: | ---: | ---: |
| USD 0 | USD 330,039 | USD 100,000 | USD 230,039 |
| USD 2,500 | USD 905,135 | USD 400,000 | USD 505,135 |
| USD 5,000 | USD 1,480,232 | USD 700,000 | USD 780,232 |
| USD 10,000 | USD 2,630,426 | USD 1,300,000 | USD 1,330,426 |
| USD 20,000 | USD 4,930,812 | USD 2,500,000 | USD 2,430,812 |

Every extra USD 2,500 a month adds about USD 575,000 to the ending value over this decade — more than double the USD 300,000 actually deposited. If a goal feels out of reach, the [Savings Goal Calculator](/finance/savings-goal-calculator/) works backwards from a target to the monthly amount required, and the [Retirement Calculator](/finance/retirement-calculator/) extends the same maths across a working life with inflation included.

## Compounding Frequency and APY

Frequency matters less than rate or time, but it is not free money either. USD 100,000 at a nominal 12% for 10 years, with no contributions:

| Compounding | Future value | Effective annual rate (APY) |
| --- | ---: | ---: |
| Annually | USD 310,585 | 12.00% |
| Semi-annually | USD 320,714 | 12.36% |
| Quarterly | USD 326,204 | 12.55% |
| Monthly | USD 330,039 | 12.68% |
| Daily | USD 331,946 | 12.75% |

Monthly compounding beats annual by USD 19,454 here, while daily adds only USD 1,907 over monthly. When comparing savings accounts, compare APY rather than the nominal rate, because APY already includes the frequency effect. The same logic works against you on debt: interest charged monthly on a loan balance is why the [EMI Calculator](/finance/emi-calculator/) total exceeds simple interest on the original amount.

## The Rule of 72

Divide 72 by the annual rate to estimate how long a lump sum takes to double:

| Annual return | Rule of 72 estimate | Exact doubling time |
| --- | ---: | ---: |
| 4% | 18.0 years | 17.7 years |
| 6% | 12.0 years | 11.9 years |
| 8% | 9.0 years | 9.0 years |
| 10% | 7.2 years | 7.3 years |
| 12% | 6.0 years | 6.1 years |
| 15% | 4.8 years | 5.0 years |

The rule is accurate enough for planning at moderate rates and slightly optimistic at high ones. It also works in reverse for inflation: at 6% inflation, prices roughly double — and cash under the mattress halves in buying power — in about 12 years. Pair this calculator with the [Inflation Calculator](/finance/inflation-calculator/) to see growth in today's money, and compare against [Simple Interest](/finance/simple-interest-calculator/) to see what compounding adds.

## Assumptions & Limitations

- Assumes a **constant annual rate of return** over the entire investment period. Real-world mutual funds, equities, and money-market funds fluctuate from year to year.
- Withholding taxes on profit/dividends, capital gains tax (CGT), fund management fees, and inflation are not deducted from the nominal future value.
- Want to see how much your future savings will actually buy after inflation? Check our [Inflation Calculator](/finance/inflation-calculator/).

## Sources

The formulas, thresholds and methods above follow these references:

- [Investor.gov (U.S. Securities and Exchange Commission)](https://www.investor.gov/) — SEC investor-education site; compound growth, saving and investment-return basics.
- [Consumer Financial Protection Bureau (CFPB)](https://www.consumerfinance.gov/) — US consumer-finance regulator; guidance on loans, mortgages and the cost of credit.
