(function initFuelCostCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;
  const IDS = ['resFuelCost', 'resFuelLiters', 'resFuelPerPerson', 'resFuelPerKm', 'resFuelDistance'];
  const money = (n) => `$${U.formatNumber(n, 2)}`;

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
    const unit = document.getElementById('fuelEffUnit').value;
    const roundTrip = document.getElementById('fuelRoundTrip').value === 'yes';
    const totalDistance = distance * (roundTrip ? 2 : 1);
    let liters;
    if (unit === 'mpg') {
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
    document.getElementById('resFuelPerKm').textContent = money(cost / totalDistance);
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
