(function initRentVsBuyCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const RESULT_IDS = [
    'resRvbVerdict', 'resRvbRentTotal', 'resRvbBuyNet', 'resRvbDifference',
    'resRvbBreakEven', 'resRvbMonthlyPI', 'resRvbBalance', 'resRvbSale'
  ];
  const HORIZON_YEARS = 30;

  // Net cost of buying vs renting at the end of each year 1..30.
  // Every assumption is an editable input; nothing is hidden:
  //   rent(Y) = sum of monthly rent x 12, rising rentIncrease%/yr
  //   buy(Y)  = down payment + closing costs + mortgage payments made
  //             + (maintenance + tax/insurance) each year on that
  //               year's starting home value
  //             - sale proceeds (sale price after selling costs,
  //               minus the remaining loan balance; proceeds can be
  //               negative if the home is worth less than the loan —
  //               shown as-is, never clamped)
  // No tax-benefit modelling: that varies by country and SitPanda is
  // global, so the page says so instead of assuming one country's rules.
  function compute(input) {
    const {
      homePrice, downPct, annualRate, termYears, stayYears,
      closingPct, sellingPct, appreciationPct, maintenancePct,
      taxInsPct, monthlyRent, rentIncreasePct
    } = input;
    const downPayment = homePrice * (downPct / 100);
    const loanAmount = Math.max(0, homePrice - downPayment);
    const termMonths = termYears * 12;
    const monthlyRate = annualRate / 100 / 12;
    let monthlyPI = 0;
    if (loanAmount > 0) {
      monthlyPI =
        monthlyRate === 0
          ? loanAmount / termMonths
          : (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, termMonths))) /
            (Math.pow(1 + monthlyRate, termMonths) - 1);
    }
    const balanceAfter = (months) => {
      if (loanAmount <= 0 || months >= termMonths) return 0;
      if (monthlyRate === 0) return loanAmount - monthlyPI * months;
      const growth = Math.pow(1 + monthlyRate, months);
      return loanAmount * growth - monthlyPI * ((growth - 1) / monthlyRate);
    };

    const rows = [];
    let rentTotal = 0;
    let carryingTotal = 0;
    for (let year = 1; year <= HORIZON_YEARS; year++) {
      rentTotal += monthlyRent * 12 * Math.pow(1 + rentIncreasePct / 100, year - 1);
      carryingTotal +=
        homePrice * Math.pow(1 + appreciationPct / 100, year - 1) *
        ((maintenancePct + taxInsPct) / 100);
      const monthsPaid = Math.min(year * 12, termMonths);
      const salePrice = homePrice * Math.pow(1 + appreciationPct / 100, year);
      const balance = balanceAfter(monthsPaid);
      const saleProceeds = salePrice * (1 - sellingPct / 100) - balance;
      const buyNet =
        downPayment + homePrice * (closingPct / 100) +
        monthlyPI * monthsPaid + carryingTotal - saleProceeds;
      rows.push({ year, rentTotal, buyNet, difference: rentTotal - buyNet, balance, salePrice, saleProceeds, carryingTotal });
    }
    const breakEvenRow = rows.find((row) => row.buyNet < row.rentTotal);
    return {
      downPayment, loanAmount, monthlyPI, rows,
      stay: rows[stayYears - 1],
      breakEvenYear: breakEvenRow ? breakEvenRow.year : null
    };
  }

  function calculate() {
    const currency = document.getElementById('rvbCurrency').value;
    ['pfxRvbHome', 'pfxRvbRent'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = currency;
    });

    const v = U.validateFields({
      homePrice: ['rvbHomePrice', { label: 'the home price', min: 0, minExclusive: true }],
      downPct: ['rvbDownPct', { label: 'the down payment percentage', min: 0, max: 100 }],
      annualRate: ['rvbRate', { label: 'the mortgage interest rate (0% is allowed)', min: 0, max: 50 }],
      termYears: ['rvbTermYears', { label: 'the mortgage term in whole years', min: 1, max: 50, integer: true }],
      stayYears: ['rvbStayYears', { label: 'the years you will stay (1 to 30)', min: 1, max: HORIZON_YEARS, integer: true }],
      closingPct: ['rvbClosingPct', { label: 'the closing costs percentage', min: 0, max: 20 }],
      sellingPct: ['rvbSellingPct', { label: 'the selling costs percentage', min: 0, max: 20 }],
      appreciationPct: ['rvbAppreciation', { label: 'the home appreciation per year', min: -20, max: 30 }],
      maintenancePct: ['rvbMaintenance', { label: 'the maintenance percentage per year', min: 0, max: 10 }],
      taxInsPct: ['rvbTaxIns', { label: 'the property tax & insurance percentage per year', min: 0, max: 10 }],
      monthlyRent: ['rvbRent', { label: 'the monthly rent', min: 0 }],
      rentIncreasePct: ['rvbRentIncrease', { label: 'the rent increase per year', min: -10, max: 30 }]
    });
    const tableBody = document.getElementById('rvbTableBody');
    if (!v.ok) {
      if (tableBody) tableBody.innerHTML = '';
      return C.showError(v.error, RESULT_IDS);
    }
    const result = compute(v.values);
    const s = result.stay;
    if (!U.isFiniteResult(result.monthlyPI, s.rentTotal, s.buyNet, s.difference, s.balance, s.salePrice)) {
      if (tableBody) tableBody.innerHTML = '';
      return C.showError(U.OVERFLOW_ERROR, RESULT_IDS);
    }
    C.clearError();

    const money = (x) => U.formatCurrency(x, currency, 0);
    const yearsWord = v.values.stayYears === 1 ? 'year' : 'years';
    const verdict =
      Math.abs(s.difference) < 0.5
        ? `Renting and buying cost about the same over ${v.values.stayYears} ${yearsWord}, under these assumptions.`
        : `${s.difference > 0 ? 'Buying' : 'Renting'} costs about ${money(Math.abs(s.difference))} less than ${s.difference > 0 ? 'renting' : 'buying'} over ${v.values.stayYears} ${yearsWord}, under these assumptions.`;
    document.getElementById('resRvbVerdict').textContent = verdict;
    document.getElementById('resRvbRentTotal').textContent = money(s.rentTotal);
    document.getElementById('resRvbBuyNet').textContent = money(s.buyNet);
    document.getElementById('resRvbDifference').textContent =
      Math.abs(s.difference) < 0.5
        ? money(0)
        : `${money(Math.abs(s.difference))} (${s.difference > 0 ? 'buying cheaper' : 'renting cheaper'})`;
    document.getElementById('resRvbBreakEven').textContent =
      result.breakEvenYear === null
        ? 'No break-even within 30 years under these assumptions'
        : result.breakEvenYear === 1
          ? 'Within the first year'
          : `Year ${result.breakEvenYear}`;
    document.getElementById('resRvbMonthlyPI').textContent =
      U.formatCurrency(result.monthlyPI, currency, 2);
    document.getElementById('resRvbBalance').textContent = money(s.balance);
    document.getElementById('resRvbSale').textContent = money(s.salePrice);

    if (tableBody) {
      tableBody.innerHTML = result.rows.map((row) => {
        const marker =
          row.year === v.values.stayYears && row.year === result.breakEvenYear
            ? ' (your stay · break-even)'
            : row.year === v.values.stayYears
              ? ' (your stay)'
              : row.year === result.breakEvenYear
                ? ' (break-even)'
                : '';
        const cheaper = row.difference > 0.5 ? 'Buying' : row.difference < -0.5 ? 'Renting' : 'Equal';
        return `<tr><td>${row.year}${marker}</td><td>${money(row.rentTotal)}</td><td>${money(row.buyNet)}</td><td>${money(Math.abs(row.difference))} — ${cheaper} cheaper</td></tr>`;
      }).join('');
    }

    C.showWorking([
      `Down payment = ${U.formatNumber(v.values.downPct, 2)}% of ${money(v.values.homePrice)} = ${money(result.downPayment)}; loan = ${money(result.loanAmount)}`,
      result.loanAmount > 0
        ? `Monthly principal & interest = ${U.formatCurrency(result.monthlyPI, currency, 2)} (${U.formatNumber(v.values.annualRate, 2)}% over ${v.values.termYears} years)`
        : 'No mortgage: 100% down payment, so monthly principal & interest = 0',
      `Total rent over ${v.values.stayYears} ${yearsWord} = ${money(v.values.monthlyRent)}/month rising ${U.formatNumber(v.values.rentIncreasePct, 2)}%/yr = ${money(s.rentTotal)}`,
      `Buying costs before sale = down ${money(result.downPayment)} + closing ${money(v.values.homePrice * v.values.closingPct / 100)} + mortgage payments + maintenance/tax/insurance ${money(s.carryingTotal)}`,
      `Sale after ${v.values.stayYears} ${yearsWord} = ${money(s.salePrice)} at ${U.formatNumber(v.values.appreciationPct, 2)}%/yr appreciation, minus ${U.formatNumber(v.values.sellingPct, 2)}% selling costs and the ${money(s.balance)} loan balance = ${money(s.saleProceeds)} back`,
      `Net cost of buying = ${money(s.buyNet)} vs total rent ${money(s.rentTotal)} — difference ${money(Math.abs(s.difference))}`
    ]);
  }

  C.onAnyChange(calculate);

  C.bindCopy('copyRvbResult', () => {
    const verdict = document.getElementById('resRvbVerdict').textContent;
    const breakEven = document.getElementById('resRvbBreakEven').textContent;
    return `SitPanda Rent vs Buy\n${verdict}\nBreak-even: ${breakEven}\nhttps://sitpanda.com/finance/rent-vs-buy-calculator/`;
  });

  C.bindReset(
    'resetRvbForm',
    {
      rvbCurrency: 'USD',
      rvbHomePrice: 400000,
      rvbDownPct: 20,
      rvbRate: 6.5,
      rvbTermYears: 30,
      rvbStayYears: 7,
      rvbClosingPct: 2,
      rvbSellingPct: 6,
      rvbAppreciation: 3,
      rvbMaintenance: 1,
      rvbTaxIns: 1.5,
      rvbRent: 1800,
      rvbRentIncrease: 3
    },
    calculate
  );

  calculate();
})();
