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

    const save = price * (percent / 100);
    const sale = price - save;
    const multiplier = 1 - percent / 100;

    document.getElementById('resDiscSale').textContent = U.formatCurrency(sale, currency, 0);
    document.getElementById('resDiscSave').textContent = U.formatCurrency(save, currency, 0);
    document.getElementById('resDiscRate').textContent = `${U.formatNumber(percent, 2)}%`;
    document.getElementById('resDiscMultiplier').textContent = `${U.formatNumber(multiplier, 2)}×`;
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
