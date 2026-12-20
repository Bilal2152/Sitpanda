(function initSalaryCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  function fmtMoney(val, curr, decimals = 0) {
    return U.formatCurrency(val, curr, decimals);
  }

  function calculate() {
    const curr = document.getElementById('salCurrency').value || 'USD';
    const freq = document.getElementById('salFrequency').value || 'monthly';
    const v = U.validateFields({
      amount: ['salAmount', { label: 'the salary amount', min: 0 }],
      hoursPerWeek: ['salHoursPerWeek', { label: 'hours per week', min: 0, minExclusive: true, max: 168 }],
      daysPerWeek: ['salDaysPerWeek', { label: 'days per week', min: 0, minExclusive: true, max: 7 }]
    });
    if (!v.ok) {
      return C.showError(v.error, [
        'resSalYearly', 'resSalMonthly', 'resSalBiweekly',
        'resSalWeekly', 'resSalDaily', 'resSalHourly'
      ]);
    }
    const { amount, hoursPerWeek, daysPerWeek } = v.values;

    const annualHours = hoursPerWeek * 52;
    const annualDays = daysPerWeek * 52;

    let yearly = 0;
    switch (freq) {
      case 'hourly':
        yearly = amount * annualHours;
        break;
      case 'daily':
        yearly = amount * annualDays;
        break;
      case 'weekly':
        yearly = amount * 52;
        break;
      case 'biweekly':
        yearly = amount * 26;
        break;
      case 'monthly':
        yearly = amount * 12;
        break;
      case 'yearly':
      default:
        yearly = amount;
        break;
    }

    const monthly = yearly / 12;
    const biweekly = yearly / 26;
    const weekly = yearly / 52;
    const daily = annualDays > 0 ? yearly / annualDays : 0;
    const hourly = annualHours > 0 ? yearly / annualHours : 0;
    if (!U.isFiniteResult(yearly, monthly, biweekly, weekly, daily, hourly)) {
      return C.showError(U.OVERFLOW_ERROR, [
        'resSalYearly', 'resSalMonthly', 'resSalBiweekly',
        'resSalWeekly', 'resSalDaily', 'resSalHourly'
      ]);
    }
    C.clearError();

    document.getElementById('resSalYearly').textContent = fmtMoney(yearly, curr, 0);
    document.getElementById('resSalMonthly').textContent = fmtMoney(monthly, curr, 0);
    document.getElementById('resSalBiweekly').textContent = fmtMoney(biweekly, curr, 0);
    document.getElementById('resSalWeekly').textContent = fmtMoney(weekly, curr, 0);
    document.getElementById('resSalDaily').textContent = fmtMoney(daily, curr, 2);
    document.getElementById('resSalHourly').textContent = fmtMoney(hourly, curr, 2);
  }

  C.onAnyChange(calculate);

  C.bindCopy('copySalResult', () => {
    const yearly = document.getElementById('resSalYearly').textContent;
    const monthly = document.getElementById('resSalMonthly').textContent;
    const daily = document.getElementById('resSalDaily').textContent;
    const hourly = document.getElementById('resSalHourly').textContent;
    return `SitPanda Salary Breakdown\nAnnual: ${yearly}\nMonthly: ${monthly}\nDaily: ${daily}\nHourly: ${hourly}\nhttps://sitpanda.com/finance/salary-calculator/`;
  });

  const resetBtn = document.getElementById('resetSalForm');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      document.getElementById('salAmount').value = 100000;
      document.getElementById('salCurrency').value = 'USD';
      document.getElementById('salFrequency').value = 'monthly';
      document.getElementById('salHoursPerWeek').value = 40;
      document.getElementById('salDaysPerWeek').value = 5;
      calculate();
    });
  }

  calculate();
})();
