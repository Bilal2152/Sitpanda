(function initGstVatCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const RESULT_IDS = [
    'resGstPrimary', 'resGstTax', 'resGstNet', 'resGstRate'
  ];

  function calculate() {
    const mode = document.getElementById('gstMode').value;
    const v = U.validateFields({
      amount: ['gstAmount', { label: 'the amount', min: 0, minExclusive: true }],
      rate: ['gstRate', { label: 'the GST / VAT rate (0% is allowed)', min: 0, max: 100 }]
    });
    if (!v.ok) {
      return C.showError(v.error, RESULT_IDS);
    }
    C.clearError();
    const { amount, rate } = v.values;

    let net;
    let tax;
    let primary;
    if (mode === 'extract') {
      net = amount / (1 + rate / 100);
      tax = amount - net;
      primary = net;
    } else {
      net = amount;
      tax = amount * (rate / 100);
      primary = amount + tax;
    }

    document.getElementById('resGstPrimaryLabel').textContent =
      mode === 'extract' ? 'Price excl. Tax' : 'Total incl. Tax';
    document.getElementById('resGstPrimary').textContent = U.formatCurrency(primary, 'PKR', 0);
    document.getElementById('resGstTax').textContent = U.formatCurrency(tax, 'PKR', 0);
    document.getElementById('resGstNet').textContent = U.formatCurrency(net, 'PKR', 0);
    document.getElementById('resGstRate').textContent = `${U.formatNumber(rate, 2)}%`;
  }

  C.onAnyChange(calculate);

  C.bindCopy('copyGstResult', () => {
    const label = document.getElementById('resGstPrimaryLabel').textContent;
    const primary = document.getElementById('resGstPrimary').textContent;
    const tax = document.getElementById('resGstTax').textContent;
    const net = document.getElementById('resGstNet').textContent;
    const rate = document.getElementById('resGstRate').textContent;
    return `SitPanda GST / VAT Calculation\n${label}: ${primary}\nTax Amount: ${tax}\nNet Amount (excl. Tax): ${net}\nTax Rate: ${rate}\nhttps://sitpanda.com/finance/gst-vat-calculator/`;
  });

  C.bindReset(
    'resetGstForm',
    { gstMode: 'add', gstAmount: 10000, gstRate: 18 },
    calculate
  );

  calculate();
})();
