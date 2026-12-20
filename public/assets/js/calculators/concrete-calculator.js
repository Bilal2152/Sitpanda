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
    C.clearError();
    const net = v.values.length * v.values.width * (v.values.thickness / 100);
    const gross = net * (1 + v.values.waste / 100);
    document.getElementById('resCcVolume').textContent = U.formatNumber(gross, 2) + ' m³';
    document.getElementById('resCcNet').textContent = U.formatNumber(net, 2) + ' m³';
    document.getElementById('resCcFeet').textContent = U.formatNumber(gross * 35.3146667, 1) + ' ft³';
    document.getElementById('resCcBags').textContent = Math.ceil(gross / v.values.yieldPerBag) + ' bags';
    document.getElementById('resCcArea').textContent = U.formatNumber(v.values.length * v.values.width, 1) + ' m²';
  }
  C.onAnyChange(calculate);
  C.bindCopy('copyCcResult', () => `SitPanda Concrete Calculator\nConcrete needed: ${document.getElementById('resCcVolume').textContent} (${document.getElementById('resCcBags').textContent})\nhttps://sitpanda.com/everyday/concrete-calculator/`);
  C.bindReset('resetCcForm', { ccLength: 5, ccWidth: 4, ccThickness: 15, ccWaste: 10, ccYield: 0.017 }, calculate);
  calculate();
})();
