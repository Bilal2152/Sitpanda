---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group"><label for="ratioA">First Value (A)</label><div class="input-row"><input type="number" id="ratioA" value="12" step="any"></div></div>
      <div class="form-group"><label for="ratioB">Second Value (B)</label><div class="input-row"><input type="number" id="ratioB" value="18" step="any"></div></div>
      <div class="form-group"><label for="ratioC">Proportion: A : B = C : x — enter C</label><div class="input-row"><input type="number" id="ratioC" value="20" step="any"></div></div>
      <p class="data-source-note">Decimals are supported. The ratio is simplified by the greatest common divisor.</p>
    </div>
    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Simplified Ratio</div>
      <div class="result-primary-value" id="resRatioPrimary">2 : 3</div>
      <div class="result-breakdown">
        <div class="breakdown-row"><span>Equivalent x (12 : 18 = 20 : x)</span><strong id="resRatioX">30</strong></div>
        <div class="breakdown-row"><span>Decimal (A ÷ B)</span><strong id="resRatioDecimal">0.6667</strong></div>
        <div class="breakdown-row"><span>Unit Ratio</span><strong id="resRatioUnit">1 : 1.5</strong></div>
        <div class="breakdown-row"><span>Share of Total</span><strong id="resRatioShare">40% : 60%</strong></div>
      </div>
      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copyRatioResult">📋 Copy Result</button>
        <button type="button" class="btn-reset" id="resetRatioForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How do you simplify the ratio 12 : 18?"
    a: "Divide both sides by their greatest common divisor, 6. That gives 12 ÷ 6 = 2 and 18 ÷ 6 = 3, so 12 : 18 simplifies to 2 : 3. The value is unchanged: 12/18 and 2/3 both equal about 0.6667."
  - q: "How do you solve 12 : 18 = 20 : x?"
    a: "Cross-multiply: 12 × x = 18 × 20 = 360, so x = 360 ÷ 12 = 30. In general, x = B × C ÷ A. The calculator solves this proportion for any positive A, B and C you enter."
  - q: "What is a unit ratio?"
    a: "A unit ratio scales the ratio so the first side equals 1. For 12 : 18, dividing both sides by 12 gives 1 : 1.5, meaning every 1 unit of the first quantity matches 1.5 units of the second — handy for recipes, prices per item and map scales."
  - q: "Can a ratio contain decimals?"
    a: "Yes. Enter values such as 2.5 : 7.5 and the calculator scales them to whole numbers (25 : 75) before simplifying to 1 : 3. Both sides must be greater than zero; zero or negative values show an error instead of a guessed answer."
---

## How to Use the Ratio Calculator

1. **Enter A and B:** Type the two values of your ratio, for example 12 and 18 for a mixture, a class split, or two sides of a rectangle. Decimals such as 2.5 are accepted.
2. **Read the Simplified Ratio:** The headline result divides both sides by their greatest common divisor, turning 12 : 18 into **2 : 3**. You also get the decimal value, the unit ratio (1 : 1.5), and each side's percentage share of the total (40% : 60%).
3. **Solve a Proportion:** Enter C to solve A : B = C : x. With the defaults, 12 : 18 = 20 : x gives **x = 30**, so scaling the first quantity from 12 to 20 means the second grows from 18 to 30.

Ratios appear everywhere: mixing paint or concrete, scaling recipes, sharing costs fairly, comparing screen dimensions, and converting map distances. Simplifying first makes the relationship easy to see and to reuse at any size.

## Ratio Formulas

<p class="formula-block">Simplify: A : B = (A ÷ gcd) : (B ÷ gcd) &nbsp;·&nbsp; Proportion: x = B × C ÷ A</p>

Two ratios are equivalent when their cross-products are equal: A : B = C : x exactly when A × x = B × C. Rearranging gives x = B × C ÷ A. Decimal inputs are scaled by a power of ten into whole numbers first, so 2.5 : 7.5 becomes 25 : 75 and then simplifies by 25 to 1 : 3.

### Worked Examples

- **Simplifying (the default):** **12 : 18** has a greatest common divisor of 6, so it simplifies to **2 : 3**, a decimal of **0.6667**, a unit ratio of **1 : 1.5**, and shares of **40% : 60%** of the total 30.
- **Solving a proportion:** If 12 : 18 = 20 : x, then x = 18 × 20 ÷ 12 = **30**. Check by cross-multiplying: 12 × 30 = 360 and 18 × 20 = 360. ✓
- **Sharing money:** Splitting 500 in the ratio 2 : 3 gives shares of 40% and 60%, that is **200** and **300**. The share row does this percentage step for any ratio you enter.
- **Recipe scaling:** A recipe using flour and sugar in the ratio 3 : 1, scaled to 450 g of flour, needs x = 1 × 450 ÷ 3 = **150 g** of sugar.

## Assumptions & Limitations

- Both sides of the ratio and the proportion value C must be greater than zero. A ratio with a zero side has no meaningful simplified form here, so the calculator shows an error and blanks the results rather than inventing one.
- Order matters: 2 : 3 is not the same as 3 : 2. Always enter the quantities in the order your problem states them, and keep the units consistent on both sides before comparing.
- The simplified ratio is exact for whole-number and terminating-decimal inputs. The decimal, unit ratio and percentage shares are rounded for display, so use the simplified fraction form when exact values matter in further calculations.
