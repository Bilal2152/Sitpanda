(function initKidsBmi() {
  const U = window.SitPandaUtils, C = window.SitPandaCalc;
  const IDS = ['resKbPct','resKbBmi','resKbCat','resKbRange','resKbZ'];
  // CDC 2000 BMI-for-age LMS parameters (bmiagerev.csv), half-year ages.
  // Rows: ageMonths,L,M,S — interpolated linearly between rows.
  const LMS = {
    male: '24,-2.01118107,16.57502768,0.080592465|30.5,-1.642106779,16.24972371,0.075499126|36.5,-1.419991255,16.00030401,0.072634432|42.5,-1.438164899,15.79405728,0.071495113|48.5,-1.714869347,15.62817269,0.071889214|54.5,-2.155348017,15.50258427,0.073490667|60.5,-2.61516595,15.41914163,0.07599225|66.5,-2.981796828,15.37952958,0.079211369|72.5,-3.21170511,15.38353217,0.083048178|78.5,-3.314768951,15.42902273,0.087400421|84.5,-3.323188896,15.51286936,0.092131305|90.5,-3.270454609,15.63170735,0.097081694|96.5,-3.18305795,15.78231007,0.102091189|102.5,-3.079383079,15.96169481,0.107012788|108.5,-2.971148225,16.16712234,0.111720691|114.5,-2.865311266,16.39605916,0.116113097|120.5,-2.765648008,16.64613844,0.120112464|126.5,-2.673903164,16.91512487,0.123664186|132.5,-2.590560148,17.20088732,0.126734613|138.5,-2.515320235,17.50138161,0.129309001|144.5,-2.447426113,17.81463359,0.131389042|150.5,-2.385858029,18.1387275,0.132990575|156.5,-2.3294571,18.47179706,0.13414147|162.5,-2.277017201,18.81201584,0.134879611|168.5,-2.227362173,19.15758672,0.135251083|174.5,-2.179425674,19.50672885,0.135308594|180.5,-2.132344989,19.85766121,0.135110159|186.5,-2.085574403,20.20858236,0.134718085|192.5,-2.039015385,20.5576474,0.134198323|198.5,-1.993150137,20.90294449,0.1336202|204.5,-1.949134561,21.24247982,0.13305669|210.5,-1.908831065,21.57417053,0.132584784|216.5,-1.874670324,21.8958685,0.132286382|222.5,-1.849323204,22.20541249,0.132248993|228.5,-1.835138046,22.50071778,0.132566359|234.5,-1.833400825,22.7798953,0.133338999'.split('|').map(r => r.split(',').map(Number)),
    female: '24,-0.98660853,16.42339664,0.085451785|30.5,-1.53454192,16.00593001,0.080932448|36.5,-2.096828937,15.69924188,0.078605255|42.5,-2.618732901,15.46470384,0.077903716|48.5,-3.018521987,15.29854897,0.078713325|54.5,-3.259300182,15.19606152,0.080904391|60.5,-3.35007771,15.15188405,0.084300139|66.5,-3.325522491,15.16056419,0.088680264|72.5,-3.225606516,15.21690296,0.093803033|78.5,-3.084290931,15.31606644,0.099426955|84.5,-2.926186592,15.45356545,0.105325289|90.5,-2.767310047,15.6251988,0.111294537|96.5,-2.617192204,15.82699517,0.117158667|102.5,-2.48095189,16.05516984,0.12277087|108.5,-2.360920527,16.30609316,0.128013515|114.5,-2.257782149,16.57626713,0.132796819|120.5,-2.171295888,16.86231366,0.137057004|126.5,-2.100749266,17.16096656,0.140753927|132.5,-2.045235058,17.46906585,0.143868341|138.5,-2.003802134,17.78355575,0.146399239|144.5,-1.975521156,18.10148804,0.148361495|150.5,-1.959520079,18.42002284,0.149783482|156.5,-1.954977947,18.73643338,0.150705138|162.5,-1.9610997,19.04811118,0.151176355|168.5,-1.977073595,19.35257209,0.151255713|174.5,-2.002014224,19.64746266,0.151009595|180.5,-2.034893091,19.9305662,0.150511645|186.5,-2.074459502,20.19980767,0.14984254|192.5,-2.119156972,20.45325617,0.14909006|198.5,-2.167044578,20.6891237,0.148349348|204.5,-2.215737645,20.90575839,0.147723315|210.5,-2.26238209,21.10163241,0.147323144|216.5,-2.303687802,21.27532239,0.14726877|222.5,-2.336038473,21.42548351,0.147689289|228.5,-2.355677743,21.55082155,0.148723546|234.5,-2.358980464,21.65006126,0.150520734'.split('|').map(r => r.split(',').map(Number))
  };
  function lmsAt(sex, months) {
    const rows = LMS[sex];
    if (months <= rows[0][0]) return rows[0].slice(1);
    for (let i = 1; i < rows.length; i++) {
      if (months <= rows[i][0]) {
        const [a, b] = [rows[i - 1], rows[i]];
        const t = (months - a[0]) / (b[0] - a[0]);
        return [1, 2, 3].map(k => a[k] + t * (b[k] - a[k]));
      }
    }
    return rows[rows.length - 1].slice(1);
  }
  // Standard normal CDF (Abramowitz-Stegun 26.2.17, |error| < 7.5e-8).
  function phi(z) {
    const t = 1 / (1 + 0.2316419 * Math.abs(z));
    const d = Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
    const p = 1 - d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return z >= 0 ? p : 1 - p;
  }
  function bmiAtPct(L, M, S, z) { return M * Math.pow(1 + L * S * z, 1 / L); }
  function calculate() {
    const v = U.validateFields({
      years: ['kbAgeYears', { label: 'age in years', min: 2, max: 19, integer: true }],
      months: ['kbAgeMonths', { label: 'extra months', min: 0, max: 11, integer: true }],
      height: ['kbHeight', { label: 'height', min: 60, max: 220 }],
      weight: ['kbWeight', { label: 'weight', min: 5, max: 300 }]
    });
    if (!v.ok) return C.showError(v.error, IDS);
    const sex = document.getElementById('kbSex').value;
    const totalMonths = v.values.years * 12 + v.values.months;
    const bmi = v.values.weight / Math.pow(v.values.height / 100, 2);
    // Cross-check the combination, not just each field: 220 cm/5 kg
    // (BMI 1.0) and 60 cm/300 kg (BMI 833) are inside the per-field
    // ranges but are data-entry errors, not percentiles.
    if (!(bmi >= 7 && bmi <= 90)) {
      return C.showError('That height and weight combination gives an implausible BMI (' + U.formatNumber(bmi, 1) + ') — please check the units (cm and kg) and values.', IDS);
    }
    const [L, M, S] = lmsAt(sex, totalMonths);
    const z = (Math.pow(bmi / M, L) - 1) / (L * S);
    const pct = phi(z) * 100;
    C.clearError();
    // Category from the percentile as displayed (1 decimal), so a
    // shown 85.0th is never labelled Healthy weight.
    const pctShown = Math.round(pct * 10) / 10;
    const cat = pctShown < 5 ? 'Underweight' : pctShown < 85 ? 'Healthy weight' : pctShown < 95 ? 'Overweight' : 'Obesity';
    // Cap the display at the chart's resolution instead of printing an
    // exact-looking 0.0th/100.0th for extreme (but plausible) values.
    document.getElementById('resKbPct').textContent =
      pct < 0.05 ? '<0.1th percentile' : pct > 99.95 ? '>99.9th percentile'
        : U.formatNumber(pct, 1) + 'th percentile';
    document.getElementById('resKbBmi').textContent = U.formatNumber(bmi, 1);
    document.getElementById('resKbCat').textContent = cat;
    document.getElementById('resKbRange').textContent =
      U.formatNumber(bmiAtPct(L, M, S, -1.644854), 1) + ' – ' + U.formatNumber(bmiAtPct(L, M, S, 1.036433), 1);
    document.getElementById('resKbZ').textContent = U.formatNumber(z, 2);
  }
  C.onAnyChange(calculate);
  C.bindCopy('copyKbResult', () => `SitPanda Kids BMI\nPercentile: ${document.getElementById('resKbPct').textContent} (${document.getElementById('resKbCat').textContent}), BMI ${document.getElementById('resKbBmi').textContent}\nhttps://sitpanda.com/health/bmi-kids-calculator/`);
  C.bindReset('resetKbForm', { kbSex: 'male', kbAgeYears: 10, kbAgeMonths: 0, kbHeight: 140, kbWeight: 35 }, calculate);
  calculate();
})();
