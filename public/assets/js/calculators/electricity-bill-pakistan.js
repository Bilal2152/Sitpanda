(async function initPakistanElectricityBill() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  let tariffConfig = {
    lastReviewed: '2026-12-02',
    protectedSlabs: [
      { min: 1, max: 100, rate: 10.54 },
      { min: 101, max: 200, rate: 13.01 }
    ],
    unprotectedSlabs: [
      { min: 1, max: 100, rate: 22.44 },
      { min: 101, max: 200, rate: 28.91 },
      { min: 201, max: 300, rate: 33.10 },
      { min: 301, max: 400, rate: 37.99 },
      { min: 401, max: 500, rate: 40.20 },
      { min: 501, max: 600, rate: 41.62 },
      { min: 601, max: 700, rate: 42.76 },
      { min: 701, max: null, rate: 47.69 }
    ],
    estimatedTaxMultiplier: 1.18
  };

  try {
    tariffConfig = await U.loadData('electricity-pk.json');
  } catch (_) {}

  const sourceNote = document.getElementById('elecSourceNote');
  if (sourceNote) {
    sourceNote.textContent = `Dataset: NEPRA Residential Reference • Reviewed: ${tariffConfig.lastReviewed}`;
  }

  function computeBaseCost(units, slabs) {
    if (units <= 0) return 0;
    let remaining = units;
    let cost = 0;

    for (const slab of slabs) {
      if (remaining <= 0) break;
      const slabCapacity = slab.max === null ? remaining : slab.max - slab.min + 1;
      const unitsInSlab = Math.min(remaining, slabCapacity);
      cost += unitsInSlab * slab.rate;
      remaining -= unitsInSlab;
    }
    return cost;
  }

  function calculate() {
    const categoryEl = document.getElementById('consumerCategory');
    const units = Math.max(0, Math.floor(U.num(document.getElementById('unitsConsumed').value, 0)));
    const fpaRate = U.num(document.getElementById('fpaRate').value, 0);

    const rangeLabel = document.getElementById('unitsRangeLabel');
    if (rangeLabel) rangeLabel.textContent = `${units} Units`;

    // Protected status only applies up to 200 units
    let effectiveCategory = categoryEl.value;
    if (effectiveCategory === 'protected' && units > 200) {
      effectiveCategory = 'unprotected';
    }

    const slabs =
      effectiveCategory === 'protected'
        ? tariffConfig.protectedSlabs
        : tariffConfig.unprotectedSlabs;

    const baseCost = computeBaseCost(units, slabs);
    const fpaCost = units * fpaRate;
    const subtotal = Math.max(0, baseCost + fpaCost);
    const ptvFee = units > 0 ? 35 : 0;
    const estTaxesAndDuties = subtotal * ((tariffConfig.estimatedTaxMultiplier || 1.18) - 1) + ptvFee;
    const totalBill = Math.max(0, subtotal + estTaxesAndDuties);
    const avgRate = units > 0 ? totalBill / units : 0;

    document.getElementById('resElecTotal').textContent = U.formatCurrency(totalBill, 'PKR', 0);
    document.getElementById('resElecBase').textContent = U.formatCurrency(baseCost, 'PKR', 0);
    document.getElementById('resElecFpa').textContent = U.formatCurrency(fpaCost, 'PKR', 0);
    document.getElementById('resElecTax').textContent = U.formatCurrency(estTaxesAndDuties, 'PKR', 0);
    document.getElementById('resElecAvgRate').textContent = `PKR ${U.formatNumber(avgRate, 2)}`;
  }

  C.bindSlider('unitsConsumed', 'unitsSlider', calculate);
  C.onAnyChange(calculate);

  C.bindCopy('copyElecResult', () => {
    const disco = document.getElementById('discoProvider').value;
    const units = document.getElementById('unitsConsumed').value;
    const total = document.getElementById('resElecTotal').textContent;
    const avg = document.getElementById('resElecAvgRate').textContent;
    return `SitPanda ${disco} Bill Estimate (${units} kWh)\nEstimated Total: ${total}\nAvg Rate: ${avg}/unit\nhttps://sitpanda.com/pakistan/electricity-bill-pakistan/`;
  });

  C.bindReset(
    'resetElecForm',
    { discoProvider: 'KE', consumerCategory: 'unprotected', unitsConsumed: 280, unitsSlider: 280, fpaRate: 0 },
    calculate
  );

  calculate();
})();
