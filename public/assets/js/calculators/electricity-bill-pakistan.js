(async function initElectricityCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  let pkTariff = {
    protectedSlabs: [
      { min: 1, max: 100, rate: 10.54, fixedPerKw: 200 },
      { min: 101, max: 200, rate: 13.01, fixedPerKw: 300 }
    ],
    unprotectedSlabs: [
      { min: 1, max: 100, rate: 22.44, fixedPerKw: 275 },
      { min: 101, max: 200, rate: 28.91, fixedPerKw: 300 },
      { min: 201, max: 300, rate: 33.10, fixedPerKw: 350 },
      { min: 301, max: 400, rate: 36.46, fixedPerKw: 400 },
      { min: 401, max: 500, rate: 38.95, fixedPerKw: 500 },
      { min: 501, max: 600, rate: 40.22, fixedPerKw: 675 },
      { min: 601, max: 700, rate: 41.85, fixedPerKw: 675 },
      { min: 701, max: null, rate: 47.20, fixedPerKw: 675 }
    ],
    taxes: {
      electricityDutyPct: 1.5,
      gstPct: 18,
      tvFee: 35,
      nonFilerIncomeTaxThreshold: 25000,
      nonFilerIncomeTaxPct: 7.5
    }
  };

  try {
    pkTariff = await U.loadData('electricity-pk.json');
  } catch (_) {}

  const PRESETS = {
    USD: { rate: 0.16, fixed: 12, tax: 8 },
    EUR: { rate: 0.28, fixed: 10, tax: 19 },
    GBP: { rate: 0.24, fixed: 18, tax: 5 },
    AED: { rate: 0.30, fixed: 15, tax: 5 },
    SAR: { rate: 0.18, fixed: 10, tax: 15 },
    INR: { rate: 7.5, fixed: 100, tax: 10 }
  };

  function computePkrBill(units, category, sanctionedKw, fpaRate, isFiler) {
    if (units <= 0) {
      return { energyCharge: 0, fixedCharge: 0, fpaAmount: 0, taxAmount: 0, totalBill: 0 };
    }

    let energyCharge = 0;
    let fixedPerKw = 0;

    if (category === 'protected' && units <= 200) {
      const s1 = pkTariff.protectedSlabs[0];
      const s2 = pkTariff.protectedSlabs[1];
      if (units <= 100) {
        energyCharge = units * s1.rate;
        fixedPerKw = s1.fixedPerKw;
      } else {
        energyCharge = 100 * s1.rate + (units - 100) * s2.rate;
        fixedPerKw = s2.fixedPerKw;
      }
    } else {
      const slab =
        pkTariff.unprotectedSlabs.find((s) => units >= s.min && (s.max === null || units <= s.max)) ||
        pkTariff.unprotectedSlabs[pkTariff.unprotectedSlabs.length - 1];
      energyCharge = units * slab.rate;
      fixedPerKw = slab.fixedPerKw;
    }

    const fixedCharge = sanctionedKw * fixedPerKw;
    const fpaAmount = units * fpaRate;

    const t = pkTariff.taxes;
    const variableBase = Math.max(0, energyCharge + fpaAmount);
    const electricityDuty = variableBase * (t.electricityDutyPct / 100);
    const gstBase = Math.max(0, energyCharge + fixedCharge + fpaAmount + electricityDuty);
    const gstAmount = gstBase * (t.gstPct / 100);
    const tvFee = t.tvFee;

    const preWhtTotal = energyCharge + fixedCharge + fpaAmount + electricityDuty + gstAmount + tvFee;
    const incomeTax =
      !isFiler && preWhtTotal >= t.nonFilerIncomeTaxThreshold
        ? preWhtTotal * (t.nonFilerIncomeTaxPct / 100)
        : 0;

    const taxAmount = electricityDuty + gstAmount + tvFee + incomeTax;
    const totalBill = preWhtTotal + incomeTax;

    return { energyCharge, fixedCharge, fpaAmount, taxAmount, totalBill };
  }

  function toggleModeFields(isPkr) {
    const pkIds = ['elecPkCategoryGroup', 'elecSanctionedLoadGroup', 'elecFpaGroup', 'elecFilerGroup'];
    const intlIds = ['elecRateGroup', 'elecFixedGroup', 'elecTaxGroup'];

    pkIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.style.display = isPkr ? '' : 'none';
    });
    intlIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.style.display = isPkr ? 'none' : '';
    });

    const note = document.getElementById('elecSourceNote');
    if (note) {
      note.textContent = isPkr
        ? 'Official 2026 NEPRA / K-Electric Uniform Tariff Schedule (S.R.O. 279(I)/2026) • Includes 1.5% ED, 18% GST & PKR 35 PTV Fee.'
        : 'Enter your local utility per-kWh tariff, monthly standing charge, and applicable tax percentage.';
    }
  }

  function applyPreset(curr) {
    if (curr === 'PKR') return;
    const p = PRESETS[curr] || PRESETS.USD;
    document.getElementById('elecUnitRate').value = p.rate;
    document.getElementById('elecFixedCharge').value = p.fixed;
    document.getElementById('elecTaxPct').value = p.tax;
  }

  function calculate() {
    const curr = document.getElementById('elecCurrency').value || 'PKR';
    const isPkr = curr === 'PKR';
    toggleModeFields(isPkr);

    const rCurr = document.getElementById('elecRateCurr');
    const fCurr = document.getElementById('elecFixedCurr');
    if (rCurr) rCurr.textContent = `${curr} / kWh`;
    if (fCurr) fCurr.textContent = curr;

    const RESULT_IDS = [
      'resElecTotal', 'resElecEnergy', 'resElecFixed',
      'resElecFpa', 'resElecTax', 'resElecEffective'
    ];
    const specs = {
      units: ['elecUnits', { label: 'the units consumed (kWh)', min: 0, max: 100000 }]
    };
    if (isPkr) {
      specs.sanctionedKw = ['elecSanctionedLoad', { label: 'the sanctioned load (kW)', min: 1, max: 50 }];
      specs.fpaRate = ['elecFpaRate', { label: 'the fuel price adjustment rate', min: 0 }];
    } else {
      specs.unitRate = ['elecUnitRate', { label: 'the per-kWh rate', min: 0 }];
      specs.fixedCharge = ['elecFixedCharge', { label: 'the fixed charge', min: 0 }];
      specs.taxPct = ['elecTaxPct', { label: 'the tax percentage', min: 0, max: 100 }];
    }
    const v = U.validateFields(specs);
    if (!v.ok) return C.showError(v.error, RESULT_IDS);
    C.clearError();
    const units = v.values.units;

    let energyCharge = 0;
    let fixedCharge = 0;
    let fpaAmount = 0;
    let taxAmount = 0;
    let totalBill = 0;

    if (isPkr) {
      const category = document.getElementById('elecConsumerCategory').value || 'unprotected';
      const sanctionedKw = v.values.sanctionedKw;
      const fpaRate = v.values.fpaRate;
      const isFiler = (document.getElementById('elecFilerStatus').value || 'filer') === 'filer';

      const res = computePkrBill(units, category, sanctionedKw, fpaRate, isFiler);
      energyCharge = res.energyCharge;
      fixedCharge = res.fixedCharge;
      fpaAmount = res.fpaAmount;
      taxAmount = res.taxAmount;
      totalBill = res.totalBill;
    } else {
      const unitRate = v.values.unitRate;
      fixedCharge = v.values.fixedCharge;
      const taxPct = v.values.taxPct;

      energyCharge = units * unitRate;
      const subtotal = energyCharge + fixedCharge;
      taxAmount = subtotal * (taxPct / 100);
      totalBill = subtotal + taxAmount;
    }

    const effectiveRate = units > 0 ? totalBill / units : 0;
    const dec = curr === 'PKR' || curr === 'INR' ? 0 : 2;

    document.getElementById('resElecTotal').textContent = `${curr} ${U.formatNumber(totalBill, dec)}`;
    document.getElementById('resElecEnergy').textContent = `${curr} ${U.formatNumber(energyCharge, dec)}`;
    document.getElementById('resElecFixed').textContent = `${curr} ${U.formatNumber(fixedCharge, dec)}`;
    document.getElementById('resElecFpa').textContent = `${curr} ${U.formatNumber(fpaAmount, dec)}`;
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
    const eff = document.getElementById('resElecEffective').textContent;
    return `SitPanda Electricity Bill Estimate (2026 Tariff)\nUsage: ${units} kWh\nEstimated Bill: ${total} (${eff})\nhttps://sitpanda.com/everyday/electricity-bill-pakistan/`;
  });

  const resetBtn = document.getElementById('resetElecForm');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      document.getElementById('elecCurrency').value = 'PKR';
      document.getElementById('elecConsumerCategory').value = 'unprotected';
      document.getElementById('elecUnits').value = 350;
      document.getElementById('elecSanctionedLoad').value = 2;
      document.getElementById('elecFpaRate').value = 1.19;
      document.getElementById('elecFilerStatus').value = 'filer';
      calculate();
    });
  }

  calculate();
})();
