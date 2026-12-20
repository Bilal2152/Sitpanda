(function initFuelCostCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;
  const IDS = ['resFuelCost', 'resFuelLiters', 'resFuelPerPerson', 'resFuelPerKm', 'resFuelDistance'];
  const money = (n) => U.formatCurrency(n, document.getElementById('fuelCurrency').value || 'USD', 2);

  function calculate() {
    const v = U.validateFields({
      distance: ['fuelDistance', { label: 'the trip distance', min: 0, minExclusive: true }],
      efficiency: ['fuelEfficiency', { label: 'the fuel efficiency', min: 0, minExclusive: true }],
      price: ['fuelPrice', { label: 'the fuel price per litre', min: 0 }],
      passengers: ['fuelPassengers', { label: 'the number of people splitting', min: 1, max: 100, integer: true }]
    });
    if (!v.ok) return C.showError(v.error, IDS);
    if (!Number.isInteger(v.values.passengers)) {
      return C.showError('The number of people splitting must be a whole number.', IDS);
    }
    const { distance, efficiency, price, passengers } = v.values;
    const pfx = document.getElementById('fuelCurr1');
    if (pfx) pfx.textContent = document.getElementById('fuelCurrency').value || 'USD';
    const unit = document.getElementById('fuelEffUnit').value;
    const roundTrip = document.getElementById('fuelRoundTrip').value === 'yes';
    const totalDistance = distance * (roundTrip ? 2 : 1);
    let liters;
    if (unit === 'l100km') {
      // Litres per 100 km (EU consumption unit): exact by definition,
      // and the reciprocal of km/L (L/100km = 100 / (km/L)).
      liters = totalDistance * efficiency / 100;
    } else if (unit === 'mpg') {
      // US mpg: miles = km / 1.609344 (exact); US gallon = 3.785411784 L (exact).
      liters = (totalDistance / 1.609344 / efficiency) * 3.785411784;
    } else {
      liters = totalDistance / efficiency;
    }
    const cost = liters * price;
    if (!U.isFiniteResult(totalDistance, liters, cost, cost / passengers, cost / totalDistance)) {
      return C.showError(U.OVERFLOW_ERROR, IDS);
    }
    C.clearError();
    document.getElementById('resFuelCost').textContent = money(cost);
    document.getElementById('resFuelLiters').textContent = `${U.formatNumber(liters, 2)} L`;
    document.getElementById('resFuelPerPerson').textContent = money(cost / passengers);
    // Cost per km to enough decimals to reconcile with the total
    // (1000 km at 0.125/km is 125, not the 130 that 0.13 implies):
    // up to 4 decimals, trailing zeros trimmed, at least cents.
    const perKm = cost / totalDistance;
    let perKmText = U.formatNumber(perKm, 4);
    if (perKmText.includes('.')) perKmText = perKmText.replace(/0+$/, '').replace(/\.$/, '.00');
    if (/\.\d$/.test(perKmText)) perKmText += '0';
    const curr = document.getElementById('fuelCurrency').value || 'USD';
    document.getElementById('resFuelPerKm').textContent = `${curr} ${perKmText}`;
    document.getElementById('resFuelDistance').textContent = `${U.formatNumber(totalDistance, 1)} km${roundTrip ? ' (round trip)' : ''}`;
  }

  C.onAnyChange(calculate);
  C.bindCopy('copyFuelResult', () => {
    const t = (id) => document.getElementById(id).textContent;
    return `SitPanda Trip Fuel Cost\nTotal Cost: ${t('resFuelCost')}\nFuel Needed: ${t('resFuelLiters')}\nPer Person: ${t('resFuelPerPerson')}\nDistance: ${t('resFuelDistance')}\nhttps://sitpanda.com/everyday/fuel-cost-calculator/`;
  });
  C.bindReset('resetFuelForm', { fuelDistance: 300, fuelEfficiency: 15, fuelEffUnit: 'kml', fuelPrice: '1.50', fuelPassengers: 1, fuelRoundTrip: 'no' }, calculate);
  calculate();
})();
