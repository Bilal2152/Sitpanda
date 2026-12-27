(function initOvertimePayCalculator() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;
  const RESULT_IDS = ['resOtVerdict','resOtRate','resOtRegularPay','resOtOvertimePay','resOtDoublePay','resOtTotal','resOtPremium','resOtEffective','resOtEquiv','resOtNote'];
  // Region presets only set multiplier, normal weekly hours and the
  // currency label. The entered pay amount is never changed or converted.
  // Rates checked 27 Dec 2026: US FLSA 1.5x over 40h/week (DOL); Pakistan
  // Factories Act 1934 s.47 + shops laws double ordinary rate; India
  // Factories Act 1948 s.59 double; UAE Decree-Law 33/2021 Art.19 125%
  // (150% night/rest/holiday); Saudi Labour Law Art.107 hourly + 50% basic.
  const REGIONS = {
    global: { mult: 1.5, normal: 40, cur: '', floor: 0,
      note: 'Global mode: enter the multiplier your contract pays — 1.5 is time and a half, 2 is double time, 1.25 is time and a quarter. Pick a region above for its statutory preset.' },
    us: { mult: 1.5, normal: 40, cur: 'USD ', floor: 1.5,
      note: 'United States mode: federal FLSA floor is 1.5x the regular rate for hours over 40 in a workweek. Double-time hours are for state law (e.g. California past 12 hours a day) or contract — federal law has no double time.' },
    pakistan: { mult: 2, normal: 48, cur: 'Rs ', floor: 2,
      note: 'Pakistan mode: overtime is paid at twice the ordinary rate past 9 hours a day or 48 hours a week (Factories Act 1934 section 47; shops and establishments laws also pay double). Time and a half would be below that floor.' },
    asia: { mult: 2, normal: 48, cur: 'INR ', floor: 2,
      note: 'Asia mode: there is no single Asia rate — pick your country preset below. India factory overtime is double; UAE is 1.25x (1.5x night/rest/holiday); Saudi Arabia is 1.5x.' }
  };
  const ASIA_PRESETS = {
    india: { mult: 2, normal: 48, cur: 'INR ', floor: 2, label: 'India — factory double rate (Factories Act 1948 section 59, past 9/day or 48/week)' },
    uae: { mult: 1.25, normal: 48, cur: 'AED ', floor: 1.25, label: 'UAE — 125% of basic hourly rate (150% for 10pm-4am, rest day, holiday)' },
    'uae-night': { mult: 1.5, normal: 48, cur: 'AED ', floor: 1.5, label: 'UAE night / rest day / holiday — 150% of basic hourly rate' },
    saudi: { mult: 1.5, normal: 48, cur: 'SAR ', floor: 1.5, label: 'Saudi Arabia — hourly wage plus 50% of basic hourly wage (preset 1.5x; exact if basic = wage)' },
    custom: { mult: 1.5, normal: 40, cur: '', floor: 0, label: 'Custom — enter your contract multiplier' }
  };
  const num = (x, d = 2) => U.formatNumber(x, d);
  const trim = (x) => num(x, 2).replace(/\.?0+$/, '');
  function presetFor(region) {
    if (region === 'asia') return ASIA_PRESETS[document.getElementById('otAsiaPreset').value] || ASIA_PRESETS.india;
    return REGIONS[region] || REGIONS.global;
  }
  function applyPreset() {
    const region = document.getElementById('otRegion').value;
    const p = presetFor(region);
    document.getElementById('otMultiplier').value = p.mult;
    document.getElementById('otNormalHours').value = p.normal;
  }
  function setTable(title, sub, caption, heads, rows) {
    document.getElementById('otTableTitle').textContent = title;
    document.getElementById('otTableSub').textContent = sub;
    document.getElementById('otTableCaption').textContent = caption;
    heads.forEach((h, i) => { document.getElementById('otTh' + (i + 1)).textContent = h; });
    document.getElementById('otTableBody').innerHTML = rows;
  }
  function fail(msg) { document.getElementById('otTableBody').innerHTML = ''; return C.showError(msg, RESULT_IDS); }
  function calculate() {
    const region = document.getElementById('otRegion').value;
    const preset = presetFor(region);
    const cur = preset.cur;
    const money = (x) => `${cur}${num(x)}`;
    const asiaRow = document.getElementById('otAsiaRow');
    asiaRow.hidden = region !== 'asia';
    asiaRow.style.display = region === 'asia' ? '' : 'none';
    document.getElementById('otRegionNote').textContent = region === 'asia' ? preset.label + '. ' + REGIONS.asia.note : preset.note;
    const basis = document.getElementById('otBasis').value;
    const period = document.getElementById('otPeriod').value;
    const v = U.validateFields({
      pay: ['otPay', { label: basis === 'monthly' ? 'your monthly salary' : 'your hourly rate', min: 0.01 }],
      normal: ['otNormalHours', { label: 'normal hours per week', min: 1, max: 168 }],
      regular: ['otRegularHours', { label: 'regular hours', min: 0, max: 744 }],
      overtime: ['otOvertimeHours', { label: 'overtime hours', min: 0, max: 744 }],
      doubleH: ['otDoubleHours', { label: 'double-time hours', min: 0, max: 744 }],
      mult: ['otMultiplier', { label: 'overtime multiplier', min: 0.01, max: 10 }]
    });
    if (!v.ok) return fail(v.error);
    const { pay, normal, regular, overtime, doubleH, mult } = v.values;
    const totalHours = regular + overtime + doubleH;
    if (totalHours <= 0) return fail('Enter at least some hours — regular, overtime or double-time.');
    const maxHours = period === 'week' ? 168 : 744;
    if (totalHours > maxHours) return fail(`That is more hours than a ${period} contains (${maxHours}). Check the period and the hours.`);
    // Monthly salary -> hourly via normal weekly hours, divisor shown.
    const hourly = basis === 'monthly' ? pay * 12 / (52 * normal) : pay;
    const otRate = hourly * mult;
    const doubleRate = hourly * 2;
    const regularPay = regular * hourly;
    const overtimePay = overtime * otRate;
    const doublePay = doubleH * doubleRate;
    const total = regularPay + overtimePay + doublePay;
    const premium = overtime * hourly * (mult - 1) + doubleH * hourly;
    const effective = total / totalHours;
    const weekly = period === 'week' ? total : total * 12 / 52;
    const monthly = period === 'month' ? total : total * 52 / 12;
    const annual = weekly * 52;
    const warnings = [];
    if (preset.floor && mult < preset.floor) warnings.push(`Multiplier ${trim(mult)}x is below the ${trim(preset.floor)}x floor for this region — calculated as entered, check your contract and law`);
    if (region === 'us' && period === 'week' && regular > 40) warnings.push(`Regular hours over 40 in a workweek are overtime under the FLSA — move ${trim(regular - 40)} hours to overtime`);
    if ((region === 'pakistan' || (region === 'asia' && document.getElementById('otAsiaPreset').value === 'india')) && period === 'week' && regular > 48) warnings.push(`Regular hours over 48 in a week are overtime at double rate — move ${trim(regular - 48)} hours to overtime`);
    C.clearError();
    document.getElementById('resOtVerdict').textContent =
      `${trim(regular)} regular hours + ${trim(overtime)} overtime hours at ${trim(mult)}x${doubleH ? ` + ${trim(doubleH)} double-time hours` : ''} pays ${money(total)} for the ${period} — overtime rate ${money(otRate)} an hour.`;
    document.getElementById('resOtRate').textContent = `${money(otRate)} / hour`;
    document.getElementById('resOtRegularPay').textContent = money(regularPay);
    document.getElementById('resOtOvertimePay').textContent = money(overtimePay);
    document.getElementById('resOtDoublePay').textContent = money(doublePay);
    document.getElementById('resOtTotal').textContent = money(total);
    document.getElementById('resOtPremium').textContent = money(premium);
    document.getElementById('resOtEffective').textContent = `${money(effective)} / hour`;
    document.getElementById('resOtEquiv').textContent = `${money(weekly)} / week · ${money(monthly)} / month · ${money(annual)} / year`;
    document.getElementById('resOtNote').textContent = warnings.length ? warnings.join('. ') + '.' : 'Gross pay, before tax and deductions';
    if (region === 'pakistan') {
      setTable('Pakistan — double-rate overtime table',
        `Country-wise table: Pakistan only. Overtime hours at ${trim(mult)}x your ordinary rate of ${money(hourly)} an hour.`,
        'Pakistan overtime pay by overtime hours at double rate.',
        ['Overtime hours', `Overtime pay at ${trim(mult)}x`, 'Premium above straight time', ''],
        [5, 10, 20, 40].map((h) => `<tr><td>${h}</td><td>${money(h * otRate)}</td><td>${money(h * hourly * (mult - 1))}</td><td></td></tr>`).join(''));
    } else if (region === 'asia') {
      const h = overtime > 0 ? overtime : 10;
      setTable('Asia — overtime rates by country preset',
        `Country-wise table: Asia presets applied to your rate of ${money(hourly)} an hour for ${trim(h)} overtime hours. Rates checked 27 December 2026; a contract can pay more.`,
        'Asia overtime presets compared on the entered rate.',
        ['Preset', 'Multiplier', 'Overtime rate', `Pay for ${trim(h)} overtime hours`],
        [['India — factory double rate', 2], ['UAE — ordinary overtime', 1.25], ['UAE — night / rest / holiday', 1.5], ['Saudi Arabia', 1.5]]
          .map(([label, m]) => `<tr><td>${label}</td><td>${trim(m)}x</td><td>${money(hourly * m)}</td><td>${money(hourly * m * h)}</td></tr>`).join(''));
    } else {
      const title = region === 'us' ? 'United States — time and a half table' : 'Global — time and a half and double time table';
      setTable(title,
        `Country-wise table: ${region === 'us' ? 'United States FLSA time and a half' : 'global multipliers'} at common hourly rates. Select Pakistan or Asia at the top for double-rate and country presets.`,
        'Time and a half and double time at common hourly rates.',
        ['Hourly rate', `Overtime rate at ${trim(mult)}x`, 'Double time (2x)', '40 regular + 5 overtime hours'],
        [15, 18, 20, 25, 30].map((r) => `<tr><td>${cur}${num(r)}</td><td>${money(r * mult)}</td><td>${money(r * 2)}</td><td>${money(40 * r + 5 * r * mult)}</td></tr>`).join(''));
    }
    const working = [];
    if (basis === 'monthly') working.push(`Hourly rate from monthly salary = ${money(pay)} x 12 / (52 x ${trim(normal)} normal hours) = ${money(hourly)} an hour — divisor ${num(52 * normal / 12)} normal hours a month, shown so you can check it against your contract`);
    else working.push(`Hourly (regular/ordinary) rate = ${money(hourly)} an hour, as entered`);
    working.push(`Overtime rate = ${money(hourly)} x ${trim(mult)} = ${money(otRate)} an hour; double time = ${money(hourly)} x 2 = ${money(doubleRate)} an hour`);
    working.push(`Regular pay = ${trim(regular)} x ${money(hourly)} = ${money(regularPay)}; overtime pay = ${trim(overtime)} x ${money(otRate)} = ${money(overtimePay)}; double-time pay = ${trim(doubleH)} x ${money(doubleRate)} = ${money(doublePay)}`);
    working.push(`Total gross for the ${period} = ${money(regularPay)} + ${money(overtimePay)} + ${money(doublePay)} = ${money(total)}`);
    working.push(`Premium above straight time = ${money(premium)} — the extra over paying every hour at ${money(hourly)}; the rest of overtime pay is ordinary pay for the extra hours`);
    working.push(`Effective hourly rate = ${money(total)} / ${trim(totalHours)} hours = ${money(effective)} an hour. If every ${period} looked like this: ${money(weekly)} a week, ${money(monthly)} a month, ${money(annual)} a year`);
    if (region === 'us') working.push('US note: for tax years 2025-2028 the federal overtime deduction covers only the premium half FLSA requires (half your regular rate x hours over 40), capped at USD 12,500 — this tool shows gross pay and does not apply the deduction');
    if (warnings.length) working.push('Check: ' + warnings.join('. ') + '.');
    working.push('Gross pay before tax and deductions. Which hours count as overtime depends on your law, contract and job — the split you entered is what is calculated');
    C.showWorking(working);
  }
  // Preset applies on a direct region/preset change only, so editing the
  // multiplier afterwards (or a shared link carrying one) is never undone.
  document.getElementById('otRegion').addEventListener('change', applyPreset);
  document.getElementById('otAsiaPreset').addEventListener('change', applyPreset);
  C.onAnyChange(calculate);
  C.bindCopy('copyOtResult', () => `SitPanda Overtime Pay\n${document.getElementById('resOtVerdict').textContent}\nhttps://sitpanda.com/finance/overtime-pay-calculator/`);
  C.bindReset('resetOtForm', { otRegion: 'global', otAsiaPreset: 'india', otPay: 20, otBasis: 'hourly', otNormalHours: 40, otPeriod: 'week', otRegularHours: 40, otOvertimeHours: 5, otDoubleHours: 0, otMultiplier: 1.5 }, calculate);
  calculate();
})();
