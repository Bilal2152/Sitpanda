(function initCurrencyConverter() {
  const U = window.SitPandaUtils, C = window.SitPandaCalc;
  const IDS = ['resFxConverted','resFxInverse','resFxFee','resFxGross','resFxRateUsed'];
  function calculate() {
    const from = document.getElementById('fxFrom').value, to = document.getElementById('fxTo').value;
    const v = U.validateFields({
      amount: ['fxAmount', { label: 'the amount (0 is allowed)', min: 0 }],
      rate: ['fxRate', { label: 'the exchange rate', min: 0, minExclusive: true }],
      fee: ['fxFee', { label: 'the fee percentage (0% is allowed)', min: 0, max: 100 }]
    });
    if (!v.ok) return C.showError(v.error, IDS);
    const { amount, rate, fee } = v.values;
    const gross = amount * rate, feeAmt = gross * fee / 100;
    if (!U.isFiniteResult(gross, feeAmt, gross - feeAmt, 1 / rate)) {
      return C.showError(U.OVERFLOW_ERROR, IDS);
    }
    C.clearError();
    document.getElementById('resFxConverted').textContent = U.formatCurrency(gross - feeAmt, to, 2);
    document.getElementById('resFxInverse').textContent = `1 ${to} = ${(1 / rate).toFixed(4)} ${from}`;
    document.getElementById('resFxFee').textContent = U.formatCurrency(feeAmt, to, 2);
    document.getElementById('resFxGross').textContent = U.formatCurrency(gross, to, 2);
    document.getElementById('resFxRateUsed').textContent = `1 ${from} = ${rate} ${to}`;
  }
  C.onAnyChange(calculate);
  C.bindCopy('copyFxResult', () => `SitPanda Currency Conversion\n${document.getElementById('resFxRateUsed').textContent}\nConverted: ${document.getElementById('resFxConverted').textContent}\nhttps://sitpanda.com/finance/currency-converter/`);
  C.bindReset('resetFxForm', { fxAmount: 100, fxFrom: 'USD', fxTo: 'EUR', fxRate: 0.92, fxFee: 0 }, calculate);
  calculate();
})();
