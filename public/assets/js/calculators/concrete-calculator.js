(function initConcrete() {
  const U = window.SitPandaUtils, C = window.SitPandaCalc;
  const IDS = ['resCcVolume','resCcNet','resCcFeet','resCcBags','resCcArea'];
  function calculate() {
    const v = U.validateFields({
      length: ['ccLength', { label: 'length', min: 0, minExclusive: true, max: 1000 }],
      width: ['ccWidth', { label: 'width', min: 0, minExclusive: true, max: 1000 }],
      thickness: ['ccThickness', { label: 'thickness', min: 0, minExclusive: true, max: 1000 }],
      waste: ['ccWaste', { label: 'waste allowance', min: 0, max: 100 }],
      yieldPerBag: ['ccYield', { label: 'yield per bag', min: 0, minExclusive: true, max: 10 }]
    });
    if (!v.ok) return C.showError(v.error, IDS);
    const net = v.values.length * v.values.width * (v.values.thickness / 100);
    const gross = net * (1 + v.values.waste / 100);
    const bags = Math.ceil(gross / v.values.yieldPerBag);
    if (!U.isFiniteResult(net, gross, gross * 35.3146667, bags, v.values.length * v.values.width)) {
      return C.showError(U.OVERFLOW_ERROR, IDS);
    }
    C.clearError();
    document.getElementById('resCcVolume').textContent = U.formatNumber(gross, 2) + ' m³';
    document.getElementById('resCcNet').textContent = U.formatNumber(net, 2) + ' m³';
    document.getElementById('resCcFeet').textContent = U.formatNumber(gross * 35.3146667, 1) + ' ft³';
    document.getElementById('resCcBags').textContent = U.formatNumber(bags, 0) + ' bags';
    document.getElementById('resCcArea').textContent = U.formatNumber(v.values.length * v.values.width, 1) + ' m²';
  }
  C.onAnyChange(calculate);
  C.bindCopy('copyCcResult', () => `SitPanda Concrete Calculator\nConcrete needed: ${document.getElementById('resCcVolume').textContent} (${document.getElementById('resCcBags').textContent})\nhttps://sitpanda.com/everyday/concrete-calculator/`);
  C.bindReset('resetCcForm', { ccLength: 5, ccWidth: 4, ccThickness: 15, ccWaste: 10, ccYield: 0.017 }, calculate);
  calculate();
})();
