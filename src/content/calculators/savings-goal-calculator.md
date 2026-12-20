---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="saveCurrency">Currency</label>
        <div class="input-row">
          <select id="saveCurrency">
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
        <label for="saveTarget">Savings Goal / Target Amount</label>
        <div class="input-row">
          <span class="input-prefix" id="pfxSaveTarget">USD</span>
          <input type="number" id="saveTarget" value="1000000" min="0" step="any">
        </div>
      </div>

      <div class="form-group">
        <label for="saveSaved">Already Saved</label>
        <div class="input-row">
          <span class="input-prefix" id="pfxSaveSaved">USD</span>
          <input type="number" id="saveSaved" value="200000" min="0" step="any">
        </div>
      </div>

      <div class="form-group">
        <label for="saveMonths">Time to Reach Goal</label>
        <div class="input-row">
          <input type="number" id="saveMonths" value="24" min="1" max="600" step="1">
          <span class="input-suffix">months</span>
        </div>
      </div>

      <div class="form-group">
        <label for="saveReturn">Expected Annual Return (Optional)</label>
        <div class="input-row">
          <input type="number" id="saveReturn" value="0" min="0" max="50" step="any">
          <span class="input-suffix">% / yr</span>
        </div>
      </div>

      <p class="data-source-note">Leave the return at 0% for cash savings, or enter an expected profit rate (for example from a savings account or mutual fund) to see how growth lowers the monthly deposit.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Save Every Month</div>
      <div class="result-primary-value" id="resSaveMonthly">USD 33,333</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Total Monthly Contributions</span>
          <strong id="resSaveContrib">USD 800,000</strong>
        </div>
        <div class="breakdown-row">
          <span>Interest / Profit Earned</span>
          <strong id="resSaveInterest">USD 0</strong>
        </div>
        <div class="breakdown-row">
          <span>Projected Final Balance</span>
          <strong id="resSaveProjected">USD 1,000,000</strong>
        </div>
      </div>

      <p class="data-source-note" id="saveOnTrackNote" style="display:none;">You are already on track — your current savings are projected to reach this goal without any extra monthly deposits.</p>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copySaveResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetSaveForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How much do I need to save each month to reach my goal?"
    a: "Subtract what you have already saved from your target and divide by the number of months. For a USD 1,000,000 goal with USD 200,000 already saved over 24 months, that is (1,000,000 − 200,000) ÷ 24 = USD 33,333 per month, before any interest or profit."
  - q: "How does an expected return change the monthly amount?"
    a: "If your savings earn a return, your existing balance grows on its own and each monthly deposit earns profit too, so the required deposit falls. The same USD 1,000,000 goal over 24 months needs about USD 28,583 a month at a 10% annual return instead of USD 33,333 at 0%."
  - q: "What if I have already saved enough to reach my goal?"
    a: "If your current savings — including their expected growth over the period — already cover the target, the calculator shows a required monthly deposit of USD 0 and an 'already on track' note, along with the projected final balance so you can see the expected surplus."
  - q: "Is the expected return guaranteed?"
    a: "No. The return field is an assumption you supply, not a promise. Bank profit rates change, and mutual fund or stock market returns vary and can be negative. Use a conservative rate, and treat the result as a planning estimate rather than a guaranteed outcome."
---

## How to Use the Savings Goal Calculator

1. **Select Currency:** Choose **USD** (the default), **GBP**, **EUR**, **AED**, **SAR**, **INR**, or **PKR**. The maths is identical in every currency.
2. **Enter Your Target Amount:** Type the goal you are saving towards — a house down payment, a car, university fees, Hajj, or an emergency fund. The default example uses a **USD 1,000,000** goal.
3. **Enter What You Have Already Saved:** Add any amount already set aside for this goal. It counts towards the target from day one and, if you enter a return, it also grows over the saving period.
4. **Set the Timeframe:** Enter how many months you have until you need the money — **24 months** (two years) in the default example. Shorter deadlines mean larger monthly deposits; stretching the deadline is often the easiest way to make a goal affordable.
5. **Add an Expected Return (Optional):** Leave this at **0%** if the money sits in cash or a non-profit account. If it will sit in a profit-bearing savings account or an investment, enter the expected annual rate and the calculator will credit that growth against your goal.
6. **Read the Monthly Amount:** The headline figure is the fixed deposit to make every month. The breakdown shows how much of the final balance comes from your own contributions versus interest or profit earned along the way.

## Savings Goal Formula

With no return, the maths is a simple division of the remaining gap:

<p class="formula-block">Monthly Saving = (Target − Already Saved) ÷ Months</p>

With an expected annual return, your existing savings grow first, and each monthly deposit is treated as an end-of-month payment earning the monthly rate **r = Annual Return ÷ 1,200**:

<p class="formula-block">Gap = Target − Already Saved × (1 + r)<sup>n</sup></p>

<p class="formula-block">Monthly Saving = Gap × r ÷ [(1 + r)<sup>n</sup> − 1]</p>

Where **n** is the number of months. If the gap is zero or negative, no monthly deposit is needed at all.

### Worked Examples

- **Cash Savings, No Return (defaults):** A **USD 1,000,000** goal with **USD 200,000** already saved and **24 months** to go leaves a gap of USD 800,000, so you must save 800,000 ÷ 24 = **USD 33,333 per month**. Total contributions are **USD 800,000**, interest is **USD 0**, and the projected balance is exactly **USD 1,000,000**.
- **With a 10% Annual Return:** The same goal needs only about **USD 28,583 per month**. Your USD 200,000 grows to roughly USD 244,078 on its own, your deposits total about **USD 685,983**, and interest contributes the remaining **USD 114,017** — a saving of nearly USD 4,750 every month compared with cash.
- **Already on Track:** With **USD 900,000** saved towards the USD 1,000,000 goal at a **12%** return over 24 months, the existing balance alone is projected to reach about **USD 1,142,761**, so the required monthly deposit drops to **USD 0**.

## Assumptions & Limitations

- Deposits are assumed to be made at the **end of each month** and to earn the same monthly rate throughout. Real profit rates change, and market-linked returns are not smooth or guaranteed.
- The expected return is your own assumption (capped at 50% per year to catch typing errors); it is not a forecast or a recommendation of any product.
- Inflation is not deducted: a USD 1,000,000 goal reached in two years buys less than USD 1,000,000 buys today, so consider raising the target for long-term goals.
- Taxes on profit, account fees, and zakat on savings are excluded. Amounts are rounded to the nearest whole currency unit for display, so totals may differ by one unit from hand calculations.

## Sources

The formulas, thresholds and methods above follow these references:

- [Investor.gov (U.S. Securities and Exchange Commission)](https://www.investor.gov/) — SEC investor-education site; compound growth, saving and investment-return basics.
- [Consumer Financial Protection Bureau (CFPB)](https://www.consumerfinance.gov/) — US consumer-finance regulator; guidance on loans, mortgages and the cost of credit.
