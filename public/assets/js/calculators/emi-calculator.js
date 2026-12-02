(function initEmiCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  function calculate() {
    const currency = document.getElementById('emiCurrency').value;
    const pfxEl = document.getElementById('pfxEmiPrincipal');
    if (pfxEl) pfxEl.textContent = currency;

    const principal = Math.max(0, U.num(document.getElementById('emiPrincipal').value, 0));
    const annualRate = Math.max(0, U.num(document.getElementById('emiRate').value, 0));
    const tenureUnit = document.getElementById('emiTenureUnit').value;
    const rawTenure = Math.max(1, U.num(document.getElementById('emiTenure').value, 1));

    const totalMonths = tenureUnit === 'years' ? Math.round(rawTenure * 12) : Math.round(rawTenure);
    const monthlyRate = annualRate / 100 / 12;

    const principalLabel = document.getElementById('emiPrincipalLabel');
    if (principalLabel) principalLabel.textContent = U.formatCurrency(principal, currency, 0);

    const rateLabel = document.getElementById('emiRateLabel');
    if (rateLabel) rateLabel.textContent = `${U.formatNumber(annualRate, 1)}%`;

    const suffixEl = document.getElementById('emiTenureSuffix');
    if (suffixEl) suffixEl.textContent = tenureUnit === 'years' ? 'Years' : 'Months';

    const tenureLabel = document.getElementById('emiTenureLabel');
    if (tenureLabel) {
      tenureLabel.textContent =
        tenureUnit === 'years'
          ? `${U.formatNumber(rawTenure, 0)} Years (${totalMonths} mos)`
          : `${totalMonths} Months`;
    }

    let emi = 0;
    if (principal > 0 && totalMonths > 0) {
      emi =
        monthlyRate === 0
          ? principal / totalMonths
          : (principal * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) /
            (Math.pow(1 + monthlyRate, totalMonths) - 1);
    }

    const totalPayable = emi * totalMonths;
    const totalInterest = Math.max(0, totalPayable - principal);
    const interestShare = totalPayable > 0 ? (totalInterest / totalPayable) * 100 : 0;

    document.getElementById('resEmiMonthly').textContent = U.formatCurrency(emi, currency, 0);
    document.getElementById('resEmiPrincipal').textContent = U.formatCurrency(principal, currency, 0);
    document.getElementById('resEmiInterest').textContent = U.formatCurrency(totalInterest, currency, 0);
    document.getElementById('resEmiTotal').textContent = U.formatCurrency(totalPayable, currency, 0);
    document.getElementById('resEmiInterestShare').textContent = `${U.formatNumber(interestShare, 2)}%`;
    document.getElementById('resEmiMonths').textContent = `${totalMonths} Months`;
  }

  C.bindSlider('emiPrincipal', 'emiPrincipalSlider', calculate);
  C.bindSlider('emiRate', 'emiRateSlider', calculate);
  C.bindSlider('emiTenure', 'emiTenureSlider', calculate);
  C.onAnyChange(calculate);

  C.bindCopy('copyEmiResult', () => {
    const emi = document.getElementById('resEmiMonthly').textContent;
    const interest = document.getElementById('resEmiInterest').textContent;
    const total = document.getElementById('resEmiTotal').textContent;
    const months = document.getElementById('resEmiMonths').textContent;
    return `SitPanda EMI Calculation (${months})\nMonthly EMI: ${emi}\nTotal Interest: ${interest}\nTotal Payable: ${total}\nhttps://sitpanda.com/finance/emi-calculator/`;
  });

  C.bindReset(
    'resetEmiForm',
    {
      emiCurrency: 'PKR',
      emiPrincipal: 500000,
      emiPrincipalSlider: 500000,
      emiRate: 16,
      emiRateSlider: 16,
      emiTenureUnit: 'months',
      emiTenure: 36,
      emiTenureSlider: 36
    },
    calculate
  );

  calculate();
})();
