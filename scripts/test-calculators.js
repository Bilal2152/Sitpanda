#!/usr/bin/env node
/*
 * Known-answer accuracy tests for every published SitPanda calculator.
 *
 * Principle: accuracy first — never ship wrong values. Each calculator gets
 * three cases: (1) HTML defaults -> independently computed expected result,
 * (2) a changed-input case with hand/formula-derived expected result,
 * (3) an invalid-input case -> inline error shown + results blanked to "—".
 *
 * Runs with plain Node, no dependencies. Calculator JS is executed in a vm
 * against a minimal DOM stub seeded with the real default values parsed
 * from src/content/calculators/<slug>.md, so defaults drifting in markup
 * are caught too. fetch() is stubbed with the repo datasets in src/data/.
 *
 * Exit code 1 on any failure. Wired into `npm test` and `npm run validate`.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const CALC_JS_DIR = path.join(ROOT, 'public/assets/js/calculators');
const CONTENT_DIR = path.join(ROOT, 'src/content/calculators');
const DATA_DIR = path.join(ROOT, 'src/data');

/* ------------------------------------------------------------------ */
/* Minimal DOM stub                                                    */
/* ------------------------------------------------------------------ */

class El {
  constructor(tagName, id) {
    this.tagName = (tagName || 'div').toUpperCase();
    this.id = id || '';
    this.value = '';
    this.textContent = '';
    this.innerHTML = '';
    this.className = '';
    this.type = '';
    this.min = '';
    this.max = '';
    this.style = {};
    this.dataset = {};
    this.options = [];
    this.children = [];
    this.parentNode = null;
    this._listeners = {};
    this._attrs = {};
    const self = this;
    this.classList = {
      add(...cls) {
        const set = new Set(self.className.split(/\s+/).filter(Boolean));
        cls.forEach((c) => set.add(c));
        self.className = [...set].join(' ');
      },
      remove(...cls) {
        const set = new Set(self.className.split(/\s+/).filter(Boolean));
        cls.forEach((c) => set.delete(c));
        self.className = [...set].join(' ');
      },
      contains(cls) {
        return self.className.split(/\s+/).includes(cls);
      },
      toggle(cls, force) {
        const has = this.contains(cls);
        if (force === undefined ? !has : force) this.add(cls);
        else this.remove(cls);
      }
    };
  }
  addEventListener(type, fn) {
    (this._listeners[type] = this._listeners[type] || []).push(fn);
  }
  removeEventListener(type, fn) {
    const list = this._listeners[type] || [];
    this._listeners[type] = list.filter((f) => f !== fn);
  }
  dispatch(type) {
    const event = {
      type,
      target: this,
      currentTarget: this,
      isTrusted: false,
      preventDefault() {},
      stopPropagation() {}
    };
    (this._listeners[type] || []).slice().forEach((fn) => fn(event));
    return event;
  }
  setAttribute(name, value) {
    this._attrs[name] = String(value);
    if (name === 'id') this.id = String(value);
    if (name === 'class') this.className = String(value);
  }
  getAttribute(name) {
    return name in this._attrs ? this._attrs[name] : null;
  }
  appendChild(child) {
    child.parentNode = this;
    this.children.push(child);
    return child;
  }
  prepend(child) {
    child.parentNode = this;
    this.children.unshift(child);
    return child;
  }
  querySelector(selector) {
    return this.querySelectorAll(selector)[0] || null;
  }
  querySelectorAll(selector) {
    // Supports: '.class', 'tag', 'tag, tag', '#id .class'
    const results = [];
    const seen = new Set();
    const walk = (el) => {
      el.children.forEach((child) => {
        if (!seen.has(child)) {
          seen.add(child);
          results.push(child);
        }
        walk(child);
      });
    };
    walk(this);
    const parts = selector.split(',').map((s) => s.trim());
    return results.filter((el) =>
      parts.some((part) => {
        const tokens = part.split(/\s+/);
        const last = tokens[tokens.length - 1];
        if (last.startsWith('.')) return el.classList.contains(last.slice(1));
        if (last.startsWith('#')) return el.id === last.slice(1);
        return el.tagName === last.toUpperCase();
      })
    );
  }
  select() {}
  focus() {}
  remove() {
    if (this.parentNode) {
      this.parentNode.children = this.parentNode.children.filter((c) => c !== this);
      this.parentNode = null;
    }
  }
  dispatchEvent(event) {
    event.target = this;
    (this._listeners[event.type] || []).slice().forEach((fn) => fn(event));
    return true;
  }
  click() {
    this.dispatch('click');
  }
}

/* Parse real input/select defaults (and select options) from markdown. */
function parseDefaults(slug) {
  const md = fs.readFileSync(path.join(CONTENT_DIR, `${slug}.md`), 'utf8');
  const fields = [];
  const re = /<(input|select|textarea)\b[^>]*\bid="([^"]+)"[^>]*>/g;
  let m;
  while ((m = re.exec(md)) !== null) {
    const [tag, kind, id] = m;
    const typeMatch = tag.match(/\btype="([^"]*)"/);
    const valueMatch = tag.match(/\bvalue="([^"]*)"/);
    const minMatch = tag.match(/\bmin="([^"]*)"/);
    const maxMatch = tag.match(/\bmax="([^"]*)"/);
    const field = {
      id,
      kind,
      type: typeMatch ? typeMatch[1] : kind === 'select' ? 'select-one' : 'text',
      value: valueMatch ? valueMatch[1] : '',
      min: minMatch ? minMatch[1] : '',
      max: maxMatch ? maxMatch[1] : '',
      options: []
    };
    if (kind === 'select') {
      const end = md.indexOf('</select>', re.lastIndex);
      const seg = md.slice(re.lastIndex, end === -1 ? undefined : end);
      const optRe = /<option value="([^"]*)"([^>]*)>/g;
      let o;
      while ((o = optRe.exec(seg)) !== null) {
        field.options.push({ value: o[1] });
        if (/\bselected\b/.test(o[2])) field.value = o[1];
      }
      if (!field.value && field.options.length) field.value = field.options[0].value;
    }
    if (kind === 'textarea') {
      const end = md.indexOf('</textarea>', re.lastIndex);
      field.value = md.slice(re.lastIndex, end === -1 ? undefined : end).trim();
    }
    fields.push(field);
  }
  return fields;
}

function createEnvironment(slug) {
  const elements = new Map();
  const app = new El('section', 'calculatorApp');
  app.className = 'calc-app-card';
  elements.set('calculatorApp', app);

  const panel = new El('div');
  panel.className = 'result-panel';
  app.appendChild(panel);

  const actions = new El('div');
  actions.className = 'calc-actions';
  app.appendChild(actions);

  // Pre-create every id present in the markup (results, labels, buttons)
  // so getElementById can faithfully return null for unknown ids — some
  // calculators pass numeric strings through helpers that probe
  // getElementById, and auto-vivifying would corrupt those values.
  const md = fs.readFileSync(path.join(CONTENT_DIR, `${slug}.md`), 'utf8');
  const idRe = /\bid="([^"]+)"/g;
  let idMatch;
  while ((idMatch = idRe.exec(md)) !== null) {
    if (!elements.has(idMatch[1])) {
      const el = new El('div', idMatch[1]);
      elements.set(idMatch[1], el);
      app.appendChild(el);
    }
  }

  const fields = parseDefaults(slug);
  fields.forEach((f) => {
    const el = new El(f.kind, f.id);
    el.type = f.type;
    el.value = f.value;
    el.min = f.min;
    el.max = f.max;
    el.options = f.options;
    elements.set(f.id, el);
    app.appendChild(el);
  });

  const docListeners = {};
  const document = {
    readyState: 'complete',
    body: new El('body'),
    documentElement: new El('html'),
    getElementById(id) {
      return elements.has(id) ? elements.get(id) : null;
    },
    createElement(tag) {
      return new El(tag);
    },
    querySelector(selector) {
      return this.querySelectorAll(selector)[0] || null;
    },
    querySelectorAll(selector) {
      if (selector.includes('#calculatorApp')) {
        const rest = selector.replace('#calculatorApp', '').trim();
        return rest ? app.querySelectorAll(rest) : [app];
      }
      return app.querySelectorAll(selector);
    },
    addEventListener(type, fn) {
      (docListeners[type] = docListeners[type] || []).push(fn);
    },
    removeEventListener() {},
    execCommand() {
      return true;
    }
  };
  document.body.appendChild(app);

  const storage = new Map();
  const sandbox = {
    console,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    URLSearchParams,
    URL,
    document,
    localStorage: {
      getItem: (k) => (storage.has(k) ? storage.get(k) : null),
      setItem: (k, v) => storage.set(k, String(v)),
      removeItem: (k) => storage.delete(k)
    },
    navigator: {
      clipboard: { writeText: async () => {} },
      userAgent: 'node-test'
    },
    location: {
      origin: 'https://sitpanda.com',
      pathname: `/test/${slug}/`,
      search: '',
      href: `https://sitpanda.com/test/${slug}/`
    },
    history: {
      replaceState(_state, _title, url) {
        sandbox.location.href = String(url);
      },
      pushState() {}
    },
    alert() {},
    fetch: async (url) => {
      const name = String(url).split('/').pop();
      const file = path.join(DATA_DIR, name);
      if (!fs.existsSync(file)) return { ok: false, status: 404, json: async () => ({}) };
      const data = JSON.parse(fs.readFileSync(file, 'utf8'));
      return { ok: true, status: 200, json: async () => data };
    },
    Event: class Event {
      constructor(type) {
        this.type = type;
      }
    },
    CustomEvent: class CustomEvent {
      constructor(type, opts) {
        this.type = type;
        this.detail = opts && opts.detail;
      }
    }
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);

  const load = (file) =>
    vm.runInContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: file });

  return {
    sandbox,
    elements,
    app,
    document,
    load,
    fireDomContentLoaded() {
      (docListeners.DOMContentLoaded || []).slice().forEach((fn) => fn({ type: 'DOMContentLoaded' }));
    },
    setValues(values) {
      Object.entries(values).forEach(([id, value]) => {
        document.getElementById(id).value = value;
      });
    },
    /* Set values then fire input+change on the first field (like a user edit). */
    drive(values) {
      this.setValues(values);
      const firstId = Object.keys(values)[0];
      const el = document.getElementById(firstId);
      el.dispatch('input');
      el.dispatch('change');
    },
    text(id) {
      const el = elements.get(id);
      return el ? String(el.textContent) : '(missing element)';
    },
    errorText() {
      const box = app.querySelector('.calc-error');
      return box && box.style.display !== 'none' ? String(box.textContent) : '';
    }
  };
}

async function settle() {
  // Let async calculator init (dataset fetch) and promise chains finish.
  for (let i = 0; i < 5; i++) await new Promise((r) => setImmediate(r));
  await new Promise((r) => setTimeout(r, 5));
}

async function runCalculator(slug, setup, search) {
  const env = createEnvironment(slug);
  if (search) env.sandbox.location.search = search;
  if (setup) env.setValues(setup);
  env.load(path.join(ROOT, 'public/assets/js/utils.js'));
  env.load(path.join(ROOT, 'public/assets/js/calculator-core.js'));
  env.load(path.join(CALC_JS_DIR, `${slug}.js`));
  env.fireDomContentLoaded();
  await settle();
  return env;
}

/* ------------------------------------------------------------------ */
/* Known-answer cases. Expected values derived independently (hand     */
/* math shown in comments), not copied from calculator output.         */
/* ------------------------------------------------------------------ */

const CASES = [
  {
    slug: 'salary-tax-pakistan',
    // 150,000/mo = 1,800,000/yr; slab 1.2M–2.2M: 6,000 + 11%×600,000 = 72,000/yr = 6,000/mo; net 144,000.
    defaults: { resMonthlyTax: 'PKR 6,000', resMonthlyNet: 'PKR 144,000', resAnnualTax: 'PKR 72,000' },
    // 300,000/mo = 3,600,000/yr; slab 3.2M–4.1M: 316,000 + 25%×400,000 = 416,000/yr = 34,667/mo; net 265,333.
    changed: {
      set: { salaryInput: '300000' },
      expect: { resMonthlyTax: 'PKR 34,667', resMonthlyNet: 'PKR 265,333' }
    },
    invalid: { set: { salaryInput: '-1' }, primary: 'resMonthlyNet' }
  },
  {
    slug: 'emi-calculator',
    // 500,000 at 16%/yr, 36 mo: r=0.013333; EMI = P·r(1+r)^n/((1+r)^n−1) = 17,579.47 → 17,579.
    defaults: { resEmiMonthly: 'PKR 17,579' },
    // 0% interest: 500,000 / 36 = 13,888.89 → 13,889.
    changed: { set: { emiRate: '0' }, expect: { resEmiMonthly: 'PKR 13,889' } },
    invalid: { set: { emiTenure: '0' }, primary: 'resEmiMonthly' }
  },
  {
    slug: 'bmi-calculator',
    // 72 / 1.73² = 72 / 2.9929 = 24.06 → 24.1, Normal Weight.
    defaults: { resBmiValue: '24.1', resBmiCategory: 'Normal Weight' },
    // 90 / 1.80² = 27.78 → 27.8, Overweight.
    changed: {
      set: { bmiWeightKg: '90', bmiHeightCm: '180' },
      expect: { resBmiValue: '27.8', resBmiCategory: 'Overweight' }
    },
    invalid: { set: { bmiHeightCm: '0' }, primary: 'resBmiValue' }
  },
  {
    slug: 'zakat-calculator',
    // Silver nisab 612.36g × PKR 409 = 250,455.24 → 250,455; no assets entered yet → due blank.
    defaults: { resZakatNisab: 'PKR 250,455', resZakatDue: '—' },
    // Cash 450,000 above nisab: 2.5% × 450,000 = 11,250.00.
    changed: {
      set: { zakatCash: '450000' },
      expect: { resZakatDue: 'PKR 11,250.00', resZakatNet: 'PKR 450,000' }
    },
    invalid: { set: { zakatCash: '-1000' }, primary: 'resZakatDue' }
  },
  {
    slug: 'marla-kanal-converter',
    // 5 Marla × 272.25 = 1,361.25 sq ft; 0.25 Kanal.
    defaults: { resSqFt: '1,361.25 sq ft', resKanal: '0.2500' },
    // 10 Marla × 272.25 = 2,722.50 sq ft.
    changed: { set: { areaValue: '10' }, expect: { resSqFt: '2,722.50 sq ft' } },
    invalid: { set: { areaValue: '-5' }, primary: 'resSqFt' }
  },
  {
    slug: 'tola-gold-converter',
    // 1 Tola = 11.6638 g = 12 Masha = 96 Ratti.
    defaults: { resGoldGrams: '11.6638 g', resGoldMasha: '12.00', resGoldRatti: '96.00' },
    // 23.3276 g = 2 Tola; at PKR 388,236/Tola → PKR 776,472.
    changed: {
      set: { goldUnit: 'gram', goldWeight: '23.3276', goldRatePerTola: '388236' },
      expect: { resGoldTola: '2.0000', resGoldValue: 'PKR 776,472' }
    },
    invalid: { set: { goldWeight: '-1' }, primary: 'resGoldGrams' }
  },
  {
    slug: 'percentage-calculator',
    // 15% of 2,500 = 375.
    defaults: { resPctMain: '375.00' },
    // Change 100 → 150 = +50%.
    changed: {
      set: { pctMode: 'change', pctValA: '100', pctValB: '150' },
      expect: { resPctMain: '+50.00%' }
    },
    invalid: { set: { pctMode: 'change', pctValA: '0', pctValB: '150' }, primary: 'resPctMain' }
  },
  {
    slug: 'compound-interest-calculator',
    // Default 100,000 + 10,000/mo at 12% monthly-compounded 10y:
    // 100,000×1.01^120 + 10,000×((1.01^120−1)/0.01) = 330,039 + 2,300,387 = 2,630,426.
    defaults: { resCiFutureValue: 'PKR 2,630,426' },
    // 100,000 at 10% annual compounding, no contributions, 10y: 100,000×1.1^10 = 259,374.
    changed: {
      set: { ciMonthlyAdd: '0', ciRate: '10', ciCompoundFreq: '1' },
      expect: { resCiFutureValue: 'PKR 259,374' }
    },
    invalid: { set: { ciYears: '0' }, primary: 'resCiFutureValue' }
  },
  {
    slug: 'age-calculator',
    // DOB 1995-12-15, target pinned to 2026-12-20: 31y 0m 5d; total days 11,328.
    setup: { ageTargetDate: '2026-12-20' },
    defaults: { resAgePrimary: '31 Years, 0 Months, 5 Days', resAgeDays: '11,328 Days' },
    // DOB 2000-01-01 → 2026-12-20: 26y 11m 19d; total days 9,850.
    changed: {
      set: { ageDob: '2000-01-01' },
      expect: { resAgePrimary: '26 Years, 11 Months, 19 Days', resAgeDays: '9,850 Days' }
    },
    invalid: { set: { ageDob: '2999-01-01' }, primary: 'resAgePrimary' }
  },
  {
    slug: 'calorie-calculator',
    // Mifflin-St Jeor male 30y 75kg 173cm: BMR = 750 + 1,081.25 − 150 + 5 = 1,686;
    // TDEE ×1.375 = 2,319.
    defaults: { resCalBmr: '1,686 kcal/day', resCalMaintain: '2,319 kcal/day' },
    // Female 25y 60kg 165cm: BMR = 600 + 1,031.25 − 125 − 161 = 1,345; TDEE ×1.2 = 1,614.
    changed: {
      set: { calGender: 'female', calAge: '25', calWeight: '60', calHeight: '165', calActivity: '1.2' },
      expect: { resCalBmr: '1,345 kcal/day', resCalMaintain: '1,614 kcal/day' }
    },
    invalid: { set: { calAge: '0' }, primary: 'resCalMaintain' }
  },
  {
    slug: 'electricity-bill-pakistan',
    // 350 units unprotected: energy 350×36.46=12,761; fixed 2kW×400=800; FPA 350×1.19=416.50;
    // duty 1.5%×13,177.50=197.66; GST 18%×14,175.16=2,551.53; PTV 35 → total 16,761.69 → 16,762.
    defaults: { resElecTotal: 'PKR 16,762', resElecEnergy: 'PKR 12,761' },
    // Protected 150 units, 1 kW, FPA 0: energy 100×10.54+50×13.01=1,704.50; fixed 300;
    // duty 25.57; GST 365.41; PTV 35 → 2,430.48 → 2,430.
    changed: {
      set: { elecConsumerCategory: 'protected', elecUnits: '150', elecSanctionedLoad: '1', elecFpaRate: '0' },
      expect: { resElecTotal: 'PKR 2,430' }
    },
    invalid: { set: { elecUnits: '-10' }, primary: 'resElecTotal' }
  },
  {
    slug: 'inflation-calculator',
    // 100,000 at 9.5% for 10y: 100,000×1.095^10 = 247,823.
    defaults: { resInfFutureCost: 'PKR 247,823' },
    // 50,000 at 5% for 5y: 50,000×1.05^5 = 63,814.
    changed: {
      set: { infAmount: '50000', infRate: '5', infYears: '5' },
      expect: { resInfFutureCost: 'PKR 63,814' }
    },
    invalid: { set: { infYears: '0' }, primary: 'resInfFutureCost' }
  },
  {
    slug: 'loan-calculator',
    // 1,000,000 at 14%, 60 mo: payment = 23,268.25 → 23,268.
    defaults: { resLoanMonthly: 'PKR 23,268' },
    // +5,000/mo extra: pays 28,268/mo, debt-free in 46 months,
    // interest saved = 396,095 − 297,141 = 98,954.
    changed: {
      set: { loanExtraPayment: '5000' },
      expect: { resLoanMonthly: 'PKR 28,268', resLoanSaved: 'PKR 98,954' }
    },
    invalid: { set: { loanAmount: '0' }, primary: 'resLoanMonthly' }
  },
  {
    slug: 'mortgage-calculator',
    // 15,000,000 − 20% down = 12,000,000 loan at 14.5%, 180 mo: P&I = 163,860.10 → 163,860.
    defaults: { resMortTotalMonthly: 'PKR 163,860', resMortLoanAmt: 'PKR 12,000,000' },
    // 10,000,000 − 50% = 5,000,000 at 0%, 120 mo = 41,666.67 + escrow 120,000/12=10,000 → 51,667.
    changed: {
      set: { homePrice: '10000000', downPaymentPercent: '50', mortRate: '0', mortTermYears: '10', annualTaxIns: '120000' },
      expect: { resMortTotalMonthly: 'PKR 51,667' }
    },
    invalid: { set: { homePrice: '0' }, primary: 'resMortTotalMonthly' }
  },
  {
    slug: 'salary-calculator',
    // 100,000/mo = 1,200,000/yr; hourly = 1,200,000/(40×52) = 576.92.
    defaults: { resSalYearly: 'PKR 1,200,000', resSalHourly: 'PKR 576.92' },
    // 500/hr × 40h × 52 = 1,040,000/yr.
    changed: {
      set: { salFrequency: 'hourly', salAmount: '500' },
      expect: { resSalYearly: 'PKR 1,040,000' }
    },
    invalid: { set: { salHoursPerWeek: '0' }, primary: 'resSalYearly' }
  },
  {
    slug: 'solar-savings-pakistan',
    // 900 kWh/mo, 4.5 sun hrs ×0.80: size = 30/3.6 = 8.33 kW;
    // savings 900×$0.16 = $144/mo; payback 8.33×1,800/(144×12) = 8.7 yrs.
    defaults: { resSolSize: '8.33 kW', resSolMonthlySave: 'USD 144', resSolPayback: '8.7 Years' },
    // PKR: 600 kWh, 5 sun hrs ×0.80: size = 20/4 = 5.00 kW;
    // savings 600×55 = 33,000/mo; payback 5×135,000/(33,000×12) = 1.7 yrs.
    changed: {
      set: { solCurrency: 'PKR', solMonthlyUnits: '600', solTariff: '55', solSunHours: '5', solCostPerKw: '135000' },
      expect: { resSolSize: '5.00 kW', resSolMonthlySave: 'PKR 33,000', resSolPayback: '1.7 Years' }
    },
    invalid: { set: { solSunHours: '0' }, primary: 'resSolSize' }
  }  ,
  {
    slug: 'petrol-cost-pakistan',
    // 100 km / 14 km/L = 7.142857 L x PKR 301 = PKR 2,150; per km 21.50; x22 trips = 47,300.
    defaults: { resPetrolCost: 'PKR 2,150', resPetrolLitres: '7.14 L', resPetrolPerKm: 'PKR 21.50', resPetrolMonthly: 'PKR 47,300' },
    // 50 km / 50 km/L = 1 L x 301 = 301; x30 trips = 9,030.
    changed: { set: { petrolDistance: '50', petrolMileage: '50', petrolTrips: '30' }, expect: { resPetrolCost: 'PKR 301', resPetrolMonthly: 'PKR 9,030' } },
    invalid: { set: { petrolMileage: '0' }, primary: 'resPetrolCost' }
  },
  {
    slug: 'savings-goal-calculator',
    // (1,000,000 - 200,000) / 24 = 33,333.33 -> 33,333; contributions 800,000; no return.
    defaults: { resSaveMonthly: 'PKR 33,333', resSaveContrib: 'PKR 800,000', resSaveInterest: 'PKR 0' },
    // 12%/yr = 1%/mo: saved grows 200,000x1.01^24=253,947; gap 746,053;
    // monthly = 746,053x0.01/(1.01^24-1) = 27,658.78 -> 27,659.
    changed: { set: { saveReturn: '12' }, expect: { resSaveMonthly: 'PKR 27,659' } },
    invalid: { set: { saveMonths: '0' }, primary: 'resSaveMonthly' }
  },
  {
    slug: 'profit-margin-calculator',
    // 1,000-800=200; margin 200/1,000=20%; markup 200/800=25%.
    defaults: { resPmProfit: 'PKR 200', resPmMargin: '20.00%', resPmMarkup: '25.00%', resPmStatus: 'Profit' },
    // Loss: 800-1,000=-200; margin -200/800=-25%; markup -200/1,000=-20%.
    changed: { set: { pmCost: '1000', pmSelling: '800' }, expect: { resPmProfit: '-PKR 200', resPmMargin: '-25.00%', resPmMarkup: '-20.00%', resPmStatus: 'Loss' } },
    invalid: { set: { pmCost: '0' }, primary: 'resPmProfit' }
  },
  {
    slug: 'discount-calculator',
    // 20% of 5,000 = 1,000 saved; sale 4,000.
    defaults: { resDiscSale: 'PKR 4,000', resDiscSave: 'PKR 1,000' },
    // 15% of 2,500 = 375 saved; sale 2,125.
    changed: { set: { discPrice: '2500', discPercent: '15' }, expect: { resDiscSale: 'PKR 2,125', resDiscSave: 'PKR 375' } },
    invalid: { set: { discPercent: '101' }, primary: 'resDiscSale' }
  },
  {
    slug: 'simple-interest-calculator',
    // I = 100,000 x 10% x 3 = 30,000; total 130,000; monthly equiv 30,000/36=833.
    defaults: { resSiTotal: 'PKR 130,000', resSiInterest: 'PKR 30,000', resSiMonthly: 'PKR 833' },
    // 50,000 x 12.5% x 2 = 12,500; total 62,500.
    changed: { set: { siPrincipal: '50000', siRate: '12.5', siYears: '2' }, expect: { resSiTotal: 'PKR 62,500', resSiInterest: 'PKR 12,500' } },
    invalid: { set: { siYears: '0' }, primary: 'resSiTotal' }
  },
  {
    slug: 'bmr-calculator',
    // Mifflin-St Jeor man: 10x72 + 6.25x173 - 5x30 + 5 = 1,656.25 -> 1,656;
    // TDEE moderate x1.55 = 2,567.19 -> 2,567.
    defaults: { resBmrValue: '1,656 kcal/day', resBmrTdee: '2,567 kcal/day' },
    // Woman 25y 60kg 165cm: 600+1,031.25-125-161=1,345.25 -> 1,345; sedentary x1.2=1,614.3 -> 1,614.
    changed: { set: { bmrSex: 'female', bmrAge: '25', bmrWeight: '60', bmrHeight: '165', bmrActivity: '1.2' }, expect: { resBmrValue: '1,345 kcal/day', resBmrTdee: '1,614 kcal/day' } },
    invalid: { set: { bmrWeight: '0' }, primary: 'resBmrValue' }
  },
  {
    slug: 'date-difference-calculator',
    // 2026-01-01 -> 2026-12-20: Dec 20 is day 354 of non-leap 2026, diff 353 = 50w 3d.
    defaults: { resDdDays: '353 days', resDdWeeks: '50 weeks, 3 days' },
    // 2025-12-20 -> 2026-12-20 = 365 days (2026 non-leap span).
    changed: { set: { ddStart: '2025-12-20' }, expect: { resDdDays: '365 days' } },
    invalid: { set: { ddStart: '2026-12-20', ddEnd: '2026-01-01' }, primary: 'resDdDays' }
  },
  {
    slug: 'average-calculator',
    // 10,20,30,40,50: sum 150, mean 30, median 30, no mode, range 40.
    defaults: { resAvgMean: '30.00', resAvgMedian: '30.00', resAvgMode: 'No mode', resAvgRange: '40.00', resAvgSum: '150.00', resAvgCount: '5' },
    // 5,5,10,15: sum 35, mean 8.75, median (5+10)/2=7.50, mode 5.
    changed: { set: { avgInput: '5, 5, 10, 15' }, expect: { resAvgMean: '8.75', resAvgMedian: '7.50', resAvgMode: '5.00' } },
    invalid: { set: { avgInput: '10, abc, 30' }, primary: 'resAvgMean' }
  },
  {
    slug: 'gst-vat-calculator',
    // Add 18% to 10,000: tax 1,800, total 11,800.
    defaults: { resGstPrimary: 'PKR 11,800', resGstTax: 'PKR 1,800', resGstNet: 'PKR 10,000' },
    // Extract from 11,800: 11,800/1.18 = 10,000 net, tax 1,800.
    changed: { set: { gstAmount: '11800', gstMode: 'extract' }, expect: { resGstPrimary: 'PKR 10,000', resGstTax: 'PKR 1,800' } },
    invalid: { set: { gstRate: '101' }, primary: 'resGstPrimary' }
  },
  {
    slug: 'auto-loan-calculator',
    // 4,000,000 car, 20% down = 800,000; loan 3,200,000 at 1.5%/mo x60:
    // EMI = 3,200,000*0.015/(1-1.015^-60) = 81,258.97 -> 81,259; interest 1,675,538.
    defaults: { resAutoMonthly: 'PKR 81,259', resAutoLoan: 'PKR 3,200,000', resAutoInterest: 'PKR 1,675,538', resAutoTotalCost: 'PKR 5,675,538' },
    // 2,000,000, 25% down, 0% x36: loan 1,500,000/36 = 41,666.67 -> 41,667, interest 0.
    changed: { set: { autoPrice: '2000000', autoDownPct: '25', autoRate: '0', autoTerm: '36' }, expect: { resAutoMonthly: 'PKR 41,667', resAutoInterest: 'PKR 0' } },
    invalid: { set: { autoDownPct: '95' }, primary: 'resAutoMonthly' }
  },
  {
    slug: 'body-fat-calculator',
    // Navy men: 495/(1.0324-0.19077*log10(85-38)+0.15456*log10(173))-450 = 17.28 -> 17.3%.
    defaults: { resBfPercent: '17.3%', resBfCategory: 'Average' },
    // Navy women 165cm neck32 waist75 hip95:
    // 495/(1.29579-0.35004*log10(138)+0.221*log10(165))-450 = 27.43 -> 27.4%.
    changed: { set: { bfSex: 'female', bfHeight: '165', bfNeck: '32', bfWaist: '75', bfHip: '95' }, expect: { resBfPercent: '27.4%', resBfCategory: 'Average' } },
    invalid: { set: { bfWaist: '30' }, primary: 'resBfPercent' }
  },
  {
    slug: 'ideal-weight-calculator',
    // 173cm: BMI range 18.5*1.73^2=55.37 to 24.9*1.73^2=74.52; Devine 50+2.3*(68.11-60)=68.65.
    defaults: { resIwRange: '55.4 – 74.5 kg', resIwDevine: '68.7 kg', resIwHamwi: '69.9 kg' },
    // Woman 165cm: range 50.37-67.79; Devine 45.5+2.3*4.96=56.91.
    changed: { set: { iwSex: 'female', iwHeight: '165' }, expect: { resIwRange: '50.4 – 67.8 kg', resIwDevine: '56.9 kg' } },
    invalid: { set: { iwHeight: '0' }, primary: 'resIwRange' }
  },
  {
    slug: 'unit-converter',
    // 100 km / 1.609344 = 62.1371 mile; 1 mile = 1.609344 km exactly.
    defaults: { resUnitPrimary: '62.1371 mile', resUnitReverse: '1 mile = 1.609344 km' },
    // 72 kg / 0.45359237 = 158.7328 pound.
    changed: { set: { unitCategory: 'weight', unitValue: '72', unitFrom: 'kg', unitTo: 'pound' }, expect: { resUnitPrimary: '158.7328 pound' } },
    invalid: { set: { unitValue: '-5' }, primary: 'resUnitPrimary' }
  },
  {
    slug: 'fraction-calculator',
    // 3/4 + 5/6 = 9/12+10/12 = 19/12 = 1 7/12 = 1.5833.
    defaults: { resFracPrimary: '19/12', resFracMixed: '1 7/12', resFracDecimal: '1.5833' },
    // 2/3 x 9/4 = 18/12 = 3/2 = 1 1/2 = 1.5000.
    changed: { set: { fracA1: '2', fracB1: '3', fracOp: 'mul', fracA2: '9', fracB2: '4' }, expect: { resFracPrimary: '3/2', resFracMixed: '1 1/2', resFracDecimal: '1.5000' } },
    invalid: { set: { fracB1: '0' }, primary: 'resFracPrimary' }
  },
  {
    slug: 'working-days-calculator',
    // Dec 2026: 31 days, weekends 5-6/12-13/19-20/26-27 = 8, working 23; 23/5=4.6 weeks.
    defaults: { resWdWorking: '23 days', resWdTotal: '31 days', resWdWeekends: '8 days', resWdWeeks: '4.6 weeks' },
    // Sun 2026-12-20 to Sun 2026-12-27 inclusive: 8 total, 3 weekend, 5 working.
    changed: { set: { wdStart: '2026-12-20', wdEnd: '2026-12-27' }, expect: { resWdWorking: '5 days', resWdTotal: '8 days' } },
    invalid: { set: { wdStart: '2026-12-31', wdEnd: '2026-12-01' }, primary: 'resWdWorking' }
  },
  {
    slug: 'macro-calculator',
    // 2,500 kcal 30/40/30: protein 750/4=187.5->188g, carbs 1000/4=250g, fat 750/9=83.3->83g.
    defaults: { resMacroProtein: '188 g', resMacroCarbs: '250 g', resMacroFat: '83 g' },
    // 2,000 kcal high-protein 40/30/30: protein 800/4=200g, carbs 600/4=150g, fat 600/9=66.7->67g.
    changed: { set: { macroCalories: '2000', macroGoal: 'high-protein' }, expect: { resMacroProtein: '200 g', resMacroCarbs: '150 g', resMacroFat: '67 g' } },
    invalid: { set: { macroCalories: '100' }, primary: 'resMacroProtein' }
  }

];

/* ------------------------------------------------------------------ */
/* Runner                                                              */
/* ------------------------------------------------------------------ */

async function main() {
  // Guard: every published calculator file must have a case, and vice versa.
  const published = fs
    .readdirSync(CALC_JS_DIR)
    .filter((f) => f.endsWith('.js'))
    .map((f) => f.replace(/\.js$/, ''))
    .sort();
  const covered = CASES.map((c) => c.slug).sort();
  const missing = published.filter((s) => !covered.includes(s));
  const extra = covered.filter((s) => !published.includes(s));

  let passed = 0;
  let failed = 0;
  const failures = [];

  function check(slug, label, actual, expected) {
    if (actual === expected) {
      passed++;
      console.log(`  ✓ ${slug} ${label}: ${actual}`);
    } else {
      failed++;
      failures.push(`${slug} ${label}: expected "${expected}", got "${actual}"`);
      console.log(`  ✗ ${slug} ${label}: expected "${expected}", got "${actual}"`);
    }
  }

  if (missing.length || extra.length) {
    failed++;
    failures.push(`coverage: missing cases for [${missing}], cases without calculator [${extra}]`);
    console.log(`✗ coverage: missing [${missing}] extra [${extra}]`);
  } else {
    console.log(`Coverage: all ${published.length} published calculators have known-answer cases.`);
  }

  for (const testCase of CASES) {
    const { slug } = testCase;
    console.log(`\n${slug}`);

    // 1) Defaults
    let env = await runCalculator(slug, testCase.setup);
    Object.entries(testCase.defaults).forEach(([id, expected]) =>
      check(slug, `default ${id}`, env.text(id), expected)
    );
    check(slug, 'default has no error', env.errorText(), '');

    // 2) Changed input (fresh page, then user edit)
    env = await runCalculator(slug, testCase.setup);
    env.drive(testCase.changed.set);
    await settle();
    Object.entries(testCase.changed.expect).forEach(([id, expected]) =>
      check(slug, `changed ${id}`, env.text(id), expected)
    );
    check(slug, 'changed has no error', env.errorText(), '');

    // 3) Invalid input -> error + blanked primary result
    env = await runCalculator(slug, testCase.setup);
    env.drive(testCase.invalid.set);
    await settle();
    const err = env.errorText();
    if (err) {
      passed++;
      console.log(`  ✓ ${slug} invalid shows error: "${err}"`);
    } else {
      failed++;
      failures.push(`${slug} invalid: no error shown`);
      console.log(`  ✗ ${slug} invalid: no error shown`);
    }
    check(slug, `invalid blanks ${testCase.invalid.primary}`, env.text(testCase.invalid.primary), '—');
  }

  // Shareable URLs: shared-link params are applied on load and recalculate;
  // unknown params and invalid select values are ignored.
  console.log('\nshareable-urls');
  {
    // EMI 1,000,000 at 12% for 12 months = 88,848.79 -> 88,849 (hand-computed).
    const env = await runCalculator(
      'emi-calculator',
      null,
      '?emiPrincipal=1000000&emiRate=12&emiTenure=12&emiCurrency=HACKED&bogus=1'
    );
    check('share', 'param emiPrincipal applied', env.document.getElementById('emiPrincipal').value, '1000000');
    check('share', 'invalid select value ignored', env.document.getElementById('emiCurrency').value, 'PKR');
    check('share', 'recalculated resEmiMonthly', env.text('resEmiMonthly'), 'PKR 88,849');
    const shareBtn = env.app.querySelector('.btn-share');
    check('share', 'share button injected', shareBtn ? shareBtn.textContent : '(none)', '🔗 Share');
  }

  console.log(`\n${passed} passed, ${failed} failed (${CASES.length} calculators × defaults/changed/invalid).`);
  if (failed > 0) {
    console.log('\nFAILURES:');
    failures.forEach((f) => console.log(`  - ${f}`));
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('Test harness crashed:', err);
  process.exit(1);
});
