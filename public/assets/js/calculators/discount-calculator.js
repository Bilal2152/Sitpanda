(function initDiscountCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  function calculate() {
    const currency = document.getElementById('discCurrency').value || 'USD';
    ['pfxDiscPrice'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = currency;
    });
    const v = U.validateFields({
      price: ['discPrice', { label: 'the original price', min: 0, minExclusive: true }],
      percent: ['discPercent', { label: 'the discount percentage', min: 0, max: 100 }]
    });
    if (!v.ok) {
      return C.showError(v.error, [
        'resDiscSale', 'resDiscSave', 'resDiscRate', 'resDiscMultiplier'
      ]);
    }
    C.clearError();
    const { price, percent } = v.values;

    // Reconcile to the cent with largest-remainder allocation so
    // sale + saving always equals the original price exactly
    // ($99.99 at 33% is $66.99 + $33.00, not $67 + $33 = $100;
    // $0.50 at 50% is $0.25 + $0.25, not USD 0 + USD 0).
    const priceCents = Math.round(price * 100);
    const saveExact = (priceCents * percent) / 100;
    const saleExact = priceCents - saveExact;
    let saveCents = Math.floor(saveExact);
    let saleCents = Math.floor(saleExact);
    let remainder = priceCents - saveCents - saleCents;
    while (remainder > 0) {
      if (saveExact - saveCents >= saleExact - saleCents) saveCents += 1;
      else saleCents += 1;
      remainder -= 1;
    }
    const multiplier = 1 - percent / 100;
    // Show cents only when either amount has them, so whole-unit
    // results keep their clean form (USD 4,000, not USD 4,000.00).
    const decimals = saleCents % 100 !== 0 || saveCents % 100 !== 0 ? 2 : 0;
    // Significant figures when 2dp would misstate the value
    // (0.1% off is 0.999x, not 1.00x; 99.9% off is 0.001x, not 0.00x).
    const trim = (n) =>
      n === 0 ? '0' : parseFloat(n.toPrecision(4)).toLocaleString('en-US', { maximumFractionDigits: 10 });
    const rateText =
      percent !== 0 && percent < 0.005 ? trim(percent) : U.formatNumber(percent, 2);
    const multiplierText =
      multiplier !== 0 && (multiplier < 0.005 || multiplier > 0.995) && multiplier !== 1
        ? trim(multiplier)
        : U.formatNumber(multiplier, 2);

    document.getElementById('resDiscSale').textContent = U.formatCurrency(saleCents / 100, currency, decimals);
    document.getElementById('resDiscSave').textContent = U.formatCurrency(saveCents / 100, currency, decimals);
    document.getElementById('resDiscRate').textContent = `${rateText}%`;
    document.getElementById('resDiscMultiplier').textContent = `${multiplierText}×`;
    C.showWorking([
      `You save = ${U.formatCurrency(price, currency, 2)} × ${rateText}% = ${U.formatCurrency(saveCents / 100, currency, decimals)}`,
      `Sale price = ${U.formatCurrency(price, currency, 2)} − ${U.formatCurrency(saveCents / 100, currency, decimals)} = ${U.formatCurrency(saleCents / 100, currency, decimals)} (rounded to the cent so sale + saving = original price)`
    ]);
  }

  C.onAnyChange(calculate);

  C.bindCopy('copyDiscResult', () => {
    const sale = document.getElementById('resDiscSale').textContent;
    const save = document.getElementById('resDiscSave').textContent;
    const rate = document.getElementById('resDiscRate').textContent;
    return `SitPanda Discount Calculation\nSale Price: ${sale}\nYou Save: ${save} (${rate} off)\nhttps://sitpanda.com/everyday/discount-calculator/`;
  });

  C.bindReset(
    'resetDiscForm',
    { discCurrency: 'USD', discPrice: 5000, discPercent: 20 },
    calculate
  );

  calculate();
})();
