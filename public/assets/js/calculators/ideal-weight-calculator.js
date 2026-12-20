(function initIdealWeightCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  // Base weight at 5 ft plus kg per inch over 5 ft (subtracted below 5 ft).
  const FORMULAS = {
    male: {
      devine: [50, 2.3],
      robinson: [52, 1.9],
      miller: [56.2, 1.41],
      hamwi: [48, 2.7]
    },
    female: {
      devine: [45.5, 2.3],
      robinson: [49, 1.7],
      miller: [53.1, 1.36],
      hamwi: [45.5, 2.2]
    }
  };

  function calculate() {
    const RESULT_IDS = [
      'resIwRange',
      'resIwDevine',
      'resIwRobinson',
      'resIwMiller',
      'resIwHamwi'
    ];
    const sex = document.getElementById('iwSex').value === 'female' ? 'female' : 'male';

    const v = U.validateFields({
      height: ['iwHeight', { label: 'your height in cm', min: 100, max: 250 }]
    });
    if (!v.ok) return C.showError(v.error, RESULT_IDS);
    C.clearError();

    const { height } = v.values;
    const heightM = height / 100;
    const inchesOverFiveFeet = height / 2.54 - 60;

    // Headline: healthy BMI range 18.5-24.9 for this height.
    const rangeLow = 18.5 * heightM * heightM;
    const rangeHigh = 24.9 * heightM * heightM;

    const f = FORMULAS[sex];
    const estimate = ([base, perInch]) => base + perInch * inchesOverFiveFeet;
    // Devine/Robinson/Miller/Hamwi are defined from a 5 ft (152.4 cm)
    // baseline; extrapolating far below it yields zero/negative weights.
    // Suppress those rows under 152 cm — the BMI range above still applies.
    const fmtEstimate = (pair) => {
      const kg = estimate(pair);
      return height < 152 || kg <= 0
        ? 'Not valid under 152 cm'
        : `${U.formatNumber(kg, 1)} kg`;
    };

    document.getElementById('resIwRange').textContent =
      `${U.formatNumber(rangeLow, 1)} – ${U.formatNumber(rangeHigh, 1)} kg`;
    document.getElementById('resIwDevine').textContent = fmtEstimate(f.devine);
    document.getElementById('resIwRobinson').textContent = fmtEstimate(f.robinson);
    document.getElementById('resIwMiller').textContent = fmtEstimate(f.miller);
    document.getElementById('resIwHamwi').textContent = fmtEstimate(f.hamwi);
  }

  C.onAnyChange(calculate);

  C.bindCopy('copyIwResult', () => {
    const range = document.getElementById('resIwRange').textContent;
    const devine = document.getElementById('resIwDevine').textContent;
    const robinson = document.getElementById('resIwRobinson').textContent;
    const miller = document.getElementById('resIwMiller').textContent;
    const hamwi = document.getElementById('resIwHamwi').textContent;
    return `SitPanda Ideal Weight Result\nHealthy Weight Range (BMI 18.5-24.9): ${range}\nDevine: ${devine}\nRobinson: ${robinson}\nMiller: ${miller}\nHamwi: ${hamwi}\nhttps://sitpanda.com/health/ideal-weight-calculator/`;
  });

  C.bindReset(
    'resetIwForm',
    {
      iwSex: 'male',
      iwHeight: 173
    },
    calculate
  );

  calculate();
})();
