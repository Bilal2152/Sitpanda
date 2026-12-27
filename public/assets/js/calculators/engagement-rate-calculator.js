(function initEngagementRateCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;
  const RESULT_IDS = ['resEngVerdict', 'resEngTotal', 'resEngByFollowers', 'resEngByReach', 'resEngLikesShare', 'resEngCommentsShare'];

  function calculate() {
    const v = U.validateFields({
      followers: ['engFollowers', { label: 'your followers', min: 1 }],
      likes: ['engLikes', { label: 'likes', min: 0 }],
      comments: ['engComments', { label: 'comments', min: 0 }],
      shares: ['engShares', { label: 'shares', min: 0 }],
      saves: ['engSaves', { label: 'saves', min: 0 }],
      reach: ['engReach', { label: 'reach or views (0 if unknown)', min: 0 }]
    });
    const tableBody = document.getElementById('engTableBody');
    if (!v.ok) {
      if (tableBody) tableBody.innerHTML = '';
      return C.showError(v.error, RESULT_IDS);
    }
    const { followers, likes, comments, shares, saves, reach } = v.values;
    const total = likes + comments + shares + saves;
    const byFollowers = (total / followers) * 100;
    const byReach = reach > 0 ? (total / reach) * 100 : null;
    if (!U.isFiniteResult(total, byFollowers)) {
      if (tableBody) tableBody.innerHTML = '';
      return C.showError(U.OVERFLOW_ERROR, RESULT_IDS);
    }
    C.clearError();
    const num = (x, d = 0) => U.formatNumber(x, d);
    document.getElementById('resEngVerdict').textContent =
      `${num(byFollowers, 2)}% engagement rate by followers — ${num(total)} engagements on ${num(followers)} followers.`;
    document.getElementById('resEngTotal').textContent = `${num(total)} engagements`;
    document.getElementById('resEngByFollowers').textContent = `${num(byFollowers, 2)}%`;
    document.getElementById('resEngByReach').textContent = byReach === null ? 'Enter reach to see this' : `${num(byReach, 2)}%`;
    const share = (x) => total > 0 ? `${num((x / total) * 100, 1)}% of engagements` : '—';
    document.getElementById('resEngLikesShare').textContent = share(likes);
    document.getElementById('resEngCommentsShare').textContent = share(comments);
    if (tableBody) {
      const rows = [['Likes', likes], ['Comments', comments], ['Shares', shares], ['Saves', saves]];
      tableBody.innerHTML = rows.map(([name, x]) =>
        `<tr><td>${name}</td><td>${num(x)}</td><td>${total > 0 ? num((x / total) * 100, 1) + '%' : '—'}</td><td>${num((x / followers) * 100, 2)}%</td></tr>`).join('');
    }
    C.showWorking([
      `Total engagements = ${num(likes)} likes + ${num(comments)} comments + ${num(shares)} shares + ${num(saves)} saves = ${num(total)}`,
      `Rate by followers = ${num(total)} ÷ ${num(followers)} × 100 = ${num(byFollowers, 2)}%`,
      byReach === null ? 'Rate by reach needs reach or views — enter it above (0 means unknown)' :
        `Rate by reach = ${num(total)} ÷ ${num(reach)} × 100 = ${num(byReach, 2)}%`,
      'Compare like with like: same formula, same platform, your own past posts — benchmarks vary by niche and account size'
    ]);
  }

  C.bindSlider('engFollowers', 'engFollowersSlider', calculate);
  C.onAnyChange(calculate);
  C.bindCopy('copyEngResult', () => {
    const verdict = document.getElementById('resEngVerdict').textContent;
    return `SitPanda Engagement Rate\n${verdict}\nhttps://sitpanda.com/everyday/engagement-rate-calculator/`;
  });
  C.bindReset('resetEngForm', {
    engFollowers: 10000, engFollowersSlider: 10000, engLikes: 450, engComments: 35,
    engShares: 15, engSaves: 20, engReach: 8000
  }, calculate);
  calculate();
})();
