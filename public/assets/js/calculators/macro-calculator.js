(function initMacroCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const RESULT_IDS = [
    'resMacroProtein',
    'resMacroCarbs',
    'resMacroFat',
    'resMacroSplit',
    'resMacroProteinKcal',
    'resMacroCarbsKcal',
    'resMacroFatKcal'
  ];

  // Protein / carbs / fat shares of total calories for each preset.
  const SPLITS = {
    balanced: { protein: 0.3, carbs: 0.4, fat: 0.3 },
    'high-protein': { protein: 0.4, carbs: 0.3, fat: 0.3 },
    'low-carb': { protein: 0.4, carbs: 0.2, fat: 0.4 }
  };

  function calculate() {
    const goalInput = document.getElementById('macroGoal');
    if (!goalInput) return;

    const v = U.validateFields({
      calories: [
        'macroCalories',
        { label: 'your daily calorie target in kcal', min: 800, max: 6000 }
      ]
    });
    if (!v.ok) return C.showError(v.error, RESULT_IDS);

    const split = SPLITS[goalInput.value];
    if (!split) {
      return C.showError('Please select a macro split.', RESULT_IDS);
    }
    C.clearError();

    const { calories } = v.values;

    // Calories behind each macro, then grams via 4/4/9 kcal per gram,
    // rounded to the nearest gram.
    const proteinKcal = calories * split.protein;
    const carbsKcal = calories * split.carbs;
    const fatKcal = calories * split.fat;

    const proteinGrams = Math.round(proteinKcal / 4);
    const carbsGrams = Math.round(carbsKcal / 4);
    const fatGrams = Math.round(fatKcal / 9);

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setText('resMacroProtein', `${U.formatNumber(proteinGrams, 0)} g`);
    setText('resMacroCarbs', `${U.formatNumber(carbsGrams, 0)} g`);
    setText('resMacroFat', `${U.formatNumber(fatGrams, 0)} g`);
    setText(
      'resMacroSplit',
      `${Math.round(split.protein * 100)}% P · ${Math.round(split.carbs * 100)}% C · ${Math.round(split.fat * 100)}% F`
    );
    setText('resMacroProteinKcal', `${U.formatNumber(proteinKcal, 0)} kcal`);
    setText('resMacroCarbsKcal', `${U.formatNumber(carbsKcal, 0)} kcal`);
    setText('resMacroFatKcal', `${U.formatNumber(fatKcal, 0)} kcal`);
  }

  C.onAnyChange(calculate);

  C.bindCopy('copyMacroResult', () => {
    const calories = document.getElementById('macroCalories')?.value || '';
    const goal = document.getElementById('macroGoal')?.value || '';
    const protein = document.getElementById('resMacroProtein')?.textContent || '';
    const carbs = document.getElementById('resMacroCarbs')?.textContent || '';
    const fat = document.getElementById('resMacroFat')?.textContent || '';
    const split = document.getElementById('resMacroSplit')?.textContent || '';
    return `Macros for ${calories} kcal/day (${goal}, ${split}): Protein ${protein}, Carbs ${carbs}, Fat ${fat}\nCalculated via SitPanda (https://sitpanda.com/health/macro-calculator/)`;
  });

  C.bindReset(
    'resetMacroForm',
    { macroCalories: 2500, macroGoal: 'balanced' },
    calculate
  );

  calculate();
})();
