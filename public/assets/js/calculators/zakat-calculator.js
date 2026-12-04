(function initZakatCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const NISAB_FALLBACK = {
    USD: { silver: 650, gold: 7400 },
    GBP: { silver: 510, gold: 5800 },
    EUR: { silver: 600, gold: 6850 },
    AED: { silver: 2390, gold: 27200 },
    SAR: { silver: 2440, gold: 27750 },
    PKR: { silver: 180000, gold: 2050000 },
    INR: { silver: 55000, gold: 625000 }
  };

  function calculate() {
    const standard = document.getElementById('zakatNisabStandard').value || 'silver';
    const curr = document.getElementById('zakatCurrency').value || 'USD';

    ['zakatCurr1', 'zakatCurr2', 'zakatCurr3', 'zakatCurr4', 'zakatCurr5'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = curr;
    });

    const cash = Math.max(0, U.num('zakatCash', 0));
    const gold = Math.max(0, U.num('zakatGold', 0));
    const silver = Math.max(0, U.num('zakatSilver', 0));
    const investments = Math.max(0, U.num('zakatInvestments', 0));
    const liabilities = Math.max(0, U.num('zakatLiabilities', 0));

    const totalAssets = cash + gold + silver + investments;
    const netWealth = Math.max(0, totalAssets - liabilities);

    const rates = NISAB_FALLBACK[curr] || NISAB_FALLBACK.USD;
    const nisab = standard === 'gold' ? rates.gold : rates.silver;

    const eligible = netWealth >= nisab;
    const zakatDue = eligible ? netWealth * 0.025 : 0;

    document.getElementById('resZakatDue').textContent = `${curr} ${U.formatNumber(zakatDue, 2)}`;
    document.getElementById('resZakatAssets').textContent = `${curr} ${U.formatNumber(totalAssets, 0)}`;
    document.getElementById('resZakatDebt').textContent = `${curr} ${U.formatNumber(liabilities, 0)}`;
    document.getElementById('resZakatNet').textContent = `${curr} ${U.formatNumber(netWealth, 0)}`;
    document.getElementById('resZakatNisab').textContent = `${curr} ${U.formatNumber(nisab, 0)}`;
    document.getElementById('resZakatStatus').textContent = eligible
      ? 'Above Nisab (Zakat Obligatory)'
      : 'Below Nisab (No Zakat Due)';
  }

  C.onAnyChange(calculate);

  C.bindCopy('copyZakatResult', () => {
    const due = document.getElementById('resZakatDue').textContent;
    const net = document.getElementById('resZakatNet').textContent;
    return `SitPanda Zakat Summary\nNet Zakatable Wealth: ${net}\nZakat Payable (2.5%): ${due}\nhttps://sitpanda.com/finance/zakat-calculator/`;
  });

  const resetBtn = document.getElementById('resetZakatForm');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      document.getElementById('zakatNisabStandard').value = 'silver';
      document.getElementById('zakatCurrency').value = 'USD';
      document.getElementById('zakatCash').value = 10000;
      document.getElementById('zakatGold').value = 0;
      document.getElementById('zakatSilver').value = 0;
      document.getElementById('zakatInvestments').value = 0;
      document.getElementById('zakatLiabilities').value = 0;
      calculate();
    });
  }

  calculate();
})();
