(async function initZakatCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  let nisabConfig = {
    zakatRatePercent: 2.5,
    goldNisabGrams: 87.48,
    silverNisabGrams: 612.36,
    defaultReferenceRatesPKR: { goldPerGram: 24000, silverPerGram: 300 },
    lastReviewed: '2026-12-02'
  };

  try {
    nisabConfig = await U.loadData('zakat-nisab.json');
  } catch (_) {}

  const sourceNote = document.getElementById('zakatSourceNote');
  if (sourceNote) {
    sourceNote.textContent = `Nisab Standards: 87.48g Gold / 612.36g Silver • Reviewed: ${nisabConfig.lastReviewed}`;
  }

  function updatePrefixes(currency) {
    ['pfxGoldRate', 'pfxSilverRate', 'pfxCash', 'pfxInv', 'pfxDebt'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = currency;
    });
  }

  function calculate() {
    const currency = document.getElementById('zakatCurrency').value;
    updatePrefixes(currency);

    const standard = document.getElementById('nisabStandard').value;
    const goldRate = Math.max(0, U.num(document.getElementById('goldRateGram').value, 0));
    const silverRate = Math.max(0, U.num(document.getElementById('silverRateGram').value, 0));

    const cash = Math.max(0, U.num(document.getElementById('zakatCash').value, 0));
    const goldGrams = Math.max(0, U.num(document.getElementById('zakatGoldGrams').value, 0));
    const silverGrams = Math.max(0, U.num(document.getElementById('zakatSilverGrams').value, 0));
    const investments = Math.max(0, U.num(document.getElementById('zakatInvestments').value, 0));
    const debts = Math.max(0, U.num(document.getElementById('zakatDebts').value, 0));

    const goldValue = goldGrams * goldRate;
    const silverValue = silverGrams * silverRate;
    const totalAssets = cash + goldValue + silverValue + investments;
    const netWealth = Math.max(0, totalAssets - debts);

    const nisabThreshold =
      standard === 'gold'
        ? nisabConfig.goldNisabGrams * goldRate
        : nisabConfig.silverNisabGrams * silverRate;

    const isEligible = netWealth > 0 && netWealth >= nisabThreshold;
    const zakatPayable = isEligible ? netWealth * (nisabConfig.zakatRatePercent / 100) : 0;

    document.getElementById('resZakatPayable').textContent = U.formatCurrency(zakatPayable, currency, 0);
    document.getElementById('resZakatStatus').textContent = isEligible
      ? 'Above Nisab (Zakat Due)'
      : 'Below Nisab (No Zakat Due)';
    document.getElementById('resNisabThreshold').textContent = U.formatCurrency(nisabThreshold, currency, 0);
    document.getElementById('resTotalAssets').textContent = U.formatCurrency(totalAssets, currency, 0);
    document.getElementById('resTotalDebts').textContent = U.formatCurrency(debts, currency, 0);
    document.getElementById('resNetWealth').textContent = U.formatCurrency(netWealth, currency, 0);
  }

  C.onAnyChange(calculate);

  C.bindCopy('copyZakatResult', () => {
    const due = document.getElementById('resZakatPayable').textContent;
    const net = document.getElementById('resNetWealth').textContent;
    const nisab = document.getElementById('resNisabThreshold').textContent;
    return `SitPanda Zakat Calculation\nNet Wealth: ${net}\nNisab Threshold: ${nisab}\nZakat Payable (2.5%): ${due}\nhttps://sitpanda.com/finance/zakat-calculator/`;
  });

  C.bindReset(
    'resetZakatForm',
    {
      zakatCurrency: 'PKR',
      nisabStandard: 'silver',
      goldRateGram: nisabConfig.defaultReferenceRatesPKR?.goldPerGram || 24000,
      silverRateGram: nisabConfig.defaultReferenceRatesPKR?.silverPerGram || 300,
      zakatCash: 500000,
      zakatGoldGrams: 0,
      zakatSilverGrams: 0,
      zakatInvestments: 0,
      zakatDebts: 0
    },
    calculate
  );

  calculate();
})();
