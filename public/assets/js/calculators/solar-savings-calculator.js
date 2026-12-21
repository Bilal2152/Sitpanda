(function initSolarCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const CURR_PRESETS = {
    USD: { tariff: 0.16, costPerKw: 1800 },
    EUR: { tariff: 0.28, costPerKw: 1500 },
    GBP: { tariff: 0.24, costPerKw: 1400 },
    AED: { tariff: 0.30, costPerKw: 3500 },
    SAR: { tariff: 0.18, costPerKw: 3200 },
    PKR: { tariff: 55, costPerKw: 135000 },
    INR: { tariff: 8, costPerKw: 55000 }
  };

  // Currency presets are illustrative figures set in December 2026,
  // not live rates. They are only applied while the tariff/cost fields
  // are untouched: once the user edits either field, changing currency
  // keeps their values and the note says what the preset would have
  // been, instead of silently overwriting their bill/quote figures.
  let tariffCostEdited = false;
  function presetNote(text) {
    const el = document.getElementById('solPresetNote');
    if (el) el.textContent = text;
  }
  function applyCurrencyDefaults(curr) {
    const p = CURR_PRESETS[curr];
    if (!p) {
      // The currency select offers 36 currencies (region-aware
      // expansion) but presets exist for only seven. Never dress the
      // USD preset up as another currency's figures: keep the current
      // values and say plainly that no preset exists.
      presetNote(`No illustrative preset for ${curr} — the tariff and cost shown were kept as-is. Enter your own bill tariff and installer quote in ${curr}.`);
      return;
    }
    document.getElementById('solTariff').value = p.tariff;
    document.getElementById('solCostPerKw').value = p.costPerKw;
    presetNote(`Tariff and cost presets are illustrative December 2026 figures, not live rates — replace them with your bill tariff and installer quote.`);
  }

  function calculate() {
    const warnEl = document.getElementById('solPaybackNote');
    if (warnEl) { warnEl.textContent = ''; warnEl.hidden = true; }
    const curr = document.getElementById('solCurrency').value || 'USD';
    const c1 = document.getElementById('solCurr1');
    const c2 = document.getElementById('solCurr2');
    if (c1) c1.textContent = `${curr} / kWh`;
    if (c2) c2.textContent = `${curr} / kW`;

    const v = U.validateFields({
      monthlyUnits: ['solMonthlyUnits', { label: 'your monthly units (kWh)', min: 0, minExclusive: true }],
      tariff: ['solTariff', { label: 'the tariff per kWh', min: 0, minExclusive: true }],
      sunHours: ['solSunHours', { label: 'peak sun hours per day', min: 0, minExclusive: true, max: 8 }],
      offsetPct: ['solOffset', { label: 'the bill offset percentage (at most 100% of your bill)', min: 0, minExclusive: true, max: 100 }],
      costPerKw: ['solCostPerKw', { label: 'the cost per kW', min: 0, minExclusive: true }]
    });
    if (!v.ok) {
      return C.showError(v.error, [
        'resSolSize', 'resSolDailyKwh', 'resSolMonthlySave',
        'resSolYearlySave', 'resSolTotalCost', 'resSolPayback'
      ]);
    }
    const { monthlyUnits, tariff, sunHours, offsetPct, costPerKw } = v.values;

    // 365-day year: a monthly average is annualised (x12) then spread
    // over 365 days, not 30-day months x12 = 360 days.
    const dailyTargetKwh = (monthlyUnits * 12 / 365) * (offsetPct / 100);
    const effectiveSun = sunHours * 0.8;
    const systemKw = effectiveSun > 0 ? dailyTargetKwh / effectiveSun : 0;

    const monthlyKwhGenerated = dailyTargetKwh * 365 / 12;
    const monthlySavings = monthlyKwhGenerated * tariff;
    const yearlySavings = dailyTargetKwh * 365 * tariff;
    const totalCost = systemKw * costPerKw;
    const paybackYears = yearlySavings > 0 ? totalCost / yearlySavings : 0;
    if (!U.isFiniteResult(dailyTargetKwh, systemKw, monthlySavings, yearlySavings, totalCost, paybackYears) ||
        yearlySavings <= 0 || paybackYears <= 0) {
      return C.showError(U.OVERFLOW_ERROR, [
        'resSolSize', 'resSolDailyKwh', 'resSolMonthlySave',
        'resSolYearlySave', 'resSolTotalCost', 'resSolPayback'
      ]);
    }
    C.clearError();

    document.getElementById('resSolSize').textContent = `${U.formatNumber(systemKw, 2)} kW`;
    document.getElementById('resSolDailyKwh').textContent = `${U.formatNumber(dailyTargetKwh, 1)} kWh / day`;
    document.getElementById('resSolMonthlySave').textContent = U.formatCurrency(monthlySavings, curr, 0);
    document.getElementById('resSolYearlySave').textContent = U.formatCurrency(yearlySavings, curr, 0);
    document.getElementById('resSolTotalCost').textContent = U.formatCurrency(totalCost, curr, 0);
    document.getElementById('resSolPayback').textContent =
      paybackYears > 0 ? `${U.formatNumber(paybackYears, 1)} Years` : '—';
    const warn = document.getElementById('solPaybackNote');
    if (warn) {
      warn.textContent = paybackYears > 30
        ? 'Warning: payback over 30 years exceeds the typical 25-year panel warranty/lifetime — at these tariff and cost figures the system is unlikely to pay for itself. Check the tariff and cost per kW.'
        : '';
      warn.hidden = paybackYears <= 30;
    }
  }

  ['solTariff', 'solCostPerKw'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => { tariffCostEdited = true; });
  });
  const currSelect = document.getElementById('solCurrency');
  if (currSelect) {
    currSelect.addEventListener('change', (e) => {
      if (tariffCostEdited) {
        const p = CURR_PRESETS[e.target.value];
        presetNote(p
          ? `Your tariff and cost were kept. The illustrative ${e.target.value} preset (December 2026, not a live rate) would be ${p.tariff} per kWh and ${U.formatNumber(p.costPerKw, 0)} per kW — edit the fields if you want those values.`
          : `Your tariff and cost were kept. No illustrative preset exists for ${e.target.value} — enter your own bill tariff and installer quote.`);
      } else {
        applyCurrencyDefaults(e.target.value);
      }
      calculate();
    });
  }

  // Region detection / shared links can pre-select a non-USD currency
  // before this script runs, leaving USD preset values labelled in
  // that currency. After share-link init (this handler registers
  // last), if tariff/cost still hold the untouched USD defaults,
  // apply the selected currency's preset; explicit shared or edited
  // values differ from the defaults and are kept.
  document.addEventListener('DOMContentLoaded', () => {
    const curr = document.getElementById('solCurrency').value;
    const tariffEl = document.getElementById('solTariff');
    const costEl = document.getElementById('solCostPerKw');
    if (curr && curr !== 'USD' && !tariffCostEdited &&
        Number(tariffEl.value) === CURR_PRESETS.USD.tariff &&
        Number(costEl.value) === CURR_PRESETS.USD.costPerKw) {
      applyCurrencyDefaults(curr);
      calculate();
    }
  });

  C.onAnyChange(calculate);

  C.bindCopy('copySolResult', () => {
    const size = document.getElementById('resSolSize').textContent;
    const annual = document.getElementById('resSolYearlySave').textContent;
    const payback = document.getElementById('resSolPayback').textContent;
    return `SitPanda Solar Estimate\nRecommended Size: ${size}\nAnnual Savings: ${annual}\nPayback Period: ${payback}\nhttps://sitpanda.com/everyday/solar-savings-calculator/`;
  });

  const resetBtn = document.getElementById('resetSolForm');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      tariffCostEdited = false;
      document.getElementById('solCurrency').value = 'USD';
      document.getElementById('solMonthlyUnits').value = 900;
      applyCurrencyDefaults('USD');
      document.getElementById('solSunHours').value = 4.5;
      document.getElementById('solOffset').value = 100;
      calculate();
    });
  }

  calculate();
})();
