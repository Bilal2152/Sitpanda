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

    const rateInputId = standard === 'gold' ? 'zakatGoldPerGram' : 'zakatSilverPerGram';
    const rateEntered = hasNumber(rateInputId);
    const ratePerGram = Math.max(0, U.num(rateInputId, 0));
    const nisabGrams = standard === 'gold' ? GOLD_NISAB_GRAMS : SILVER_NISAB_GRAMS;

    const cash = Math.max(0, U.num('zakatCash', 0));
    const gold = Math.max(0, U.num('zakatGold', 0));
    const silver = Math.max(0, U.num('zakatSilver', 0));
    const investments = Math.max(0, U.num('zakatInvestments', 0));
    const liabilities = Math.max(0, U.num('zakatLiabilities', 0));

    const totalAssets = cash + gold + silver + investments;
    const netWealth = Math.max(0, totalAssets - liabilities);
    const anyAssetInput = hasAnyAssetOrDebt();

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
    document.getElementById('resZakatNisab').textContent = `${curr} ${U.formatNumber(nisab, 0)}`;

    if (!anyAssetInput) {
      document.getElementById('resZakatDue').textContent = '—';
      document.getElementById('resZakatStatus').textContent = 'Enter your cash, gold, silver, or investment balances';
      return;
    }

    const eligible = netWealth >= nisab;
    const zakatDue = eligible ? netWealth * 0.025 : 0;

    document.getElementById('resZakatDue').textContent = `${curr} ${U.formatNumber(zakatDue, 2)}`;
    document.getElementById('resZakatStatus').textContent = eligible
      ? 'Above Nisab — Zakat Obligatory (2.5%)'
      : 'Below Nisab — Not Due (PKR 0)';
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
      document.getElementById('zakatSilverPerGram').value = '';
      document.getElementById('zakatGoldPerGram').value = '';
      document.getElementById('zakatRateDate').value = todayIso();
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
