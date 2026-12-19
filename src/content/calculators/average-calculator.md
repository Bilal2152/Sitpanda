---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="avgInput">Numbers (separated by commas, spaces, or new lines)</label>
        <div class="input-row">
          <textarea id="avgInput" rows="4" placeholder="e.g. 10, 20, 30, 40, 50" style="flex:1;width:100%;border:none;outline:none;background:transparent;color:var(--ink);font:inherit;font-weight:600;padding:11px 14px;resize:vertical;">10, 20, 30, 40, 50</textarea>
        </div>
      </div>

      <p class="data-source-note">Decimals and negative numbers are supported. Paste a column from a spreadsheet, or type values separated by commas or spaces.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Mean (Average)</div>
      <div class="result-primary-value" id="resAvgMean">30.00</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Median (Middle Value)</span>
          <strong id="resAvgMedian">30.00</strong>
        </div>
        <div class="breakdown-row">
          <span>Mode (Most Frequent)</span>
          <strong id="resAvgMode">No mode</strong>
        </div>
        <div class="breakdown-row">
          <span>Range (Max − Min)</span>
          <strong id="resAvgRange">40.00</strong>
        </div>
        <div class="breakdown-row">
          <span>Sum</span>
          <strong id="resAvgSum">150.00</strong>
        </div>
        <div class="breakdown-row">
          <span>Count</span>
          <strong id="resAvgCount">5</strong>
        </div>
      </div>

      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyAvgResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetAvgForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "What is the average of 10, 20, 30, 40, and 50?"
    a: "The sum is 10 + 20 + 30 + 40 + 50 = 150, and there are 5 numbers, so the mean is 150 ÷ 5 = 30. The median is also 30, there is no mode because every value appears once, and the range is 50 − 10 = 40."
  - q: "What is the difference between mean, median, and mode?"
    a: "The mean is the sum divided by the count. The median is the middle value when the numbers are sorted (or the average of the two middle values for an even count). The mode is the value that appears most often; if every value appears the same number of times, there is no mode."
  - q: "When should I use the median instead of the mean?"
    a: "Use the median when a few very large or very small values would distort the mean — for example, house prices, salaries, or exam scores with one outlier. The median shows the typical middle value, while the mean reflects every value equally."
  - q: "Can I average decimals and negative numbers?"
    a: "Yes. Enter values such as 2.5, -4, and 7.25 separated by commas, spaces, or new lines. If any entry is not a valid number, the calculator names that entry in an error message so you can fix it instead of silently ignoring it."
---

## How to Use the Average Calculator

1. **Enter Your Numbers:** Type or paste values into the box, separated by **commas, spaces, or new lines** — so a column copied from a spreadsheet works as-is. Decimals and negative numbers are supported, for example `2.5, -4, 7.25`.
2. **Read the Mean:** The headline result is the **mean**, the everyday meaning of "average": every value added together and divided by how many values there are.
3. **Check the Other Averages:** The breakdown also shows the **median** (middle value), **mode** (most frequent value), **range** (spread from smallest to largest), **sum**, and **count**, so you can see whether the mean fairly represents your data.

This is handy for averaging exam marks across subjects, daily expenses over a month, temperatures over a week, cricket scores across innings, or response times in a spreadsheet export. Results update as you type, so you can add or remove a value and immediately see how the average moves — a quick way to check what score you need in the next test to reach a target average.

<div class="formula-block">Mean = Sum of all values ÷ Count of values</div>

## Mean, Median, and Mode Explained

The **mean** uses every value, which makes it precise but sensitive to outliers: one very large number pulls it upward. The **median** sorts the values and takes the middle one — for an even count, it averages the two middle values — so outliers barely affect it. The **mode** is the value that occurs most often; a list can have several modes if values tie for the highest frequency, and it has **no mode** when every value appears exactly once. The **range** is simply the largest value minus the smallest, a quick measure of spread. Comparing the mean and median is a useful sanity check: if they differ a lot, your data is skewed, and the median usually describes the "typical" value better.

### Worked Examples

- **Default example:** For **10, 20, 30, 40, 50**, the sum is **150** and the count is **5**, so the mean is 150 ÷ 5 = **30.00**. The median is the middle value, **30.00**; there is **no mode**; and the range is 50 − 10 = **40.00**.
- **Even count:** For **4, 8, 15, 16**, the mean is 43 ÷ 4 = **10.75**, and the median averages the two middle values: (8 + 15) ÷ 2 = **11.50**.
- **With a mode:** For **2, 3, 3, 5, 5, 7**, both 3 and 5 appear twice, so the mode is listed as **3.00, 5.00**, while the mean is 25 ÷ 6 ≈ **4.17**.

## Assumptions & Limitations

- Every entry must be a valid number. If a word or symbol slips in, the calculator names that entry in an error and clears the results rather than guessing — fix or remove it to continue. An empty box likewise asks for at least one number.
- Results are shown rounded to **two decimal places**, while the underlying calculation keeps full precision, so adding the displayed mean back may differ by a cent from the exact sum.
- This is a simple (unweighted) average: each value counts once. If some values should count more than others — such as credit-hour weighted grades — use a weighted average or GPA calculation instead.
