(function initRpmCpmCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;
  const RESULT_IDS = ['resRpmVerdict', 'resRpmValue', 'resCpmValue', 'resRpmViewsNeeded', 'resRpmAt100k', 'resRpmAt1m'];

  function calculate() {
    const v = U.validateFields({
      revenue: ['rpmRevenue', { label: 'your estimated revenue', min: 0 }],
      views: ['rpmViews', { label: 'your total views', min: 1 }],
      adCost: ['rpmAdCost', { label: 'advertiser cost (0 if unknown)', min: 0 }],
      impressions: ['rpmImpressions', { label: 'ad impressions (0 if unknown)', min: 0 }],
      target: ['rpmTarget', { label: 'your target income', min: 0 }]
    });
    const tableBody = document.getElementById('rpmTableBody');
    if (!v.ok) {
      if (tableBody) tableBody.innerHTML = '';
      return C.showError(v.error, RESULT_IDS);
    }
    const { revenue, views, adCost, impressions, target } = v.values;
    const rpm = (revenue / views) * 1000;
    const cpm = impressions > 0 ? (adCost / impressions) * 1000 : null;
    const viewsNeeded = rpm > 0 ? Math.ceil((target / rpm) * 1000) : null;
    if (!U.isFiniteResult(rpm)) {
      if (tableBody) tableBody.innerHTML = '';
      return C.showError(U.OVERFLOW_ERROR, RESULT_IDS);
    }
    C.clearError();
    const num = (x, d = 0) => U.formatNumber(x, d);
    const money = (x) => `USD ${num(x, 2)}`;
    document.getElementById('resRpmVerdict').textContent =
      `Your RPM is ${money(rpm)} per 1,000 views${cpm === null ? '' : ` — advertiser CPM is ${money(cpm)}`}.`;
    document.getElementById('resRpmValue').textContent = `${money(rpm)} / 1,000 views`;
    document.getElementById('resCpmValue').textContent = cpm === null ? 'Enter ad cost + impressions' : `${money(cpm)} / 1,000 impressions`;
    document.getElementById('resRpmViewsNeeded').textContent =
      target === 0 ? 'Enter a target income' : viewsNeeded === null ? 'No RPM yet — revenue is zero' : `${num(viewsNeeded)} views`;
    document.getElementById('resRpmAt100k').textContent = money(rpm * 100);
    document.getElementById('resRpmAt1m').textContent = money(rpm * 1000);
    if (tableBody) {
      tableBody.innerHTML = [10000, 50000, 100000, 500000, 1000000].map((n) =>
        `<tr><td>${num(n)}</td><td>${money((rpm * n) / 1000)}</td></tr>`).join('');
    }
    C.showWorking([
      `RPM = ${money(revenue)} revenue ÷ ${num(views)} views × 1,000 = ${money(rpm)} per 1,000 views`,
      cpm === null ? 'CPM needs advertiser cost and ad impressions — creator revenue alone cannot give exact CPM because the platform keeps a share' :
        `CPM = ${money(adCost)} ad cost ÷ ${num(impressions)} impressions × 1,000 = ${money(cpm)} per 1,000 impressions`,
      target === 0 ? 'Views needed needs a target income above zero' :
        viewsNeeded === null ? 'Views needed cannot be worked out while RPM is zero' :
        `Views for ${money(target)} target = ${money(target)} ÷ ${money(rpm)} × 1,000 = ${num(viewsNeeded)} views`,
      'RPM is what you keep per 1,000 views; CPM is what advertisers pay per 1,000 ad impressions — they are never the same number'
    ]);
  }

  C.bindSlider('rpmViews', 'rpmViewsSlider', calculate);
  C.onAnyChange(calculate);
  C.bindCopy('copyRpmResult', () => {
    const verdict = document.getElementById('resRpmVerdict').textContent;
    return `SitPanda RPM / CPM\n${verdict}\nhttps://sitpanda.com/everyday/rpm-cpm-calculator/`;
  });
  C.bindReset('resetRpmForm', {
    rpmRevenue: 120, rpmViews: 50000, rpmViewsSlider: 50000,
    rpmAdCost: 90, rpmImpressions: 30000, rpmTarget: 1000
  }, calculate);
  calculate();
})();
