(function initZakatCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const SILVER_NISAB_GRAMS = 612.36;
  const GOLD_NISAB_GRAMS = 87.48;

  function todayIso() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function hasNumber(id) {
    const el = document.getElementById(id);
    if (!el) return false;
    const raw = String(el.value || '').trim();
    return raw !== '' && Number.isFinite(parseFloat(raw)) && parseFloat(raw) > 0;
  }

  function hasAnyAssetOrDebt() {
    return ['zakatCash', 'zakatGold', 'zakatSilver', 'zakatInvestments', 'zakatLiabilities'].some((id) => {
      const el = document.getElementById(id);
      return el && String(el.value || '').trim() !== '';
    });
  }

  function calculate() {
    const standard = document.getElementById('zakatNisabStandard').value || 'silver';
    const curr = document.getElementById('zakatCurrency').value || 'PKR';

    ['zakatCurr1', 'zakatCurr2', 'zakatCurr3', 'zakatCurr4', 'zakatCurr5', 'zakatCurrRate1', 'zakatCurrRate2'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = curr;
    });

    const rateDateEl = document.getElementById('zakatRateDate');
    const rateDate = rateDateEl && rateDateEl.value ? rateDateEl.value : 'Not specified';
    document.getElementById('resZakatDate').textContent = rateDate;

    const RESULT_IDS = [
      'resZakatAssets', 'resZakatDebt', 'resZakatNet',
      'resZakatNisab', 'resZakatDue', 'resZakatStatus'
    ];

    // Optional amount: empty counts as 0, but an entered value must be >= 0.
    function optionalAmount(id, label) {
      const el = document.getElementById(id);
      if (!el || String(el.value).trim() === '') return { value: 0, error: null };
      return U.field(id, { label, min: 0 });
    }

    // Any entered metal rate must be > 0 (empty keeps the prompt flow below).
    for (const [id, label] of [
      ['zakatSilverPerGram', 'the silver price per gram'],
      ['zakatGoldPerGram', 'the gold price per gram']
    ]) {
      const el = document.getElementById(id);
      if (el && String(el.value).trim() !== '') {
        const r = U.field(id, { label, min: 0, minExclusive: true });
        if (r.error) return C.showError(r.error, RESULT_IDS);
      }
    }

    const amounts = {};
    for (const [key, id, label] of [
      ['cash', 'zakatCash', 'cash and bank balance'],
      ['gold', 'zakatGold', 'gold value'],
      ['silver', 'zakatSilver', 'silver value'],
      ['investments', 'zakatInvestments', 'investments and business assets'],
      ['liabilities', 'zakatLiabilities', 'debts and liabilities']
    ]) {
      const r = optionalAmount(id, label);
      if (r.error) return C.showError(r.error, RESULT_IDS);
      amounts[key] = r.value;
    }
    C.clearError();

    const rateInputId = standard === 'gold' ? 'zakatGoldPerGram' : 'zakatSilverPerGram';
    const rateEntered = hasNumber(rateInputId);
    const ratePerGram = rateEntered ? U.num(rateInputId, 0) : 0;
    const nisabGrams = standard === 'gold' ? GOLD_NISAB_GRAMS : SILVER_NISAB_GRAMS;

    const { cash, gold, silver, investments, liabilities } = amounts;

    const totalAssets = cash + gold + silver + investments;
    const netWealth = Math.max(0, totalAssets - liabilities);
    const anyAssetInput = hasAnyAssetOrDebt();
    if (!U.isFiniteResult(totalAssets, netWealth)) {
      return C.showError(U.OVERFLOW_ERROR, RESULT_IDS);
    }

    // Update breakdown fields only when assets are entered
    document.getElementById('resZakatAssets').textContent = anyAssetInput
      ? `${curr} ${U.formatNumber(totalAssets, 0)}`
      : '—';
    document.getElementById('resZakatDebt').textContent = anyAssetInput
      ? `${curr} ${U.formatNumber(liabilities, 0)}`
      : '—';
    document.getElementById('resZakatNet').textContent = anyAssetInput
      ? `${curr} ${U.formatNumber(netWealth, 0)}`
      : '—';

    // Require per-gram metal price before showing any Nisab or Zakat verdict
    if (!rateEntered) {
      document.getElementById('resZakatNisab').textContent =
        standard === 'gold' ? 'Enter 24K Gold rate/g' : 'Enter Silver rate/g';
      document.getElementById('resZakatDue').textContent = '—';
      document.getElementById('resZakatStatus').textContent =
        standard === 'gold'
          ? 'Enter today’s 24K Gold price per gram to compute Nisab (87.48g)'
          : 'Enter today’s Silver price per gram to compute Nisab (612.36g)';
      return;
    }

    const nisab = nisabGrams * ratePerGram;
    if (!Number.isFinite(nisab)) {
      return C.showError(U.OVERFLOW_ERROR, RESULT_IDS);
    }
    // Show nisab to the cent: at the example silver rate it is
    // 250,455.24, and rounding to 250,455 hid that 250,455 of wealth
    // is still below nisab while 250,455.24 is exactly at it (due).
    document.getElementById('resZakatNisab').textContent = `${curr} ${U.formatNumber(nisab, 2)}`;

    if (!anyAssetInput) {
      document.getElementById('resZakatDue').textContent = '—';
      document.getElementById('resZakatStatus').textContent = 'Enter your cash, gold, silver, or investment balances';
      return;
    }

    // Compare rounded to the cent: 612.36 × 409 = 250455.24000000002 in
    // float, which wrongly put exact-nisab wealth "below" nisab.
    const netCents = Math.round(netWealth * 100);
    const nisabCents = Math.round(nisab * 100);
    const eligible = netCents >= nisabCents;
    const zakatDue = eligible ? netWealth * 0.025 : 0;
    if (!Number.isFinite(zakatDue)) {
      return C.showError(U.OVERFLOW_ERROR, RESULT_IDS);
    }

    document.getElementById('resZakatDue').textContent = `${curr} ${U.formatNumber(zakatDue, 2)}`;
    document.getElementById('resZakatStatus').textContent = eligible
      ? netCents === nisabCents
        ? 'At Nisab — Zakat Obligatory (2.5%)'
        : 'Above Nisab — Zakat Obligatory (2.5%)'
      : `Below Nisab — Not Due (${curr} 0)`;
  }

  const dateInput = document.getElementById('zakatRateDate');
  if (dateInput && !dateInput.value) {
    dateInput.value = todayIso();
  }

  C.onAnyChange(calculate);

  C.bindCopy('copyZakatResult', () => {
    const due = document.getElementById('resZakatDue').textContent;
    const net = document.getElementById('resZakatNet').textContent;
    const nisab = document.getElementById('resZakatNisab').textContent;
    const status = document.getElementById('resZakatStatus').textContent;
    return `SitPanda Zakat Summary\nNet Zakatable Wealth: ${net}\nApplicable Nisab: ${nisab}\nStatus: ${status}\nZakat Payable (2.5%): ${due}\nhttps://sitpanda.com/finance/zakat-calculator/`;
  });

  const resetBtn = document.getElementById('resetZakatForm');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      document.getElementById('zakatCurrency').value = 'PKR';
      document.getElementById('zakatNisabStandard').value = 'silver';
      // Restore the example reference rates.
      document.getElementById('zakatSilverPerGram').value = '409';
      document.getElementById('zakatGoldPerGram').value = '33285';
      document.getElementById('zakatRateDate').value = '2026-12-19';
      document.getElementById('zakatCash').value = '';
      document.getElementById('zakatGold').value = '';
      document.getElementById('zakatSilver').value = '';
      document.getElementById('zakatInvestments').value = '';
      document.getElementById('zakatLiabilities').value = '';
      calculate();
    });
  }

  calculate();
})();
