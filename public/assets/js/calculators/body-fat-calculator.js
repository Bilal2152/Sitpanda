(function initBodyFatCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  function categoryFor(sex, percent) {
    // ACE ranges exactly as printed on the page: a value stays in the
    // lower band until the next band's stated start (men: Athlete 6-13,
    // Fitness 14-17, Average 18-24, Obese 25+; women: Athlete 14-20,
    // Fitness 21-24, Average 25-31, Obese 32+). So 24.3% for a man is
    // Average, not Obese, and 17.3% is Fitness, not Average.
    if (sex === 'female') {
      if (percent < 14) return 'Essential Fat';
      if (percent < 21) return 'Athlete';
      if (percent < 25) return 'Fitness';
      if (percent < 32) return 'Average';
      return 'Obese';
    }
    if (percent < 6) return 'Essential Fat';
    if (percent < 14) return 'Athlete';
    if (percent < 18) return 'Fitness';
    if (percent < 25) return 'Average';
    return 'Obese';
  }

  function calculate() {
    const RESULT_IDS = ['resBfPercent', 'resBfCategory', 'resBfMethod'];
    const sex = document.getElementById('bfSex').value;
    const isFemale = sex === 'female';

    // Hip measurement is only used by the women's formula.
    const hipGroup = document.getElementById('bfHipGroup');
    const hipInput = document.getElementById('bfHip');
    if (hipGroup) hipGroup.style.display = isFemale ? '' : 'none';
    if (hipInput) hipInput.disabled = !isFemale;

    const fields = {
      height: ['bfHeight', { label: 'your height in cm', min: 100, max: 250 }],
      neck: ['bfNeck', { label: 'your neck circumference in cm', min: 20, max: 200 }],
      waist: ['bfWaist', { label: 'your waist circumference in cm', min: 20, max: 200 }]
    };
    if (isFemale) {
      fields.hip = ['bfHip', { label: 'your hip circumference in cm', min: 20, max: 200 }];
    }

    const v = U.validateFields(fields);
    if (!v.ok) return C.showError(v.error, RESULT_IDS);

    const { height, neck, waist, hip } = v.values;

    let percent;
    if (isFemale) {
      if (waist + hip <= neck) {
        return C.showError(
          'Please check your measurements: waist plus hip circumference must be greater than neck circumference.',
          RESULT_IDS
        );
      }
      // U.S. Navy circumference method (women), measurements in cm.
      percent =
        495 /
          (1.29579 -
            0.35004 * Math.log10(waist + hip - neck) +
            0.221 * Math.log10(height)) -
        450;
    } else {
      if (waist <= neck) {
        return C.showError(
          'Please check your measurements: waist circumference must be greater than neck circumference.',
          RESULT_IDS
        );
      }
      // U.S. Navy circumference method (men), measurements in cm.
      percent =
        495 /
          (1.0324 -
            0.19077 * Math.log10(waist - neck) +
            0.15456 * Math.log10(height)) -
        450;
    }

    if (!Number.isFinite(percent) || percent < 1 || percent > 70) {
      return C.showError(
        'Those measurements give an unrealistic body fat estimate. Please check your height and circumference measurements.',
        RESULT_IDS
      );
    }
    C.clearError();

    document.getElementById('resBfPercent').textContent = `${U.formatNumber(percent, 1)}%`;
    document.getElementById('resBfCategory').textContent = categoryFor(sex, percent);
    document.getElementById('resBfMethod').textContent = 'U.S. Navy circumference';
  }

  C.onAnyChange(calculate);

  C.bindCopy('copyBfResult', () => {
    const percent = document.getElementById('resBfPercent').textContent;
    const category = document.getElementById('resBfCategory').textContent;
    return `SitPanda Body Fat Result\nEstimated Body Fat: ${percent}\nCategory (ACE): ${category}\nMethod: U.S. Navy circumference\nhttps://sitpanda.com/health/body-fat-calculator/`;
  });

  C.bindReset(
    'resetBfForm',
    {
      bfSex: 'male',
      bfHeight: 173,
      bfNeck: 38,
      bfWaist: 85,
      bfHip: 95
    },
    calculate
  );

  calculate();
})();
