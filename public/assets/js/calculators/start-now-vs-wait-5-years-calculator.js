(function initStartNowVsWaitCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;
  const RESULT_IDS = [
    'resSnVerdict', 'resSnNowValue', 'resSnWaitValue', 'resSnGap',
    'resSnExtraContrib', 'resSnExtraGrowth', 'resSnCatchUp',
    'resSnNowPutIn', 'resSnWaitPutIn', 'resSnNowGrowth', 'resSnWaitGrowth'
  ];

  function fv(principal, monthly, i, months) {
    if (months <= 0) return principal;
    if (i === 0) return principal + monthly * months;
    const g = Math.pow(1 + i, months);
    return principal * g + monthly * ((g - 1) / i);
  }

  function calculate() {
    const currency = document.getElementById('snCurrency').value;
    ['pfxSnPrincipal', 'pfxSnMonthly'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = currency;
    });

    const v = U.validateFields({
      principal: ['snPrincipal', { label: 'the initial amount available today', min: 0 }],
      monthly: ['snMonthly', { label: 'the monthly contribution', min: 0 }],
      annualRate: ['snRate', { label: 'the expected annual return', min: 0, max: 50 }],
      years: ['snYears', { label: 'the years until your goal', min: 1, max: 50 }],
      delay: ['snDelay', { label: 'the delay if you wait', min: 0, max: 20 }]
    });
    const tableBody = document.getElementById('snTableBody');
    if (!v.ok) {
      if (tableBody) tableBody.innerHTML = '';
      return C.showError(v.error, RESULT_IDS);
    }
    const { principal, monthly, annualRate, years, delay } = v.values;
    if (!Number.isInteger(years) || !Number.isInteger(delay)) {
      if (tableBody) tableBody.innerHTML = '';
      return C.showError('Please enter whole years for the years until your goal and the delay.', RESULT_IDS);
    }
    if (delay > years) {
      if (tableBody) tableBody.innerHTML = '';
      return C.showError("Delay can't be longer than the years until your goal.", RESULT_IDS);
    }
    const compFreq = Math.max(1, U.num(document.getElementById('snCompoundFreq').value, 12));
    const r = annualRate / 100;
    const i = r > 0 ? Math.pow(1 + r / compFreq, compFreq / 12) - 1 : 0;
    const nNow = years * 12;
    const nWait = (years - delay) * 12;

    const nowValue = fv(principal, monthly, i, nNow);
    const waitValue = fv(principal, monthly, i, nWait);
    const nowPutIn = principal + monthly * nNow;
    const waitPutIn = principal + monthly * nWait;
    const nowGrowth = nowValue - nowPutIn;
    const waitGrowth = waitValue - waitPutIn;
    const gap = nowValue - waitValue;
    const extraContrib = monthly * delay * 12;
    const extraGrowth = gap - extraContrib;
    const gapPct = nowValue > 0 ? (gap / nowValue) * 100 : null;

    let catchUp = null;
    if (nWait > 0) {
      catchUp = i === 0
        ? (nowValue - principal) / nWait
        : ((nowValue - principal * Math.pow(1 + i, nWait)) * i) / (Math.pow(1 + i, nWait) - 1);
    }

    if (!U.isFiniteResult(nowValue, waitValue, gap, extraGrowth, catchUp === null ? 0 : catchUp)) {
      if (tableBody) tableBody.innerHTML = '';
      return C.showError(U.OVERFLOW_ERROR, RESULT_IDS);
    }
    C.clearError();

    const money = (x) => U.formatCurrency(x, currency, 0);
    const delayWord = delay === 1 ? '1 year' : `${delay} years`;
    document.getElementById('resSnVerdict').textContent = delay === 0
      ? `No delay: both scenarios reach ${money(nowValue)} in ${years} years.`
      : `Waiting ${delayWord} leaves you ${money(gap)} behind${gapPct === null ? '' : ` (${U.formatNumber(gapPct, 1)}% less)`} at the same goal date.`;
    document.getElementById('resSnNowValue').textContent = money(nowValue);
    document.getElementById('resSnWaitValue').textContent = money(waitValue);
    document.getElementById('resSnGap').textContent = money(gap);
    document.getElementById('resSnExtraContrib').textContent = money(extraContrib);
    document.getElementById('resSnExtraGrowth').textContent = money(extraGrowth);
    document.getElementById('resSnNowPutIn').textContent = money(nowPutIn);
    document.getElementById('resSnWaitPutIn').textContent = money(waitPutIn);
    document.getElementById('resSnNowGrowth').textContent = money(nowGrowth);
    document.getElementById('resSnWaitGrowth').textContent = money(waitGrowth);
    document.getElementById('resSnCatchUp').textContent = catchUp === null
      ? 'No time left to catch up by the goal date — extend the horizon or start now.'
      : `${money(catchUp)} / month for ${years - delay} ${years - delay === 1 ? 'year' : 'years'}`;

    if (tableBody) {
      const rows = [0, 1, 2, 3, 5, 10].filter((d) => d <= years);
      tableBody.innerHTML = rows.map((d) => {
        const months = (years - d) * 12;
        const value = fv(principal, monthly, i, months);
        const putIn = principal + monthly * months;
        return `<tr><td>${d} ${d === 1 ? 'year' : 'years'}</td><td>${money(value)}</td><td>${money(putIn)}</td><td>${money(value - putIn)}</td><td>${money(nowValue - value)}</td></tr>`;
      }).join('');
    }

    C.showWorking([
      `Monthly growth rate = (1 + ${U.formatNumber(r, 4)} ÷ ${compFreq})^(${compFreq} ÷ 12) − 1 = ${U.formatNumber(i, 6)}; both scenarios end in ${years} years (fixed goal date)`,
      `Start now: ${money(principal)} plus ${money(monthly)} a month for ${nNow} months grows to ${money(nowValue)} (${money(nowPutIn)} put in, ${money(nowGrowth)} growth)`,
      `Wait ${delayWord}: the initial amount sits in cash, then ${money(monthly)} a month for ${nWait} months reaches ${money(waitValue)} (${money(waitPutIn)} put in, ${money(waitGrowth)} growth)`,
      `Gap = ${money(nowValue)} − ${money(waitValue)} = ${money(gap)} = ${money(extraContrib)} contributions never made + ${money(extraGrowth)} growth never earned`
    ]);
  }

  C.bindSlider('snPrincipal', 'snPrincipalSlider', calculate);
  C.bindSlider('snMonthly', 'snMonthlySlider', calculate);
  C.bindSlider('snRate', 'snRateSlider', calculate);
  C.bindSlider('snYears', 'snYearsSlider', calculate);
  C.bindSlider('snDelay', 'snDelaySlider', calculate);
  C.onAnyChange(calculate);

  C.bindCopy('copySnResult', () => {
    const now = document.getElementById('resSnNowValue').textContent;
    const wait = document.getElementById('resSnWaitValue').textContent;
    const gap = document.getElementById('resSnGap').textContent;
    const catchUp = document.getElementById('resSnCatchUp').textContent;
    return `SitPanda Start Now vs Wait\nStart now: ${now}\nWait: ${wait}\nCost of waiting: ${gap}\nCatch-up: ${catchUp}\nhttps://sitpanda.com/finance/start-now-vs-wait-5-years-calculator/`;
  });

  C.bindReset('resetSnForm', {
    snCurrency: 'USD', snPrincipal: 10000, snPrincipalSlider: 10000,
    snMonthly: 500, snMonthlySlider: 500, snRate: 8, snRateSlider: 8,
    snYears: 20, snYearsSlider: 20, snDelay: 5, snDelaySlider: 5,
    snCompoundFreq: '12'
  }, calculate);

  calculate();
})();
