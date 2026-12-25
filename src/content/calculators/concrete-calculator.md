---
ui: |
  <div class="calc-split"><div class="calc-inputs"><div class="form-group"><label for="ccLength">Slab length</label><div class="input-row"><input type="number" id="ccLength" value="5" step="any"><span class="input-suffix">m</span></div></div><div class="form-group"><label for="ccWidth">Slab width</label><div class="input-row"><input type="number" id="ccWidth" value="4" step="any"><span class="input-suffix">m</span></div></div><div class="form-group"><label for="ccThickness">Thickness</label><div class="input-row"><input type="number" id="ccThickness" value="15" step="any"><span class="input-suffix">cm</span></div></div><div class="form-group"><label for="ccWaste">Waste allowance</label><div class="input-row"><input type="number" id="ccWaste" value="10" step="any"><span class="input-suffix">%</span></div></div><div class="form-group"><label for="ccYield">Yield per bag</label><div class="input-row"><input type="number" id="ccYield" value="0.017" step="any"><span class="input-suffix">m³/bag</span></div></div><p class="data-source-note">Bag yield varies by bag size and mix — 0.017 m³ is a typical 80 lb / 36 kg premix bag. Check your bag label and edit the yield.</p></div><div class="result-panel" aria-live="polite"><div class="result-primary-label">Concrete Needed (with waste)</div><div class="result-primary-value" id="resCcVolume">3.30 m³</div><div class="result-breakdown"><div class="breakdown-row"><span>Slab volume (no waste)</span><strong id="resCcNet">3.00 m³</strong></div><div class="breakdown-row"><span>In cubic feet (with waste)</span><strong id="resCcFeet">116.5 ft³</strong></div><div class="breakdown-row"><span>Bags to buy (rounded up)</span><strong id="resCcBags">195 bags</strong></div><div class="breakdown-row"><span>Slab area</span><strong id="resCcArea">20.0 m²</strong></div></div><div class="calc-actions"><button type="button" class="btn-copy" id="copyCcResult">📋 Copy Result</button><button type="button" class="btn-reset" id="resetCcForm">↺ Reset</button></div></div></div>
faqs:
  - q: "How much concrete for a 5 m by 4 m slab 15 cm thick?"
    a: "5 × 4 × 0.15 = 3.00 cubic metres. With 10% waste allowance, order 3.30 cubic metres, about 116.5 cubic feet."
  - q: "How many bags of concrete is 3.3 cubic metres?"
    a: "At a typical premix yield of 0.017 cubic metres per 80 lb / 36 kg bag, 3.3 divided by 0.017 is about 194, so 195 bags rounded up. Check your bag label — yields vary by bag size and mix."
  - q: "How much waste allowance should I add?"
    a: "Around 10% is common for slabs to cover spillage, uneven subgrade and over-excavation. Small, well-formed pours can use 5%; rough ground may need more."
  - q: "When is ready-mix better than bags?"
    a: "Once a pour passes roughly one cubic metre, mixing dozens of bags by hand is slow and risks cold joints. Ready-mix delivery is usually cheaper and more consistent at that scale."
---

## How to Use the Concrete Volume Calculator

1. Enter the slab **length and width** in metres and its **thickness** in centimetres.
2. Keep or adjust the **waste allowance** (10% is a common planning figure).
3. Set the **yield per bag** from your bag label if you are mixing from premix bags, and read the volume and bag count.

## Formula Used

<p class="formula-block">Volume = length × width × thickness;  order volume = volume × (1 + waste %);  bags = order volume ÷ yield per bag, rounded up</p>

Thickness is converted from centimetres to metres before multiplying. Cubic feet use the exact factor 1 m³ = 35.3147 ft³. Bag counts always round **up** — running one bag short mid-pour is far worse than returning an unopened bag.

### Worked Example

A **5 m × 4 m slab, 15 cm thick** is 5 × 4 × 0.15 = **3.00 m³** of concrete. With 10% waste, order **3.30 m³** (about **116.5 ft³**). At a typical premix yield of 0.017 m³ per 80 lb / 36 kg bag that is 3.30 ÷ 0.017 ≈ 194.1, so buy **195 bags** — a number that usually makes ready-mix delivery the sensible choice for a slab this size. For footings or several pours, calculate each rectangular section separately and add the volumes before applying waste.

## Assumptions & Limitations

- The slab is assumed rectangular with uniform thickness; slopes, thickened edges, rebar displacement and uneven subgrade change the true volume.
- Bag yield depends on bag size and mix design — the prefilled 0.017 m³ assumes a typical 80 lb / 36 kg premix bag and is an editable assumption, not a universal constant. Smaller bags (for example 60 lb / 27 kg or 40 lb / 18 kg) yield proportionally less; enter the yield printed on your bag.
- Structural thickness, reinforcement and mix strength are engineering decisions; this calculator only estimates quantity. Related: [Unit Converter](/everyday/unit-converter/), [Triangle Calculator](/math/triangle-calculator/), [Solar Savings Calculator](/everyday/solar-savings-calculator/).

## Ordering and Pouring Tips

Order slightly more than the net volume and have the pour area, reinforcement and formwork ready before the truck or mixing starts — concrete begins to set within a couple of hours. For bagged mixes, count bags by yield, not by weight, and keep a few spare bags for the last corner. Cure the slab by keeping it damp and covered for several days; most strength develops in the first week, and full design strength is conventionally measured at 28 days. Very hot or freezing weather needs special precautions that a quantity calculator cannot judge.

## Sources

The formulas, thresholds and methods above follow these references:

- [Portland Cement Association](https://www.cement.org/) — concrete volume and yield guidance.
