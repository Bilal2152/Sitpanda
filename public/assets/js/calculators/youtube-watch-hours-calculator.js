(function initYouTubeWatchHoursCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;
  const RESULT_IDS = [
    'resYtVerdict', 'resYtMonthlyHours', 'resYtTo4000', 'resYtMonths4000',
    'resYtDate4000', 'resYtTo8000', 'resYtMonths8000', 'resYtDate8000',
    'resYtSubsToGo', 'resYtDailyViews'
  ];
  const DEADLINE = new Date(2027, 1, 1); // 1 Feb 2027 local

  function fmtMonths(months) {
    if (months === null) return '— no pace yet';
    if (months === 0) return 'Already there';
    return `${U.formatNumber(months, 1)} months`;
  }
  function fmtDate(months) {
    if (months === null) return '—';
    if (months === 0) return 'Already there';
    const d = new Date(Date.now() + months * (365.25 / 12) * 86400000);
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  function calculate() {
    const v = U.validateFields({
      hours: ['ytHours', { label: 'your current qualified watch hours', min: 0 }],
      subs: ['ytSubs', { label: 'your subscribers', min: 0 }],
      views: ['ytViews', { label: 'your monthly long-form views', min: 0 }],
      avdMin: ['ytAvdMin', { label: 'average view duration minutes', min: 0, max: 600 }],
      avdSec: ['ytAvdSec', { label: 'average view duration seconds', min: 0, max: 59 }]
    });
    const tableBody = document.getElementById('ytTableBody');
    if (!v.ok) {
      if (tableBody) tableBody.innerHTML = '';
      return C.showError(v.error, RESULT_IDS);
    }
    const { hours, subs, views, avdMin, avdSec } = v.values;
    const avd = avdMin + avdSec / 60;
    const monthlyHours = (views * avd) / 60;
    const to4000 = Math.max(0, 4000 - hours);
    const to8000 = Math.max(0, 8000 - hours);
    const subsToGo = Math.max(0, 1000 - subs);
    const months4000 = to4000 === 0 ? 0 : (monthlyHours > 0 ? to4000 / monthlyHours : null);
    const months8000 = to8000 === 0 ? 0 : (monthlyHours > 0 ? to8000 / monthlyHours : null);

    if (!U.isFiniteResult(monthlyHours, to4000, to8000)) {
      if (tableBody) tableBody.innerHTML = '';
      return C.showError(U.OVERFLOW_ERROR, RESULT_IDS);
    }
    C.clearError();

    const num = (x, d = 0) => U.formatNumber(x, d);
    let verdict;
    if (to8000 === 0) {
      verdict = `Already past 8,000 hours${subsToGo === 0 ? ' and 1,000 subscribers' : ` — ${num(subsToGo)} subscribers still to go`}.`;
    } else if (to4000 === 0) {
      verdict = `Past the current 4,000-hour bar — ${num(to8000)} hours to the 8,000 new-applicant bar${months8000 === null ? '' : `, about ${num(months8000, 1)} months at this pace`}.`;
    } else if (months4000 === null) {
      verdict = `${num(to4000)} hours to go — add monthly views and average view duration to see your pace.`;
    } else {
      verdict = `${num(to4000)} hours to go — about ${num(months4000, 1)} months at your current pace.`;
    }
    document.getElementById('resYtVerdict').textContent = verdict;
    document.getElementById('resYtMonthlyHours').textContent = `${num(monthlyHours, 1)} hours`;
    document.getElementById('resYtTo4000').textContent = to4000 === 0 ? 'Already there' : `${num(to4000)} hours`;
    document.getElementById('resYtMonths4000').textContent = fmtMonths(months4000);
    document.getElementById('resYtDate4000').textContent = fmtDate(months4000);
    document.getElementById('resYtTo8000').textContent = to8000 === 0 ? 'Already there' : `${num(to8000)} hours`;
    document.getElementById('resYtMonths8000').textContent = fmtMonths(months8000);
    document.getElementById('resYtDate8000').textContent = fmtDate(months8000);
    document.getElementById('resYtSubsToGo').textContent = subsToGo === 0 ? 'Already there' : `${num(subsToGo)} subscribers`;

    const daysLeft = Math.ceil((DEADLINE.getTime() - Date.now()) / 86400000);
    let dailyText;
    if (to4000 === 0) dailyText = 'Already past 4,000 hours';
    else if (daysLeft <= 0) dailyText = 'The 8,000-hour bar now applies to new applicants';
    else if (avd <= 0) dailyText = 'Enter average view duration';
    else dailyText = `${num(Math.ceil((to4000 * 60) / (avd * daysLeft)))} views/day for ${num(daysLeft)} days`;
    document.getElementById('resYtDailyViews').textContent = dailyText;

    if (tableBody) {
      tableBody.innerHTML = [2, 4, 6, 8, 10].map((m) => {
        const needed = to4000 === 0 ? 0 : (to4000 * 60) / m;
        return `<tr><td>${m}:00</td><td>${num(Math.ceil(needed))}</td><td>${num(Math.ceil(needed / 90))}</td></tr>`;
      }).join('');
    }

    C.showWorking([
      `Average view duration = ${num(avdMin)} min ${num(avdSec)} sec = ${num(avd, 2)} minutes`,
      `Hours per month = ${num(views)} views × ${num(avd, 2)} minutes ÷ 60 = ${num(monthlyHours, 1)} hours`,
      `To 4,000: ${num(Math.max(0, 4000 - hours))} hours left${months4000 === null ? ' — no pace yet, so no date' : months4000 === 0 ? ' — already there' : ` ÷ ${num(monthlyHours, 1)} hours/month = ${num(months4000, 1)} months`}`,
      `To 8,000 (new applicants from 1 Feb 2027): ${num(to8000)} hours left${months8000 === null ? ' — no pace yet, so no date' : months8000 === 0 ? ' — already there' : ` ÷ ${num(monthlyHours, 1)} hours/month = ${num(months8000, 1)} months`}`,
      'Rolling-window warning: hours older than 12 months stop counting, so this assumes your current hours stay counted and your pace holds'
    ]);
  }

  C.bindSlider('ytHours', 'ytHoursSlider', calculate);
  C.bindSlider('ytSubs', 'ytSubsSlider', calculate);
  C.bindSlider('ytViews', 'ytViewsSlider', calculate);
  C.onAnyChange(calculate);

  C.bindCopy('copyYtResult', () => {
    const verdict = document.getElementById('resYtVerdict').textContent;
    const monthly = document.getElementById('resYtMonthlyHours').textContent;
    return `SitPanda YouTube Watch Hours\n${verdict}\nWatch hours added per month: ${monthly}\nhttps://sitpanda.com/everyday/youtube-watch-hours-calculator/`;
  });

  C.bindReset('resetYtForm', {
    ytHours: 1200, ytHoursSlider: 1200, ytSubs: 650, ytSubsSlider: 650,
    ytViews: 20000, ytViewsSlider: 20000, ytAvdMin: 4, ytAvdSec: 0
  }, calculate);

  calculate();
})();
