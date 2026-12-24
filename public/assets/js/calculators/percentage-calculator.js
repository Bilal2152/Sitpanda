(function initPercentageCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  function calculate() {
    const mode = document.getElementById('pctMode').value;

    const labelA = document.getElementById('pctLabelA');
    const suffixA = document.getElementById('pctSuffixA');
    const labelB = document.getElementById('pctLabelB');
    const suffixB = document.getElementById('pctSuffixB');
    const hintEl = document.getElementById('pctFormulaHint');

    const addedLabel = document.getElementById('resPctAddedLabel');
    const subLabel = document.getElementById('resPctSubtractedLabel');
    const decLabel = document.getElementById('resPctDecimalLabel');
    const resLabel = document.getElementById('resPctLabel');
    const resMain = document.getElementById('resPctMain');
    const resAdded = document.getElementById('resPctAdded');
    const resSub = document.getElementById('resPctSubtracted');
    const resDec = document.getElementById('resPctDecimal');
    const RESULT_IDS = [
      'resPctLabel', 'resPctMain', 'resPctAdded',
      'resPctSubtracted', 'resPctDecimal'
    ];

    // Decimals and negative values are supported in every mode, as the
    // page promises (change mode divides by |X|). Only a zero divisor
    // (total in share mode, initial value in change mode) errors below.
    const v = U.validateFields({
      valA: ['pctValA', { label: 'the first value' }],
      valB: ['pctValB', { label: 'the second value' }]
    });
    if (!v.ok) {
      // Still refresh mode labels/hint below via the mode branches is skipped;
      // set them here so the form stays coherent while results are blanked.
      const labels = {
        of: ['Percentage (X %)', '%', 'Total Value (Y)', 'Value', 'Formula: (X ÷ 100) × Y',
          'Value + Percentage (Y + Result)', 'Value − Percentage (Y − Result)', 'Decimal Multiplier'],
        iswhat: ['Part / Obtained Value (X)', 'Part', 'Total / Whole Value (Y)', 'Total', 'Formula: (X ÷ Y) × 100',
          'Total + Part (Y + X)', 'Total − Part (Y − X)', 'Decimal Share (X ÷ Y)'],
        change: ['Initial Value (From X)', 'Old', 'Final Value (To Y)', 'New', 'Formula: [(Y − X) ÷ |X|] × 100',
          'Net Difference (Y − X)', 'Final Value (Y)', 'Growth Multiplier (Y ÷ X)']
      }[mode] || [];
      [labelA, suffixA, labelB, suffixB, hintEl, addedLabel, subLabel, decLabel].forEach((el, i) => {
        if (el && labels[i]) el.textContent = labels[i];
      });
      return C.showError(v.error, RESULT_IDS);
    }
    const { valA, valB } = v.values;

    if (mode === 'iswhat' && valB === 0) {
      labelA.textContent = 'Part / Obtained Value (X)';
      suffixA.textContent = 'Part';
      labelB.textContent = 'Total / Whole Value (Y)';
      suffixB.textContent = 'Total';
      hintEl.textContent = 'Formula: (X ÷ Y) × 100';
      if (addedLabel) addedLabel.textContent = 'Total + Part (Y + X)';
      if (subLabel) subLabel.textContent = 'Total − Part (Y − X)';
      if (decLabel) decLabel.textContent = 'Decimal Share (X ÷ Y)';
      return C.showError(
        'The total value cannot be 0 — a part cannot be a percentage of zero.',
        RESULT_IDS
      );
    }
    if (mode === 'change' && valA === 0) {
      labelA.textContent = 'Initial Value (From X)';
      suffixA.textContent = 'Old';
      labelB.textContent = 'Final Value (To Y)';
      suffixB.textContent = 'New';
      hintEl.textContent = 'Formula: [(Y − X) ÷ |X|] × 100';
      if (addedLabel) addedLabel.textContent = 'Net Difference (Y − X)';
      if (subLabel) subLabel.textContent = 'Final Value (Y)';
      if (decLabel) decLabel.textContent = 'Growth Multiplier (Y ÷ X)';
      return C.showError(
        'The initial value cannot be 0 — percentage change from zero is undefined.',
        RESULT_IDS
      );
    }
    if (mode === 'of') {
      labelA.textContent = 'Percentage (X %)';
      suffixA.textContent = '%';
      labelB.textContent = 'Total Value (Y)';
      suffixB.textContent = 'Value';
      hintEl.textContent = 'Formula: (X ÷ 100) × Y';
      if (addedLabel) addedLabel.textContent = 'Value + Percentage (Y + Result)';
      if (subLabel) subLabel.textContent = 'Value − Percentage (Y − Result)';
      if (decLabel) decLabel.textContent = 'Decimal Multiplier';

      const result = (valA / 100) * valB;
      if (!U.isFiniteResult(result, valB + result, valB - result, valA / 100)) {
        return C.showError(U.OVERFLOW_ERROR, RESULT_IDS);
      }
      C.clearError();
      resLabel.textContent = `${U.formatNumber(valA, 2)}% of ${U.formatNumber(valB, 2)}`;
      resMain.textContent = U.formatNumber(result, 2);
      resAdded.textContent = U.formatNumber(valB + result, 2);
      resSub.textContent = U.formatNumber(valB - result, 2);
      resDec.textContent = U.formatNumber(valA / 100, 4);
      C.showWorking([
        `${U.formatNumber(valA, 2)}% as a decimal = ${U.formatNumber(valA, 2)} ÷ 100 = ${U.formatNumber(valA / 100, 4)}`,
        `${U.formatNumber(valA / 100, 4)} × ${U.formatNumber(valB, 2)} = ${U.formatNumber(result, 2)}`
      ]);
    } else if (mode === 'iswhat') {
      labelA.textContent = 'Part / Obtained Value (X)';
      suffixA.textContent = 'Part';
      labelB.textContent = 'Total / Whole Value (Y)';
      suffixB.textContent = 'Total';
      hintEl.textContent = 'Formula: (X ÷ Y) × 100';
      if (addedLabel) addedLabel.textContent = 'Total + Part (Y + X)';
      if (subLabel) subLabel.textContent = 'Total − Part (Y − X)';
      if (decLabel) decLabel.textContent = 'Decimal Share (X ÷ Y)';

      const pct = valB !== 0 ? (valA / valB) * 100 : 0;
      if (!U.isFiniteResult(pct, valB + valA, valB - valA, pct / 100)) {
        return C.showError(U.OVERFLOW_ERROR, RESULT_IDS);
      }
      C.clearError();
      resLabel.textContent = `${U.formatNumber(valA, 2)} out of ${U.formatNumber(valB, 2)}`;
      resMain.textContent = `${U.formatNumber(pct, 2)}%`;
      resAdded.textContent = U.formatNumber(valB + valA, 2);
      resSub.textContent = U.formatNumber(valB - valA, 2);
      resDec.textContent = U.formatNumber(pct / 100, 4);
      C.showWorking([
        `Share = ${U.formatNumber(valA, 2)} ÷ ${U.formatNumber(valB, 2)} = ${U.formatNumber(pct / 100, 4)}`,
        `As a percentage = ${U.formatNumber(pct / 100, 4)} × 100 = ${U.formatNumber(pct, 2)}%`
      ]);
    } else {
      labelA.textContent = 'Initial Value (From X)';
      suffixA.textContent = 'Old';
      labelB.textContent = 'Final Value (To Y)';
      suffixB.textContent = 'New';
      hintEl.textContent = 'Formula: [(Y − X) ÷ |X|] × 100';
      if (addedLabel) addedLabel.textContent = 'Net Difference (Y − X)';
      if (subLabel) subLabel.textContent = 'Final Value (Y)';
      if (decLabel) decLabel.textContent = 'Growth Multiplier (Y ÷ X)';

      const diff = valB - valA;
      const pctChange = valA !== 0 ? (diff / Math.abs(valA)) * 100 : 0;
      const sign = pctChange > 0 ? '+' : '';
      if (!U.isFiniteResult(pctChange, diff, valB / valA)) {
        return C.showError(U.OVERFLOW_ERROR, RESULT_IDS);
      }
      C.clearError();
      resLabel.textContent = `Change from ${U.formatNumber(valA, 2)} to ${U.formatNumber(valB, 2)}`;
      resMain.textContent = `${sign}${U.formatNumber(pctChange, 2)}%`;
      resAdded.textContent = `${diff >= 0 ? '+' : ''}${U.formatNumber(diff, 2)} (Net Diff)`;
      resSub.textContent = U.formatNumber(valB, 2);
      resDec.textContent = `${U.formatNumber(valA !== 0 ? valB / valA : 0, 4)}x`;
      C.showWorking([
        `Difference = ${U.formatNumber(valB, 2)} − ${U.formatNumber(valA, 2)} = ${U.formatNumber(diff, 2)}`,
        `Percentage change = ${U.formatNumber(diff, 2)} ÷ |${U.formatNumber(valA, 2)}| × 100 = ${sign}${U.formatNumber(pctChange, 2)}%`
      ]);
    }
  }

  C.onAnyChange(calculate);

  C.bindCopy('copyPctResult', () => {
    const title = document.getElementById('resPctLabel').textContent;
    const ans = document.getElementById('resPctMain').textContent;
    return `SitPanda Percentage Result\n${title} = ${ans}\nhttps://sitpanda.com/math/percentage-calculator/`;
  });

  C.bindReset(
    'resetPctForm',
    { pctMode: 'of', pctValA: 15, pctValB: 2500 },
    calculate
  );

  calculate();
})();
