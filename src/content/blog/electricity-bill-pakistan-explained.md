---
quickAnswer: "A Pakistan residential electricity bill is slab energy charge + fixed charge per kW of sanctioned load + FPA/QTA per unit + 1.5% electricity duty + 18% GST + PKR 35 TV fee. On the 2026 NEPRA uniform tariff in SitPanda's dataset, 350 unprotected units at 2 kW sanctioned load and PKR 1.19/unit FPA come to about PKR 16,762 — roughly PKR 47.89 for every unit, far above the PKR 36.46 slab rate alone."
faqs:
  - q: "Why did my bill jump so much for just a few extra units?"
    a: "Unprotected residential slabs are non-telescopic: crossing into a higher slab reprices every unit at the new rate, and the fixed charge per kW usually rises too. On the 2026 tariff in our dataset, moving from 300 to 301 units (2 kW load, PKR 1.19/unit FPA) raises the estimated bill from about PKR 13,182 to PKR 14,552 — one extra unit, roughly PKR 1,370 more."
  - q: "What is the difference between protected and unprotected consumers?"
    a: "Protected consumers are households that stayed at or below 200 units a month for the previous six months; they get much lower slab rates (PKR 10.54/unit up to 100 units and PKR 13.01/unit for the next 100 in our 2026 dataset). Unprotected consumers pay the full non-telescopic slab rate for their total units, starting at PKR 22.44/unit."
  - q: "What are FPA and QTA on my electricity bill?"
    a: "FPA is the Fuel Price Adjustment and QTA is the Quarterly Tariff Adjustment. Both are per-unit adjustments added on top of the slab rate to reflect fuel costs and quarterly tariff true-ups. They change over time, so SitPanda's calculator lets you enter the FPA/QTA rate printed on your own bill instead of assuming a fixed figure."
  - q: "Which taxes are added to a Pakistan electricity bill?"
    a: "In the tariff dataset used by SitPanda's calculator: 1.5% electricity duty on the energy-plus-FPA amount, 18% GST on energy, fixed charge, FPA and duty combined, a flat PKR 35 TV fee, and — for non-filers whose bill reaches PKR 25,000 — 7.5% advance income tax on the total."
---

If your electricity bill never seems to match the per-unit rate you have heard quoted, you are not misreading it. The slab rate is only the first of six layers stacked onto a Pakistan residential bill, and the way slabs work for most households means a handful of extra units can reprice your entire month. This guide explains each layer using the same 2026 tariff dataset as SitPanda's [Pakistan Electricity Bill Calculator](/everyday/electricity-bill-pakistan/), so every number below can be reproduced there.

## The six layers of your bill

A residential (Tariff A-1) bill in our dataset is built in this order:

1. **Energy charge** — units consumed × your slab rate.
2. **Fixed charge** — sanctioned load in kW × a per-kW rate that rises with your slab.
3. **FPA + QTA** — Fuel Price Adjustment and Quarterly Tariff Adjustment, charged per unit.
4. **Electricity duty** — 1.5% of the energy-plus-FPA amount.
5. **GST** — 18% of energy + fixed charge + FPA + electricity duty.
6. **TV fee** — a flat PKR 35. Non-filers also pay 7.5% advance income tax once the bill reaches PKR 25,000.

That stacking is why the "rate per unit" people quote and the amount you actually pay per unit are so different. In the worked example below, the slab rate is PKR 36.46 but the all-in cost works out to PKR 47.89 per unit.

## Protected vs unprotected: the biggest divide

Households that stayed at or below **200 units a month for the previous six months** are classed as **protected** and pay far lower rates. Everyone else is **unprotected**. The difference is dramatic: in the 2026 dataset, 150 units cost a protected household roughly **PKR 2,998** all-in (2 kW load, PKR 1.19/unit FPA), while the same 150 units unprotected come to about **PKR 6,151** — more than double for identical consumption.

Protected billing is also gentler in structure: the first 100 units are charged at PKR 10.54 and only the units above 100 at PKR 13.01. Unprotected billing is **non-telescopic**, which is the single most important idea in this guide: your total units decide one slab, and *every* unit is billed at that slab's rate.

## The 2026 unprotected slab table

These are the residential unprotected slabs in SitPanda's dataset (NEPRA / Ministry of Energy Uniform Tariff Schedule, S.R.O. 279(I)/2026, reviewed 8 December 2026):

| Monthly units | Slab rate (PKR/unit) | Fixed charge (PKR/kW) |
| :--- | :--- | :--- |
| 1–100 | 22.44 | 275 |
| 101–200 | 28.91 | 300 |
| 201–300 | 33.10 | 350 |
| 301–400 | 36.46 | 400 |
| 401–500 | 38.95 | 500 |
| 501–600 | 40.22 | 675 |
| 601–700 | 41.85 | 675 |
| 701 and above | 47.20 | 675 |

Protected consumers instead pay PKR 10.54/unit (1–100 units, fixed PKR 200/kW) and PKR 13.01/unit for units 101–200 (fixed PKR 300/kW), with only the units in each band charged at that band's rate.

## Worked example: 350 units, step by step

Take an unprotected household using **350 units**, with a **2 kW sanctioned load**, an FPA/QTA of **PKR 1.19 per unit** (the calculator's default — replace it with the rate on your bill), and active-filer status:

| Component | Calculation | Amount (PKR) |
| :--- | :--- | :--- |
| Energy charge | 350 × 36.46 (301–400 slab) | 12,761 |
| Fixed charge | 2 kW × 400 | 800 |
| FPA + QTA | 350 × 1.19 | 417 |
| Electricity duty | 1.5% × (12,761 + 417) | 198 |
| GST | 18% × (12,761 + 800 + 417 + 198) | 2,552 |
| TV fee | Flat | 35 |
| **Total** | | **≈ 16,762** |

So a 350-unit bill lands near **PKR 16,762**, an effective **PKR 47.89 per unit**. Notice that taxes and adjustments add roughly PKR 3,200 on top of the energy and fixed charges — about a quarter of the bill is not the electricity itself. If the same household were a non-filer, nothing extra would apply here because the total is below PKR 25,000; at 500 units the estimate is about PKR 25,253 for a filer and roughly PKR 27,147 for a non-filer once the 7.5% advance tax switches on.

## Why bills jump: crossing a slab boundary

Because unprotected slabs are non-telescopic, the most expensive unit you consume all month is the one that pushes you into the next slab — it reprices every unit before it, and the fixed charge per kW usually steps up at the same time. Using the same assumptions as above (2 kW, PKR 1.19/unit FPA):

| Units | Estimated bill (PKR) | What changed |
| :--- | :--- | :--- |
| 200 | 7,953 | Top of 101–200 slab |
| 201 | 9,116 | All units repriced at 33.10, fixed 350/kW |
| 300 | 13,182 | Top of 201–300 slab |
| 301 | 14,552 | All units repriced at 36.46, fixed 400/kW |
| 350 | 16,762 | Worked example above |
| 500 | 25,253 | 401–500 slab at 38.95 |

Going from 300 to 301 units adds about **PKR 1,370** for one extra unit. Going from 200 to 201 adds about **PKR 1,163**. This is also why summer bills feel explosive: air-conditioning does not just add units, it can push the whole household into a slab where every unit — including the fridge and lights that ran all winter — costs more. If you are near a boundary late in the billing cycle, trimming usage for a few days can be worth far more than the units saved. And if your usage is anywhere near 200 units, protecting that status matters most of all: six consecutive months at or below 200 units is what qualifies a household for protected rates.

## How to read your own bill

When your printed or app bill arrives, check these fields against this guide:

- **Units consumed** and the meter readings they came from — a misread digit is the most common billing error.
- **Consumer category** — protected or unprotected; if you believe you qualify as protected, your last six months of units are the evidence.
- **Sanctioned load** — the fixed charge is per kW of sanctioned load, not what you actually draw, so an overstated load quietly inflates every bill.
- **FPA/QTA rate** — this changes between bills; note it and type it into the calculator for an estimate that matches your DISCO or K-Electric bill.
- **Tax lines** — electricity duty, GST, TV fee, and advance income tax if you are a non-filer above the PKR 25,000 threshold.

## Sources, limits, and your own estimate

Slab rates, fixed charges, and tax percentages in this guide come from SitPanda's electricity dataset: the **NEPRA / Ministry of Energy Uniform Tariff Schedule (S.R.O. 279(I)/2026)** for K-Electric and all XWDISCOs, reviewed **8 December 2026**. Tariffs, FPA, and QTA change by notification, and arrears, installments, meter rent, or other DISCO-specific charges are not in this dataset, so treat the result as a close estimate rather than a replica of your bill. For your own numbers, open the [Pakistan Electricity Bill Calculator](/everyday/electricity-bill-pakistan/), enter your units, category, sanctioned load, and the FPA rate from your last bill — and if you are weighing rooftop solar against these slab prices, the [Solar Savings Calculator](/everyday/solar-savings-pakistan/) runs that comparison, while our [Marla guide](/guides/marla-to-square-feet-pakistan-guide/) covers the property side of household costs.
