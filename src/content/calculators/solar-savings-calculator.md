---
ui: |
  <div class="calc-split">
    <div class="calc-inputs">
      <div class="form-group">
        <label for="solCurrency">Currency</label>
        <div class="input-row">
          <select id="solCurrency">
            <option value="USD" selected>USD ($)</option>
            <option value="EUR">EUR (€)</option>
            <option value="GBP">GBP (£)</option>
            <option value="AED">AED (UAE Dirham)</option>
            <option value="SAR">SAR (Saudi Riyal)</option>
            <option value="PKR">PKR</option>
            <option value="INR">INR (Indian Rupee)</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label for="solMonthlyUnits">Average Monthly Electricity Usage</label>
        <div class="input-row">
          <input type="number" id="solMonthlyUnits" value="900" min="50" max="50000" step="10">
          <span class="input-suffix">kWh / mo</span>
        </div>
      </div>

      <div class="form-group">
        <label for="solTariff">Grid Electricity Rate per kWh</label>
        <div class="input-row">
          <input type="number" id="solTariff" value="0.16" min="0.01" step="0.01">
          <span class="input-suffix" id="solCurr1">USD / kWh</span>
        </div>
      </div>

      <div class="form-group">
        <label for="solSunHours">Peak Sun Hours per Day (Location Average)</label>
        <div class="input-row">
          <input type="number" id="solSunHours" value="4.5" min="2" max="8" step="0.1">
          <span class="input-suffix">hrs / day</span>
        </div>
      </div>

      <div class="form-group">
        <label for="solOffset">Target Bill Offset (%)</label>
        <div class="input-row">
          <input type="number" id="solOffset" value="100" min="1" max="100" step="5">
          <span class="input-suffix">%</span>
        </div>
      </div>

      <div class="form-group">
        <label for="solCostPerKw">Estimated Installed Cost per kW</label>
        <div class="input-row">
          <input type="number" id="solCostPerKw" value="1800" min="100" step="50">
          <span class="input-suffix" id="solCurr2">USD / kW</span>
        </div>
      </div>

      <p class="data-source-note">Accounts for an 80% real-world system performance ratio (inverter, wiring, and temperature losses). Every generated kWh is valued at your full retail tariff — see Assumptions below.</p>
      <p class="data-source-note" id="solPresetNote">Tariff and cost presets are illustrative December 2026 figures, not live rates — replace them with your bill tariff and installer quote. Changing currency only applies a preset while those fields are untouched; your edited values are kept.</p>
    </div>

    <div class="result-panel" aria-live="polite">
      <div class="result-primary-label">Recommended Solar System Size</div>
      <div class="result-primary-value" id="resSolSize">8.22 kW</div>

      <div class="result-breakdown">
        <div class="breakdown-row">
          <span>Estimated Daily Generation</span>
          <strong id="resSolDailyKwh">29.6 kWh / day</strong>
        </div>
        <div class="breakdown-row">
          <span>Estimated Monthly Savings</span>
          <strong id="resSolMonthlySave">USD 144</strong>
        </div>
        <div class="breakdown-row">
          <span>Estimated Annual Savings</span>
          <strong id="resSolYearlySave">USD 1,728</strong>
        </div>
        <div class="breakdown-row">
          <span>Estimated System Cost</span>
          <strong id="resSolTotalCost">USD 14,795</strong>
        </div>
        <div class="breakdown-row">
          <span>Estimated Payback Period</span>
          <strong id="resSolPayback">8.6 Years</strong>
        </div>
      </div>

      <p class="data-source-note" id="solPaybackNote" hidden></p>
      <div class="calc-actions">
        <button type="button" class="btn-copy" id="copySolResult">Copy Estimate</button>
        <button type="button" class="btn-reset" id="resetSolForm">↺ Reset</button>
      </div>
    </div>
  </div>
faqs:
  - q: "How much can you save with solar panels?"
    a: "Roughly your monthly electricity use multiplied by your tariff, for the share solar offsets. In this calculator's default example — 900 kWh a month at USD 0.16/kWh with 100% offset — savings are USD 144 a month, or USD 1,728 a year, against an estimated USD 14,795 system cost, a payback of about 8.6 years. Your saving depends on usage, tariff, peak sun hours, export credit and installed cost per kW; enter your bill figures above for your own estimate."
  - q: "How do I calculate what size solar system I need?"
    a: "Convert monthly use to daily use (Monthly kWh × 12 ÷ 365), apply your target offset, then divide by peak sun hours × 0.80. For example, 900 kWh a month at 100% offset and 4.5 peak sun hours needs 29.6 ÷ 3.6 = 8.22 kW."
  - q: "How many kWh units does a 1kW solar system generate per day?"
    a: "With this calculator's 0.80 performance ratio, 1 kW generates peak sun hours × 0.80 kWh per day: about 2.8 kWh at 3.5 peak sun hours, 3.6 kWh at 4.5, and 5.2 kWh at 6.5 — roughly 85 to 158 kWh a month across that range."
  - q: "How is solar payback period calculated?"
    a: "Divide total net installation cost (after any tax credits or rebates) by annual electricity bill savings. The default example costs USD 14,795 and saves USD 1,728 a year, so payback is 14,795 ÷ 1,728 = 8.6 years. It values every generated kWh at the full retail tariff and ignores degradation, maintenance, financing and tariff changes, so treat it as a best-case estimate."
  - q: "Why doesn't using more electricity change the payback period?"
    a: "In this linear model, doubling monthly use doubles both the recommended system size and the annual savings, so cost ÷ savings stays the same. Payback here depends on peak sun hours, tariff and cost per kW — not on how much you use or the offset percentage. Real quotes break the pattern when fixed installation costs or export rates differ."
  - q: "What if I export surplus power instead of using it all?"
    a: "Exported kWh are often credited below the retail tariff, which lengthens payback. If 70% of generation offsets a USD 0.16/kWh tariff and 30% is exported at USD 0.05/kWh, the effective value is USD 0.127/kWh and the default example's payback stretches from 8.6 to about 10.8 years. Enter a blended tariff to model your own split."
  - q: "What are peak sun hours, and what value should I enter?"
    a: "Peak sun hours are the day's total solar energy expressed as equivalent hours of full-strength (1,000 W/m²) sunshine — not daylight hours. Use an annual average for your location: roughly 3.5–4.0 for northern Europe and the UK, 4.5–5.5 for most US states and South Asia, and 5.5–6.5 for the Middle East and sunny deserts."
  - q: "How do I compare installer quotes with this calculator?"
    a: "Divide each quote's total price by its system size in kW to get cost per kW, deduct any subsidy or tax credit first, and enter that figure with your own bill tariff. The quote with the lower cost per kW pays back faster at the same sun hours and tariff — at the default settings, USD 1,200/kW pays back in 5.7 years versus 11.9 years at USD 2,500/kW."
---

## How to Size a Solar PV System & Estimate Savings

1. **Select Your Currency & Monthly Usage:** Choose your currency (36 currencies are available; tariff and cost presets are provided for USD, EUR, GBP, AED, SAR, PKR and INR) and enter your average monthly electricity consumption in **kWh** from your utility bill. Use a 12-month average if you have it — sizing on a peak summer bill alone oversizes the system for the rest of the year.
2. **Enter Your Grid Electricity Tariff:** Input your average price per kWh from your utility bill (divide the bill total by the kWh used if only the total is shown). Financing a system? Compare repayments with our [Loan Calculator](/finance/loan-calculator/), or model savings growth with our [Compound Interest Calculator](/finance/compound-interest-calculator/).
3. **Set Peak Sun Hours:** Use **3.5–4.0 hrs/day** for northern Europe/UK, **4.5–5.5 hrs/day** for most US states and South Asia, or **5.5–6.5 hrs/day** for the Middle East and sunny desert climates.
4. **Review kW Size & Payback:** See the recommended **kW capacity**, monthly/annual savings, and estimated break-even timeline.

## Solar Sizing & ROI Formulas

- **Daily Target kWh** = (Monthly kWh × 12 ÷ 365) × (Offset % ÷ 100) — a 365-day year, not 30-day months
- **System Size (kW)** = Daily Target kWh ÷ (Peak Sun Hours × 0.80)
- **Annual Savings** = Daily Target kWh × 365 × Tariff per kWh
- **Payback Period (Years)** = (System Size in kW × Cost per kW) ÷ Annual Bill Savings

<div class="formula-block">System Size (kW) = Daily Target kWh ÷ (Peak Sun Hours × 0.80) · Payback (Years) = Total Cost ÷ Annual Savings</div>

The **0.80 performance ratio** is what turns nameplate capacity into real output: inverter conversion, wiring, dust, shading and hot panels all take a cut, so a 1 kW array in 4.5 peak sun hours delivers about 3.6 kWh a day, not 4.5 kWh.

### Worked Example

Take the default inputs — **900 kWh/month**, **USD 0.16/kWh**, **4.5 peak sun hours**, **100% offset**, **USD 1,800/kW** installed:

1. **Daily target:** 900 × 12 ÷ 365 = **29.6 kWh/day**
2. **System size:** 29.6 ÷ (4.5 × 0.80) = **8.22 kW** — about 19 panels at an illustrative 450 W each, rounded up
3. **Monthly savings:** 900 kWh × USD 0.16 = **USD 144** (USD 1,728 a year)
4. **System cost:** 8.22 kW × USD 1,800 = **USD 14,795**
5. **Payback:** 14,795 ÷ 1,728 = **8.6 years**

Multiplied out simply, USD 1,728 a year over a 25-year panel life is USD 43,200 of gross savings against that USD 14,795 cost — before degradation, maintenance, inverter replacement and any tariff changes, which the Assumptions section below is explicit about.

## System Size by Monthly Usage

At 4.5 peak sun hours, 100% offset, USD 0.16/kWh and USD 1,800/kW, size and cost scale in direct proportion to usage:

| Monthly usage | System size | Monthly savings | System cost | Payback |
| --- | ---: | ---: | ---: | ---: |
| 300 kWh | 2.74 kW | USD 48 | USD 4,932 | 8.6 years |
| 600 kWh | 5.48 kW | USD 96 | USD 9,863 | 8.6 years |
| 900 kWh | 8.22 kW | USD 144 | USD 14,795 | 8.6 years |
| 1,200 kWh | 10.96 kW | USD 192 | USD 19,726 | 8.6 years |
| 1,800 kWh | 16.44 kW | USD 288 | USD 29,589 | 8.6 years |

Notice the payback column never moves: in this model, doubling usage doubles both cost and savings. What actually moves payback is sunlight, tariff and cost per kW — the next two tables. (Real quotes include fixed costs that do not scale, so small systems usually pay back a little slower than this table suggests.) Choosing a lower offset scales the same way: 50% offset on 900 kWh needs 4.11 kW and saves USD 72 a month, 75% needs 6.16 kW and saves USD 108.

## How Peak Sun Hours Change Size and Payback

The same 900 kWh/month home needs a much bigger array under weaker sun, and payback stretches with it:

| Peak sun hours | 1 kW generates | System size for 900 kWh/mo | System cost | Payback |
| --- | ---: | ---: | ---: | ---: |
| 3.5 hrs/day | 2.8 kWh/day | 10.57 kW | USD 19,022 | 11.0 years |
| 4.0 hrs/day | 3.2 kWh/day | 9.25 kW | USD 16,644 | 9.6 years |
| 4.5 hrs/day | 3.6 kWh/day | 8.22 kW | USD 14,795 | 8.6 years |
| 5.0 hrs/day | 4.0 kWh/day | 7.40 kW | USD 13,315 | 7.7 years |
| 5.5 hrs/day | 4.4 kWh/day | 6.72 kW | USD 12,105 | 7.0 years |
| 6.5 hrs/day | 5.2 kWh/day | 5.69 kW | USD 10,242 | 5.9 years |

This is why a payback figure quoted for one city cannot be carried to another: moving from 3.5 to 6.5 peak sun hours nearly halves both the required system and the payback time. Always enter an annual average for your own roof — tilt, orientation and shading then move your real figure around that average.

## How Tariff and Cost per kW Move Payback

Payback is just as sensitive to the two money inputs. Holding the default 8.22 kW system fixed:

| Scenario | Annual savings | System cost | Payback |
| --- | ---: | ---: | ---: |
| Tariff USD 0.10/kWh | USD 1,080 | USD 14,795 | 13.7 years |
| Tariff USD 0.16/kWh (default) | USD 1,728 | USD 14,795 | 8.6 years |
| Tariff USD 0.25/kWh | USD 2,700 | USD 14,795 | 5.5 years |
| Tariff USD 0.35/kWh | USD 3,780 | USD 14,795 | 3.9 years |
| Cost USD 1,200/kW | USD 1,728 | USD 9,863 | 5.7 years |
| Cost USD 2,500/kW | USD 1,728 | USD 20,548 | 11.9 years |

Two practical lessons: a high-tariff home can justify solar even with modest sun, and negotiating cost per kW down — or deducting a subsidy from it — is worth years of payback. Compare installer quotes on cost per kW, not headline price, and check what each quote includes (inverter, mounting, permits, net-metering paperwork).

## Self-Consumption vs Export: the Hidden Assumption

The headline savings value **every generated kWh at your full retail tariff**. That is right only if you use the power yourself as it is generated, or your utility credits exports at the full retail rate (classic net metering). Under net billing or a feed-in tariff, exported kWh earn less.

Example: if 70% of generation offsets a USD 0.16/kWh tariff and 30% is exported at USD 0.05/kWh, the blended value is 0.70 × 0.16 + 0.30 × 0.05 = **USD 0.127/kWh**. Annual savings on the default system fall from USD 1,728 to USD 1,372 and payback stretches from 8.6 to about **10.8 years**. To model your own split, enter that blended figure as the tariff. Fixed monthly charges on your bill also cannot be offset by generation, so a 100% offset rarely means a zero bill. Our [Unit Converter](/everyday/unit-converter/) helps if your bill or quote mixes kW, kWh and other units, and the [Compound Interest Calculator](/finance/compound-interest-calculator/) can model reinvesting the monthly saving.

## Shade is a percentage, not a footnote

Most solar estimates I review fail on one quiet assumption: that every panel sees full sun all day. Take a 5 kW system in a place with 5 peak sun hours and an 80% performance ratio. The clean estimate is 5 × 5 × 365 × 0.80 = **7,300 kWh a year**. Now let a neighbour's wall shade the array enough to cut output by 10%: generation falls to 6,570 kWh. At 15% shade loss it is 6,205 kWh — over a thousand units a year gone, every year, with the same panels on the same roof.

Before trusting any payback figure, walk the roof at 9am, noon and 4pm in the worst month you can observe, and note chimneys, water tanks, trees and the building next door. Then run this calculator twice: once clean, once with generation reduced by your shade estimate. If the investment only works in the clean run, it does not work. Panels are bought once; shade is rented forever.

## Assumptions & Disclaimer

- Standard **0.80** performance ratio reflects real-world DC-to-AC inverter efficiency, dust, shading, and temperature derating.
- **Every generated kWh is valued at your full retail tariff** — that assumes 100% self-consumption or full-rate net metering. If you export surplus power at a lower feed-in rate, or your bill includes fixed charges solar cannot offset, real savings will be lower and payback longer.
- The estimate includes **no panel degradation, maintenance or inverter replacement, financing interest, or future tariff escalation** — degradation and upkeep lengthen payback, rising tariffs shorten it.
- Currency presets (tariff and cost per kW) are **illustrative figures set in December 2026, not live rates or quotes**, and exist for USD, EUR, GBP, AED, SAR, PKR and INR. For other currencies no preset is applied — enter your own bill tariff and installer quote. Changing currency applies a preset only while you have not edited those fields; once edited, your values are kept and the note under the inputs shows what the preset would have been.
- Net-metering export credits and government solar tax rebates vary by utility and country; deduct any local subsidy from your cost per kW for a closer payback.
- This is a sizing estimate, not an engineering design: roof structure, shading survey, inverter sizing and local permits need a qualified installer.

## Sources

The sizing method, performance-ratio approach and payback definitions above follow these references:

- [U.S. Department of Energy — Solar Energy Technologies Office](https://www.energy.gov/eere/solar/solar-energy-technologies-office) — residential solar guidance, system sizing and savings basics.
- [NREL PVWatts Calculator](https://pvwatts.nrel.gov/) — location-specific production estimates from solar-resource data; use it to sanity-check peak sun hours for your address.
- [International Energy Agency (IEA) — Solar PV](https://www.iea.org/energy-system/renewables/solar-pv) — global solar generation, costs and policy context.
