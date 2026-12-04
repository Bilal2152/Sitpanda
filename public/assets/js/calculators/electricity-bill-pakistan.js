(function initElectricityCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const PRESETS = {
    USD: { rate: 0.16, fixed: 12, tax: 8 },
    EUR: { rate: 0.28, fixed: 10, tax: 19 },
    GBP: { rate: 0.24, fixed: 18, tax: 5 },
    AED: { rate: 0.30, fixed: 15, tax: 5 },
    SAR: { rate: 0.18, fixed: 10, tax: 15 },
    INR: { rate: 7.5, fixed: 100, tax: 10 },
    PKR: { rate: 48, fixed: 200, tax: 22 }
  };

  function computePkrSlabs(units) {
    if (units <= 100) return units * 16.48;
    if (units <= 200) return 100 * 16.48 + (units - 100) * 22.95;
    if (units <= 300) return 100 * 27.14 + 100 * 32.03 + (units - 200) * 37.38;
    if (units <= 400) return 100 * 27.14 + 100 * 32.03 + 100 * 37.38 + (units - 300) * 43.35;
    if (units <= 500) return 100 * 27.14 + 100 * 32.03 + 100 * 37.38 + 100 * 43.35 + (units - 400) * 46.82;
    if (units <= 600) return 100 * 27.14 + 100 * 32.03 + 100 * 37.38 + 100 * 43.35 + 100 * 46.82 + (units - 500) * 48.84;
    if (units <= 700) return 100 * 27.14 + 100 * 32.03 + 100 * 37.38 + 100 * 43.35 + 100 * 46.82 + 100 * 48.84 + (units - 600) * 50.85;
    return units * 56.43;
  }

  function applyPreset(curr) {
    const p = PRESETS[curr] || PRESETS.USD;
    document.getElementById('elecUnitRate').value = p.rate;
    document.getElementById('elecFixedCharge').value = p.fixed;
    document.getElementById('elecTaxPct').value = p.tax;
  }

  function calculate() {
    const curr = document.getElementById('elecCurrency').value || 'USD';
    const rateGroup = document.getElementById('elecRateGroup');
    if (rateGroup) rateGroup.style.display = curr === 'PKR' ? 'none' : '';

    const rCurr = document.getElementById('elecRateCurr');
    const fCurr = document.getElementById('elecFixedCurr');
    if (rCurr) rCurr.textContent = `${curr} / kWh`;
    if (fCurr) fCurr.textContent = curr;

    const units = Math.max(0, U.num('elecUnits', 450));
    const unitRate = Math.max(0, U.num('elecUnitRate', 0.16));
    const fixedCharge = Math.max(0, U.num('elecFixedCharge', 12));
    const taxPct = Math.max(0, U.num('elecTaxPct', 8));

    const energyCharge = curr === 'PKR' ? computePkrSlabs(units) : units * unitRate;
    const subtotal = energyCharge + fixedCharge;
    const taxAmount = subtotal * (taxPct / 100);
    const totalBill = subtotal + taxAmount;
    const effectiveRate = units > 0 ? totalBill / units : 0;

    const dec = curr === 'PKR' || curr === 'INR' ? 0 : 2;
    document.getElementById('resElecTotal').textContent = `${curr} ${U.formatNumber(totalBill, dec)}`;
    document.getElementById('resElecEnergy').textContent = `${curr} ${U.formatNumber(energyCharge, dec)}`;
    document.getElementById('resElecFixed').textContent = `${curr} ${U.formatNumber(fixedCharge, dec)}`;
    document.getElementById('resElecTax').textContent = `${curr} ${U.formatNumber(taxAmount, dec)}`;
    document.getElementById('resElecEffective').textContent = `${curr} ${U.formatNumber(effectiveRate, 2)} / kWh`;
  }

  const currSelect = document.getElementById('elecCurrency');
  if (currSelect) {
    currSelect.addEventListener('change', (e) => {
      applyPreset(e.target.value);
      calculate();
    });
  }

  C.onAnyChange(calculate);

  C.bindCopy('copyElecResult', () => {
    const total = document.getElementById('resElecTotal').textContent;
    const units = document.getElementById('elecUnits').value;
    return `SitPanda Electricity Bill Estimate\nUsage: ${units} kWh\nEstimated Bill: ${total}\nhttps://sitpanda.com/everyday/electricity-bill-pakistan/`;
  });

  const resetBtn = document.getElementById('resetElecForm');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      document.getElementById('elecCurrency').value = 'USD';
      document.getElementById('elecUnits').value = 450;
      applyPreset('USD');
      calculate();
    });
  }

  calculate();
})();
