(function initPetrolCostCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const RESULT_IDS = [
    'resPetrolCost', 'resPetrolLitres',
    'resPetrolPerKm', 'resPetrolMonthly'
  ];

  function calculate() {
    const v = U.validateFields({
      distance: ['petrolDistance', { label: 'the trip distance in km', min: 0, minExclusive: true }],
      mileage: ['petrolMileage', { label: 'the fuel average in km/litre', min: 0, minExclusive: true }],
      price: ['petrolPrice', { label: 'the petrol price per litre', min: 0, minExclusive: true }],
      trips: ['petrolTrips', { label: 'the trips per month (0 is allowed)', min: 0 }]
    });
    if (!v.ok) {
      return C.showError(v.error, RESULT_IDS);
    }
    C.clearError();
    const { distance, mileage, price } = v.values;
    const trips = Math.round(v.values.trips);

    const litres = distance / mileage;
    const cost = litres * price;
    const perKm = cost / distance;
    const monthly = cost * trips;

    document.getElementById('resPetrolCost').textContent = U.formatCurrency(cost, 'PKR', 0);
    document.getElementById('resPetrolLitres').textContent = `${U.formatNumber(litres, 2)} L`;
    document.getElementById('resPetrolPerKm').textContent = U.formatCurrency(perKm, 'PKR', 2);
    document.getElementById('resPetrolMonthly').textContent = U.formatCurrency(monthly, 'PKR', 0);
  }

  C.onAnyChange(calculate);

  C.bindCopy('copyPetrolResult', () => {
    const cost = document.getElementById('resPetrolCost').textContent;
    const litres = document.getElementById('resPetrolLitres').textContent;
    const perKm = document.getElementById('resPetrolPerKm').textContent;
    const monthly = document.getElementById('resPetrolMonthly').textContent;
    return `SitPanda Petrol Cost Calculation\nTrip Cost: ${cost} (${litres}, ${perKm}/km)\nMonthly Cost: ${monthly}\nhttps://sitpanda.com/everyday/petrol-cost-pakistan/`;
  });

  C.bindReset(
    'resetPetrolForm',
    { petrolDistance: 100, petrolMileage: 14, petrolPrice: 301, petrolTrips: 22 },
    calculate
  );

  calculate();
})();
