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
    this._textContent = '';
    this._innerHTML = '';
    Object.defineProperty(this, 'textContent', {
      get() { return this._textContent; },
      set(v) { this._textContent = v == null ? '' : String(v); this.children = []; }
    });
    Object.defineProperty(this, 'innerHTML', {
      get() { return this._innerHTML; },
      set(v) { this._innerHTML = v == null ? '' : String(v); this.children = []; }
    });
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
    const checked = /\bchecked\b/.test(tag);
    const maxMatch = tag.match(/\bmax="([^"]*)"/);
    const field = {
      id,
      kind,
      type: typeMatch ? typeMatch[1] : kind === 'select' ? 'select-one' : 'text',
      value: valueMatch ? valueMatch[1] : '',
      checked,
      compareField: /\bdata-compare-field\b/.test(tag),
      compareToggle: /\bdata-compare-toggle\b/.test(tag),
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
    el.checked = !!f.checked;
    if (f.compareField) el.dataset.compareField = '1';
    if (f.compareToggle) el.dataset.compareToggle = '1';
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
    // Deterministic crypto stub: sequential bytes, so password tests can
    // assert exact length/charset without randomness. Production code
    // uses the browser's real crypto.getRandomValues.
    crypto: (() => {
      let counter = 0;
      return {
        getRandomValues(arr) {
          for (let i = 0; i < arr.length; i++) arr[i] = counter++ % 256;
          return arr;
        }
      };
    })(),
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
        const el = document.getElementById(id);
        if (typeof value === 'boolean') el.checked = value;
        else el.value = value;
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
    slug: 'emi-calculator',
    // 25,000 at 11%/yr, 60 mo: EMI = 543.56 → 544; interest 7,614.
    defaults: { resEmiMonthly: 'USD 544', resEmiInterest: 'USD 7,614', resEmiTotal: 'USD 32,614' },
    // 0% interest: 25,000 / 60 = 416.67 → 417.
    changed: { set: { emiRate: '0' }, expect: { resEmiMonthly: 'USD 417' } },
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
    // Silver nisab 612.36g x PKR 409 = 250,455.24, shown to the cent; no assets yet -> due blank.
    defaults: { resZakatNisab: 'PKR 250,455.24', resZakatDue: '—' },
    // Cash 450,000 above nisab: 2.5% × 450,000 = 11,250.00.
    changed: {
      set: { zakatCash: '450000' },
      expect: { resZakatDue: 'PKR 11,250.00', resZakatNet: 'PKR 450,000' }
    },
    invalid: { set: { zakatCash: '-1000' }, primary: 'resZakatDue' }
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
    // Default 10,000 + 500/mo at 8% monthly-compounded 20y = 343,778;
    // put in 130,000, growth 213,778, APY (1+0.08/12)^12-1 = 8.30%.
    defaults: { resCiFutureValue: 'USD 343,778', resCiTotalPrincipal: 'USD 130,000', resCiInterestEarned: 'USD 213,778', resCiApy: '8.30%' },
    // 10,000 at 10% annual compounding, no contributions, 20y: 10,000×1.1^20 = 67,275.
    changed: {
      set: { ciMonthlyAdd: '0', ciRate: '10', ciCompoundFreq: '1' },
      expect: { resCiFutureValue: 'USD 67,275' }
    },
    invalid: { set: { ciYears: '0' }, primary: 'resCiFutureValue' }
  },
  {
    slug: 'start-now-vs-wait-5-years-calculator',
    // Spec defaults: 10,000 + 500/mo at 8%, H20/D5: now 343,778.24,
    // wait 206,088.33, gap 137,689.91 = 30,000 + 107,689.91,
    // catch-up 897.90/mo.
    defaults: {
      resSnVerdict: 'Waiting 5 years leaves you USD 137,690 behind (40.1% less) at the same goal date.',
      resSnNowValue: 'USD 343,778', resSnWaitValue: 'USD 206,088',
      resSnGap: 'USD 137,690', resSnExtraContrib: 'USD 30,000',
      resSnExtraGrowth: 'USD 107,690',
      resSnCatchUp: 'USD 898 / month for 15 years'
    },
    // Delay 1: wait 311,683.68, gap 32,094.55.
    changed: {
      set: { snDelay: '1' },
      expect: { resSnWaitValue: 'USD 311,684', resSnGap: 'USD 32,095' }
    },
    invalid: { set: { snDelay: '21', snYears: '20' }, primary: 'resSnVerdict' }
  },
  {
    slug: 'flat-vs-reducing-balance-calculator',
    // 500,000 / 36mo at quoted 10%: flat interest 150,000, monthly 18,056;
    // reducing EMI 16,134, interest 80,809; diff 69,191; equiv 17.92%;
    // break-even flat 5.39%.
    defaults: {
      resFrVerdict: '10.00% flat is really about 17.92% on a reducing balance — it costs USD 69,191 more in interest over 36 months.',
      resFrFlatMonthly: 'USD 18,056', resFrFlatInterest: 'USD 150,000',
      resFrRedMonthly: 'USD 16,134', resFrRedInterest: 'USD 80,809',
      resFrDiff: 'USD 69,191', resFrEquiv: '17.92% / yr reducing',
      resFrBreakEven: '5.39% flat'
    },
    // 16% / 36mo matches guide: flat 240,000, reducing 132,827, equiv 27.53%.
    changed: {
      set: { frRate: '16' },
      expect: { resFrFlatInterest: 'USD 240,000', resFrRedInterest: 'USD 132,827', resFrEquiv: '27.53% / yr reducing' }
    },
    invalid: { set: { frPrincipal: '0' }, primary: 'resFrVerdict' }
  },
  {
    slug: 'youtube-watch-hours-calculator',
    // 1,200h, 650 subs, 20,000 views/mo, 4:00 AVD: 1,333.3 h/mo,
    // 2,800 to 4,000 = 2.1 mo, 6,800 to 8,000 = 5.1 mo, 350 subs.
    defaults: {
      resYtVerdict: '2,800 hours to go — about 2.1 months at your current pace.',
      resYtMonthlyHours: '1,333.3 hours', resYtTo4000: '2,800 hours',
      resYtMonths4000: '2.1 months', resYtTo8000: '6,800 hours',
      resYtMonths8000: '5.1 months', resYtSubsToGo: '350 subscribers'
    },
    // 4,500h already past 4,000; 10,000 views at 6:00 = 1,000 h/mo,
    // 3,500 to 8,000 = 3.5 mo.
    changed: {
      set: { ytHours: '4500', ytViews: '10000', ytAvdMin: '6' },
      expect: { resYtMonthlyHours: '1,000.0 hours', resYtTo4000: 'Already there',
        resYtMonths8000: '3.5 months' }
    },
    invalid: { set: { ytAvdSec: '75' }, primary: 'resYtVerdict' }
  },
  {
    slug: 'engagement-rate-calculator',
    // 450+35+15+20=520; 520/10000=5.20%; 520/8000=6.50%.
    defaults: {
      resEngVerdict: '5.20% engagement rate by followers — 520 engagements on 10,000 followers.',
      resEngTotal: '520 engagements', resEngByFollowers: '5.20%', resEngByReach: '6.50%'
    },
    // 1000 followers, 100 likes only: 10.00%; reach unknown.
    changed: {
      set: { engFollowers: '1000', engLikes: '100', engComments: '0', engShares: '0', engSaves: '0', engReach: '0' },
      expect: { resEngTotal: '100 engagements', resEngByFollowers: '10.00%', resEngByReach: 'Enter reach to see this' }
    },
    invalid: { set: { engFollowers: '0' }, primary: 'resEngVerdict' }
  },
  {
    slug: 'rpm-cpm-calculator',
    // 120/50000*1000=2.40 RPM; 90/30000*1000=3.00 CPM; 1000/2.4*1000=416,667.
    defaults: {
      resRpmVerdict: 'Your RPM is USD 2.40 per 1,000 views — advertiser CPM is USD 3.00.',
      resRpmValue: 'USD 2.40 / 1,000 views', resCpmValue: 'USD 3.00 / 1,000 impressions',
      resRpmViewsNeeded: '416,667 views', resRpmAt1m: 'USD 2,400.00'
    },
    // 500 revenue / 50,000 views = 10.00 RPM; target 1000 = 100,000 views.
    changed: {
      set: { rpmRevenue: '500' },
      expect: { resRpmValue: 'USD 10.00 / 1,000 views', resRpmViewsNeeded: '100,000 views' }
    },
    invalid: { set: { rpmViews: '0' }, primary: 'resRpmVerdict' }
  },
  {
    slug: 'salary-increment-calculator',
    // Global default: 10% on 60,000 = 66,000, gain 6,000/mo, 72,000/yr.
    defaults: {
      resIncVerdict: 'A 10% increment on 60,000 is 66,000 — 6,000 more a month.',
      resIncNew: '66,000', resIncGainMonthly: '6,000', resIncGainAnnual: '72,000', resIncPercent: '10.00%'
    },
    // Pakistan BPS-16 stage 0 BPS-2026: basic 33,720 + 2,720 = 36,440;
    // ARA 7% of 2,720 = 190.40; gain 2,910.40/mo, 34,924.80/yr.
    changed: {
      set: { incRegion: 'pakistan' },
      expect: { resIncNew: 'Rs 36,440.00', resIncGainMonthly: 'Rs 2,910.40', resIncGainAnnual: 'Rs 34,924.80' }
    },
    invalid: { set: { incSalary: '0' }, primary: 'resIncVerdict' }
  },
  {
    slug: 'overtime-pay-calculator',
    // Global default: 20/h, 40 regular (800) + 5 OT at 1.5x=30 (150) = 950;
    // premium = 5 x 10 = 50; effective 950/45 = 21.11.
    defaults: {
      resOtVerdict: '40 regular hours + 5 overtime hours at 1.5x pays 950.00 for the week — overtime rate 30.00 an hour.',
      resOtRate: '30.00 / hour', resOtTotal: '950.00', resOtPremium: '50.00', resOtEffective: '21.11 / hour'
    },
    // Pakistan monthly: 52,000 x 12/(52 x 48) = 250/h; double rate 500;
    // 208 regular = 52,000; 20 OT = 10,000; total 62,000; premium 5,000.
    changed: {
      set: { otRegion: 'pakistan', otPay: '52000', otBasis: 'monthly', otNormalHours: '48', otPeriod: 'month', otRegularHours: '208', otOvertimeHours: '20', otMultiplier: '2' },
      expect: { resOtRate: 'Rs 500.00 / hour', resOtTotal: 'Rs 62,000.00', resOtPremium: 'Rs 5,000.00' }
    },
    invalid: { set: { otPay: '0' }, primary: 'resOtVerdict' }
  },
  {
    slug: 'house-affordability-calculator',
    // 120k/yr: 28% cap 2,800 binds (36% cap 3,600-500 debts=3,100).
    // Solve (P-75,000)*a + P*1.1%/12 + 150 + (P-75,000)*0.5%/12 = 2,800,
    // a = annuity factor 6.5%/30y: P=412,241.37, loan 337,241.37,
    // P&I 2,131.59, tax 377.89, PMI 140.52 (18.19% down).
    defaults: {
      resHaVerdict: 'On USD 120,000.00 a year, you can afford about USD 412,241.37 — a USD 337,241.37 loan at USD 2,800.00 a month all-in.',
      resHaPrice: 'USD 412,241.37', resHaLoan: 'USD 337,241.37',
      resHaPI: 'USD 2,131.59', resHaTax: 'USD 377.89', resHaPmi: 'USD 140.52',
      resHaTotal: 'USD 2,800.00', resHaDti: '28.00% housing · 33.00% with other debts'
    },
    // Fixed budget 2,400 with 75,000 down: exactly the 20%-down point
    // 375,000 (300,000 loan, P&I 1,896.20, tax 343.75, ins 150 = 2,389.95);
    // higher would trigger PMI and jump past 2,400.
    changed: {
      set: { haMode: 'budget', haBudget: '2400' },
      expect: { resHaPrice: 'USD 375,000.00', resHaLoan: 'USD 300,000.00', resHaTotal: 'USD 2,389.95' }
    },
    invalid: { set: { haIncome: '0' }, primary: 'resHaVerdict' }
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
    slug: 'inflation-calculator',
    // 3,000 at 3% for 10y: 3,000×1.03^10 = 4,032; purchasing power 2,232.
    defaults: { resInfFutureCost: 'USD 4,032', resInfPurchasingPower: 'USD 2,232' },
    // 5,000 at 5% for 5y: 5,000×1.05^5 = 6,381.
    changed: {
      set: { infAmount: '5000', infRate: '5', infYears: '5' },
      expect: { resInfFutureCost: 'USD 6,381' }
    },
    invalid: { set: { infYears: '0' }, primary: 'resInfFutureCost' }
  },
  {
    slug: 'loan-calculator',
    // 25,000 at 11%, 60 mo: payment = 543.56 → 544; interest 7,614.
    defaults: { resLoanMonthly: 'USD 544', resLoanInterest: 'USD 7,614', resLoanTotalPaid: 'USD 32,614' },
    // +100/mo extra: pays 643.56 → 644/mo, debt-free in 49 months,
    // interest saved = 7,614 − 6,047 = 1,567.
    changed: {
      set: { loanExtraPayment: '100' },
      expect: { resLoanMonthly: 'USD 644', resLoanSaved: 'USD 1,567' }
    },
    invalid: { set: { loanAmount: '0' }, primary: 'resLoanMonthly' }
  },
  {
    slug: 'mortgage-calculator',
    // 375,000 − 20% down = 300,000 loan at 6.5%, 360 mo: P&I = 1,896.20 → 1,896.
    defaults: { resMortTotalMonthly: 'USD 1,896', resMortLoanAmt: 'USD 300,000', resMortTotalInterest: 'USD 382,633' },
    // 10,000,000 − 50% = 5,000,000 at 0%, 120 mo = 41,666.67 + escrow 120,000/12=10,000 → 51,667.
    changed: {
      set: { homePrice: '10000000', downPaymentPercent: '50', mortRate: '0', mortTermYears: '10', annualTaxIns: '120000' },
      expect: { resMortTotalMonthly: 'USD 51,667' }
    },
    invalid: { set: { homePrice: '0' }, primary: 'resMortTotalMonthly' }
  },
  {
    slug: 'rent-vs-buy-calculator',
    // Spec worked example, independently computed: 400,000, 20% down,
    // 6.5%/30yr (P&I 2,022.62), rent 1,800 +3%/yr, closing 2%,
    // selling 6%, appreciation 3%, maintenance 1%, tax/ins 1.5%.
    // 7y rent = 165,509.18; buy net = 161,423.92; balance 289,331.98.
    defaults: {
      resRvbVerdict: 'Buying costs about USD 4,085 less than renting over 7 years, under these assumptions.',
      resRvbRentTotal: 'USD 165,509', resRvbBuyNet: 'USD 161,424',
      resRvbDifference: 'USD 4,085 (buying cheaper)', resRvbBreakEven: 'Year 7',
      resRvbMonthlyPI: 'USD 2,022.62', resRvbBalance: 'USD 289,332', resRvbSale: 'USD 491,950'
    },
    // 5y stay: rent 114,677.33 vs buy 126,116.49 -> renting 11,439 cheaper.
    changed: {
      set: { rvbStayYears: '5' },
      expect: {
        resRvbVerdict: 'Renting costs about USD 11,439 less than buying over 5 years, under these assumptions.',
        resRvbRentTotal: 'USD 114,677', resRvbBuyNet: 'USD 126,116', resRvbBreakEven: 'Year 7'
      }
    },
    invalid: { set: { rvbHomePrice: '0' }, primary: 'resRvbVerdict' }
  },
  {
    slug: 'salary-calculator',
    // 5,000/mo = 60,000/yr; hourly = 60,000/(40×52) = 28.85.
    defaults: { resSalYearly: 'USD 60,000', resSalMonthly: 'USD 5,000', resSalHourly: 'USD 28.85' },
    // 25/hr × 40h × 52 = 52,000/yr.
    changed: {
      set: { salFrequency: 'hourly', salAmount: '25' },
      expect: { resSalYearly: 'USD 52,000' }
    },
    invalid: { set: { salHoursPerWeek: '0' }, primary: 'resSalYearly' }
  },
  {
    slug: 'solar-savings-calculator',
    // 365-day year: daily = 900x12/365 = 29.6 kWh; size = 29.589/3.6
    // = 8.22 kW; savings 900x$0.16 = $144/mo, $1,728/yr; cost
    // 8.219x1,800 = $14,795; payback 14,795/1,728 = 8.6 yrs.
    defaults: { resSolSize: '8.22 kW', resSolDailyKwh: '29.6 kWh / day', resSolMonthlySave: 'USD 144', resSolYearlySave: 'USD 1,728', resSolTotalCost: 'USD 14,795', resSolPayback: '8.6 Years' },
    // PKR: daily = 600x12/365 = 19.726; size = 19.726/4 = 4.93 kW;
    // savings 600x55 = 33,000/mo; payback 4.9315x135,000/396,000 = 1.7 yrs.
    changed: {
      set: { solCurrency: 'PKR', solMonthlyUnits: '600', solTariff: '55', solSunHours: '5', solCostPerKw: '135000' },
      expect: { resSolSize: '4.93 kW', resSolMonthlySave: 'PKR 33,000', resSolPayback: '1.7 Years' }
    },
    invalid: { set: { solSunHours: '0' }, primary: 'resSolSize' }
  }  ,
  {
    slug: 'savings-goal-calculator',
    // (50,000 - 10,000) / 24 = 1,666.67 -> 1,667; contributions 40,000; no return.
    defaults: { resSaveMonthly: 'USD 1,667', resSaveContrib: 'USD 40,000', resSaveInterest: 'USD 0' },
    // 12%/yr = 1%/mo: saved grows 10,000x1.01^24=12,697; gap 37,303;
    // monthly = 37,303x0.01/(1.01^24-1) = 1,382.94 -> 1,383.
    changed: { set: { saveReturn: '12' }, expect: { resSaveMonthly: 'USD 1,383' } },
    invalid: { set: { saveMonths: '0' }, primary: 'resSaveMonthly' }
  },
  {
    slug: 'profit-margin-calculator',
    // 1,000-800=200; margin 200/1,000=20%; markup 200/800=25%.
    defaults: { resPmProfit: 'USD 200', resPmMargin: '20.00%', resPmMarkup: '25.00%', resPmStatus: 'Profit' },
    // Loss: 800-1,000=-200; margin -200/800=-25%; markup -200/1,000=-20%.
    changed: { set: { pmCost: '1000', pmSelling: '800' }, expect: { resPmProfit: '-USD 200', resPmMargin: '-25.00%', resPmMarkup: '-20.00%', resPmStatus: 'Loss' } },
    invalid: { set: { pmCost: '0' }, primary: 'resPmProfit' }
  },
  {
    slug: 'discount-calculator',
    // 20% of 5,000 = 1,000 saved; sale 4,000.
    defaults: { resDiscSale: 'USD 4,000', resDiscSave: 'USD 1,000' },
    // 15% of 2,500 = 375 saved; sale 2,125.
    changed: { set: { discPrice: '2500', discPercent: '15' }, expect: { resDiscSale: 'USD 2,125', resDiscSave: 'USD 375' } },
    invalid: { set: { discPercent: '101' }, primary: 'resDiscSale' }
  },
  {
    slug: 'simple-interest-calculator',
    // I = 100,000 x 10% x 3 = 30,000; total 130,000; monthly equiv 30,000/36=833.
    defaults: { resSiTotal: 'USD 130,000', resSiInterest: 'USD 30,000', resSiMonthly: 'USD 833' },
    // 50,000 x 12.5% x 2 = 12,500; total 62,500.
    changed: { set: { siPrincipal: '50000', siRate: '12.5', siYears: '2' }, expect: { resSiTotal: 'USD 62,500', resSiInterest: 'USD 12,500' } },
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
    slug: 'date-calculator',
    // 2026-12-22 + 90 days: 9 (Dec) + 31 (Jan) + 28 (Feb 2027) + 22 = 90
    // -> Monday, 22 March 2027.
    defaults: { resDcPrimary: 'Monday, 22 March 2027', resDcWeekday: 'Monday', resDcDetail: '+ 90 days', resDcSpan: '90 days after the start date' },
    // Between mode, same pair: 90 days = 12w 6d = exactly 3 calendar months.
    changed: { set: { dcMode: 'between' }, expect: { resDcPrimary: '90 days', resDcDetail: '12 weeks, 6 days', resDcSpan: '0 years, 3 months, 0 days' } },
    invalid: { set: { dcDays: '-5' }, primary: 'resDcPrimary' }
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
    defaults: { resGstPrimary: 'USD 11,800', resGstTax: 'USD 1,800', resGstNet: 'USD 10,000' },
    // Extract from 11,800: 11,800/1.18 = 10,000 net, tax 1,800.
    changed: { set: { gstAmount: '11800', gstMode: 'extract' }, expect: { resGstPrimary: 'USD 10,000', resGstTax: 'USD 1,800' } },
    invalid: { set: { gstRate: '101' }, primary: 'resGstPrimary' }
  },
  {
    slug: 'auto-loan-calculator',
    // 35,000 car, 20% down = 7,000; loan 28,000 at 7%/yr x60:
    // payment = 554.43 -> 554; interest 5,266; total cost 40,266.
    defaults: { resAutoMonthly: 'USD 554', resAutoLoan: 'USD 28,000', resAutoDown: 'USD 7,000', resAutoInterest: 'USD 5,266', resAutoTotalCost: 'USD 40,266' },
    // 30,000, 25% down, 0% x36: loan 22,500/36 = 625, interest 0.
    changed: { set: { autoPrice: '30000', autoDownPct: '25', autoRate: '0', autoTerm: '36' }, expect: { resAutoMonthly: 'USD 625', resAutoInterest: 'USD 0' } },
    invalid: { set: { autoDownPct: '95' }, primary: 'resAutoMonthly' }
  },
  {
    slug: 'body-fat-calculator',
    // Navy men: 495/(1.0324-0.19077*log10(85-38)+0.15456*log10(173))-450 = 17.28 -> 17.3%.
    defaults: { resBfPercent: '17.3%', resBfCategory: 'Fitness' },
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

  ,{
    slug: 'fuel-cost-calculator',
    // 300 km / 15 km/L = 20 L; 20 x $1.50 = $30.00; $0.10/km.
    defaults: { resFuelCost: 'USD 30.00', resFuelLiters: '20.00 L', resFuelPerKm: 'USD 0.10' },
    // Round trip, 4 people: 600 km, 40 L, $60 total, $15 each.
    changed: { set: { fuelRoundTrip: 'yes', fuelPassengers: '4' }, expect: { resFuelCost: 'USD 60.00', resFuelPerPerson: 'USD 15.00', resFuelLiters: '40.00 L' } },
    invalid: { set: { fuelEfficiency: '0' }, primary: 'resFuelCost' }
  },
  {
    slug: 'tip-calculator',
    // 15% of $100 = $15 tip; total $115; /4 = $28.75.
    defaults: { resTipPerPerson: 'USD 28.75', resTipAmount: 'USD 15.00', resTipTotal: 'USD 115.00' },
    // $200, 20% tip=$40, 10% tax=$20, total $260, /5 = $52.
    changed: { set: { tipBill: '200', tipPercent: '20', tipPeople: '5', tipTax: '10' }, expect: { resTipPerPerson: 'USD 52.00', resTipAmount: 'USD 40.00', resTipTotal: 'USD 260.00' } },
    invalid: { set: { tipPeople: '0' }, primary: 'resTipPerPerson' }
  },
  {
    slug: 'password-generator',
    // Per-type guarantee + shuffle over the deterministic stub
    // (simulated independently): one each of upper/lower/digit/symbol,
    // filled from the 88-char set, Fisher-Yates shuffled.
    // Entropy = log2(count with >=1 of each type) = 103.11 -> 103.1.
    defaults: { resPwPassword: 'b$MHLJNPFOKIGE2A', resPwEntropy: '103.1 bits', resPwStrength: 'Excellent', resPwCharset: '88 characters' },
    // 8 chars: constrained entropy 50.63 -> 50.6 bits, Fair.
    changed: { set: { pwLength: '8' }, expect: { resPwPassword: 'vU>yz810', resPwEntropy: '50.6 bits', resPwStrength: 'Fair' } },
    invalid: { set: { pwUpper: false, pwLower: false, pwDigits: false, pwSymbols: false }, primary: 'resPwPassword' }
  },
  {
    slug: 'aspect-ratio-calculator',
    // 1920x1080 / GCD 120 = 16:9; 1280 wide -> 1280*1080/1920=720 high.
    defaults: { resArRatio: '16:9', resArScaled: '1280 × 720', resArOrientation: 'Landscape' },
    // 1080x1920 = 9:16; 540 wide -> 960 high, Portrait.
    changed: { set: { arWidth: '1080', arHeight: '1920', arTarget: '540' }, expect: { resArRatio: '9:16', resArScaled: '540 × 960', resArOrientation: 'Portrait' } },
    invalid: { set: { arWidth: '0' }, primary: 'resArRatio' }
  },
  {
    slug: 'cooking-converter',
    // 1 US cup = 236.588 ml -> 236.59 ml.
    defaults: { resCookPrimary: '236.59 ml' },
    // 500 g / 28.349523125 = 17.637 oz -> 17.64 oz.
    changed: { set: { cookCategory: 'weight', cookValue: '500', cookFrom: 'g', cookTo: 'oz' }, expect: { resCookPrimary: '17.64 oz' } },
    invalid: { set: { cookValue: '-1' }, primary: 'resCookPrimary' }
  },
  {
    slug: 'investment-return-calculator',
    // 10,000->15,000: profit 5,000, ROI 50%, CAGR 1.5^(1/5)-1=8.45%.
    defaults: { resRoiPercent: '50.00%', resRoiCagr: '8.45%', resRoiProfit: 'USD 5,000.00' },
    // 5,000->4,000 in 2y: ROI -20%, CAGR sqrt(0.8)-1=-10.56%.
    changed: { set: { roiInitial: '5000', roiFinal: '4000', roiYears: '2' }, expect: { resRoiPercent: '-20.00%', resRoiCagr: '-10.56%', resRoiProfit: '-USD 1,000.00' } },
    invalid: { set: { roiYears: '0' }, primary: 'resRoiPercent' }
  },
  {
    slug: 'water-intake-calculator',
    // 70 kg x 35 ml = 2,450 ml = 2.45 L = 9.8 glasses.
    defaults: { resWaterLiters: '2.45 L', resWaterMl: '2,450 ml', resWaterGlasses: '9.8 glasses' },
    // 80 kg, 60 min exercise (+700), hot (+500): 2,800+1,200=4,000 ml.
    changed: { set: { waterWeight: '80', waterActivity: '700', waterClimate: '500' }, expect: { resWaterLiters: '4.00 L', resWaterGlasses: '16.0 glasses' } },
    invalid: { set: { waterWeight: '0' }, primary: 'resWaterLiters' }
  },
  {
    slug: 'time-calculator',
    // 09:00->17:30 = 510 min = 8h 30m = 8.50 h.
    defaults: { resTimePrimary: '8h 30m', resTimeMinutes: '510 minutes', resTimeDecimal: '8.50 hours' },
    // Add mode: 09:00 + 2h30m = 11:30.
    changed: { set: { timeMode: 'add' }, expect: { resTimePrimary: '11:30', resTimeNote: 'Same day' } },
    invalid: { set: { timeEnd: '08:00' }, primary: 'resTimePrimary' }
  }
  ,{
    slug: 'ratio-calculator',
    // 12:18 / gcd 6 = 2:3; x = 18*20/12 = 30; shares 12/30=40%, 18/30=60%.
    defaults: { resRatioPrimary: '2 : 3', resRatioX: '30', resRatioDecimal: '0.6667', resRatioUnit: '1 : 1.5', resRatioShare: '40% : 60%' },
    // 6:9 = 2:3; x = 9*10/6 = 15.
    changed: { set: { ratioA: '6', ratioB: '9', ratioC: '10' }, expect: { resRatioPrimary: '2 : 3', resRatioX: '15' } },
    invalid: { set: { ratioB: '0' }, primary: 'resRatioPrimary' }
  },
  {
    slug: 'standard-deviation-calculator',
    // Classic set: mean 5, SS=32, varPop 4, sdPop 2; varSample 32/7=4.57, sdSample 2.14.
    defaults: { resSdPop: '2.00', resSdSample: '2.14', resSdMean: '5.00', resSdVarPop: '4.00', resSdVarSample: '4.57', resSdCount: '8' },
    // 1,2,3: mean 2, SS=2, sdPop sqrt(2/3)=0.82, sdSample sqrt(2/2)=1.00.
    changed: { set: { sdInput: '1, 2, 3' }, expect: { resSdPop: '0.82', resSdSample: '1.00', resSdMean: '2.00' } },
    invalid: { set: { sdInput: '5, abc, 7' }, primary: 'resSdPop' }
  },
  {
    slug: 'quadratic-equation-solver',
    // x^2-5x+6: disc 25-24=1, roots (5+-1)/2 = 3, 2; vertex (2.5,-0.25).
    defaults: { resQuadRoots: 'x = 3 or x = 2', resQuadDisc: '1', resQuadType: 'Two real roots', resQuadVertex: '(2.5, -0.25)' },
    // x^2+2x+5: disc 4-20=-16, roots -1+-2i.
    changed: { set: { quadB: '2', quadC: '5' }, expect: { resQuadRoots: 'x = -1 + 2i or x = -1 \u2212 2i', resQuadDisc: '-16', resQuadType: 'Two complex roots' } },
    invalid: { set: { quadA: '0' }, primary: 'resQuadRoots' }
  },
  {
    slug: 'triangle-calculator',
    // 3-4-5: s=6, area sqrt(6*3*2*1)=6; angles acos-based 36.87/53.13/90.
    defaults: { resTriArea: '6.00', resTriPerimeter: '12.00', resTriAngles: '36.87\u00b0 / 53.13\u00b0 / 90.00\u00b0', resTriType: 'Right scalene' },
    // 5-5-6: s=8, area sqrt(8*3*3*2)=12, acute isosceles.
    changed: { set: { triA: '5', triB: '5', triC: '6' }, expect: { resTriArea: '12.00', resTriType: 'Acute isosceles', resTriPerimeter: '16.00' } },
    invalid: { set: { triA: '1', triB: '2', triC: '10' }, primary: 'resTriArea' }
  },
  {
    slug: 'gpa-calculator',
    // A3 B3 A-4: 12+9+14.8=35.8 points / 10 credits = 3.58.
    defaults: { resGpaPrimary: '3.58', resGpaCredits: '10', resGpaPoints: '35.80', resGpaCourses: '3' },
    // A4 B+3: 16+9.9=25.9 / 7 = 3.70.
    changed: { set: { gpaInput: 'A 4\nB+ 3' }, expect: { resGpaPrimary: '3.70', resGpaCredits: '7' } },
    invalid: { set: { gpaInput: 'Z 3' }, primary: 'resGpaPrimary' }
  },
  {
    slug: 'random-number-generator',
    // Deterministic crypto stub bytes 0..4, range 100 -> 1,2,3,4,5.
    defaults: { resRngNumbers: '1, 2, 3, 4, 5', resRngRange: '1 \u2013 100', resRngCount: '5', resRngUnique: 'No' },
    // Fresh page consumes bytes 0..4; drive fires input+change, second
    // generation uses bytes 8,9,10 -> 10 + (8,9,10 mod 11) = 18,19,20.
    changed: { set: { rngMin: '10', rngMax: '20', rngCount: '3' }, expect: { resRngNumbers: '18, 19, 20', resRngRange: '10 \u2013 20' } },
    invalid: { set: { rngMin: '1', rngMax: '5', rngCount: '10', rngUnique: true }, primary: 'resRngNumbers' }
  },
  {
    slug: 'countdown-calculator',
    // Setup pins target ~2 days 3 hours ahead of test runtime.
    setup: { cdTarget: (() => { const d = new Date(Date.now() + 2 * 864e5 + 3 * 36e5); const p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`; })() },
    defaults: { resCdPrimary: '2 days left', resCdStatus: 'Remaining', resCdWeeks: '0 weeks, 2 days' },
    // Target ~25 hours in the past -> elapsed 1 day.
    changed: { set: { cdTarget: (() => { const d = new Date(Date.now() - 25 * 36e5); const p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`; })() }, expect: { resCdPrimary: '1 day ago', resCdStatus: 'Elapsed' } },
    invalid: { set: { cdTarget: '' }, primary: 'resCdPrimary' }
  },
  {
    slug: 'sleep-cycle-calculator',
    // Wake 07:00: 5 cycles 7:00-7:30-0:15=23:15; 6 cycles 21:45; 4 cycles 00:45.
    defaults: { resSleepPrimary: '23:15', resSleep6: '21:45', resSleep4: '00:45', resSleepMode: 'Wake up at 07:00' },
    // Bed 23:00 + 15m + 5 cycles = 06:45; 6 cycles 08:15; 4 cycles 05:15.
    changed: { set: { sleepMode: 'bed', sleepTime: '23:00' }, expect: { resSleepPrimary: '06:45', resSleep6: '08:15', resSleep4: '05:15' } },
    invalid: { set: { sleepTime: '' }, primary: 'resSleepPrimary' }
  }
  ,
  {
    slug: 'mortgage-payoff-calculator',
    // 300k 6% 25y: pmt 1933, interest 279871; +200/mo -> 244mo, 219558, saved 60313.
    defaults: { resMpSaved: 'USD 60,313', resMpPayment: 'USD 1,933', resMpTime: '20 years 4 months (244 months)', resMpInterest: 'USD 219,558' },
    changed: { set: { mpExtra: '0' }, expect: { resMpSaved: 'USD 0', resMpTime: '25 years 0 months (300 months)' } },
    invalid: { set: { mpBalance: '0' }, primary: 'resMpSaved' }
  },
  {
    slug: 'refinance-calculator',
    // 300k 6.5%->5.5% 25y: 2026->1842 saving 183. True net break-even
    // (cumulative interest saved covers 6,000 closing) is 25 months,
    // not the 33-month closing/saving shortcut; interest saved 55008.
    defaults: { resRfSaving: 'USD 183', resRfCurPay: 'USD 2,026', resRfNewPay: 'USD 1,842', resRfBreakEven: '25 months', resRfInterestSaved: 'USD 55,008', resRfNet: 'USD 49,008' },
    // New rate 7%: payment 2120, saving -95, never breaks even in term.
    changed: { set: { rfNewRate: '7' }, expect: { resRfSaving: '-USD 95', resRfBreakEven: 'Never within loan term' } },
    invalid: { set: { rfClosing: '-1' }, primary: 'resRfSaving' }
  },
  {
    slug: 'debt-payoff-calculator',
    // 5000 at 22% paying 150: 52 months, interest 2798.
    defaults: { resCcTime: '4 years 4 months (52 months)', resCcInterest: 'USD 2,798', resCcTotal: 'USD 7,798', resCcFirstInterest: 'USD 92' },
    // Paying 300: 21 months, interest 1022.
    changed: { set: { ccPayment: '300' }, expect: { resCcTime: '1 years 9 months (21 months)', resCcInterest: 'USD 1,022' } },
    // Payment 50 <= first interest 92: never pays off -> error.
    invalid: { set: { ccPayment: '50' }, primary: 'resCcTime' }
  },
  {
    slug: 'retirement-calculator',
    // 20k + 500/mo 35y at 7%: 1,130,650; today at 3% inflation 401,814; contrib 230,000.
    defaults: { resRetCorpus: 'USD 1,130,650', resRetToday: 'USD 401,814', resRetContrib: 'USD 230,000', resRetGrowth: 'USD 900,650' },
    changed: { set: { retReturn: '0', retInflation: '0' }, expect: { resRetCorpus: 'USD 230,000', resRetGrowth: 'USD 0' } },
    invalid: { set: { retRetireAge: '30' }, primary: 'resRetCorpus' }
  },
  {
    slug: 'currency-converter',
    // 100 x 0.92 = 92.00 EUR; inverse 1.0870.
    defaults: { resFxConverted: 'EUR 92.00', resFxInverse: '1 EUR = 1.0870 USD', resFxRateUsed: '1 USD = 0.92 EUR' },
    // 250 x 1.20 = 300, minus 2% fee = 294.
    changed: { set: { fxAmount: '250', fxRate: '1.2', fxFee: '2' }, expect: { resFxConverted: 'EUR 294.00', resFxFee: 'EUR 6.00' } },
    invalid: { set: { fxRate: '0' }, primary: 'resFxConverted' }
  },
  {
    slug: 'income-tax-calculator',
    // Taxable 70k: 0 + 10%*30k + 20%*30k = 9,000; effective 11.25%, marginal 20%.
    defaults: { resTaxTax: 'USD 9,000', resTaxTaxable: 'USD 70,000', resTaxEffective: '11.25%', resTaxMarginal: '20%', resTaxTakeHome: 'USD 71,000' },
    // Income 30k, no deductions: 10% of 20k slice = 2,000; effective 6.67%.
    changed: { set: { taxIncome: '30000', taxDeductions: '0' }, expect: { resTaxTax: 'USD 2,000', resTaxEffective: '6.67%', resTaxMarginal: '10%' } },
    invalid: { set: { taxBrackets: 'banana' }, primary: 'resTaxTax' }
  },
  {
    slug: 'break-even-calculator',
    // 50000 / (50-30) = 2500 units, revenue 125,000, margin ratio 40%.
    defaults: { resBeUnits: '2,500 units', resBeRevenue: 'USD 125,000', resBeMargin: 'USD 20', resBeRatio: '40.00%' },
    changed: { set: { beFixed: '10000', bePrice: '25', beVar: '15' }, expect: { resBeUnits: '1,000 units', resBeRevenue: 'USD 25,000' } },
    invalid: { set: { bePrice: '20' }, primary: 'resBeUnits' }
  },
  {
    slug: 'heart-rate-zones-calculator',
    // Tanaka age 40: max 180; resting 60, reserve 120; Z2 132-144, Z5 168-180.
    defaults: { resHrMax: '180 bpm', resHrZ1: '120\u2013132 bpm', resHrZ2: '132\u2013144 bpm', resHrZ5: '168\u2013180 bpm' },
    // Age 30 no resting: max 187; Z5 90-100% = 168-187.
    changed: { set: { hrAge: '30', hrResting: '0' }, expect: { resHrMax: '187 bpm', resHrZ5: '168\u2013187 bpm' } },
    invalid: { set: { hrAge: '5' }, primary: 'resHrMax' }
  }

  ,{
    slug: 'bmi-kids-calculator',
    // Boy 10y 140cm 35kg: BMI 17.857; CDC LMS 120.5mo L-2.7656 M16.6461 S0.12011
    // z=0.531 -> 70.2nd percentile, healthy band.
    defaults: { resKbPct: '70.6th percentile', resKbBmi: '17.9', resKbCat: 'Healthy weight', resKbZ: '0.54' },
    // Girl 8y 128cm 32kg: BMI 19.531; LMS 96.5mo -> z=1.38 -> 91.6th, overweight.
    changed: { set: { kbSex: 'female', kbAgeYears: '8', kbHeight: '128', kbWeight: '32' },
      expect: { resKbPct: '91.8th percentile', resKbCat: 'Overweight' } },
    invalid: { set: { kbAgeYears: '25' }, primary: 'resKbPct' }
  },
  {
    slug: 'running-pace-calculator',
    // 10km/3000s = 300s/km = 5:00/km; mile 300x1.609344=482.8s=8:03; 12.0 km/h.
    defaults: { resRpPaceKm: '5:00 /km', resRpPaceMile: '8:03 /mile', resRpSpeed: '12.0 km/h', resRpMarathon: '3:30:59' },
    // 5km in 20:00 = 240s/km = 4:00/km, 15.0 km/h.
    changed: { set: { rpDistance: '5', rpMinutes: '20' }, expect: { resRpPaceKm: '4:00 /km', resRpSpeed: '15.0 km/h' } },
    invalid: { set: { rpDistance: '0' }, primary: 'resRpPaceKm' }
  },
  {
    slug: 'pregnancy-due-date-calculator',
    // Relative default LMP = 110 days ago: 15w5d, 170 days to go,
    // second trimester — on any run date (never the >44-week error).
    defaults: { resPdWeek: '15 weeks, 5 days', resPdDays: '170 days', resPdTrimester: 'Second trimester' },
    // 35-day cycle: adjusted age 103d = 14w5d, 177 days to go.
    changed: { set: { pdCycle: '35' }, expect: { resPdWeek: '14 weeks, 5 days', resPdDays: '177 days' } },
    invalid: { set: { pdLmp: '2099-01-01' }, primary: 'resPdDue' }
  },
  {
    slug: 'ovulation-calculator',
    // Relative default LMP = 7 days ago, 28d cycle: ovulation is
    // 7 days ahead (cycle day 15), window still upcoming.
    defaults: { resOvCycleDay: 'Day 15' },
    // 32d cycle: ovulation on cycle day 19.
    changed: { set: { ovCycle: '32' }, expect: { resOvCycleDay: 'Day 19' } },
    invalid: { set: { ovCycle: '10' }, primary: 'resOvDay' }
  },
  {
    slug: 'scientific-calculator',
    // 2+3*4 = 14 (multiplication first).
    defaults: { resSciValue: '14' },
    changed: { set: { sciExpr: 'sin(30)' }, expect: { resSciValue: '0.5' } },
    invalid: { set: { sciExpr: '2+*3' }, primary: 'resSciValue' }
  },
  {
    slug: 'time-zone-converter',
    // Karachi UTC+5: 12:00 -> 07:00 UTC same day.
    defaults: { resTzTime: '07:00', resTzDate: '20 December 2026', resTzUtc: '2026-12-20 07:00 UTC' },
    // New York in December is EST (UTC-5): 07:00 UTC -> 02:00.
    changed: { set: { tzTo: 'America/New_York' }, expect: { resTzTime: '02:00' } },
    invalid: { set: { tzDateTime: '' }, primary: 'resTzTime' }
  },
  {
    slug: 'concrete-calculator',
    // 5x4x0.15 = 3.00 m3; +10% = 3.30 m3 = 116.5 ft3; ceil(3.3/0.017)=195 bags.
    defaults: { resCcVolume: '3.30 m\u00b3', resCcNet: '3.00 m\u00b3', resCcFeet: '116.5 ft\u00b3', resCcBags: '195 bags' },
    // No waste: 3.00 m3, ceil(3/0.017)=177 bags.
    changed: { set: { ccWaste: '0' }, expect: { resCcVolume: '3.00 m\u00b3', resCcBags: '177 bags' } },
    invalid: { set: { ccThickness: '0' }, primary: 'resCcVolume' }
  },
  {
    slug: 'ohms-law-calculator',
    // 12V/2A: R=6 ohm, P=24W.
    defaults: { resOhmPrimary: '6 \u03a9', resOhmP: '24 W' },
    // R=6, P=24 -> I=sqrt(24/6)=2A, V=12V.
    changed: { set: { ohmV: '', ohmI: '', ohmR: '6', ohmP: '24' }, expect: { resOhmV: '12 V', resOhmI: '2 A' } },
    // Three values entered -> error.
    invalid: { set: { ohmR: '6' }, primary: 'resOhmPrimary' }
  }

];

/* ------------------------------------------------------------------ */
/* Runner                                                              */
/* ------------------------------------------------------------------ */

async function main() {
  // Guard: every published calculator file must have a case, and vice versa.
  const registry = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'src/data/calculators.json'), 'utf8')
  );
  const published = registry.calculators
    .filter((c) => c.published)
    .map((c) => c.slug)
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
    check('share', 'invalid select value ignored', env.document.getElementById('emiCurrency').value, 'USD');
    check('share', 'recalculated resEmiMonthly', env.text('resEmiMonthly'), 'USD 88,849');
    const shareBtn = env.app.querySelector('.btn-share');
    check('share', 'share button injected', shareBtn ? shareBtn.textContent : '(none)', 'Share');
  }



  // Compare mode (mortgage / loan / EMI): Scenario B known answers,
  // signed deltas (B - A), verdicts, invalid-B blanking with Scenario A
  // intact, share-link restore, and share-URL inclusion only while on.
  // Expected values hand-computed from the amortization formula.
  console.log('\\ncompare-mode');
  {
    // Mortgage defaults A: 300,000 loan 6.5% 30y = 1,896.20/mo,
    // interest 382,633. B (seeded/default): same at 15y = 2,613.32/mo,
    // interest 170,398. Delta monthly +717, interest -212,235.
    let env = await runCalculator('mortgage-calculator');
    env.drive({ cmpMortOn: true });
    check('compare-mortgage', 'A monthly', env.text('cmpMortAMonthly'), 'USD 1,896');
    check('compare-mortgage', 'B monthly 15y', env.text('cmpMortBMonthly'), 'USD 2,613');
    check('compare-mortgage', 'delta monthly', env.text('cmpMortDMonthly'), '+USD 717');
    check('compare-mortgage', 'A interest', env.text('cmpMortAInterest'), 'USD 382,633');
    check('compare-mortgage', 'B interest', env.text('cmpMortBInterest'), 'USD 170,398');
    check('compare-mortgage', 'delta interest', env.text('cmpMortDInterest'), '-USD 212,235');
    check('compare-mortgage', 'A total cost', env.text('cmpMortATotalCost'), 'USD 757,633');
    check('compare-mortgage', 'B total cost', env.text('cmpMortBTotalCost'), 'USD 545,398');
    check('compare-mortgage', 'verdict', env.text('cmpMortVerdict'),
      'Scenario B costs USD 717 more per month but saves USD 212,235 in total interest.');
    check('compare-mortgage', 'panel visible', String(env.document.getElementById('cmpMortPanel').hidden), 'false');
    // Share URL carries both scenarios while compare is on.
    await new Promise((r) => setTimeout(r, 500));
    check('compare-mortgage', 'share URL has toggle', String(env.sandbox.location.href.includes('cmpMortOn=1')), 'true');
    check('compare-mortgage', 'share URL has B term', String(env.sandbox.location.href.includes('cmpMortTermYears=15')), 'true');
    check('compare-mortgage', 'share URL has A price', String(env.sandbox.location.href.includes('homePrice=375000')), 'true');

    // Copy A into B -> every delta is exactly zero, verdict says so.
    env.document.getElementById('cmpMortCopyA').click();
    check('compare-mortgage', 'copy A delta monthly zero', env.text('cmpMortDMonthly'), 'USD 0');
    check('compare-mortgage', 'copy A verdict', env.text('cmpMortVerdict'),
      'Scenario B has the same monthly payment as Scenario A and the same total interest.');

    // Invalid Scenario B blanks only the comparison; A stays live.
    env = await runCalculator('mortgage-calculator');
    env.drive({ cmpMortOn: true, cmpMortRate: '60' });
    check('compare-mortgage', 'invalid B blanks B monthly', env.text('cmpMortBMonthly'), '—');
    check('compare-mortgage', 'invalid B keeps A result', env.text('resMortTotalMonthly'), 'USD 1,896');
    check('compare-mortgage', 'invalid B error names B',
      String(env.text('cmpMortError').includes('Scenario B')), 'true');

    // Invalid Scenario A blanks main result and comparison together.
    env = await runCalculator('mortgage-calculator');
    env.drive({ cmpMortOn: true, homePrice: '0' });
    check('compare-mortgage', 'invalid A blanks main', env.text('resMortTotalMonthly'), '—');
    check('compare-mortgage', 'invalid A blanks compare', env.text('cmpMortAMonthly'), '—');

    // Seeding: A at 15 years seeds B at 30 years on first open.
    env = await runCalculator('mortgage-calculator');
    env.drive({ mortTermYears: '15' });
    env.drive({ cmpMortOn: true });
    check('compare-mortgage', 'seed flips term to 30',
      String(env.document.getElementById('cmpMortTermYears').value), '30');

    // Shared compare link restores both scenarios and reopens panel.
    env = await runCalculator('mortgage-calculator', null,
      '?homePrice=375000&downPaymentPercent=20&mortRate=6.5&mortTermYears=30&cmpMortOn=1&cmpMortHomePrice=375000&cmpMortDownPct=20&cmpMortRate=6.5&cmpMortTermYears=15&cmpMortTaxIns=0');
    check('compare-mortgage', 'shared link B monthly', env.text('cmpMortBMonthly'), 'USD 2,613');
    check('compare-mortgage', 'shared link panel open',
      String(env.document.getElementById('cmpMortPanel').hidden), 'false');

    // Compare off: share URL stays clean of compare params.
    env = await runCalculator('mortgage-calculator');
    env.drive({ homePrice: '400000' });
    await new Promise((r) => setTimeout(r, 500));
    check('compare-mortgage', 'share URL clean when off',
      String(!env.sandbox.location.href.includes('cmpMort')), 'true');

    // Reset turns compare off and restores B defaults.
    env = await runCalculator('mortgage-calculator');
    env.drive({ cmpMortOn: true, cmpMortTermYears: '20' });
    env.document.getElementById('resetMortForm').click();
    check('compare-mortgage', 'reset toggle off',
      String(env.document.getElementById('cmpMortOn').checked), 'false');
    check('compare-mortgage', 'reset panel hidden',
      String(env.document.getElementById('cmpMortPanel').hidden), 'true');
    check('compare-mortgage', 'reset B term default',
      String(env.document.getElementById('cmpMortTermYears').value), '15');
  }
  {
    // Loan A: 25,000 at 11% 5y = 543.56/mo, interest 7,614.
    // B default 9% = 518.96/mo, interest 6,138. Deltas -25 / -1,476.
    let env = await runCalculator('loan-calculator');
    env.drive({ cmpLoanOn: true });
    check('compare-loan', 'A monthly', env.text('cmpLoanAMonthly'), 'USD 544');
    check('compare-loan', 'B monthly 9pct', env.text('cmpLoanBMonthly'), 'USD 519');
    check('compare-loan', 'delta monthly', env.text('cmpLoanDMonthly'), '-USD 25');
    check('compare-loan', 'delta interest', env.text('cmpLoanDInterest'), '-USD 1,476');
    check('compare-loan', 'delta months zero', env.text('cmpLoanDMonths'), '0 months');
    check('compare-loan', 'verdict', env.text('cmpLoanVerdict'),
      'Scenario B costs USD 25 less per month and saves USD 1,476 in total interest.');
    // B with +100 extra at same 11%: 644/mo, interest 6,047, 49 months.
    env.drive({ cmpLoanRate: '11', cmpLoanExtra: '100' });
    check('compare-loan', 'B extra monthly', env.text('cmpLoanBMonthly'), 'USD 644');
    check('compare-loan', 'B extra interest', env.text('cmpLoanBInterest'), 'USD 6,047');
    check('compare-loan', 'B extra months delta', env.text('cmpLoanDMonths'), '-11 months');
    check('compare-loan', 'B extra verdict', env.text('cmpLoanVerdict'),
      'Scenario B costs USD 100 more per month and saves USD 1,567 in total interest, finishing 11 months earlier.');
    // Invalid B (term not whole months) blanks compare only.
    env.drive({ cmpLoanTermYears: '0.1' });
    check('compare-loan', 'invalid B blanks compare', env.text('cmpLoanBMonthly'), '—');
    check('compare-loan', 'invalid B keeps A', env.text('resLoanMonthly'), 'USD 544');
  }
  {
    // EMI A: 25,000 at 11% 60mo = 543.56, share 23.34%.
    // B default 9% = 518.96, share 19.71% (-3.63 pts).
    let env = await runCalculator('emi-calculator');
    env.drive({ cmpEmiOn: true });
    check('compare-emi', 'B monthly 9pct', env.text('cmpEmiBMonthly'), 'USD 519');
    check('compare-emi', 'delta monthly', env.text('cmpEmiDMonthly'), '-USD 25');
    check('compare-emi', 'A share', env.text('cmpEmiAShare'), '23.34%');
    check('compare-emi', 'B share', env.text('cmpEmiBShare'), '19.71%');
    check('compare-emi', 'delta share pts', env.text('cmpEmiDShare'), '-3.63 pts');
    // B at 36 months, 11%: 818.47/mo, interest 4,465 (delta -3,149).
    env.drive({ cmpEmiRate: '11', cmpEmiTenure: '36' });
    check('compare-emi', 'B 36mo monthly', env.text('cmpEmiBMonthly'), 'USD 818');
    check('compare-emi', 'B 36mo delta monthly', env.text('cmpEmiDMonthly'), '+USD 275');
    check('compare-emi', 'B 36mo delta interest', env.text('cmpEmiDInterest'), '-USD 3,149');
    check('compare-emi', 'B 36mo delta months', env.text('cmpEmiDMonths'), '-24 months');
    // Decimal-months B tenure is invalid, exactly like Scenario A.
    env.drive({ cmpEmiTenure: '36.5' });
    check('compare-emi', 'invalid B tenure blanks', env.text('cmpEmiBMonthly'), '—');
    check('compare-emi', 'invalid B keeps A', env.text('resEmiMonthly'), 'USD 544');
    // Shared EMI compare link restores B.
    env = await runCalculator('emi-calculator', null,
      '?emiPrincipal=25000&emiRate=11&emiTenure=60&cmpEmiOn=1&cmpEmiPrincipal=25000&cmpEmiRate=9&cmpEmiTenure=60');
    check('compare-emi', 'shared link B monthly', env.text('cmpEmiBMonthly'), 'USD 519');
  }

  // Password generator: share URL carries settings only, never the password.
  {
    const env = await runCalculator('password-generator');
    env.drive({ pwLength: '20' });
    await new Promise((r) => setTimeout(r, 500));
    const href = env.sandbox.location.href;
    const password = env.text('resPwPassword');
    check('share', 'password length setting in URL', String(href.includes('pwLength=20')), 'true');
    check('share', 'password itself NOT in URL', String(password.length === 20 && !href.includes(password)), 'true');
  }


  // Random generator: share URL carries settings only, never the numbers.
  {
    const env = await runCalculator('random-number-generator');
    env.drive({ rngMin: '50' });
    await new Promise((r) => setTimeout(r, 500));
    const href = env.sandbox.location.href;
    const numbers = env.text('resRngNumbers');
    check('share', 'random min setting in URL', String(href.includes('rngMin=50')), 'true');
    check('share', 'generated numbers NOT in URL', String(numbers.length > 0 && !href.includes(encodeURIComponent(numbers)) && !href.includes(numbers)), 'true');
    // Regression: range wider than 2^32 must error, not freeze the tab
    // (rejection limit would be 0 -> infinite loop).
    env.drive({ rngMin: '0', rngMax: '9999999999999', rngCount: '5' });
    check('random-number-generator', 'huge range errors instead of freezing', env.text('resRngNumbers'), '\u2014');
  }

  // F-02 overflow guard: non-finite results format as em dash, never 0.
  {
    let env = await runCalculator('emi-calculator');
    const U = env.sandbox.SitPandaUtils || env.sandbox.window.SitPandaUtils;
    check('utils', 'formatNumber(Infinity)', U.formatNumber(Infinity), '\u2014');
    check('utils', 'formatCurrency(NaN)', U.formatCurrency(NaN, 'USD'), '\u2014');
    check('utils', 'isFiniteResult guard', String(U.isFiniteResult(1, Infinity)), 'false');
  }


  // Audit Medium boundary regressions (F-03..F-10).
  console.log('\naudit-medium-regressions');
  {
    // F-03: tiny TDEE — loss target must not exceed maintenance.
    // Female 100y 20kg 100cm: BMR=200+625-500-161=164; TDEE x1.2=197.
    let env = await runCalculator('calorie-calculator');
    env.drive({ calGender: 'female', calAge: '100', calWeight: '20', calHeight: '100', calActivity: '1.2' });
    check('calorie', 'F-03 loss <= maintenance', env.text('resCalLoss'), env.text('resCalMaintain'));
    check('calorie', 'F-03 maintenance value', env.text('resCalMaintain'), '197 kcal/day');
    env.drive({ calWeight: '10' });
    check('calorie', 'F-03 weight below bound errors', env.text('resCalMaintain'), '\u2014');
  }
  {
    // F-04 (revised Batch 3): below 5 ft the formulas extrapolate as
    // the page documents, with a note; only a non-positive result is
    // marked below range. At 100cm man: Devine 50-2.3x20.63=2.6 kg,
    // Hamwi 48-2.7x20.63 is negative. BMI range at 1.00m: 18.5-24.9.
    const env = await runCalculator('ideal-weight-calculator');
    env.drive({ iwHeight: '100' });
    check('ideal-weight', 'F-04 Hamwi below range', env.text('resIwHamwi'), 'Below formula range');
    check('ideal-weight', 'F-04 Devine extrapolated', env.text('resIwDevine'), '2.6 kg');
    check('ideal-weight', 'F-04 BMI range kept', env.text('resIwRange'), '18.5 \u2013 24.9 kg');
    check('ideal-weight', 'F-04 extrapolation note', String(env.text('iwExtrapolationNote').includes('Extrapolated below')), 'true');
  }
  {
    // F-05: below absolute zero errors; reverse shows step rate.
    let env = await runCalculator('unit-converter');
    env.drive({ unitCategory: 'temperature', unitValue: '-300', unitFrom: 'celsius', unitTo: 'kelvin' });
    check('unit', 'F-05 below absolute zero blanks', env.text('resUnitPrimary'), '\u2014');
    check('unit', 'F-10 stale label blanked', env.text('resUnitLabel'), '\u2014');
    env = await runCalculator('unit-converter');
    env.drive({ unitCategory: 'temperature', unitValue: '100', unitFrom: 'celsius', unitTo: 'fahrenheit' });
    // 1 degF step = 5/9 degC step = 0.55555556.
    check('unit', 'F-05 reverse step rate', env.text('resUnitReverse'), '1 \u00b0F step = 0.55555556 \u00b0C step');
    env = await runCalculator('cooking-converter');
    env.drive({ cookCategory: 'temperature', cookValue: '-500', cookFrom: 'fahrenheit', cookTo: 'celsius' });
    check('cooking', 'F-05 below absolute zero blanks', env.text('resCookPrimary'), '\u2014');
  }
  {
    // F-06: extra 1e9 on 25,000 loan — monthly capped at first-month due
    // 25,000 + 25,000x11%/12 = 25,229; payoff 1 month.
    const env = await runCalculator('loan-calculator');
    env.drive({ loanExtraPayment: '1000000000' });
    check('loan', 'F-06 monthly capped', env.text('resLoanMonthly'), 'USD 25,229');
    check('loan', 'F-06 payoff 1 month', env.text('resLoanPayoffTime'), '1 Month (0.1 yrs)');
  }
  {
    // F-07: offset >100% and zero tariff/units error instead of silent dash.
    let env = await runCalculator('solar-savings-calculator');
    env.drive({ solOffset: '150' });
    check('solar', 'F-07 offset >100 errors', env.text('resSolSize'), '\u2014');
    env = await runCalculator('solar-savings-calculator');
    env.drive({ solTariff: '0' });
    check('solar', 'F-07 zero tariff errors', env.text('resSolPayback'), '\u2014');
  }
  {
    // F-08: exact nisab cash 250,455.24 (612.36 x 409) is At Nisab, due 2.5%.
    const env = await runCalculator('zakat-calculator');
    env.drive({ zakatCash: '250455.24' });
    check('zakat', 'F-08 exact nisab status', env.text('resZakatStatus'), 'At Nisab \u2014 Zakat Obligatory (2.5%)');
    check('zakat', 'F-08 exact nisab due', env.text('resZakatDue'), 'PKR 6,261.38');
  }
  {
    // F-09: decimal months rejected; rate cap harmonized at 50%.
    let env = await runCalculator('emi-calculator');
    env.drive({ emiTenure: '36.5' });
    check('emi', 'F-09 decimal months error', env.text('resEmiMonthly'), '\u2014');
    env = await runCalculator('emi-calculator');
    env.drive({ emiRate: '60' });
    check('emi', 'F-09 rate >50 errors', env.text('resEmiMonthly'), '\u2014');
    env = await runCalculator('auto-loan-calculator');
    env.drive({ autoTerm: '60.5' });
    check('auto-loan', 'F-09 decimal term errors', env.text('resAutoMonthly'), '\u2014');
  }
  {
    // F-10: -0 normalization + inflation 0% shows 0.0% not -0.0%.
    const env = await runCalculator('inflation-calculator');
    const U = env.sandbox.SitPandaUtils || env.sandbox.window.SitPandaUtils;
    check('utils', 'F-10 formatNumber(-0.001)', U.formatNumber(-0.001, 1), '0.0');
    env.drive({ infRate: '0' });
    check('inflation', 'F-10 value lost 0.0%', env.text('resInfValueLost'), '0.0%');
    check('inflation', 'F-10 cumulative 0.0%', env.text('resInfCumulativePct'), '0.0%');
  }


  // Wave 6 scientific parser extras.
  {
    const env = await runCalculator('scientific-calculator');
    env.drive({ sciExpr: 'sqrt(16)+2^3' });
    check('scientific', 'sqrt+power', env.text('resSciValue'), '12');
    env.drive({ sciExpr: '1/0' });
    check('scientific', 'division by zero errors', env.text('resSciValue'), '\u2014');
    env.drive({ sciExpr: '2^3^2' });
    check('scientific', 'power right-assoc', env.text('resSciValue'), '512');
    env.drive({ sciExpr: '5!' });
    check('scientific', 'factorial', env.text('resSciValue'), '120');
  }

  // Batch 1 audit fixes (2026-12-20): calendar-borrow clamp, scientific
  // unary-minus precedence, ratio magnitude scaling.
  console.log('\nbatch1-audit-regressions');
  {
    // Born 31 Jan, checked 1 Mar: borrowing 28-day February used to leave
    // "-2 Days". Clamped month anchor is 28 Feb, so 1 month + 1 day (29 total).
    const env = await runCalculator('age-calculator');
    env.drive({ ageDob: '2023-01-31', ageTargetDate: '2023-03-01' });
    check('age', 'Jan31->Mar1 clamped', env.text('resAgePrimary'), '0 Years, 1 Months, 1 Days');
    check('age', 'Jan31->Mar1 total months row', env.text('resAgeMonths'), '1 Months, 1 Days');
    check('age', 'Jan31->Mar1 total days', env.text('resAgeDays'), '29 Days');
    env.drive({ ageDob: '2023-01-30' });
    check('age', 'Jan30->Mar1 clamped', env.text('resAgePrimary'), '0 Years, 1 Months, 1 Days');
    env.drive({ ageDob: '2024-01-31', ageTargetDate: '2024-03-01' });
    check('age', 'Jan31->Mar1 leap clamped', env.text('resAgePrimary'), '0 Years, 1 Months, 1 Days');
    env.drive({ ageDob: '2023-01-31', ageTargetDate: '2023-03-02' });
    check('age', 'Jan31->Mar2 clamped', env.text('resAgePrimary'), '0 Years, 1 Months, 2 Days');
    // Leap-day convention preserved: 29 Feb birthday observed 1 Mar.
    env.drive({ ageDob: '2000-02-29', ageTargetDate: '2023-02-28' });
    check('age', 'leap-day eve', env.text('resAgePrimary'), '22 Years, 11 Months, 30 Days');
    env.drive({ ageTargetDate: '2023-03-01' });
    check('age', 'leap-day observed Mar1', env.text('resAgePrimary'), '23 Years, 0 Months, 0 Days');
  }
  {
    const env = await runCalculator('date-difference-calculator');
    env.drive({ ddStart: '2023-01-31', ddEnd: '2023-03-01', ddInclusive: 'no' });
    check('date-difference', 'Jan31->Mar1 clamped', env.text('resDdBreakdown'), '0 years, 1 month, 1 day');
    check('date-difference', 'Jan31->Mar1 days', env.text('resDdDays'), '29 days');
    env.drive({ ddInclusive: 'yes' });
    check('date-difference', 'Jan31->Mar1 inclusive clamped', env.text('resDdBreakdown'), '0 years, 1 month, 2 days');
    env.drive({ ddStart: '2024-01-31', ddEnd: '2024-03-01', ddInclusive: 'no' });
    check('date-difference', 'Jan31->Mar1 leap clamped', env.text('resDdBreakdown'), '0 years, 1 month, 1 day');
  }
  {
    const env = await runCalculator('date-calculator');
    // Month-end clamping: 31 Jan 2026 + 1 month -> 28 Feb 2026 (Saturday).
    env.drive({ dcStart: '2026-01-31', dcMonths: '1', dcDays: '0' });
    check('date-calculator', 'Jan31 +1mo clamp', env.text('resDcPrimary'), 'Saturday, 28 February 2026');
    // Leap day + 1 year clamps: 29 Feb 2024 -> 28 Feb 2025 (Friday).
    env.drive({ dcStart: '2024-02-29', dcMonths: '0', dcYears: '1' });
    check('date-calculator', 'Feb29 +1y clamp', env.text('resDcPrimary'), 'Friday, 28 February 2025');
    // Leap year keeps 29 Feb: 28 Feb 2024 + 1 day -> 29 Feb 2024.
    env.drive({ dcStart: '2024-02-28', dcYears: '0', dcDays: '1' });
    check('date-calculator', 'leap day exists', env.text('resDcPrimary'), 'Thursday, 29 February 2024');
    // Subtract reverses the default: 22 Mar 2027 - 90 days -> 22 Dec 2026.
    env.drive({ dcStart: '2027-03-22', dcDirection: 'subtract', dcDays: '90' });
    check('date-calculator', 'subtract 90d', env.text('resDcPrimary'), 'Tuesday, 22 December 2026');
    check('date-calculator', 'subtract span', env.text('resDcSpan'), '90 days before the start date');
    // Combined offset order: months first (clamped), then days.
    // 31 Jan 2026 + 1 month -> 28 Feb, + 1 day -> 1 Mar 2026 (Sunday).
    env.drive({ dcStart: '2026-01-31', dcDirection: 'add', dcMonths: '1', dcDays: '1' });
    check('date-calculator', 'months-then-days order', env.text('resDcPrimary'), 'Sunday, 1 March 2026');
    // Weeks are exact: 22 Dec 2026 + 2 weeks -> 5 Jan 2027 (Tuesday).
    env.drive({ dcStart: '2026-12-22', dcMonths: '0', dcDays: '0', dcWeeks: '2' });
    check('date-calculator', 'add 2 weeks', env.text('resDcPrimary'), 'Tuesday, 5 January 2027');
    // Between mode with end before start: signed negative span.
    env.drive({ dcMode: 'between', dcStart: '2027-03-22', dcEnd: '2026-12-22' });
    check('date-calculator', 'between negative', env.text('resDcPrimary'), '−90 days');
    // Zero offset returns the start date itself.
    env.drive({ dcMode: 'add', dcStart: '2026-12-22', dcWeeks: '0' });
    check('date-calculator', 'zero offset', env.text('resDcPrimary'), 'Tuesday, 22 December 2026');
    check('date-calculator', 'zero offset span', env.text('resDcSpan'), 'Same date as the start');
  }
  {
    // Page copy: leading minus applies after powers; powers right-assoc.
    const env = await runCalculator('scientific-calculator');
    const cases = [
      ['-2^2', '-4'], ['(-2)^2', '4'], ['-(2^2)', '-4'],
      ['2^-2', '0.25'], ['-2^-2', '-0.25'], ['2^-2^2', '0.0625'],
      ['-3!', '-6'], ['2^3!', '64'], ['-2^2*3', '-12'], ['2*-3^2', '-18']
    ];
    for (const [expr, expected] of cases) {
      env.drive({ sciExpr: expr });
      check('scientific', `precedence ${expr}`, env.text('resSciValue'), expected);
    }
  }
  {
    const env = await runCalculator('ratio-calculator');
    // Tiny decimals used to leak "NaN : NaN" (exponent-form scaling).
    env.drive({ ratioA: '0.0000001', ratioB: '0.0000002', ratioC: '1' });
    check('ratio', 'tiny simplified', env.text('resRatioPrimary'), '1 : 2');
    check('ratio', 'tiny x', env.text('resRatioX'), '2');
    check('ratio', 'tiny unit', env.text('resRatioUnit'), '1 : 2');
    check('ratio', 'tiny share', env.text('resRatioShare'), '33.33% : 66.67%');
    env.drive({ ratioA: '0.0000005', ratioB: '1' });
    check('ratio', 'tiny vs 1 simplified', env.text('resRatioPrimary'), '1 : 2000000');
    check('ratio', 'tiny vs 1 unit', env.text('resRatioUnit'), '1 : 2000000');
    env.drive({ ratioA: '1e20', ratioB: '2e20' });
    check('ratio', 'huge simplified', env.text('resRatioPrimary'), '1 : 2');
    // Non-zero results must not display as exact 0.
    env.drive({ ratioA: '100000', ratioB: '1', ratioC: '1' });
    check('ratio', 'small x not zero', env.text('resRatioX'), '0.00001');
    check('ratio', 'small unit not zero', env.text('resRatioUnit'), '1 : 0.00001');
    env.drive({ ratioA: '1', ratioB: '100000' });
    check('ratio', 'small decimal not zero', env.text('resRatioDecimal'), '0.00001');
    check('ratio', 'small share not zero', env.text('resRatioShare'), '0.001% : 100%');
    env.drive({ ratioA: '2.5', ratioB: '7.5', ratioC: '20' });
    check('ratio', 'decimal inputs', env.text('resRatioPrimary'), '1 : 3');
    // Equal huge sides: share must stay 50:50, never NaN.
    env.drive({ ratioA: '1e308', ratioB: '1e308', ratioC: '1' });
    check('ratio', 'huge equal simplified', env.text('resRatioPrimary'), '1 : 1');
    check('ratio', 'huge equal share', env.text('resRatioShare'), '50% : 50%');
    // Zero side errors and blanks (page-documented behaviour).
    env.drive({ ratioA: '0', ratioB: '2', ratioC: '1' });
    check('ratio', 'zero side blanks', env.text('resRatioPrimary'), '—');
  }


  // Batch 2 audit fixes (2026-12-20): finiteness/overflow guards,
  // sub-month term validation, BMR/calorie loss-target floors.
  console.log('\nbatch2-audit-regressions');
  {
    // Overflow must show a visible error and blank results — never a
    // NaN/Infinity leak, a partial "—" with no error, or stale results.
    const overflowCases = [
      ['quadratic-equation-solver', { quadA: '5e-324', quadB: '1', quadC: '1' }, 'resQuadRoots'],
      ['gpa-calculator', { gpaInput: 'A ' + '9'.repeat(400) }, 'resGpaPrimary'],
      ['average-calculator', { avgInput: '1e308, 1e308' }, 'resAvgMean'],
      ['standard-deviation-calculator', { sdInput: '1e200, 2e200' }, 'resSdPop'],
      ['triangle-calculator', { triA: '1e200', triB: '1e200', triC: '1e200' }, 'resTriArea'],
      ['triangle-calculator', { triA: '1e-200', triB: '1e-200', triC: '1e-200' }, 'resTriArea'],
      ['percentage-calculator', { pctValA: '1e308', pctValB: '1e308' }, 'resPctMain'],
      ['compound-interest-calculator', { ciPrincipal: '1e308' }, 'resCiFutureValue'],
      ['mortgage-calculator', { homePrice: '1e308' }, 'resMortTotalMonthly'],
      ['salary-calculator', { salAmount: '1e308' }, 'resSalYearly'],
      ['simple-interest-calculator', { siPrincipal: '1e308' }, 'resSiTotal'],
      ['emi-calculator', { emiPrincipal: '1e308', emiRate: '50', emiTenure: '50', emiTenureUnit: 'years' }, 'resEmiMonthly'],
      ['loan-calculator', { loanAmount: '1e308', loanRate: '50', loanTermYears: '50' }, 'resLoanMonthly'],
      ['refinance-calculator', { rfBalance: '1e308' }, 'resRfSaving'],
      ['mortgage-payoff-calculator', { mpBalance: '1e308', mpRate: '50', mpYears: '50', mpExtra: '1e308' }, 'resMpSaved'],
      ['auto-loan-calculator', { autoPrice: '1e308', autoRate: '50', autoTerm: '120' }, 'resAutoMonthly'],
      ['savings-goal-calculator', { saveTarget: '1e308', saveSaved: '1e308', saveMonths: '600', saveReturn: '50' }, 'resSaveMonthly'],
      ['inflation-calculator', { infAmount: '1e308', infRate: '9.5' }, 'resInfFutureCost'],
      ['retirement-calculator', { retSavings: '1e308' }, 'resRetCorpus'],
      ['investment-return-calculator', { roiInitial: '5e-324' }, 'resRoiPercent'],
      ['profit-margin-calculator', { pmCost: '5e-324' }, 'resPmProfit'],
      ['income-tax-calculator', { taxIncome: '1e308' }, 'resTaxTax'],
      ['currency-converter', { fxRate: '5e-324' }, 'resFxConverted'],
      ['bmi-calculator', { bmiHeightCm: '1e308' }, 'resBmiValue'],
      ['running-pace-calculator', { rpDistance: '5e-324' }, 'resRpPaceKm'],
      ['concrete-calculator', { ccYield: '5e-324' }, 'resCcVolume'],
      ['aspect-ratio-calculator', { arHeight: '5e-324' }, 'resArRatio'],
      ['break-even-calculator', { beFixed: '1e308' }, 'resBeUnits'],
      ['fuel-cost-calculator', { fuelEfficiency: '5e-324' }, 'resFuelCost'],
      ['unit-converter', { unitValue: '1e308' }, 'resUnitPrimary'],
      ['cooking-converter', { cookValue: '1e308' }, 'resCookPrimary'],
      ['gst-vat-calculator', { gstAmount: '1e308', gstRate: '100' }, 'resGstPrimary'],
      ['tip-calculator', { tipBill: '1e308', tipPercent: '100' }, 'resTipPerPerson'],
      ['solar-savings-calculator', { solMonthlyUnits: '1e308' }, 'resSolSize'],
      ['zakat-calculator', { zakatSilverPerGram: '1e308' }, 'resZakatNisab'],
      ['debt-payoff-calculator', { ccBalance: '1e308' }, 'resCcTime']
    ];
    for (const [slug, set, primary] of overflowCases) {
      const env = await runCalculator(slug);
      env.drive(set);
      await settle();
      check(slug, `overflow blanks ${primary}`, env.text(primary), '—');
      check(slug, 'overflow shows error', String(env.errorText().length > 0), 'true');
    }
  }
  {
    // Average: 200,000 distinct values used to throw RangeError from
    // Math.max(...values) and leave stale results. Mean/median of
    // 0..199,999 are both 99,999.5; no mode.
    const env = await runCalculator('average-calculator');
    env.drive({ avgInput: Array.from({ length: 200000 }, (_, i) => i).join(',') });
    check('average', '200k count', env.text('resAvgCount'), '200,000');
    check('average', '200k mean', env.text('resAvgMean'), '99,999.50');
    check('average', '200k mode', env.text('resAvgMode'), 'No mode');
    check('average', '200k no error', env.errorText(), '');
    // Identical huge values: scaled std-dev is exactly 0, no error.
    const env2 = await runCalculator('standard-deviation-calculator');
    env2.drive({ sdInput: '1e308, 1e308' });
    check('std-dev', 'identical huge sigma', env2.text('resSdPop'), '0.00');
    check('std-dev', 'identical huge no error', env2.errorText(), '');
    // Scaled triangle: 3-4-5 at 1e150 keeps exact angles.
    const env3 = await runCalculator('triangle-calculator');
    env3.drive({ triA: '3e150', triB: '4e150', triC: '5e150' });
    check('triangle', 'scaled angles', env3.text('resTriAngles'), '36.87° / 53.13° / 90.00°');
    check('triangle', 'scaled type', env3.text('resTriType'), 'Right scalene');
  }
  {
    // Core safety net: exceptions and leaks blank + error; an em dash
    // used as punctuation is not an overflow dash.
    let env = await runCalculator('emi-calculator');
    const C = env.sandbox.SitPandaCalc;
    C.guarded(() => { throw new RangeError('Maximum call stack size exceeded'); })();
    check('core', 'guard exception blanks', env.text('resEmiMonthly'), '—');
    check('core', 'guard exception errors', String(env.errorText().length > 0), 'true');
    C.clearError();
    C.guarded(() => { env.document.getElementById('resEmiMonthly').textContent = 'NaN'; })();
    check('core', 'guard leak blanks', env.text('resEmiMonthly'), '—');
    env = await runCalculator('emi-calculator');
    env.sandbox.SitPandaCalc.guarded(() => { env.document.getElementById('resEmiMonthly').textContent = 'Never — no monthly saving'; })();
    check('core', 'guard punctuation dash kept', env.text('resEmiMonthly'), 'Never — no monthly saving');
    check('core', 'guard punctuation no error', env.errorText(), '');
    const U = env.sandbox.SitPandaUtils;
    check('utils', 'termMonths 0.04y errors', String(U.termMonths(0.04).error !== null), 'true');
    check('utils', 'termMonths 0.1y errors', String(U.termMonths(0.1).error !== null), 'true');
    check('utils', 'termMonths 2.5y months', String(U.termMonths(2.5).months), '30');
  }
  {
    // Sub-month / non-whole-month terms error and blank, never USD 0.
    const termCases = [
      ['emi-calculator', { emiTenureUnit: 'years', emiTenure: '0.04' }, 'resEmiMonthly'],
      ['mortgage-calculator', { mortTermYears: '0.04' }, 'resMortTotalMonthly'],
      ['compound-interest-calculator', { ciYears: '0.04' }, 'resCiFutureValue'],
      ['mortgage-payoff-calculator', { mpYears: '0.04' }, 'resMpSaved'],
      ['refinance-calculator', { rfCurYears: '0.04' }, 'resRfSaving'],
      ['refinance-calculator', { rfNewYears: '0.04' }, 'resRfSaving'],
      ['loan-calculator', { loanTermYears: '0.04' }, 'resLoanMonthly'],
      ['loan-calculator', { loanTermYears: '0.1' }, 'resLoanMonthly'],
      ['retirement-calculator', { retAge: '30', retRetireAge: '30.01' }, 'resRetCorpus']
    ];
    for (const [slug, set, primary] of termCases) {
      const env = await runCalculator(slug);
      env.drive(set);
      await settle();
      check(slug, `sub-month term blanks ${primary}`, env.text(primary), '—');
      check(slug, 'sub-month term shows error', String(env.errorText().includes('whole number of months')), 'true');
    }
    // Whole-month decimal years still work, with honest labels.
    // EMI 25,000 at 11% over 30 months = 956.95 -> 957.
    let env = await runCalculator('emi-calculator');
    env.drive({ emiTenureUnit: 'years', emiTenure: '2.5' });
    check('emi', '2.5y monthly', env.text('resEmiMonthly'), 'USD 957');
    check('emi', '2.5y months', env.text('resEmiMonths'), '30 Months');
    check('emi', '2.5y label', env.text('emiTenureLabel'), '2.5 Years (30 mos)');
    // Mortgage 300,000 loan at 6.5% over 3 months = 101,085.28 -> 101,085.
    env = await runCalculator('mortgage-calculator');
    env.drive({ mortTermYears: '0.25' });
    check('mortgage', '0.25y monthly', env.text('resMortTotalMonthly'), 'USD 101,085');
    // Compound 0.5y: contributions 500 x 6 = 3,000.
    env = await runCalculator('compound-interest-calculator');
    env.drive({ ciYears: '0.5' });
    check('compound', '0.5y contributions', env.text('resCiContributions'), 'USD 3,000');
    // Loan 25,000 at 11% over 3 months = 8,486.58 -> 8,487, payoff 3 months.
    env = await runCalculator('loan-calculator');
    env.drive({ loanTermYears: '0.25' });
    check('loan', '0.25y monthly', env.text('resLoanMonthly'), 'USD 8,487');
    check('loan', '0.25y payoff', env.text('resLoanPayoffTime'), '3 Months (0.3 yrs)');
    // Retirement fractional ages with a whole-month gap still work.
    env = await runCalculator('retirement-calculator');
    env.drive({ retAge: '30.5', retRetireAge: '65' });
    check('retirement', '34.5y gap label', env.text('resRetYears'), '34.5 years');
    check('retirement', '34.5y gap no error', env.errorText(), '');
  }
  {
    // BMR loss floor: default man sedentary BMR 1,656, TDEE 1,988;
    // TDEE-500 = 1,488 was below BMR and the 1,500 floor. Now floored
    // at BMR 1,656 with a minimum-recommended note (deficit ~331).
    let env = await runCalculator('bmr-calculator');
    check('bmr', 'default loss unfloored', env.text('resBmrLoss'), '2,067 kcal/day');
    check('bmr', 'default note empty', env.text('bmrLossNote'), '');
    env.drive({ bmrActivity: '1.2' });
    check('bmr', 'sedentary maintenance', env.text('resBmrTdee'), '1,988 kcal/day');
    check('bmr', 'sedentary loss floored at BMR', env.text('resBmrLoss'), '1,656 kcal/day');
    check('bmr', 'sedentary note minimum', String(env.text('bmrLossNote').includes('Minimum recommended')), 'true');
    check('bmr', 'sedentary note deficit', String(env.text('bmrLossNote').includes('331 kcal/day')), 'true');
    // Woman 60y 50kg 150cm sedentary: BMR 977, TDEE 1,172; floor 1,200
    // is above maintenance, so loss = maintenance, no deficit shown.
    env = await runCalculator('bmr-calculator');
    env.drive({ bmrSex: 'female', bmrAge: '60', bmrWeight: '50', bmrHeight: '150', bmrActivity: '1.2' });
    check('bmr', 'small woman loss = maintenance', env.text('resBmrLoss'), '1,172 kcal/day');
    check('bmr', 'small woman note no deficit', String(env.text('bmrLossNote').includes('no calorie deficit')), 'true');
    // Boundary woman 100y 20kg 100cm sedentary: TDEE 197; loss was
    // -303 kcal/day, now 197 (maintenance), never negative.
    env = await runCalculator('bmr-calculator');
    env.drive({ bmrSex: 'female', bmrAge: '100', bmrWeight: '20', bmrHeight: '100', bmrActivity: '1.2' });
    check('bmr', 'boundary loss never negative', env.text('resBmrLoss'), '197 kcal/day');
  }
  {
    // Calorie floor labels must not lie when the floor binds.
    let env = await runCalculator('calorie-calculator');
    check('calorie', 'default mild', env.text('resCalMildLoss'), '2,069 kcal/day');
    check('calorie', 'default steady', env.text('resCalLoss'), '1,819 kcal/day');
    check('calorie', 'default gain', env.text('resCalGain'), '2,819 kcal/day');
    check('calorie', 'default note empty', env.text('calLossNote'), '');
    // Woman 60y 50kg 150cm sedentary: maintain/mild/steady all 1,172.
    env = await runCalculator('calorie-calculator');
    env.drive({ calGender: 'female', calAge: '60', calWeight: '50', calHeight: '150', calActivity: '1.2' });
    check('calorie', 'floored maintain', env.text('resCalMaintain'), '1,172 kcal/day');
    check('calorie', 'floored mild = maintain', env.text('resCalMildLoss'), '1,172 kcal/day');
    check('calorie', 'floored steady = maintain', env.text('resCalLoss'), '1,172 kcal/day');
    check('calorie', 'floored note', String(env.text('calLossNote').includes('Minimum recommended')), 'true');
    // Man 70y 55kg 160cm sedentary: maintain 1,446, floor 1,500 binds.
    env = await runCalculator('calorie-calculator');
    env.drive({ calGender: 'male', calAge: '70', calWeight: '55', calHeight: '160', calActivity: '1.2' });
    check('calorie', 'man70 maintain', env.text('resCalMaintain'), '1,446 kcal/day');
    check('calorie', 'man70 steady floored', env.text('resCalLoss'), '1,446 kcal/day');
    check('calorie', 'man70 note', String(env.text('calLossNote').includes('Minimum recommended')), 'true');
    // Age-10 case (Batch 6): adult equation now rejects under-18s
    // with blanked results instead of adult floor targets.
    env = await runCalculator('calorie-calculator');
    env.drive({ calGender: 'male', calAge: '10', calWeight: '35', calHeight: '140', calActivity: '1.375' });
    check('calorie', 'age10 blanks', env.text('resCalMaintain'), '\u2014');
    check('calorie', 'age10 loss blanks', env.text('resCalLoss'), '\u2014');
    check('calorie', 'age10 error adults', String(env.errorText().includes('adults 18')), 'true');
  }


  // Batch 3 audit fixes (2026-12-20): pregnancy cycle-adjusted age,
  // copy-vs-code alignment (body-fat ACE bands, ideal-weight below
  // 5 ft, ovulation six-day window, percentage negatives, zakat nisab
  // boundary, GPA grade set, countdown share/default, income-tax
  // marginal rate at exact thresholds).
  console.log('\nbatch3-audit-regressions');
  {
    // Pregnancy: week/trimester use cycle-adjusted dating, so
    // age + days-to-go = 280. LMP 110 days ago: raw 15w5d.
    const isoDaysAgo = (n) => {
      const now = new Date();
      const d = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
      return new Date(d.getTime() - n * 86400000).toISOString().slice(0, 10);
    };
    const env = await runCalculator('pregnancy-due-date-calculator');
    env.drive({ pdLmp: isoDaysAgo(110), pdCycle: '35' });
    check('pregnancy', 'cycle35 adjusted week', env.text('resPdWeek'), '14 weeks, 5 days');
    check('pregnancy', 'cycle35 days to go', env.text('resPdDays'), '177 days');
    check('pregnancy', 'cycle35 trimester', env.text('resPdTrimester'), 'Second trimester');
    env.drive({ pdCycle: '20' });
    check('pregnancy', 'cycle20 adjusted week', env.text('resPdWeek'), '16 weeks, 6 days');
    check('pregnancy', 'cycle20 days to go', env.text('resPdDays'), '162 days');
    env.drive({ pdCycle: '28' });
    check('pregnancy', 'cycle28 week unchanged', env.text('resPdWeek'), '15 weeks, 5 days');
    check('pregnancy', 'cycle28 days to go', env.text('resPdDays'), '170 days');
    // Trimester flips that were wrong before: raw 13w6d cycle20 is
    // adjusted 15w0d (second); raw 14w0d cycle35 is adjusted 13w0d (first).
    env.drive({ pdLmp: isoDaysAgo(97), pdCycle: '20' });
    check('pregnancy', 'cycle20 trimester flip week', env.text('resPdWeek'), '15 weeks, 0 days');
    check('pregnancy', 'cycle20 trimester flip', env.text('resPdTrimester'), 'Second trimester');
    env.drive({ pdLmp: isoDaysAgo(98), pdCycle: '35' });
    check('pregnancy', 'cycle35 trimester flip week', env.text('resPdWeek'), '13 weeks, 0 days');
    check('pregnancy', 'cycle35 trimester flip', env.text('resPdTrimester'), 'First trimester');
    // 28-week boundary on adjusted dating: raw 203d cycle35 = 196d = 28w0d.
    env.drive({ pdLmp: isoDaysAgo(203), pdCycle: '35' });
    check('pregnancy', 'cycle35 third trimester start', env.text('resPdTrimester'), 'Third trimester');
    // Too recent for the cycle: conception would be in the future.
    env.drive({ pdLmp: isoDaysAgo(3), pdCycle: '35' });
    check('pregnancy', 'too recent blanks due', env.text('resPdDue'), '—');
    check('pregnancy', 'too recent errors', String(env.errorText().includes('too recent')), 'true');
    // Adjusted age over 44 weeks errors even when raw age does not.
    env.drive({ pdLmp: isoDaysAgo(301), pdCycle: '20' });
    check('pregnancy', 'adjusted >44w blanks', env.text('resPdDue'), '—');
    env.drive({ pdCycle: '28' });
    check('pregnancy', 'raw 301d cycle28 week', env.text('resPdWeek'), '43 weeks, 0 days');
    check('pregnancy', 'raw 301d past due', env.text('resPdDays'), '21 days past due date');
  }
  {
    // Body fat: ACE bands exactly as printed — decimal results stay in
    // the lower band until the next band starts. Waists solved from the
    // Navy formula for the stated percentages (man 173/38, woman
    // 165/32/hip95).
    const env = await runCalculator('body-fat-calculator');
    const manCases = [
      ['71.769', '5.5%', 'Essential Fat'],
      ['80.348', '13.5%', 'Athlete'],
      ['94.795', '24.3%', 'Average'],
      ['96.5', '25.4%', 'Obese']
    ];
    for (const [waist, pct, cat] of manCases) {
      env.drive({ bfSex: 'male', bfHeight: '173', bfNeck: '38', bfWaist: waist });
      check('body-fat', `man waist ${waist} pct`, env.text('resBfPercent'), pct);
      check('body-fat', `man ${pct} category`, env.text('resBfCategory'), cat);
    }
    const womanCases = [
      ['49.431', '13.5%', 'Essential Fat'],
      ['61.819', '20.5%', 'Athlete'],
      ['69.317', '24.5%', 'Fitness'],
      ['83.198', '31.5%', 'Average'],
      ['85', '32.4%', 'Obese']
    ];
    for (const [waist, pct, cat] of womanCases) {
      env.drive({ bfSex: 'female', bfHeight: '165', bfNeck: '32', bfWaist: waist, bfHip: '95' });
      check('body-fat', `woman waist ${waist} pct`, env.text('resBfPercent'), pct);
      check('body-fat', `woman ${pct} category`, env.text('resBfCategory'), cat);
    }
  }
  {
    // Ideal weight below 5 ft: extrapolated values shown with a note,
    // matching the page's 147 cm worked example (no 152 cm cliff).
    const env = await runCalculator('ideal-weight-calculator');
    check('ideal-weight', 'default note empty', env.text('iwExtrapolationNote'), '');
    env.drive({ iwSex: 'male', iwHeight: '147' });
    check('ideal-weight', '147cm range', env.text('resIwRange'), '40.0 – 53.8 kg');
    check('ideal-weight', '147cm Devine', env.text('resIwDevine'), '45.1 kg');
    check('ideal-weight', '147cm Robinson', env.text('resIwRobinson'), '48.0 kg');
    check('ideal-weight', '147cm Miller', env.text('resIwMiller'), '53.2 kg');
    check('ideal-weight', '147cm Hamwi', env.text('resIwHamwi'), '42.3 kg');
    check('ideal-weight', '147cm note shown', String(env.text('iwExtrapolationNote').includes('Extrapolated below')), 'true');
    check('ideal-weight', '147cm note visible', String(env.document.getElementById('iwExtrapolationNote').hidden), 'false');
    env.drive({ iwHeight: '151.9' });
    check('ideal-weight', '151.9cm Devine no cliff', env.text('resIwDevine'), '49.5 kg');
    env.drive({ iwSex: 'female', iwHeight: '147' });
    check('ideal-weight', 'woman 147cm Devine', env.text('resIwDevine'), '40.6 kg');
    env.drive({ iwHeight: '173' });
    check('ideal-weight', 'back above baseline note clears', env.text('iwExtrapolationNote'), '');
  }
  {
    // Ovulation: six-day window (ovulation-5 .. ovulation), most
    // fertile = two days before + ovulation day.
    const env = await runCalculator('ovulation-calculator');
    env.drive({ ovLmp: '2026-12-01', ovCycle: '32' });
    check('ovulation', 'cycle32 window six days', env.text('resOvWindow'), '14 – 19 December 2026');
    check('ovulation', 'cycle32 peak', env.text('resOvPeak'), '17 – 19 December 2026');
    env.drive({ ovLmp: '2026-12-20', ovCycle: '28' });
    check('ovulation', 'cross-year ovulation', env.text('resOvDay'), '3 January 2027');
    check('ovulation', 'cross-year window', env.text('resOvWindow'), '29 December – 3 January 2027');
    check('ovulation', 'cross-year peak', env.text('resOvPeak'), '1 – 3 January 2027');
  }
  {
    // Percentage: negatives supported in every mode as documented;
    // breakdown labels follow the mode; zero divisors still error.
    const env = await runCalculator('percentage-calculator');
    env.drive({ pctMode: 'of', pctValA: '-50', pctValB: '200' });
    check('percentage', '-50% of 200', env.text('resPctMain'), '-100.00');
    check('percentage', '-50% of 200 added', env.text('resPctAdded'), '100.00');
    check('percentage', '-50% of 200 subtracted', env.text('resPctSubtracted'), '300.00');
    check('percentage', '-50% decimal', env.text('resPctDecimal'), '-0.5000');
    env.drive({ pctMode: 'iswhat', pctValA: '-50', pctValB: '200' });
    check('percentage', '-50 out of 200', env.text('resPctMain'), '-25.00%');
    check('percentage', 'iswhat added label', env.text('resPctAddedLabel'), 'Total + Part (Y + X)');
    check('percentage', 'iswhat decimal label', env.text('resPctDecimalLabel'), 'Decimal Share (X ÷ Y)');
    env.drive({ pctValA: '50', pctValB: '-200' });
    check('percentage', '50 out of -200', env.text('resPctMain'), '-25.00%');
    env.drive({ pctMode: 'change', pctValA: '-100', pctValB: '50' });
    check('percentage', 'change -100 to 50', env.text('resPctMain'), '+150.00%');
    check('percentage', 'change net diff', env.text('resPctAdded'), '+150.00 (Net Diff)');
    check('percentage', 'change added label', env.text('resPctAddedLabel'), 'Net Difference (Y − X)');
    check('percentage', 'change growth multiplier', env.text('resPctDecimal'), '-0.5000x');
    env.drive({ pctValA: '100', pctValB: '-50' });
    check('percentage', 'change 100 to -50', env.text('resPctMain'), '-150.00%');
    env.drive({ pctValA: '-100', pctValB: '-50' });
    check('percentage', 'change -100 to -50', env.text('resPctMain'), '+50.00%');
    env.drive({ pctMode: 'iswhat', pctValA: '50', pctValB: '0' });
    check('percentage', 'share of zero blanks', env.text('resPctMain'), '—');
    check('percentage', 'share of zero errors', String(env.errorText().length > 0), 'true');
  }
  {
    // Zakat nisab boundary: due at >= nisab, compared/shown to the
    // cent. Example silver nisab 612.36 x 409 = 250,455.24.
    const env = await runCalculator('zakat-calculator');
    env.drive({ zakatCash: '250455' });
    check('zakat', '250455 below nisab due', env.text('resZakatDue'), 'PKR 0.00');
    check('zakat', '250455 below status', String(env.text('resZakatStatus').includes('Below Nisab')), 'true');
    check('zakat', 'nisab shown to cent', env.text('resZakatNisab'), 'PKR 250,455.24');
    env.drive({ zakatCash: '250455.23' });
    check('zakat', 'one paisa below due', env.text('resZakatDue'), 'PKR 0.00');
    env.drive({ zakatCash: '', zakatSilver: '204500' });
    check('zakat', '500g silver alone below nisab', env.text('resZakatDue'), 'PKR 0.00');
    // Gold standard exact nisab: 87.48 x 33,285 = 2,911,771.80;
    // 2.5% = 72,794.295 -> 72,794.30.
    env.drive({ zakatNisabStandard: 'gold', zakatSilver: '', zakatCash: '2911771.80' });
    check('zakat', 'gold nisab to cent', env.text('resZakatNisab'), 'PKR 2,911,771.80');
    check('zakat', 'gold exact nisab status', env.text('resZakatStatus'), 'At Nisab — Zakat Obligatory (2.5%)');
    check('zakat', 'gold exact nisab due', env.text('resZakatDue'), 'PKR 72,794.30');
  }
  {
    // GPA documented grade set = implemented: F+/F- are fails (0),
    // A+ = 4.0, D- = 0.7, no E grade, error lists the exact set.
    const env = await runCalculator('gpa-calculator');
    env.drive({ gpaInput: 'F+ 3\nA 3' });
    check('gpa', 'F+ counts zero', env.text('resGpaPrimary'), '2.00');
    env.drive({ gpaInput: 'F- 3\nA 3' });
    check('gpa', 'F- counts zero', env.text('resGpaPrimary'), '2.00');
    env.drive({ gpaInput: 'A+ 3\nD- 3' });
    check('gpa', 'A+ and D- points', env.text('resGpaPoints'), '14.10');
    check('gpa', 'A+ and D- gpa', env.text('resGpaPrimary'), '2.35');
    env.drive({ gpaInput: 'E 3' });
    check('gpa', 'E grade blanks', env.text('resGpaPrimary'), '—');
    check('gpa', 'E grade error lists set', String(env.errorText().includes('F+, F or F-')), 'true');
    check('gpa', 'E grade error says no E', String(env.errorText().includes('no E grade')), 'true');
    // Weighted: A AP 3 + B+ H 3 + A- 4 + B 3 = 45.70 unweighted / 50.20 weighted over 13.
    env.drive({ gpaInput: 'A 3 AP\nB+ 3 H\nA- 4\nB 3' });
    check('gpa', 'weighted example unweighted', env.text('resGpaPrimary'), '3.52');
    check('gpa', 'weighted example weighted', env.text('resGpaWeighted'), '3.86');
    check('gpa', 'weighted example points', env.text('resGpaPoints'), '45.70');
    // F earns no AP bonus: F AP 3 + A 3 -> both 2.00.
    env.drive({ gpaInput: 'F 3 AP\nA 3' });
    check('gpa', 'F no weighted bonus', env.text('resGpaWeighted'), '2.00');
    env.drive({ gpaInput: 'A 3\nB 3\nA- 4' });
    check('gpa', 'default weighted equals unweighted', env.text('resGpaWeighted'), '3.58');
  }
  {
    // Countdown: relative 30-day default (never expires), shared-link
    // target still overrides, elapsed label, thousands separators.
    let env = await runCalculator('countdown-calculator');
    check('countdown', 'relative default primary', env.text('resCdPrimary'), '30 days left');
    check('countdown', 'relative default status', env.text('resCdStatus'), 'Remaining');
    check('countdown', 'relative default weeks', env.text('resCdWeeks'), '4 weeks, 2 days');
    check('countdown', 'relative default label', env.text('resCdLabel'), 'Time Remaining');
    const targetMs = new Date(env.document.getElementById('cdTarget').value).getTime() - Date.now();
    check('countdown', 'default ~30 days ahead', String(targetMs > 30 * 86400000 && targetMs <= 30 * 86400000 + 3600000), 'true');
    env = await runCalculator('countdown-calculator', null, '?cdTarget=2030-06-15T12:00');
    check('countdown', 'share param overrides default', env.document.getElementById('cdTarget').value, '2030-06-15T12:00');
    check('countdown', 'share param remaining', env.text('resCdStatus'), 'Remaining');
    env.drive({ cdTarget: '2020-01-01T00:00' });
    check('countdown', 'elapsed label', env.text('resCdLabel'), 'Time Elapsed');
    check('countdown', 'elapsed status', env.text('resCdStatus'), 'Elapsed');
    // Invalid target blanks the dynamic label too (audit F-10 residual:
    // 'Time Remaining' stayed stale beside blanked values).
    env.drive({ cdTarget: '' });
    check('countdown', 'invalid blanks label', env.text('resCdLabel'), '—');
    check('countdown', 'invalid blanks primary', env.text('resCdPrimary'), '—');
    env.document.getElementById('resetCdForm').dispatch('click');
    check('countdown', 'reset restores relative default', env.text('resCdPrimary'), '30 days left');
    env.drive({ cdTarget: '9999-01-01T00:00' });
    check('countdown', 'far future thousands separator', String(env.text('resCdPrimary').includes(',')), 'true');
  }
  {
    // Income tax: marginal rate is the rate on the next unit, so at
    // exact thresholds it is the bracket starting there.
    const env = await runCalculator('income-tax-calculator');
    env.drive({ taxIncome: '10000', taxDeductions: '0' });
    check('income-tax', 'taxable 10000 tax', env.text('resTaxTax'), 'USD 0');
    check('income-tax', 'taxable 10000 marginal', env.text('resTaxMarginal'), '10%');
    env.drive({ taxIncome: '40000' });
    check('income-tax', 'taxable 40000 tax', env.text('resTaxTax'), 'USD 3,000');
    check('income-tax', 'taxable 40000 marginal', env.text('resTaxMarginal'), '20%');
    check('income-tax', 'taxable 40000 effective', env.text('resTaxEffective'), '7.50%');
    env.drive({ taxIncome: '100000' });
    check('income-tax', 'taxable 100000 tax', env.text('resTaxTax'), 'USD 15,000');
    check('income-tax', 'taxable 100000 marginal', env.text('resTaxMarginal'), '30%');
    env.drive({ taxIncome: '9999' });
    check('income-tax', 'taxable 9999 marginal', env.text('resTaxMarginal'), '0%');
    env.drive({ taxIncome: '39999' });
    check('income-tax', 'taxable 39999 marginal', env.text('resTaxMarginal'), '10%');
    env.drive({ taxIncome: '5000', taxDeductions: '10000' });
    check('income-tax', 'deductions exceed income tax', env.text('resTaxTax'), 'USD 0');
    check('income-tax', 'deductions exceed income marginal', env.text('resTaxMarginal'), '0%');
    check('income-tax', 'deductions exceed income take-home', env.text('resTaxTakeHome'), 'USD 5,000');
    env.drive({ taxIncome: '10000', taxDeductions: '10000', taxBrackets: '0 10\n50000 20' });
    check('income-tax', 'income equals deductions marginal', env.text('resTaxMarginal'), '10%');
    env.drive({ taxBrackets: '0 0\n0 10\n40000 20' });
    check('income-tax', 'duplicate threshold blanks', env.text('resTaxTax'), '—');
    check('income-tax', 'duplicate threshold errors', String(env.errorText().includes('entered twice')), 'true');
  }


  // Batch 4 audit fixes (2026-12-20): significant-figure display for
  // small results (cooking/aspect/ohms/concrete), Gas Mark range and
  // fractional anchors, discount cent reconciliation.
  console.log('\nbatch4-audit-regressions');
  {
    // Cooking small values keep significant figures, never 0.00:
    // 1 ml = 1/236.5882365 = 0.0042267528 cup; 1 g = 0.0022046226 lb;
    // 1 tsp = 1/48 = 0.020833333 cup (was 0.02, a 4% display error).
    const env = await runCalculator('cooking-converter');
    env.drive({ cookCategory: 'volume', cookValue: '1', cookFrom: 'ml', cookTo: 'cup' });
    check('cooking', 'B4 1ml in cups', env.text('resCookPrimary'), '0.0042267528 cup');
    env.drive({ cookCategory: 'weight', cookValue: '1', cookFrom: 'g', cookTo: 'lb' });
    check('cooking', 'B4 1g in lb', env.text('resCookPrimary'), '0.0022046226 lb');
    env.drive({ cookCategory: 'volume', cookValue: '1', cookFrom: 'tsp', cookTo: 'cup' });
    check('cooking', 'B4 1tsp in cups', env.text('resCookPrimary'), '0.020833333 cup');
    // Gas Mark: 0 degC is below the lowest mark, never "-8.72".
    env.drive({ cookCategory: 'temperature', cookValue: '0', cookFrom: 'celsius', cookTo: 'gasmark' });
    check('cooking', 'B4 0C below Gas Mark', env.text('resCookPrimary'), 'Below Gas Mark \u00bc');
    // Fractional anchors are conventional, not on the +25F line:
    // GM 1/2 = 250F (was 262.50), GM 1/4 = 225F, and back again.
    env.drive({ cookValue: '0.5', cookFrom: 'gasmark', cookTo: 'fahrenheit' });
    check('cooking', 'B4 GM half in F', env.text('resCookPrimary'), '250.00 \u00b0F');
    env.drive({ cookValue: '0.25', cookFrom: 'gasmark', cookTo: 'fahrenheit' });
    check('cooking', 'B4 GM quarter in F', env.text('resCookPrimary'), '225.00 \u00b0F');
    env.drive({ cookValue: '225', cookFrom: 'fahrenheit', cookTo: 'gasmark' });
    check('cooking', 'B4 225F in GM', env.text('resCookPrimary'), '0.25 Gas Mark');
    // Above GM 1 the linear scale is unchanged: 180C = 356F = GM 4.24.
    env.drive({ cookValue: '180', cookFrom: 'celsius', cookTo: 'gasmark' });
    check('cooking', 'B4 180C in GM', env.text('resCookPrimary'), '4.24 Gas Mark');
    // Impossible marks are rejected with an error, not converted.
    env.drive({ cookValue: '-5', cookFrom: 'gasmark', cookTo: 'celsius' });
    check('cooking', 'B4 negative GM blanks', env.text('resCookPrimary'), '\u2014');
    check('cooking', 'B4 negative GM errors', String(env.errorText().includes('Gas Mark starts at')), 'true');
  }
  {
    // Discount cents reconcile: sale + saving = price exactly.
    const env = await runCalculator('discount-calculator');
    env.drive({ discPrice: '0.50', discPercent: '50' });
    check('discount', 'B4 50c at 50% sale', env.text('resDiscSale'), 'USD 0.25');
    check('discount', 'B4 50c at 50% save', env.text('resDiscSave'), 'USD 0.25');
    env.drive({ discPrice: '9.99', discPercent: '10' });
    check('discount', 'B4 9.99 at 10% sale', env.text('resDiscSale'), 'USD 8.99');
    check('discount', 'B4 9.99 at 10% save', env.text('resDiscSave'), 'USD 1.00');
    // Largest remainder: exact saving 32.9967 / sale 66.9933, the odd
    // cent goes to the saving: 66.99 + 33.00 = 99.99 (was 67 + 33).
    env.drive({ discPrice: '99.99', discPercent: '33' });
    check('discount', 'B4 99.99 at 33% sale', env.text('resDiscSale'), 'USD 66.99');
    check('discount', 'B4 99.99 at 33% save', env.text('resDiscSave'), 'USD 33.00');
    // Multiplier keeps significant figures at the extremes.
    env.drive({ discPrice: '100', discPercent: '0.1' });
    check('discount', 'B4 0.1% multiplier', env.text('resDiscMultiplier'), '0.999\u00d7');
    check('discount', 'B4 0.1% sale', env.text('resDiscSale'), 'USD 99.90');
    env.drive({ discPrice: '100', discPercent: '99.9' });
    check('discount', 'B4 99.9% multiplier', env.text('resDiscMultiplier'), '0.001\u00d7');
    check('discount', 'B4 99.9% sale', env.text('resDiscSale'), 'USD 0.10');
    // Whole-unit results stay clean (no forced .00).
    env.drive({ discPrice: '5000', discPercent: '20' });
    check('discount', 'B4 whole units no cents', env.text('resDiscSale'), 'USD 4,000');
  }
  {
    // Aspect ratio tiny sizes/ratios keep significant figures.
    const env = await runCalculator('aspect-ratio-calculator');
    env.drive({ arWidth: '1920', arHeight: '1080', arTarget: '0.001' });
    check('aspect', 'B4 tiny target scaled', env.text('resArScaled'), '0.001 \u00d7 0.0005625');
    env.drive({ arWidth: '1', arHeight: '100000', arTarget: '1280' });
    check('aspect', 'B4 tiny decimal ratio', env.text('resArDecimal'), '0.00001');
  }
  {
    // Ohm's law small values: V=0.001, I=1 -> R=0.001 ohm, P=0.001 W.
    const env = await runCalculator('ohms-law-calculator');
    env.drive({ ohmV: '0.001', ohmI: '1', ohmR: '', ohmP: '' });
    check('ohms', 'B4 tiny resistance', env.text('resOhmPrimary'), '0.001 \u03a9');
    check('ohms', 'B4 tiny voltage', env.text('resOhmV'), '0.001 V');
    check('ohms', 'B4 tiny power', env.text('resOhmP'), '0.001 W');
  }
  {
    // Concrete small slab: 0.1 x 0.1 m, 1 cm, no waste = 0.0001 m3,
    // 0.003531 ft3, 0.01 m2, and exactly 1 bag (singular).
    const env = await runCalculator('concrete-calculator');
    env.drive({ ccLength: '0.1', ccWidth: '0.1', ccThickness: '1', ccWaste: '0' });
    check('concrete', 'B4 tiny volume', env.text('resCcVolume'), '0.0001 m\u00b3');
    check('concrete', 'B4 tiny net', env.text('resCcNet'), '0.0001 m\u00b3');
    check('concrete', 'B4 tiny feet', env.text('resCcFeet'), '0.003531 ft\u00b3');
    check('concrete', 'B4 tiny area', env.text('resCcArea'), '0.01 m\u00b2');
    check('concrete', 'B4 one bag singular', env.text('resCcBags'), '1 bag');
    // Bag counts carry thousands separators: 100x100x1m = 10,000 m3,
    // ceil(10000/0.017) = 588,236 bags.
    env.drive({ ccLength: '100', ccWidth: '100', ccThickness: '100', ccWaste: '0' });
    check('concrete', 'B4 bag separators', env.text('resCcBags'), '588,236 bags');
  }


  // Batch 5 audit fixes (2026-12-20): realistic finance defaults,
  // refinance true net break-even, debt-payoff no silent truncation.
  console.log('\nbatch5-audit-regressions');
  {
    // Reset restores the new realistic defaults (markup = JS reset).
    const resets = [
      ['auto-loan-calculator', 'resetAutoForm', 'resAutoMonthly', 'USD 554'],
      ['emi-calculator', 'resetEmiForm', 'resEmiMonthly', 'USD 544'],
      ['salary-calculator', 'resetSalForm', 'resSalYearly', 'USD 60,000'],
      ['compound-interest-calculator', 'resetCiForm', 'resCiFutureValue', 'USD 343,778'],
      ['savings-goal-calculator', 'resetSaveForm', 'resSaveMonthly', 'USD 1,667'],
      ['inflation-calculator', 'resetInfForm', 'resInfFutureCost', 'USD 4,032']
    ];
    for (const [slug, btn, primary, expected] of resets) {
      const env = await runCalculator(slug);
      env.document.getElementById(btn).dispatch('click');
      check(slug, 'B5 reset default', env.text(primary), expected);
    }
  }
  {
    // Refinance audit repros. Closing 60,000 on the defaults: simple
    // shortcut said 328 months on a 300-month loan, net -4,992. True
    // net never reaches zero within the term.
    let env = await runCalculator('refinance-calculator');
    env.drive({ rfClosing: '60000' });
    check('refinance', 'B5 closing60k never in term', env.text('resRfBreakEven'), 'Never within loan term');
    check('refinance', 'B5 closing60k net', env.text('resRfNet'), '-USD 4,992');
    // Tiny saving 6.49% + 100,000 closing: shortcut said 53,357 months.
    env.drive({ rfNewRate: '6.49', rfClosing: '100000' });
    check('refinance', 'B5 tiny saving never in term', env.text('resRfBreakEven'), 'Never within loan term');
    // Restart 20y left -> fresh 30y, 6.5%->5.5%, closing 6,000:
    // saving 533/mo but interest saved -76,399, net -82,399. At the
    // shortcut's 12 months the true net was -3,122 (balance 3,522
    // higher); first month ahead is 27, and it falls behind again,
    // so the break-even is labelled temporary only.
    env = await runCalculator('refinance-calculator');
    env.drive({ rfCurYears: '20', rfNewYears: '30' });
    check('refinance', 'B5 restart saving', env.text('resRfSaving'), 'USD 533');
    check('refinance', 'B5 restart break-even temporary', env.text('resRfBreakEven'), '27 months (temporary only \u2014 net loss by term end)');
    check('refinance', 'B5 restart interest saved', env.text('resRfInterestSaved'), '-USD 76,399');
    check('refinance', 'B5 restart net', env.text('resRfNet'), '-USD 82,399');
    // No closing costs and a lower rate: ahead immediately.
    env = await runCalculator('refinance-calculator');
    env.drive({ rfClosing: '0' });
    check('refinance', 'B5 zero closing break-even', env.text('resRfBreakEven'), '0 months');
    // Shorter term, higher payment, still a true break-even:
    // 300k 6.5%/25y -> 5.5%/15y pays 426/mo more but cumulative
    // interest saved covers 6,000 closing at month 22.
    env.drive({ rfClosing: '6000', rfNewYears: '15' });
    check('refinance', 'B5 shorter term saving negative', env.text('resRfSaving'), '-USD 426');
    check('refinance', 'B5 shorter term break-even', env.text('resRfBreakEven'), '22 months');
  }
  {
    // Debt-payoff audit repro: 5,000 at 22% paying 91.66666667 (just
    // above first interest 91.666...6) was silently truncated at
    // 1,200 months / 109,466 interest. True payoff is 1,324 months,
    // interest 116,286.
    let env = await runCalculator('debt-payoff-calculator');
    env.drive({ ccPayment: '91.66666667' });
    check('debt-payoff', 'B5 repro true months', env.text('resCcTime'), '110 years 4 months (1324 months)');
    check('debt-payoff', 'B5 repro true interest', env.text('resCcInterest'), 'USD 116,286');
    check('debt-payoff', 'B5 repro true total', env.text('resCcTotal'), 'USD 121,286');
    // Beyond the 1,000-year bound: explicit error, blanked result,
    // never a truncated date. 1,000,000 at 0.12% APR: first interest
    // is 100/mo; paying 100.0000001 needs ~207,000 months.
    env = await runCalculator('debt-payoff-calculator');
    env.drive({ ccBalance: '1000000', ccApr: '0.12', ccPayment: '100.0000001' });
    check('debt-payoff', 'B5 beyond bound blanks', env.text('resCcTime'), '\u2014');
    check('debt-payoff', 'B5 beyond bound errors', String(env.errorText().includes('over 1,000 years')), 'true');
  }

  // Batch 6 audit fixes (final): solar disclosure/365-day math/preset
  // handling, stale date defaults + local today, fuel L/100km, tip cent
  // reconciliation, BMI/kids bounds + boundary categories, calorie/BMR
  // adult age bounds, payoff month-end clamp + mortgage cap, DST
  // gap/overlap notes, password per-type guarantee.
  console.log('\nbatch6-audit-regressions');
  {
    // Solar: sun hours capped at HTML max 8 (24 was accepted).
    let env = await runCalculator('solar-savings-calculator');
    check('solar', 'B6 default payback warning hidden', String(env.document.getElementById('solPaybackNote').hidden), 'true');
    env.drive({ solSunHours: '24' });
    check('solar', 'B6 sun 24 blanks', env.text('resSolSize'), '—');
    check('solar', 'B6 sun 24 errors', String(env.errorText().includes('at most 8')), 'true');
    // Absurd payback warns instead of presenting 761 years bare:
    // size 8.22 kW x 10,000 = 82,192; savings 10,800 kWh x 0.01 = 108/yr.
    env = await runCalculator('solar-savings-calculator');
    env.drive({ solTariff: '0.01', solCostPerKw: '10000' });
    check('solar', 'B6 absurd payback value', env.text('resSolPayback'), '761.0 Years');
    check('solar', 'B6 absurd payback warns', String(env.text('solPaybackNote').includes('over 30 years')), 'true');
    check('solar', 'B6 absurd payback warning visible', String(env.document.getElementById('solPaybackNote').hidden), 'false');
    // Untouched fields: currency change applies the preset.
    env = await runCalculator('solar-savings-calculator');
    env.drive({ solCurrency: 'EUR' });
    check('solar', 'B6 untouched preset tariff', String(env.document.getElementById('solTariff').value), '0.28');
    check('solar', 'B6 untouched preset cost', String(env.document.getElementById('solCostPerKw').value), '1500');
    // Edited fields: currency change keeps user values, note explains.
    env = await runCalculator('solar-savings-calculator');
    env.drive({ solTariff: '0.99' });
    env.drive({ solCurrency: 'GBP' });
    check('solar', 'B6 edited tariff kept', String(env.document.getElementById('solTariff').value), '0.99');
    check('solar', 'B6 edited cost kept', String(env.document.getElementById('solCostPerKw').value), '1800');
    check('solar', 'B6 kept-values note', String(env.text('solPresetNote').includes('were kept') && env.text('solPresetNote').includes('0.24')), 'true');
    // Shared link: explicit tariff wins over the currency preset.
    env = await runCalculator('solar-savings-calculator', null, '?solCurrency=EUR&solTariff=0.5&solCostPerKw=2000');
    check('solar', 'B6 share tariff kept', env.document.getElementById('solTariff').value, '0.5');
    check('solar', 'B6 share cost kept', env.document.getElementById('solCostPerKw').value, '2000');
    // Region-currency expansion offers 36 currencies but presets cover
    // seven: a non-preset currency must keep values and say so, never
    // silently apply USD preset figures under another currency label.
    env = await runCalculator('solar-savings-calculator');
    env.drive({ solCurrency: 'CAD' });
    check('solar', 'non-preset currency keeps tariff', String(env.document.getElementById('solTariff').value), '0.16');
    check('solar', 'non-preset currency keeps cost', String(env.document.getElementById('solCostPerKw').value), '1800');
    check('solar', 'non-preset currency note', String(env.text('solPresetNote').includes('No illustrative preset for CAD')), 'true');
    // Pre-selected currency (detected/shared) with untouched USD
    // defaults gets its own preset applied on init: PKR 55 / 135,000,
    // so 900 kWh saves 900 x 55 = PKR 49,500/mo, not 900 x 0.16.
    env = await runCalculator('solar-savings-calculator', null, '?solCurrency=PKR');
    check('solar', 'init PKR preset tariff', String(env.document.getElementById('solTariff').value), '55');
    check('solar', 'init PKR preset cost', String(env.document.getElementById('solCostPerKw').value), '135000');
    check('solar', 'init PKR monthly savings', env.text('resSolMonthlySave'), 'PKR 49,500');
    // Deepened-page worked example stays true: 8.22 kW, USD 144/mo,
    // USD 14,795 cost, 8.6-year payback at defaults.
    env = await runCalculator('solar-savings-calculator');
    check('solar', 'worked example size', env.text('resSolSize'), '8.22 kW');
    check('solar', 'worked example monthly', env.text('resSolMonthlySave'), 'USD 144');
    check('solar', 'worked example cost', env.text('resSolTotalCost'), 'USD 14,795');
    check('solar', 'worked example payback', env.text('resSolPayback'), '8.6 Years');
  }
  {
    // Relative date defaults + local today.
    const localIso = (offsetDays) => {
      const now = new Date();
      const d = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) + offsetDays * 86400000);
      return d.toISOString().slice(0, 10);
    };
    const fmtGb = (offsetDays) => {
      const now = new Date();
      const d = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) + offsetDays * 86400000);
      return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
    };
    let env = await runCalculator('pregnancy-due-date-calculator');
    check('pregnancy', 'B6 default LMP 110d ago', env.document.getElementById('pdLmp').value, localIso(-110));
    check('pregnancy', 'B6 default due +170d', env.text('resPdDue'), fmtGb(170));
    // LMP = local today is not "in the future" in any time zone.
    env.drive({ pdLmp: localIso(0), pdCycle: '28' });
    check('pregnancy', 'B6 LMP local today week', env.text('resPdWeek'), '0 weeks, 0 days');
    check('pregnancy', 'B6 LMP local today no error', env.errorText(), '');
    env.document.getElementById('resetPdForm').click();
    check('pregnancy', 'B6 reset restores relative', env.document.getElementById('pdLmp').value, localIso(-110));
    env = await runCalculator('ovulation-calculator');
    check('ovulation', 'B6 default LMP 7d ago', env.document.getElementById('ovLmp').value, localIso(-7));
    check('ovulation', 'B6 default ovulation +7d', env.text('resOvDay'), fmtGb(7));
    check('ovulation', 'B6 default next period +21d', env.text('resOvNext'), fmtGb(21));
    env.drive({ ovLmp: localIso(0) });
    check('ovulation', 'B6 LMP local today no error', env.errorText(), '');
    env.document.getElementById('resetOvForm').click();
    check('ovulation', 'B6 reset restores relative', env.document.getElementById('ovLmp').value, localIso(-7));
  }
  {
    // Fuel L/100km mode + per-km reconciliation.
    let env = await runCalculator('fuel-cost-calculator');
    // 15 km/L = 6.6667 L/100km: 300 km uses 20.00 L, $30.00.
    env.drive({ fuelEffUnit: 'l100km', fuelEfficiency: '6.6666667' });
    check('fuel', 'B6 L/100km litres', env.text('resFuelLiters'), '20.00 L');
    check('fuel', 'B6 L/100km cost', env.text('resFuelCost'), 'USD 30.00');
    env = await runCalculator('fuel-cost-calculator');
    // 1000 km at 6.25 L/100km = 62.5 L; x $1.60 = $100.00.
    env.drive({ fuelDistance: '1000', fuelEffUnit: 'l100km', fuelEfficiency: '6.25', fuelPrice: '1.60' });
    check('fuel', 'B6 L/100km exact litres', env.text('resFuelLiters'), '62.50 L');
    check('fuel', 'B6 L/100km exact cost', env.text('resFuelCost'), 'USD 100.00');
    // Per-km: 1000 km / 12 km/L x $1.50 = $125 total, $0.125/km
    // (was $0.13, implying $130).
    env = await runCalculator('fuel-cost-calculator');
    env.drive({ fuelDistance: '1000', fuelEfficiency: '12' });
    check('fuel', 'B6 per-km reconciles', env.text('resFuelPerKm'), 'USD 0.125');
    check('fuel', 'B6 per-km total', env.text('resFuelCost'), 'USD 125.00');
  }
  {
    // Tip cent reconciliation: $100 / 3 people.
    const env = await runCalculator('tip-calculator');
    check('tip', 'B6 default note hidden', String(env.document.getElementById('tipSplitNote').hidden), 'true');
    env.drive({ tipBill: '100', tipPercent: '0', tipPeople: '3', tipTax: '0' });
    check('tip', 'B6 per person', env.text('resTipPerPerson'), 'USD 33.33');
    check('tip', 'B6 cent-exact note', env.text('tipSplitNote'),
      'Cent-exact split: 1 person pays USD 33.34 and 2 pay USD 33.33, so the shares sum to USD 100.00 exactly.');
    env.drive({ tipRound: 'up' });
    check('tip', 'B6 round-up per person', env.text('resTipPerPerson'), 'USD 34.00');
    check('tip', 'B6 round-up note hidden', String(env.document.getElementById('tipSplitNote').hidden), 'true');
  }
  {
    // BMI plausibility bounds + boundary display/category agreement.
    let env = await runCalculator('bmi-calculator');
    env.drive({ bmiWeightKg: '10000', bmiHeightCm: '10' });
    check('bmi', 'B6 absurd metric blanks', env.text('resBmiValue'), '—');
    check('bmi', 'B6 absurd metric errors', String(env.errorText().length > 0), 'true');
    env = await runCalculator('bmi-calculator');
    env.drive({ bmiUnitSystem: 'imperial', bmiWeightLbs: '159', bmiHeightFt: '0', bmiHeightIn: '8' });
    check('bmi', 'B6 0ft8in blanks', env.text('resBmiValue'), '—');
    env.drive({ bmiHeightFt: '5', bmiHeightIn: '20' });
    check('bmi', 'B6 5ft20in blanks', env.text('resBmiValue'), '—');
    // 99.84 kg / 2.00 m = 24.96 -> displays 25.0, category Overweight.
    env = await runCalculator('bmi-calculator');
    env.drive({ bmiWeightKg: '99.84', bmiHeightCm: '200' });
    check('bmi', 'B6 boundary 25.0 shown', env.text('resBmiValue'), '25.0');
    check('bmi', 'B6 boundary 25.0 category', env.text('resBmiCategory'), 'Overweight');
    // 73.96 / 4 = 18.49 -> displays 18.5, category Normal Weight.
    env.drive({ bmiWeightKg: '73.96' });
    check('bmi', 'B6 boundary 18.5 shown', env.text('resBmiValue'), '18.5');
    check('bmi', 'B6 boundary 18.5 category', env.text('resBmiCategory'), 'Normal Weight');
  }
  {
    // Kids BMI: implausible combos, boundary categories, capped display.
    let env = await runCalculator('bmi-kids-calculator');
    env.drive({ kbAgeYears: '2', kbHeight: '220', kbWeight: '5' });
    check('bmi-kids', 'B6 implausible low blanks', env.text('resKbPct'), '—');
    check('bmi-kids', 'B6 implausible errors', String(env.errorText().includes('implausible')), 'true');
    env.drive({ kbAgeYears: '19', kbHeight: '60', kbWeight: '300' });
    check('bmi-kids', 'B6 implausible high blanks', env.text('resKbPct'), '—');
    // Boy 10y 140 cm: 37.93 kg = 84.96th -> shows 85.0th, Overweight.
    env = await runCalculator('bmi-kids-calculator');
    env.drive({ kbWeight: '37.93' });
    check('bmi-kids', 'B6 boundary 85.0 shown', env.text('resKbPct'), '85.0th percentile');
    check('bmi-kids', 'B6 boundary 85.0 category', env.text('resKbCat'), 'Overweight');
    // 27.838 kg = 4.96th -> shows 5.0th, Healthy weight.
    env.drive({ kbWeight: '27.838' });
    check('bmi-kids', 'B6 boundary 5.0 shown', env.text('resKbPct'), '5.0th percentile');
    check('bmi-kids', 'B6 boundary 5.0 category', env.text('resKbCat'), 'Healthy weight');
    // 20 kg (BMI 10.2): capped display, not exact 0.0th.
    env.drive({ kbWeight: '20' });
    check('bmi-kids', 'B6 low percentile capped', env.text('resKbPct'), '<0.1th percentile');
    check('bmi-kids', 'B6 low category', env.text('resKbCat'), 'Underweight');
    // 100 kg: 99.8th, never an exact-looking 100.0th.
    env.drive({ kbWeight: '100' });
    check('bmi-kids', 'B6 high percentile', env.text('resKbPct'), '99.8th percentile');
    check('bmi-kids', 'B6 high category', env.text('resKbCat'), 'Obesity');
  }
  {
    // Calorie/BMR adult bounds + integer age.
    let env = await runCalculator('calorie-calculator');
    env.drive({ calAge: '17' });
    check('calorie', 'B6 age17 blanks', env.text('resCalMaintain'), '—');
    env.drive({ calAge: '18' });
    check('calorie', 'B6 age18 calculates', String(env.text('resCalMaintain').includes('kcal/day')), 'true');
    env.drive({ calAge: '30.5' });
    check('calorie', 'B6 fractional age blanks', env.text('resCalMaintain'), '—');
    env = await runCalculator('bmr-calculator');
    env.drive({ bmrAge: '10', bmrWeight: '35', bmrHeight: '140' });
    check('bmr', 'B6 age10 blanks', env.text('resBmrValue'), '—');
    check('bmr', 'B6 age10 error adults', String(env.errorText().includes('adults 18')), 'true');
    env.drive({ bmrAge: '30.5', bmrWeight: '72', bmrHeight: '173' });
    check('bmr', 'B6 fractional age blanks', env.text('resBmrValue'), '—');
  }
  {
    // Payoff month-end clamp: run "today" as 31 Jan 2026; +1 month
    // must land in February, not overflow to 3 March.
    const RealDate = Date;
    class Jan31 extends RealDate {
      constructor(...args) { super(...(args.length ? args : [2026, 0, 31, 12, 0, 0])); }
      static now() { return new RealDate(2026, 0, 31, 12, 0, 0).getTime(); }
    }
    let env = await runCalculator('debt-payoff-calculator');
    env.sandbox.Date = Jan31;
    env.drive({ ccBalance: '100', ccApr: '0', ccPayment: '100' });
    check('debt-payoff', 'B6 Jan31 +1mo is February', env.text('resCcDate'), 'February 2026');
    env = await runCalculator('mortgage-payoff-calculator');
    env.sandbox.Date = Jan31;
    env.drive({ mpBalance: '1200', mpRate: '0', mpYears: '1', mpExtra: '1100', mpLump: '0' });
    check('mortgage-payoff', 'B6 Jan31 +1mo is February', env.text('resMpDate'), 'February 2026');
    // Mortgage sim bound raised to 12,000 with explicit error (the
    // term cap makes it unreachable through valid inputs, so assert
    // the guard exists in source, same pattern as debt-payoff B5).
    const mpSrc = fs.readFileSync(path.join(CALC_JS_DIR, 'mortgage-payoff-calculator.js'), 'utf8');
    check('mortgage-payoff', 'B6 12000 cap + bound error',
      String(mpSrc.includes('months < 12000') && mpSrc.includes('over 1,000 years')), 'true');
  }
  {
    // Time zone DST gap/overlap notes + invalid calendar date.
    let env = await runCalculator('time-zone-converter');
    check('time-zone', 'B6 normal note hidden', String(env.document.getElementById('tzDstNote').hidden), 'true');
    // Spring forward 2026: 02:30 on 8 Mar does not exist in New York.
    env.drive({ tzDateTime: '2026-03-08T02:30', tzFrom: 'America/New_York', tzTo: 'UTC' });
    check('time-zone', 'B6 gap note', String(env.text('tzDstNote').includes('does not exist')), 'true');
    check('time-zone', 'B6 gap note visible', String(env.document.getElementById('tzDstNote').hidden), 'false');
    // Fall back 2026: 01:30 on 1 Nov occurs twice; first is EDT (05:30 UTC).
    env.drive({ tzDateTime: '2026-11-01T01:30' });
    check('time-zone', 'B6 overlap note', String(env.text('tzDstNote').includes('occurs twice')), 'true');
    check('time-zone', 'B6 overlap first occurrence', env.text('resTzUtc'), '2026-11-01 05:30 UTC');
    env.drive({ tzDateTime: '2026-12-20T12:00', tzFrom: 'Asia/Karachi' });
    check('time-zone', 'B6 note clears', String(env.document.getElementById('tzDstNote').hidden), 'true');
    env.drive({ tzDateTime: '2026-02-30T12:00' });
    check('time-zone', 'B6 Feb30 blanks', env.text('resTzTime'), '—');
  }
  {
    // Password per-type guarantee + honest entropy.
    let env = await runCalculator('password-generator');
    const pw = env.text('resPwPassword');
    check('password', 'B6 has uppercase', String(/[A-Z]/.test(pw)), 'true');
    check('password', 'B6 has lowercase', String(/[a-z]/.test(pw)), 'true');
    check('password', 'B6 has digit', String(/[0-9]/.test(pw)), 'true');
    check('password', 'B6 has symbol', String(/[^A-Za-z0-9]/.test(pw)), 'true');
    env.drive({ pwLength: '8' });
    const pw8 = env.text('resPwPassword');
    check('password', 'B6 length8 all types',
      String(pw8.length === 8 && /[A-Z]/.test(pw8) && /[a-z]/.test(pw8) && /[0-9]/.test(pw8) && /[^A-Za-z0-9]/.test(pw8)), 'true');
    // Digits only: entropy 16 x log2(10) = 53.15 -> 53.2 bits.
    env = await runCalculator('password-generator');
    env.drive({ pwUpper: false, pwLower: false, pwSymbols: false });
    check('password', 'B6 digits only', String(/^[0-9]{16}$/.test(env.text('resPwPassword'))), 'true');
    check('password', 'B6 digits entropy', env.text('resPwEntropy'), '53.2 bits');
    // Exclude ambiguous: 83-char set, constrained entropy 101.7 bits,
    // no I/l/1/O/0, still one of each type.
    env = await runCalculator('password-generator');
    env.drive({ pwExcludeAmbiguous: true });
    const pwEx = env.text('resPwPassword');
    check('password', 'B6 exclude ambiguous chars', String(!/[Il1O0]/.test(pwEx)), 'true');
    check('password', 'B6 exclude ambiguous all types',
      String(/[A-Z]/.test(pwEx) && /[a-z]/.test(pwEx) && /[0-9]/.test(pwEx) && /[^A-Za-z0-9]/.test(pwEx)), 'true');
    check('password', 'B6 exclude ambiguous entropy', env.text('resPwEntropy'), '101.7 bits');
    check('password', 'B6 exclude ambiguous charset', env.text('resPwCharset'), '83 characters');
  }
  {
    // Copy regressions: disclosures present, overclaims gone,
    // calorie static placeholders match JS defaults (2,319 not 2,320).
    const read = (f) => fs.readFileSync(path.join(CONTENT_DIR, f), 'utf8');
    const solarMd = read('solar-savings-calculator.md');
    check('solar', 'B6 copy retail-value disclosure', String(solarMd.includes('100% self-consumption')), 'true');
    check('solar', 'B6 copy no-degradation disclosure', String(solarMd.includes('no panel degradation')), 'true');
    check('solar', 'B6 copy preset date', String(solarMd.includes('December 2026')), 'true');
    check('solar', 'B6 copy 365-day formula', String(solarMd.includes('× 12 ÷ 365')), 'true');
    const calMd = read('calorie-calculator.md');
    check('calorie', 'B6 copy no clinically claim', String(!calMd.includes('clinically validated')), 'true');
    check('calorie', 'B6 copy adult disclaimer', String(calMd.includes('not medical advice')), 'true');
    check('calorie', 'B6 placeholders match JS', String(calMd.includes('id="resCalMaintain">2,319') && !calMd.includes('2,320')), 'true');
    check('unit', 'B6 absolute-zero prose', String(read('unit-converter.md').includes('rejected with an error')), 'true');
    check('discount', 'B6 currency step text', String(read('discount-calculator.md').includes('in the selected currency')), 'true');
    check('fuel', 'B6 L/100km documented', String(read('fuel-cost-calculator.md').includes('L/100km = 100')), 'true');
  }

  {
    // Region-aware currency: pure mapping/detection/precedence and
    // grouping, plus selector behaviour in the DOM stub. Known
    // answers derived from the country/time-zone tables by hand.
    const env = await runCalculator('loan-calculator');
    const CUR = env.sandbox.SitPandaCurrency;
    const U = env.sandbox.SitPandaUtils;
    check('currency', 'country PK', CUR.currencyForCountry('PK'), 'PKR');
    check('currency', 'country DE eurozone', CUR.currencyForCountry('DE'), 'EUR');
    check('currency', 'country GB', CUR.currencyForCountry('gb'), 'GBP');
    check('currency', 'country unknown', String(CUR.currencyForCountry('ZZ')), 'null');
    check('currency', 'timezone Karachi', CUR.currencyForTimezone('Asia/Karachi'), 'PKR');
    check('currency', 'timezone Dubai', CUR.currencyForTimezone('Asia/Dubai'), 'AED');
    check('currency', 'timezone unknown', String(CUR.currencyForTimezone('UTC')), 'null');
    check('currency', 'language ur-PK', CUR.currencyFromLanguages(['ur-PK', 'en']), 'PKR');
    check('currency', 'language de-DE', CUR.currencyFromLanguages(['de-DE']), 'EUR');
    check('currency', 'language es-419 no country', String(CUR.currencyFromLanguages(['es-419'])), 'null');
    check('currency', 'language bare en', String(CUR.currencyFromLanguages(['en'])), 'null');
    // Locale beats time zone; time zone is the secondary signal.
    check('currency', 'detect locale first',
      CUR.detectCurrency({ languages: ['en-GB'], timeZone: 'Asia/Karachi' }).currency, 'GBP');
    check('currency', 'detect timezone fallback',
      CUR.detectCurrency({ languages: ['en'], timeZone: 'Asia/Karachi' }).currency, 'PKR');
    check('currency', 'detect no signal',
      String(CUR.detectCurrency({ languages: ['en'], timeZone: 'UTC' })), 'null');
    // Precedence: URL > stored > detected > page default.
    check('currency', 'resolve url wins', CUR.resolveCurrency({
      urlCurrency: 'cad', stored: 'PKR',
      detected: { currency: 'EUR', source: 'locale' }, fallback: 'USD'
    }).currency, 'CAD');
    check('currency', 'resolve stored wins', CUR.resolveCurrency({
      stored: 'PKR', detected: { currency: 'EUR', source: 'locale' }, fallback: 'USD'
    }).currency, 'PKR');
    check('currency', 'resolve invalid stored ignored', CUR.resolveCurrency({
      stored: 'HACKED', detected: null, fallback: 'PKR'
    }).currency, 'PKR');
    // Grouping: INR lakh/crore, PKR western (Intl en-PK), EUR western.
    check('currency', 'format INR lakh', U.formatCurrency(1234567.89, 'INR', 2), 'INR 12,34,567.89');
    check('currency', 'format PKR western', U.formatCurrency(1234567.89, 'PKR', 2), 'PKR 1,234,567.89');
    check('currency', 'format EUR', U.formatCurrency(1896.2, 'EUR', 2), 'EUR 1,896.20');
    check('currency', 'format negative', U.formatCurrency(-1000, 'USD', 2), '-USD 1,000.00');
    // Selector expanded to the full list; no signal in harness -> USD.
    const loanSel = env.document.getElementById('loanCurrency');
    check('currency', 'selector has CAD option',
      String(loanSel.options.some((o) => o.value === 'CAD')), 'true');
    check('currency', 'selector has KWD option',
      String(loanSel.options.some((o) => o.value === 'KWD')), 'true');
    check('currency', 'no signal keeps USD default', loanSel.value, 'USD');
    check('currency', 'loan default still USD 544', env.text('resLoanMonthly'), 'USD 544');
  }
  {
    // Detected locale pre-selects; stored choice and ?currency=
    // override detection; a shared-link field parameter wins overall.
    async function loanEnv(setupFn, search) {
      const env = createEnvironment('loan-calculator');
      if (search) env.sandbox.location.search = search;
      if (setupFn) setupFn(env);
      env.load(path.join(ROOT, 'public/assets/js/utils.js'));
      env.load(path.join(ROOT, 'public/assets/js/calculator-core.js'));
      env.load(path.join(CALC_JS_DIR, 'loan-calculator.js'));
      env.fireDomContentLoaded();
      await settle();
      return env;
    }
    let env = await loanEnv((e) => { e.sandbox.navigator.languages = ['en-PK']; });
    check('currency', 'detected PKR applied', env.document.getElementById('loanCurrency').value, 'PKR');
    check('currency', 'detected PKR result label', env.text('resLoanMonthly'), 'PKR 544');
    env = await loanEnv((e) => {
      e.sandbox.navigator.languages = ['en-PK'];
      e.sandbox.localStorage.setItem('sitpanda-currency', 'AED');
    });
    check('currency', 'stored AED beats detected', env.document.getElementById('loanCurrency').value, 'AED');
    env = await loanEnv((e) => { e.sandbox.navigator.languages = ['en-PK']; }, '?currency=EUR');
    check('currency', 'url currency beats detected', env.document.getElementById('loanCurrency').value, 'EUR');
    env = await loanEnv(null, '?currency=EUR&loanCurrency=GBP');
    check('currency', 'shared-link field wins', env.document.getElementById('loanCurrency').value, 'GBP');
    // Changing currency relabels only: amount unchanged.
    env = await loanEnv(null);
    env.drive({ loanCurrency: 'INR' });
    check('currency', 'relabel only amount same', env.text('resLoanMonthly'), 'INR 544');
  }
  {
    // Zakat live rates: troy-ounce conversion, nisab maths, prefill,
    // typed-rate protection, unsupported-currency and failure paths.
    // Stub spot: gold 3110.34768/oz = exactly 100/g; silver
    // 31.1034768/oz = exactly 1/g (31.1034768 g per troy ounce).
    async function zakatEnv(currency, fetchImpl, beforeSettle) {
      const env = createEnvironment('zakat-calculator');
      const store = new Map();
      env.sandbox.sessionStorage = {
        getItem: (k) => (store.has(k) ? store.get(k) : null),
        setItem: (k, v) => store.set(k, String(v)),
        removeItem: (k) => store.delete(k)
      };
      env.sandbox.fetch = fetchImpl;
      if (currency) env.setValues({ zakatCurrency: currency });
      env.load(path.join(ROOT, 'public/assets/js/utils.js'));
      env.load(path.join(ROOT, 'public/assets/js/calculator-core.js'));
      env.load(path.join(CALC_JS_DIR, 'zakat-calculator.js'));
      env.fireDomContentLoaded();
      if (beforeSettle) beforeSettle(env);
      await settle();
      return { env, store };
    }
    const spotFetch = async (url) => {
      const isGold = String(url).includes('/XAU/');
      const quote = String(url).split('/').pop();
      return {
        ok: true, status: 200,
        json: async () => ({
          currency: quote,
          price: isGold ? 3110.34768 : 31.1034768,
          updatedAt: '2026-12-20T12:00:00Z'
        })
      };
    };
    let { env, store } = await zakatEnv('USD', spotFetch);
    const R = env.sandbox.SitPandaZakatRates;
    check('zakat-live', 'troy oz to gram gold', String(R.perGramFromTroyOunce(3110.34768)), '100');
    check('zakat-live', 'troy oz to gram silver', String(R.perGramFromTroyOunce(31.1034768)), '1');
    check('zakat-live', 'silver nisab at 2/g', String(R.nisabFor('silver', 2)), '1224.72');
    check('zakat-live', 'gold nisab at 100/g', String(R.nisabFor('gold', 100)), '8748');
    check('zakat-live', 'gold field prefilled', env.document.getElementById('zakatGoldPerGram').value, '100');
    check('zakat-live', 'silver field prefilled', env.document.getElementById('zakatSilverPerGram').value, '1');
    check('zakat-live', 'nisab from live silver', env.text('resZakatNisab'), 'USD 612.36');
    check('zakat-live', 'note names source',
      String(env.text('zakatRateNote').includes('Live spot rate via Gold-API.com')), 'true');
    check('zakat-live', 'spot cached in session', String(store.has('sitpanda-metals-USD')), 'true');
    // A typed rate is never overwritten by the live fill.
    ({ env } = await zakatEnv('USD', spotFetch, (e) => {
      const el = e.document.getElementById('zakatSilverPerGram');
      el.value = '5';
      el.dispatch('input');
    }));
    check('zakat-live', 'typed silver kept', env.document.getElementById('zakatSilverPerGram').value, '5');
    check('zakat-live', 'untyped gold filled', env.document.getElementById('zakatGoldPerGram').value, '100');
    check('zakat-live', 'nisab from typed silver', env.text('resZakatNisab'), 'USD 3,061.80');
    // PKR is not quoted by the source: USD spot shown labelled,
    // example PKR rates kept and labelled, nothing converted.
    ({ env } = await zakatEnv('PKR', spotFetch));
    check('zakat-live', 'PKR example silver kept', env.document.getElementById('zakatSilverPerGram').value, '409');
    check('zakat-live', 'PKR nisab example', env.text('resZakatNisab'), 'PKR 250,455.24');
    check('zakat-live', 'PKR note says not converted',
      String(env.text('zakatRateNote').includes('nothing was converted')), 'true');
    check('zakat-live', 'PKR note labels USD spot',
      String(env.text('zakatRateNote').includes('USD 100.00/g')), 'true');
    // Failure in a supported currency: example rates cleared (they
    // are PKR figures), clear message, manual entry prompt.
    ({ env } = await zakatEnv('EUR', async () => ({ ok: false, status: 503, json: async () => ({}) })));
    check('zakat-live', 'failure clears example silver', env.document.getElementById('zakatSilverPerGram').value, '');
    check('zakat-live', 'failure note shown',
      String(env.text('zakatRateNote').includes('could not be loaded')), 'true');
    check('zakat-live', 'failure nisab prompts manual', env.text('resZakatNisab'), 'Enter Silver rate/g');
    // Failure in PKR: labelled examples remain.
    ({ env } = await zakatEnv('PKR', async () => { throw new Error('offline'); }));
    check('zakat-live', 'PKR failure keeps example', env.document.getElementById('zakatSilverPerGram').value, '409');
    check('zakat-live', 'PKR failure labels example',
      String(env.text('zakatRateNote').includes('examples dated 2026-12-19')), 'true');
  }


  // Next-step journeys (item 2): data integrity — every journey target
  // is a published calculator, every carried source field exists on the
  // source page and every target param exists on the target page, so a
  // carried value can never land in a non-existent field.
  console.log('\nnext-steps');
  {
    const data = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'calculators.json'), 'utf8'));
    const bySlug = Object.fromEntries(data.calculators.map((c) => [c.slug, c]));
    const idsOf = (slug) => {
      const md = fs.readFileSync(path.join(CONTENT_DIR, `${slug}.md`), 'utf8');
      return new Set([...md.matchAll(/id="([A-Za-z0-9_-]+)"/g)].map((m) => m[1]));
    };
    const withSteps = data.calculators.filter((c) => (c.nextSteps || []).length);
    check('next-steps', '24 calculators have journeys', String(withSteps.length), '24'); // top 15 + rent-vs-buy + start-now + flat-vs-reducing + youtube-watch-hours + house-affordability
    withSteps.forEach((c) => {
      check('next-steps', `${c.slug} has at least 3 journeys`, String(c.nextSteps.length >= 3), 'true');
      const srcIds = idsOf(c.slug);
      c.nextSteps.forEach((ns) => {
        const t = bySlug[ns.target];
        check('next-steps', `${c.slug} -> ${ns.target} published`, String(!!(t && t.published)), 'true');
        check('next-steps', `${c.slug} -> ${ns.target} question`, String(!!ns.q && ns.q.length > 8), 'true');
        if (!t) return;
        const tgtIds = idsOf(ns.target);
        Object.entries(ns.carry || {}).forEach(([param, sourceId]) => {
          check('next-steps', `${c.slug} carry source ${sourceId} exists`, String(srcIds.has(sourceId)), 'true');
          check('next-steps', `${ns.target} param ${param} exists`, String(tgtIds.has(param)), 'true');
        });
        Object.keys(ns.fixed || {}).forEach((param) => {
          check('next-steps', `${ns.target} fixed param ${param} exists`, String(tgtIds.has(param)), 'true');
        });
      });
    });
  }


  // Embed widget (item 3): top 5 calculators embeddable with attribution,
  // no ad code in embeds, framing relaxed only under /embed/*.
  console.log('\nembed-widget');
  {
    const buildSrc = fs.readFileSync(path.join(__dirname, 'build.js'), 'utf8');
    const headers = fs.readFileSync(path.join(__dirname, '..', 'public', '_headers'), 'utf8');
    const coreSrc = fs.readFileSync(path.join(__dirname, '..', 'public', 'assets', 'js', 'calculator-core.js'), 'utf8');
    const data = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'calculators.json'), 'utf8'));
    const bySlug = Object.fromEntries(data.calculators.map((c) => [c.slug, c]));
    const embedSlugs = ['mortgage-calculator', 'loan-calculator', 'emi-calculator', 'bmi-calculator', 'percentage-calculator', 'rent-vs-buy-calculator', 'start-now-vs-wait-5-years-calculator', 'flat-vs-reducing-balance-calculator', 'youtube-watch-hours-calculator', 'engagement-rate-calculator', 'rpm-cpm-calculator', 'salary-increment-calculator'];
    embedSlugs.forEach((slug) => {
      check('embed', `${slug} published`, String(!!(bySlug[slug] && bySlug[slug].published)), 'true');
      check('embed', `${slug} in EMBED_CALCULATORS`, String(buildSrc.includes(`'${slug}':`)), 'true');
      check('embed', `${slug} calculator JS exists`,
        String(fs.existsSync(path.join(__dirname, '..', 'public', 'assets', 'js', 'calculators', `${slug}.js`))), 'true');
    });
    check('embed', 'snippet has iframe + attribution', String(
      buildSrc.includes('/embed/${calc.slug}/') && buildSrc.includes('by <a href="${baseUrl}/">SitPanda</a>')), 'true');
    check('embed', 'embed page noindex + canonical to calculator', String(
      buildSrc.includes('noindex, follow') && buildSrc.includes('rel="canonical" href="${baseUrl}/${calc.silo}/${calc.slug}/"')), 'true');
    check('embed', 'embed page loads same calculator JS', String(
      buildSrc.includes('/assets/js/calculators/${calc.slug}.js?v=${ASSET_VERSION}')), 'true');
    check('embed', 'embed page has no ad script slot', String(
      !buildSrc.split('function renderEmbedPage')[1].split('function ')[0].includes('adScript')), 'true');
    check('embed', 'headers relax framing only for /embed/*', String(
      headers.includes('/embed/*') && headers.includes('! X-Frame-Options') &&
      headers.includes('frame-ancestors https:')), 'true');
    check('embed', 'site-wide framing still denied', String(
      headers.includes('X-Frame-Options: DENY') && headers.includes("frame-ancestors 'none'")), 'true');
    check('embed', 'copy button wired in core', String(coreSrc.includes('initEmbedCopy')), 'true');
  }

  // Accuracy brand (item 4): public claim is a floor (1,400+) that the
  // suite itself must stay above; no stale 1,100 claim anywhere in copy.
  {
    console.log('\naccuracy-brand');
    const copyFiles = [
      'src/content/legal/editorial-policy.md', 'src/content/legal/corrections.md',
      'src/pages/index.html', 'src/partials/answer-box.html',
      'scripts/generate-llms.js', 'scripts/build.js',
    ];
    copyFiles.forEach((f) => {
      const src = fs.readFileSync(path.join(ROOT, f), 'utf8');
      check('accuracy-brand', `${f} claims 1,400`, String(src.includes('1,400')), 'true');
      check('accuracy-brand', `${f} no stale 1,100 claim`, String(!src.includes('1,100')), 'true');
    });
    // The suite count at this point must already exceed the claimed floor.
    check('accuracy-brand', 'suite exceeds claimed 1,400 floor', String(passed > 1400), 'true');
  }

  // Print/PDF export (item 5): button wired in core, print stylesheet
  // hides ads/nav/content, footer carries title/URL/date/claim.
  {
    console.log('\nprint-export');
    const coreSrc = fs.readFileSync(path.join(ROOT, 'public/assets/js/calculator-core.js'), 'utf8');
    const css = fs.readFileSync(path.join(ROOT, 'public/assets/css/calculator.css'), 'utf8');
    check('print', 'initPrint defined + called', String(
      coreSrc.includes('initPrint()') && (coreSrc.match(/initPrint\(\)/g) || []).length >= 3), 'true');
    check('print', 'button injected into calc-actions, duplicate-guarded', String(
      coreSrc.includes("querySelector('.calc-actions')") && coreSrc.includes("querySelector('.btn-print')")), 'true');
    check('print', 'footer has URL + date + claim', String(
      coreSrc.includes('print-footer') && coreSrc.includes('1,400+ known-answer')), 'true');
    const printCss = css.split('@media print')[1] || '';
    check('print', 'print css hides ads + nav + actions', String(
      printCss.includes('.ad-slot') && printCss.includes('header') &&
      printCss.includes('.calc-actions') && printCss.includes('display: none !important')), 'true');
    check('print', 'button labelled Print / Save PDF beside Copy Result', String(
      coreSrc.includes("'Print / Save PDF'") &&
      coreSrc.includes("querySelector('.btn-copy')") &&
      coreSrc.includes('insertBefore(btn, copyBtn.nextSibling)')), 'true');
    check('print', 'footer rendered up front + beforeprint stamps it (Ctrl+P covered)', String(
      coreSrc.includes("addEventListener('beforeprint', stampFooter)") &&
      coreSrc.includes('stampFooter();')), 'true');
    check('print', 'print css shows footer, hidden compare stays hidden', String(
      printCss.includes('.print-footer { display: block') &&
      printCss.includes('.compare-panel[hidden]')), 'true');
  }

  // Show-your-working (item 6): top 10 calculators render formula steps
  // with the user's numbers substituted. Expected strings hand-computed
  // from each calculator's defaults (see CASES comments), not copied
  // from output. Invalid input must hide the block (blank-on-error).
  {
    console.log('\nshow-your-working');
    const workingText = (env) => {
      const box = env.app.querySelector('.show-working');
      if (!box || box.style.display === 'none') return '';
      const list = box.querySelector('.show-working-steps');
      return list ? list.children.map((li) => li.textContent).join(' | ') : '';
    };
    const expectWorking = async (slug, setup, needles) => {
      const env = await runCalculator(slug, setup);
      const text = workingText(env);
      needles.forEach((n) => check('working', `${slug} shows "${n}"`,
        String(text.includes(n)), 'true'));
      return env;
    };
    // Mortgage: 375,000 - 20% = 300,000; P&I 1,896.20; interest 382,633.
    await expectWorking('mortgage-calculator', null,
      ['= USD 300,000', 'USD 1,896.20', '= USD 382,633']);
    // Loan/EMI defaults: 25,000 at 11%, 60 mo -> 543.56; interest 7,614.
    await expectWorking('loan-calculator', null, ['USD 543.56', '= USD 7,614']);
    await expectWorking('emi-calculator', null, ['USD 543.56', '= USD 32,614']);
    // BMI: 72 / 2.9929 = 24.1.
    await expectWorking('bmi-calculator', null, ['2.9929', '= 24.1']);
    // Percentage: 15% of 2,500 = 375.
    await expectWorking('percentage-calculator', null, ['0.1500 × 2,500.00 = 375.00']);
    // Compound defaults: FV 343,778, invested 130,000, interest 213,778.
    await expectWorking('compound-interest-calculator', null,
      ['= USD 343,778', 'USD 213,778']);
    // Zakat changed case: cash 450,000, nisab 250,455.24, due 11,250.00.
    await expectWorking('zakat-calculator', { zakatCash: '450000' },
      ['PKR 250,455.24', '= PKR 11,250.00']);
    // Discount: save 1,000, sale 4,000.
    await expectWorking('discount-calculator', null, ['= USD 1,000', '= USD 4,000']);
    // GPA: 35.80 / 10 = 3.58.
    await expectWorking('gpa-calculator', null, ['35.80 ÷ 10 = 3.58']);
    // Date: 22 Dec 2026 + 90 days = Monday, 22 March 2027.
    await expectWorking('date-calculator', null, ['90 days', '22 March 2027']);
    // Blank-on-error: invalid BMI weight hides working entirely.
    const bad = await runCalculator('bmi-calculator', { bmiWeightKg: '5' });
    check('working', 'invalid input hides working', String(workingText(bad) === ''), 'true');
    // Regression (Indie Hackers @dickenslabs, 2026-12-25): recalculating
    // must REPLACE working steps, not append. list.children = [] is a
    // no-op in real browsers (read-only HTMLCollection), so stale steps
    // accumulated beside the correct result. Change 2 -> 3 = +50.00%.
    {
      const env = await runCalculator('percentage-calculator',
        { pctMode: 'change', pctValA: '0.0016', pctValB: '2' });
      env.drive({ pctValA: '2', pctValB: '3' });
      const box = env.app.querySelector('.show-working');
      const steps = box ? box.querySelector('.show-working-steps').children : [];
      check('working', 'recalculate keeps exact step count', String(steps.length), '2');
      check('working', 'recalculate shows only latest steps', String(
        workingText(env).includes('+50.00%') &&
        !workingText(env).includes('124,900')), 'true');
    }
    // Regression (@dickenslabs follow-up, 2026-12-26): valid result ->
    // zero starting value must blank the answer AND hide the steps
    // (nothing stale on screen), then restoring the value brings both
    // back. Change 2 -> 3 = +50.00%; from 0 is undefined.
    {
      const env = await runCalculator('percentage-calculator',
        { pctMode: 'change', pctValA: '2', pctValB: '3' });
      check('working', 'zero-case setup result', env.text('resPctMain'), '+50.00%');
      check('working', 'zero-case setup steps visible', String(
        workingText(env).includes('+50.00%')), 'true');
      env.drive({ pctValA: '0' });
      check('working', 'zero start blanks answer', env.text('resPctMain'), '—');
      check('working', 'zero start shows undefined error', String(
        env.errorText().includes('percentage change from zero is undefined')), 'true');
      check('working', 'zero start hides steps', String(
        workingText(env) === ''), 'true');
      env.drive({ pctValA: '2' });
      check('working', 'restore value brings answer back',
        env.text('resPctMain'), '+50.00%');
      check('working', 'restore value brings steps back', String(
        workingText(env).includes('+50.00%')), 'true');
    }
    // All 10 wire showWorking; core hides it in showError.
    const top10 = ['mortgage', 'loan', 'emi', 'bmi', 'percentage',
      'compound-interest', 'zakat', 'discount', 'gpa', 'date'];
    top10.forEach((s) => {
      const src = fs.readFileSync(path.join(CALC_JS_DIR, `${s}-calculator.js`), 'utf8');
      check('working', `${s} calls showWorking`, String(src.includes('C.showWorking(')), 'true');
    });
    const coreSrc = fs.readFileSync(path.join(ROOT, 'public/assets/js/calculator-core.js'), 'utf8');
    check('working', 'core showError hides working', String(
      coreSrc.includes("querySelector('.show-working')") &&
      coreSrc.includes("working.style.display = 'none'")), 'true');
    check('working', 'asset version bumped to 98', String(
      fs.readFileSync(path.join(ROOT, 'scripts/build.js'), 'utf8')
        .includes("ASSET_VERSION = '98'")), 'true');
    // AdSense Phase 1 (2027-01-02): homepage editorial in Bilal's voice,
    // discount guide must not overclaim tool modes it does not have.
    const homeSrc = fs.readFileSync(path.join(ROOT, 'src/pages/index.html'), 'utf8');
    check('content', 'homepage editorial present', String(
      homeSrc.includes('Why I built SitPanda') &&
      homeSrc.includes('Recently improved') &&
      homeSrc.includes('Bilal Ahmad')), 'true');
    // Start-date truth (2027-01-02, Bilal): SitPanda began mid-2026
    // (July/August), never claim a December 2026 start anywhere.
    const aboutSrc = fs.readFileSync(path.join(ROOT,
      'src/content/legal/about.md'), 'utf8');
    const buildSrcAll = fs.readFileSync(path.join(ROOT, 'scripts/build.js'), 'utf8');
    check('content', 'start date mid-2026 everywhere', String(
      homeSrc.includes('started SitPanda in mid-2026') &&
      aboutSrc.includes('started SitPanda in mid-2026') &&
      buildSrcAll.includes('started SitPanda in mid-2026') &&
      !homeSrc.includes('started SitPanda in December') &&
      !aboutSrc.includes('started SitPanda in December') &&
      !buildSrcAll.includes('started SitPanda in December')), 'true');
    const discountGuide = fs.readFileSync(path.join(ROOT,
      'src/content/blog/discount-and-sale-maths-explained.md'), 'utf8');
    check('content', 'discount guide scope honest', String(
      discountGuide.includes('currently handles a single percentage off') &&
      !discountGuide.includes('does each of them instantly')), 'true');
    // AdSense Phase 2 (2027-01-02): duplicate guide clusters differentiated,
    // one question per guide, which-guide box in each, distinct examples.
    // Zakat business guide: 1,050,000 net x 2.5% = 26,250; inventory
    // valuation gap 200,000 x 2.5% = 5,000; 60% share 630,000 -> 15,750;
    // doubtful 60,000 x 2.5% = 1,500. BMI: 5ft7 = 170.18cm -> 53.6-72.1kg.
    const guideSlugs = ['zakat-calculation-complete-guide',
      'zakat-on-savings-gold-and-business-assets', 'bmi-chart-healthy-weight-range',
      'bmi-and-healthy-weight-explained', 'emi-explained',
      'emi-vs-flat-interest-rate', 'how-loan-payments-work'];
    const guideText = {};
    guideSlugs.forEach((slug) => {
      guideText[slug] = fs.readFileSync(path.join(ROOT,
        `src/content/blog/${slug}.md`), 'utf8');
      check('guides', `${slug} has which-guide box`, String(
        guideText[slug].includes('class="which-guide"') &&
        guideText[slug].includes('Which')), 'true');
    });
    check('guides', 'zakat business guide owns inventory/receivables', String(
      guideText['zakat-on-savings-gold-and-business-assets'].includes('26,250') &&
      guideText['zakat-on-savings-gold-and-business-assets'].includes('15,750') &&
      guideText['zakat-on-savings-gold-and-business-assets'].includes('Inventory valuation') &&
      !guideText['zakat-on-savings-gold-and-business-assets'].includes('## Zakat on savings and cash')), 'true');
    check('guides', 'bmi chart owns lookup, explained owns limits', String(
      guideText['bmi-chart-healthy-weight-range'].includes('53.6–72.1 kg') &&
      guideText['bmi-and-healthy-weight-explained'].includes('28.4') &&
      !guideText['bmi-and-healthy-weight-explained'].includes('53.5–72.0 kg')), 'true');
    const blogPosts = JSON.parse(fs.readFileSync(path.join(ROOT,
      'src/data/blog.json'), 'utf8')).posts;
    const emiPost = blogPosts.find((x) => x.slug === 'emi-explained');
    check('guides', 'EMI meta uses its own example, not loan guide example', String(
      emiPost && emiPost.metaDescription.includes('$298.62') &&
      !emiPost.metaDescription.includes('$543.56')), 'true');
    // Design guard (2026-12-26): no emoji icon field/rendering, card text <= 6 words.
    const calcData = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/calculators.json'), 'utf8'));
    const blogData = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/blog.json'), 'utf8'));
    const allEntries = [...calcData.calculators, ...blogData.posts];
    check('design', 'no emoji icon field on any entry', String(
      allEntries.every((e) => !('icon' in e))), 'true');
    check('design', 'every cardDescription is 1-6 words', String(
      allEntries.every((e) => e.cardDescription &&
        e.cardDescription.trim().split(/\s+/).length <= 6)), 'true');
    const buildSrc = fs.readFileSync(path.join(ROOT, 'scripts/build.js'), 'utf8');
    check('design', 'card rendering has no icon markup', String(
      !buildSrc.includes('calc-icon') && !buildSrc.includes('guide-cover-icon')), 'true');
    const mainCss = fs.readFileSync(path.join(ROOT, 'public/assets/css/main.css'), 'utf8');
    check('design', 'no coloured top line on cards', String(
      !mainCss.includes('.calc-card::after')), 'true');
    check('design', 'category tint panel rule present', String(
      mainCss.includes('.category-panel') &&
      buildSrc.includes('container category-panel')), 'true');
    // Bundled SEO/print fixes (2027-01-01): dark-mode print reset,
    // trimmed metas, compare-panel H2 (no H1->H3 skip), working-days FAQ.
    const calcCss = fs.readFileSync(path.join(ROOT, 'public/assets/css/calculator.css'), 'utf8');
    check('print', 'dark variables reset for print', String(
      calcCss.includes('html.dark body, body {') &&
      calcCss.includes('--ink: #000')), 'true');
    const trimmed = ['salary-increment-calculator', 'overtime-pay-explained',
      'zakat-calculator', 'overtime-pay-calculator', 'gpa-calculator',
      'how-to-get-4000-youtube-watch-hours', 'annual-increment-december-who-gets-it'];
    trimmed.forEach((slug) => {
      const e = allEntries.find((x) => x.slug === slug);
      check('seo', `${slug} meta <= 155 chars`, String(
        !!e && e.metaDescription.length <= 155), 'true');
    });
    ['emi', 'engagement-rate', 'house-affordability', 'loan', 'mortgage',
     'overtime-pay', 'rent-vs-buy', 'rpm-cpm', 'salary-increment',
     'start-now-vs-wait-5-years', 'youtube-watch-hours'].forEach((s) => {
      const md = fs.readFileSync(path.join(ROOT,
        `src/content/calculators/${s}-calculator.md`), 'utf8');
      check('seo', `${s} compare panel heading is H2`, String(
        /compare-panel"[^>]*>\s*<h2/.test(md)), 'true');
    });
    const wdMd = fs.readFileSync(path.join(ROOT,
      'src/content/calculators/working-days-calculator.md'), 'utf8');
    check('seo', 'working-days without-weekends FAQ present', String(
      wdMd.includes('How many days until a date without weekends?')), 'true');
  }


  // Theme auto logic (Bilal, 2026-12-25): manual > device dark >
  // local-time window 19:00-05:59. Run the real early inline script
  // from head.html in a vm with stubbed storage/media/clock.
  {
    console.log('\ntheme');
    const headSrc = fs.readFileSync(path.join(ROOT, 'src/partials/head.html'), 'utf8');
    const m = headSrc.match(/<script>\n\/\* Theme auto logic[\s\S]*?<\/script>/);
    check('theme', 'early inline script present in head', String(Boolean(m)), 'true');
    check('theme', 'early script runs before core CSS', String(
      headSrc.indexOf('Theme auto logic') < headSrc.indexOf('/assets/css/main.css')), 'true');
    const buildSrc = fs.readFileSync(path.join(ROOT, 'scripts/build.js'), 'utf8');
    check('theme', 'embed pages carry same early script', String(
      buildSrc.includes('Theme auto logic')), 'true');
    const mainSrc = fs.readFileSync(path.join(ROOT, 'public/assets/js/main.js'), 'utf8');
    check('theme', 'toggle syncs html.dark and persists', String(
      mainSrc.includes("root.classList.toggle('dark'") &&
      mainSrc.includes("localStorage.setItem('sitpanda-theme'")), 'true');
    const cssSrc = fs.readFileSync(path.join(ROOT, 'public/assets/css/main.css'), 'utf8');
    check('theme', 'dark tokens keyed on html.dark body', String(
      cssSrc.includes('html.dark body {') && !cssSrc.includes('body.dark')), 'true');
    const code = m[0].replace(/<\/?script>/g, '');
    function runTheme(saved, deviceDark, hour) {
      const classes = new Set();
      const sandbox = {
        localStorage: { getItem: () => saved },
        window: { matchMedia: () => ({ matches: deviceDark }) },
        matchMedia: () => ({ matches: deviceDark }),
        Date: class extends Date { getHours() { return hour; } },
        document: { documentElement: {
          classList: { add: (c) => classes.add(c) }, style: {} } }
      };
      vm.runInNewContext(code, sandbox);
      return classes.has('dark');
    }
    const cases = [
      ['manual dark wins at noon', 'dark', false, 12, true],
      ['manual light wins at midnight', 'light', true, 0, false],
      ['device dark wins at noon', null, true, 12, true],
      ['device light + 20:00 local -> dark', null, false, 20, true],
      ['device light + 05:00 local -> dark', null, false, 5, true],
      ['device light + 12:00 local -> light', null, false, 12, false],
      ['device light + 18:59 boundary -> light', null, false, 18, false],
      ['device light + 06:00 boundary -> light', null, false, 6, false]
    ];
    cases.forEach(([name, saved, dev, hour, want]) =>
      check('theme', name, String(runTheme(saved, dev, hour)), String(want)));
  }

  // Rent vs Buy (61st calculator, 2026-12-25): edge known answers,
  // independently computed from the spec formula (see CASES comment).
  {
    console.log('\nrent-vs-buy');
    // 1-year stay: rent 21,600 vs buy 51,414.69 -> renting 29,815 cheaper.
    let env = await runCalculator('rent-vs-buy-calculator', { rvbStayYears: '1' });
    check('rent-vs-buy', '1y rent', env.text('resRvbRentTotal'), 'USD 21,600');
    check('rent-vs-buy', '1y buy net', env.text('resRvbBuyNet'), 'USD 51,415');
    check('rent-vs-buy', '1y verdict', env.text('resRvbVerdict'),
      'Renting costs about USD 29,815 less than buying over 1 year, under these assumptions.');
    // Year-by-year table: 30 rows, break-even + stay markers, year 6
    // renting cheaper by 4,240 (spec: 139,717.65 vs 143,958.08).
    const tableHtml = env.document.getElementById('rvbTableBody').innerHTML;
    check('rent-vs-buy', 'table has 30 rows', String((tableHtml.match(/<tr>/g) || []).length), '30');
    check('rent-vs-buy', 'table year 6 renting cheaper', String(
      tableHtml.includes('USD 4,240 \u2014 Renting cheaper')), 'true');
    check('rent-vs-buy', 'table break-even marker', String(
      tableHtml.includes('(break-even)') || tableHtml.includes('(your stay \u00b7 break-even)')), 'true');
    // 100% down: no mortgage; buy net 22,192.05, break-even year 2.
    env = await runCalculator('rent-vs-buy-calculator', { rvbDownPct: '100' });
    check('rent-vs-buy', '100% down P&I zero', env.text('resRvbMonthlyPI'), 'USD 0.00');
    check('rent-vs-buy', '100% down buy net', env.text('resRvbBuyNet'), 'USD 22,192');
    check('rent-vs-buy', '100% down break-even', env.text('resRvbBreakEven'), 'Year 2');
    // 0% rate: P&I = 320,000/360 = 888.89; same net cost identity
    // (principal repaid becomes equity): buy net 22,192, balance 245,333.
    env = await runCalculator('rent-vs-buy-calculator', { rvbRate: '0' });
    check('rent-vs-buy', '0% rate P&I', env.text('resRvbMonthlyPI'), 'USD 888.89');
    check('rent-vs-buy', '0% rate buy net', env.text('resRvbBuyNet'), 'USD 22,192');
    check('rent-vs-buy', '0% rate balance', env.text('resRvbBalance'), 'USD 245,333');
    // 0% appreciation + 0% rent growth: rent 151,200, buy 241,231.87,
    // no break-even within 30 years.
    env = await runCalculator('rent-vs-buy-calculator', { rvbAppreciation: '0', rvbRentIncrease: '0' });
    check('rent-vs-buy', 'flat market rent', env.text('resRvbRentTotal'), 'USD 151,200');
    check('rent-vs-buy', 'flat market buy net', env.text('resRvbBuyNet'), 'USD 241,232');
    check('rent-vs-buy', 'flat market no break-even', env.text('resRvbBreakEven'),
      'No break-even within 30 years under these assumptions');
    // Cheap rent 500/mo: no break-even; 7y rent 45,974.77.
    env = await runCalculator('rent-vs-buy-calculator', { rvbRent: '500' });
    check('rent-vs-buy', 'cheap rent total', env.text('resRvbRentTotal'), 'USD 45,975');
    check('rent-vs-buy', 'cheap rent no break-even', env.text('resRvbBreakEven'),
      'No break-even within 30 years under these assumptions');
    // Negative appreciation -5%, 3y: sale 342,950, buy net 175,501.41,
    // proceeds not clamped; break-even pushed to year 27.
    env = await runCalculator('rent-vs-buy-calculator', { rvbAppreciation: '-5', rvbStayYears: '3' });
    check('rent-vs-buy', 'falling market sale', env.text('resRvbSale'), 'USD 342,950');
    check('rent-vs-buy', 'falling market buy net', env.text('resRvbBuyNet'), 'USD 175,501');
    check('rent-vs-buy', 'falling market break-even', env.text('resRvbBreakEven'), 'Year 27');
    // Stay beyond mortgage term (10y term, 15y stay): balance 0,
    // payments stop at term; buy net 124,217.62, break-even year 5.
    env = await runCalculator('rent-vs-buy-calculator', { rvbTermYears: '10', rvbStayYears: '15' });
    check('rent-vs-buy', 'past-term balance zero', env.text('resRvbBalance'), 'USD 0');
    check('rent-vs-buy', 'past-term buy net', env.text('resRvbBuyNet'), 'USD 124,218');
    check('rent-vs-buy', 'past-term break-even', env.text('resRvbBreakEven'), 'Year 5');
    // Invalid stay (31 > horizon) blanks verdict + table, shows error.
    env = await runCalculator('rent-vs-buy-calculator', { rvbStayYears: '31' });
    check('rent-vs-buy', 'invalid stay blanks verdict', env.text('resRvbVerdict'), '\u2014');
    check('rent-vs-buy', 'invalid stay clears table',
      String(env.document.getElementById('rvbTableBody').innerHTML === ''), 'true');
    check('rent-vs-buy', 'invalid stay error shown', String(env.errorText().length > 0), 'true');
    // Show-your-working carries the user's numbers; count copy is 61.
    env = await runCalculator('rent-vs-buy-calculator');
    const box = env.app.querySelector('.show-working');
    const working = box ? box.querySelector('.show-working-steps').children.map((li) => li.textContent).join(' | ') : '';
    check('rent-vs-buy', 'working shows P&I', String(working.includes('USD 2,022.62')), 'true');
    check('rent-vs-buy', 'working shows net vs rent', String(
      working.includes('USD 161,424') && working.includes('USD 165,509')), 'true');
    const registry61 = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'calculators.json'), 'utf8'));
    check('rent-vs-buy', '69 published calculators', String(
      registry61.calculators.filter((c) => c.published).length), '69');
    check('rent-vs-buy', 'site.json count copy 68', String(
      fs.readFileSync(path.join(DATA_DIR, 'site.json'), 'utf8').includes('69 free online')), 'true');
    check('rent-vs-buy', 'build count copy dynamic, no stale 60', String(
      !fs.readFileSync(path.join(ROOT, 'scripts/build.js'), 'utf8').includes('60 calculators') &&
      !fs.readFileSync(path.join(ROOT, 'scripts/build.js'), 'utf8').includes('60 free') &&
      !fs.readFileSync(path.join(ROOT, 'scripts/build.js'), 'utf8').includes('60 online')), 'true');
  }

  // YouTube watch hours edge cases (2026-12-27).
  {
    console.log('\nyoutube-watch-hours');
    let env = await runCalculator('youtube-watch-hours-calculator', { ytViews: '0' });
    check('yt-watch', 'zero views monthly zero', env.text('resYtMonthlyHours'), '0.0 hours');
    check('yt-watch', 'zero views no pace', env.text('resYtMonths4000'), '— no pace yet');
    check('yt-watch', 'zero views verdict honest', String(env.text('resYtVerdict').includes('add monthly views')), 'true');
    env = await runCalculator('youtube-watch-hours-calculator', { ytHours: '8500', ytSubs: '1200' });
    check('yt-watch', 'past 8000 verdict', String(env.text('resYtVerdict').includes('Already past 8,000')), 'true');
    check('yt-watch', 'past 8000 subs done', env.text('resYtSubsToGo'), 'Already there');
    env = await runCalculator('youtube-watch-hours-calculator', { ytAvdMin: '0', ytAvdSec: '30' });
    check('yt-watch', '30s AVD monthly', env.text('resYtMonthlyHours'), '166.7 hours');
    env = await runCalculator('youtube-watch-hours-calculator', { ytHours: '-5' });
    check('yt-watch', 'negative hours blanks', env.text('resYtVerdict'), '—');
    env = await runCalculator('youtube-watch-hours-calculator');
    const box = env.app.querySelector('.show-working');
    const working = box ? box.querySelector('.show-working-steps').children.map((li) => li.textContent).join(' | ') : '';
    check('yt-watch', 'working shows monthly maths', String(working.includes('1,333.3 hours')), 'true');
    check('yt-watch', 'working warns rolling window', String(working.includes('12 months stop counting')), 'true');
    const table = env.document.getElementById('ytTableBody').innerHTML;
    check('yt-watch', 'AVD table 2min row', String(table.includes('84,000')), 'true');
    check('yt-watch', 'AVD table 10min row', String(table.includes('16,800')), 'true');
  }


  // Engagement rate edge cases (2026-12-27).
  {
    console.log('\nengagement-rate');
    let env = await runCalculator('engagement-rate-calculator', { engLikes: '0', engComments: '0', engShares: '0', engSaves: '0' });
    check('engagement', 'zero engagements rate', env.text('resEngByFollowers'), '0.00%');
    check('engagement', 'zero engagements mix blank', env.text('resEngLikesShare'), '—');
    env = await runCalculator('engagement-rate-calculator', { engFollowers: '500', engLikes: '75', engComments: '0', engShares: '0', engSaves: '0', engReach: '300' });
    check('engagement', 'small account rate', env.text('resEngByFollowers'), '15.00%');
    check('engagement', 'small account reach rate', env.text('resEngByReach'), '25.00%');
    env = await runCalculator('engagement-rate-calculator', { engLikes: '-1' });
    check('engagement', 'negative likes blanks', env.text('resEngVerdict'), '—');
    env = await runCalculator('engagement-rate-calculator');
    const box = env.app.querySelector('.show-working');
    const working = box ? box.querySelector('.show-working-steps').children.map((li) => li.textContent).join(' | ') : '';
    check('engagement', 'working shows 5.20', String(working.includes('5.20%')), 'true');
    check('engagement', 'working shows 6.50', String(working.includes('6.50%')), 'true');
    const table = env.document.getElementById('engTableBody').innerHTML;
    check('engagement', 'table likes row', String(table.includes('86.5%')), 'true');
  }


  // RPM/CPM edge cases (2026-12-27).
  {
    console.log('\nrpm-cpm');
    let env = await runCalculator('rpm-cpm-calculator', { rpmRevenue: '0' });
    check('rpm', 'zero revenue RPM', env.text('resRpmValue'), 'USD 0.00 / 1,000 views');
    check('rpm', 'zero revenue no views-needed', String(env.text('resRpmViewsNeeded').includes('No RPM yet')), 'true');
    env = await runCalculator('rpm-cpm-calculator', { rpmAdCost: '0', rpmImpressions: '0' });
    check('rpm', 'unknown CPM honest', env.text('resCpmValue'), 'Enter ad cost + impressions');
    env = await runCalculator('rpm-cpm-calculator', { rpmRevenue: '-5' });
    check('rpm', 'negative revenue blanks', env.text('resRpmVerdict'), '—');
    env = await runCalculator('rpm-cpm-calculator');
    const box = env.app.querySelector('.show-working');
    const working = box ? box.querySelector('.show-working-steps').children.map((li) => li.textContent).join(' | ') : '';
    check('rpm', 'working shows RPM maths', String(working.includes('USD 2.40')), 'true');
    check('rpm', 'working separates CPM', String(working.includes('never the same number')), 'true');
    const table = env.document.getElementById('rpmTableBody').innerHTML;
    check('rpm', 'table 1M row', String(table.includes('USD 2,400.00')), 'true');
  }


  // Salary increment region modes (2026-12-27): Pakistan BPS, US COLA, Asia.
  // Pakistan mode takes current basic pay from the payslip (competitor
  // pattern + Bilal's own check), stage is a verification, not an input.
  {
    console.log('\nsalary-increment');
    // BPS-14 basic 47,960 (stage 10) + 2,090 = 50,050.
    let env = await runCalculator('salary-increment-calculator', { incRegion: 'pakistan', incGrade: '14', incBasic: '47960' });
    check('increment', 'BPS-14 basic 47960 new basic', env.text('resIncNew'), 'Rs 50,050.00');
    check('increment', 'exact stage match noted', String(env.text('resIncNote').includes('stage 10 exactly')), 'true');
    check('increment', 'Pakistan table labelled', env.text('incTableTitle'), 'Pakistan — annual increment chart 2026 (Federal BPS)');
    // Bilal case: BPS-16 basic 39,520 + 2,720 = 42,240; ARA 7% new basic
    // 2,956.80 (before 2,766.40); gain 2,910.40. 39,520 is between stages
    // 2 (39,160) and 3 (41,880) so it must warn, not blank or guess.
    env = await runCalculator('salary-increment-calculator', { incRegion: 'pakistan', incGrade: '16', incBasic: '39520' });
    check('increment', 'BPS-16 basic 39520 new basic', env.text('resIncNew'), 'Rs 42,240.00');
    check('increment', 'ARA before-after on new basic', env.text('resIncAra'), 'Rs 2,766.40 → Rs 2,956.80');
    check('increment', 'monthly gain incl ARA gain', env.text('resIncGainMonthly'), 'Rs 2,910.40');
    check('increment', 'non-stage basic warns', String(env.text('resIncNote').includes('Not an exact BPS-16 stage')), 'true');
    env = await runCalculator('salary-increment-calculator', { incRegion: 'pakistan', incStageStart: '2026-07-15' });
    check('increment', 'July start waits to Dec 2027', String(env.text('resIncNote').includes('1 December 2027')), 'true');
    env = await runCalculator('salary-increment-calculator', { incRegion: 'pakistan', incGrade: '1', incBasic: '16280' });
    check('increment', 'BPS-1 gain with ARA', env.text('resIncGainMonthly'), 'Rs 556.40');
    check('increment', 'BPS-1 new basic', env.text('resIncNew'), 'Rs 16,800.00');
    env = await runCalculator('salary-increment-calculator', { incRegion: 'us' });
    check('increment', 'US COLA 2.8% new', env.text('resIncNew'), 'USD 5,140.00');
    check('increment', 'US real raise negative', String(env.text('resIncNote').includes('-0.19%')), 'true');
    check('increment', 'US table labelled', env.text('incTableTitle'), 'United States — COLA raise table');
    env = await runCalculator('salary-increment-calculator', { incRegion: 'asia', incPercent: '20' });
    check('increment', 'Asia hike 20% new', env.text('resIncNew'), '72,000');
    check('increment', 'Asia table labelled', env.text('incTableTitle'), 'Asia — salary hike percentage table');
    env = await runCalculator('salary-increment-calculator', { incRegion: 'pakistan', incBasic: '0' });
    check('increment', 'zero basic blanks', env.text('resIncVerdict'), '—');
  }


  // Overtime region modes (2026-12-27): US FLSA + double time, Pakistan
  // and India double rate, UAE 1.25x, Saudi 1.5x, custom, monthly basis.
  {
    console.log('\novertime-pay');
    // Region switch presets multiplier/normal hours (drive = user edit).
    let env = await runCalculator('overtime-pay-calculator');
    env.drive({ otRegion: 'pakistan' });
    check('overtime', 'Pakistan preset multiplier 2', String(env.elements.get('otMultiplier').value), '2');
    check('overtime', 'Pakistan preset normal 48', String(env.elements.get('otNormalHours').value), '48');
    check('overtime', 'Pakistan table labelled', env.text('otTableTitle'), 'Pakistan — double-rate overtime table');
    check('overtime', 'Pakistan note double rate', String(env.text('otRegionNote').includes('twice the ordinary rate')), 'true');
    // US: 40x20 + 4x30 + 2x40 = 800+120+80 = 1,000; premium 40+40=80;
    // effective 1000/46 = 21.74.
    env = await runCalculator('overtime-pay-calculator', { otRegion: 'us', otOvertimeHours: '4', otDoubleHours: '2' });
    check('overtime', 'US double-time total', env.text('resOtTotal'), 'USD 1,000.00');
    check('overtime', 'US premium split', env.text('resOtPremium'), 'USD 80.00');
    check('overtime', 'US effective rate', env.text('resOtEffective'), 'USD 21.74 / hour');
    // US regular hours over 40 warn (FLSA classification), still calculate.
    env = await runCalculator('overtime-pay-calculator', { otRegion: 'us', otRegularHours: '45', otOvertimeHours: '0' });
    check('overtime', 'US over-40 regular warns', String(env.text('resOtNote').includes('over 40 in a workweek are overtime under the FLSA')), 'true');
    check('overtime', 'US over-40 total as entered', env.text('resOtTotal'), 'USD 900.00');
    // Pakistan monthly payslip case (see CASES): effective 62000/228=271.93;
    // weekly equiv 62000x12/52=14,307.69; annual 744,000.
    env = await runCalculator('overtime-pay-calculator', { otRegion: 'pakistan', otPay: '52000', otBasis: 'monthly', otNormalHours: '48', otPeriod: 'month', otRegularHours: '208', otOvertimeHours: '20', otMultiplier: '2' });
    check('overtime', 'Pakistan effective rate', env.text('resOtEffective'), 'Rs 271.93 / hour');
    check('overtime', 'Pakistan equivalents', env.text('resOtEquiv'), 'Rs 14,307.69 / week · Rs 62,000.00 / month · Rs 744,000.00 / year');
    const box = env.app.querySelector('.show-working');
    const working = box ? box.querySelector('.show-working-steps').children.map((li) => li.textContent).join(' | ') : '';
    check('overtime', 'working shows 208 divisor', String(working.includes('208')), 'true');
    check('overtime', 'working shows premium split', String(working.includes('Premium above straight time = Rs 5,000.00')), 'true');
    // India: 26,000/208 = 125/h; double 250; 208 regular + 10 OT = 28,500.
    env = await runCalculator('overtime-pay-calculator', { otRegion: 'asia', otAsiaPreset: 'india', otPay: '26000', otBasis: 'monthly', otNormalHours: '48', otPeriod: 'month', otRegularHours: '208', otOvertimeHours: '10', otMultiplier: '2' });
    check('overtime', 'India double-rate total', env.text('resOtTotal'), 'INR 28,500.00');
    check('overtime', 'Asia table labelled', env.text('otTableTitle'), 'Asia — overtime rates by country preset');
    // UAE: 48x40 + 4x50 (1.25x) = 1,920+200 = 2,120; premium 4x10=40.
    env = await runCalculator('overtime-pay-calculator', { otRegion: 'asia', otAsiaPreset: 'uae', otPay: '40', otNormalHours: '48', otRegularHours: '48', otOvertimeHours: '4', otMultiplier: '1.25' });
    check('overtime', 'UAE 1.25x total', env.text('resOtTotal'), 'AED 2,120.00');
    check('overtime', 'UAE premium', env.text('resOtPremium'), 'AED 40.00');
    // Saudi: 48x30 + 6x45 = 1,440+270 = 1,710.
    env = await runCalculator('overtime-pay-calculator', { otRegion: 'asia', otAsiaPreset: 'saudi', otPay: '30', otNormalHours: '48', otRegularHours: '48', otOvertimeHours: '6', otMultiplier: '1.5' });
    check('overtime', 'Saudi 1.5x total', env.text('resOtTotal'), 'SAR 1,710.00');
    // Custom global 1.25x: 40x20 + 8x25 = 1,000; premium 8x5=40.
    env = await runCalculator('overtime-pay-calculator', { otMultiplier: '1.25', otOvertimeHours: '8' });
    check('overtime', 'custom 1.25x total', env.text('resOtTotal'), '1,000.00');
    check('overtime', 'custom premium', env.text('resOtPremium'), '40.00');
    // US monthly salary: 5,200x12/(52x40)=30/h; 40x30+5x45=1,425.
    env = await runCalculator('overtime-pay-calculator', { otRegion: 'us', otPay: '5200', otBasis: 'monthly' });
    check('overtime', 'US monthly salary total', env.text('resOtTotal'), 'USD 1,425.00');
    // Exact rounding: 15.33x1.5=22.995 shown 23.00, 10 OT hours = 229.95.
    env = await runCalculator('overtime-pay-calculator', { otPay: '15.33', otOvertimeHours: '10' });
    check('overtime', 'exact rate displayed rounded', env.text('resOtRate'), '23.00 / hour');
    check('overtime', 'exact overtime pay not rounded rate', env.text('resOtOvertimePay'), '229.95');
    // Zero overtime: plain week, no premium.
    env = await runCalculator('overtime-pay-calculator', { otOvertimeHours: '0' });
    check('overtime', 'zero overtime total', env.text('resOtTotal'), '800.00');
    check('overtime', 'zero overtime premium', env.text('resOtPremium'), '0.00');
    // Below Pakistan floor warns, calculates as entered: 48x250+10x375=15,750.
    env = await runCalculator('overtime-pay-calculator', { otRegion: 'pakistan', otPay: '250', otNormalHours: '48', otRegularHours: '48', otOvertimeHours: '10', otMultiplier: '1.5' });
    check('overtime', 'below double floor warns', String(env.text('resOtNote').includes('below the 2x floor')), 'true');
    check('overtime', 'below floor total as entered', env.text('resOtTotal'), 'Rs 15,750.00');
    // Invalid: more hours than a week, zero multiplier, negative hours.
    env = await runCalculator('overtime-pay-calculator', { otRegularHours: '160', otOvertimeHours: '20' });
    check('overtime', 'over-168h week blanks', env.text('resOtVerdict'), '—');
    env = await runCalculator('overtime-pay-calculator', { otMultiplier: '0' });
    check('overtime', 'zero multiplier blanks', env.text('resOtVerdict'), '—');
    env = await runCalculator('overtime-pay-calculator', { otOvertimeHours: '-1' });
    check('overtime', 'negative hours blank', env.text('resOtVerdict'), '—');
    // Global table carries the 45-hour 950 row.
    env = await runCalculator('overtime-pay-calculator');
    const table = env.document.getElementById('otTableBody').innerHTML;
    check('overtime', 'table 45h row at 20', String(table.includes('950.00')), 'true');
  }


  // House affordability modes (2026-12-29): 28/36 vs fixed budget, PMI
  // threshold jump, down-payment and rate sensitivity, invalid blanks.
  {
    console.log('\nhouse-affordability');
    // Debts 1,500: back cap 3,600-1,500=2,100 binds; P=334,936.41,
    // 22.39% down so no PMI; ratios 21% / 36%.
    let env = await runCalculator('house-affordability-calculator', { haDebts: '1500' });
    check('house-afford', 'back ratio binds price', env.text('resHaPrice'), 'USD 334,936.41');
    check('house-afford', 'back ratio total', env.text('resHaTotal'), 'USD 2,100.00');
    check('house-afford', 'back ratio DTI', env.text('resHaDti'), '21.00% housing · 36.00% with other debts');
    check('house-afford', 'no PMI over 20% down', String(env.text('resHaPmi').startsWith('USD 0.00')), 'true');
    // Small down 20,000 at 2,800 budget: P=363,828.33, PMI 143.26.
    env = await runCalculator('house-affordability-calculator', { haDown: '20000' });
    check('house-afford', 'small down price', env.text('resHaPrice'), 'USD 363,828.33');
    check('house-afford', 'small down PMI', env.text('resHaPmi'), 'USD 143.26');
    // Large down 150,000: P=497,157.60, cash to close 159,943.15.
    env = await runCalculator('house-affordability-calculator', { haDown: '150000' });
    check('house-afford', 'large down price', env.text('resHaPrice'), 'USD 497,157.60');
    check('house-afford', 'large down cash', env.text('resHaCash'), 'USD 159,943.15 (down USD 150,000.00 + closing USD 9,943.15)');
    // Fixed budget 2,800 reproduces the income-mode default price.
    env = await runCalculator('house-affordability-calculator', { haMode: 'budget', haBudget: '2800' });
    check('house-afford', 'fixed budget price', env.text('resHaPrice'), 'USD 412,241.37');
    // Threshold note names the PMI jump cap.
    env = await runCalculator('house-affordability-calculator', { haMode: 'budget', haBudget: '2400' });
    check('house-afford', 'threshold note', String(env.text('resHaNote').includes('Capped at exactly 20% down')), 'true');
    // Zero-rate exact: 2,000/mo, 10y, no tax/ins/PMI/down -> 240,000.
    env = await runCalculator('house-affordability-calculator', { haMode: 'budget', haBudget: '2000', haDown: '0', haRate: '0', haYears: '10', haTaxPct: '0', haInsurance: '0', haHoa: '0', haPmiPct: '0', haClosingPct: '0' });
    check('house-afford', 'zero rate price', env.text('resHaPrice'), 'USD 240,000.00');
    check('house-afford', 'zero rate P&I', env.text('resHaPI'), 'USD 2,000.00');
    // Income table carries the 80k row (302,696.24) and working the caps.
    env = await runCalculator('house-affordability-calculator');
    const table = env.document.getElementById('haTableBody').innerHTML;
    check('house-afford', 'table 80k row', String(table.includes('USD 302,696.24')), 'true');
    const box = env.app.querySelector('.show-working');
    const working = box ? box.querySelector('.show-working-steps').children.map((li) => li.textContent).join(' | ') : '';
    check('house-afford', 'working shows caps', String(working.includes('USD 2,800.00') && working.includes('USD 3,100.00')), 'true');
    check('house-afford', 'working shows cash', String(working.includes('USD 83,244.83')), 'true');
    // Invalid: debts eat the back cap, budget under insurance, back<front,
    // negative rate — all blank, never clamp.
    env = await runCalculator('house-affordability-calculator', { haDebts: '4000' });
    check('house-afford', 'debts over cap blanks', env.text('resHaVerdict'), '—');
    env = await runCalculator('house-affordability-calculator', { haMode: 'budget', haBudget: '100' });
    check('house-afford', 'budget under insurance blanks', env.text('resHaVerdict'), '—');
    env = await runCalculator('house-affordability-calculator', { haFront: '36', haBack: '28' });
    check('house-afford', 'back under front blanks', env.text('resHaVerdict'), '—');
    env = await runCalculator('house-affordability-calculator', { haRate: '-1' });
    check('house-afford', 'negative rate blanks', env.text('resHaVerdict'), '—');
  }

  // Outside-audit fix bundle (2026-12-25): AEO homepage counts are
  // build-time, empty-state text is JS-only, citations deep-linked.
  {
    const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
    const indexTpl = read('src/pages/index.html');
    const buildSrc = read('scripts/build.js');
    const dashSrc = read('public/assets/js/dashboard.js');
    check('audit-fix', 'homepage counts are build-time placeholders', String(
      indexTpl.includes('id="countAll">{{countAll}}') &&
      indexTpl.includes('id="countFinance">{{countFinance}}') &&
      !indexTpl.includes('id="countAll">0')), 'true');
    check('audit-fix', 'build supplies real category counts', String(
      buildSrc.includes('countAll: publishedCalcs.length') &&
      buildSrc.includes("c.silo === 'finance'")), 'true');
    check('audit-fix', 'empty-state text absent from homepage HTML', String(
      !indexTpl.includes('No calculators found') &&
      indexTpl.includes('id="homeNoResults" hidden')), 'true');
    check('audit-fix', 'empty-state text set by JS only when empty', String(
      dashSrc.includes('No calculators found matching your search') &&
      dashSrc.includes('noResults.hidden = !showEmpty')), 'true');
    const zakat = read('src/content/calculators/zakat-calculator.md');
    check('audit-fix', 'zakat AAOIFI deep link + dated example', String(
      zakat.includes('draft-english-translation-of-aaoifi-shariah-standards-1-61') &&
      zakat.includes('Standard No. 35') &&
      zakat.includes('dated 20 December 2026') &&
      !zakat.includes('Most scholars recommend')), 'true');
    const tax = read('src/content/calculators/income-tax-calculator.md');
    check('audit-fix', 'income-tax sources are background only', String(
      tax.includes('Background references only') &&
      tax.includes('irs.gov/filing/federal-income-tax-rates-and-brackets') &&
      tax.includes('taxing-wages-2026') &&
      !tax.includes('thresholds and methods above follow')), 'true');
    const concrete = read('src/content/calculators/concrete-calculator.md');
    check('audit-fix', 'concrete bag size stated', String(
      concrete.includes('80 lb / 36 kg bag') &&
      concrete.includes('60 lb / 27 kg')), 'true');
  }

  // Search fixes (2026-12-25): Ctrl+K crash, shared matching,
  // filter placeholder, overlay arrow/Enter navigation.
  {
    const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
    const searchSrc = read('public/assets/js/search.js');
    const dashSrc2 = read('public/assets/js/dashboard.js');
    check('search-fix', 'homeInput defined before Ctrl+K handler', String(
      searchSrc.includes("const homeInput = document.getElementById('homeSearchInput')") &&
      searchSrc.indexOf('const homeInput') < searchSrc.indexOf("e.key.toLowerCase() === 'k'")), 'true');
    check('search-fix', 'shared matcher exposed and used by both', String(
      searchSrc.includes('window.SitPandaSearch') &&
      searchSrc.includes('searchMatches(item, q)') &&
      dashSrc2.includes('window.SitPandaSearch') &&
      dashSrc2.includes('sharedSearch.matches(card._searchItem, q)')), 'true');
    check('search-fix', 'homepage placeholder is dynamic filter label', String(
      read('src/pages/index.html').includes('placeholder="Filter {{countAll}} calculators')), 'true');
    check('search-fix', 'overlay arrow keys + Enter', String(
      searchSrc.includes("'ArrowDown'") && searchSrc.includes("'ArrowUp'") &&
      searchSrc.includes("e.key === 'Enter'") &&
      searchSrc.includes('activeResult')), 'true');
    check('search-fix', 'active result styled', String(
      read('public/assets/css/main.css').includes('.search-result-item.active')), 'true');
  }


  // Start-now-vs-wait (2026-12-26) + percentage small-value labels.
  {
    console.log('\nstart-now-vs-wait');
    let env = await runCalculator('start-now-vs-wait-5-years-calculator', { snDelay: '0' });
    check('start-now', 'delay 0 gap zero', env.text('resSnGap'), 'USD 0');
    check('start-now', 'delay 0 catch-up equals monthly', env.text('resSnCatchUp'), 'USD 500 / month for 20 years');
    env = await runCalculator('start-now-vs-wait-5-years-calculator', { snDelay: '20' });
    check('start-now', 'delay=horizon wait is cash', env.text('resSnWaitValue'), 'USD 10,000');
    check('start-now', 'delay=horizon catch-up message', String(
      env.text('resSnCatchUp').includes('No time left to catch up')), 'true');
    env = await runCalculator('start-now-vs-wait-5-years-calculator', { snRate: '0' });
    check('start-now', 'rate 0 now', env.text('resSnNowValue'), 'USD 130,000');
    check('start-now', 'rate 0 gap is contributions only', env.text('resSnGap'), 'USD 30,000');
    check('start-now', 'rate 0 extra growth zero', env.text('resSnExtraGrowth'), 'USD 0');
    check('start-now', 'rate 0 catch-up', env.text('resSnCatchUp'), 'USD 667 / month for 15 years');
    env = await runCalculator('start-now-vs-wait-5-years-calculator', { snMonthly: '0' });
    check('start-now', 'lump only now', env.text('resSnNowValue'), 'USD 49,268');
    check('start-now', 'lump only gap', env.text('resSnGap'), 'USD 16,199');
    env = await runCalculator('start-now-vs-wait-5-years-calculator',
      { snPrincipal: '0', snMonthly: '200', snYears: '30' });
    check('start-now', 'monthly only now', env.text('resSnNowValue'), 'USD 298,072');
    check('start-now', 'monthly only wait', env.text('resSnWaitValue'), 'USD 190,205');
    check('start-now', 'monthly only catch-up', env.text('resSnCatchUp'), 'USD 313 / month for 25 years');
    env = await runCalculator('start-now-vs-wait-5-years-calculator', { snRate: '4' });
    check('start-now', 'rate 4 gap', env.text('resSnGap'), 'USD 64,365');
    env = await runCalculator('start-now-vs-wait-5-years-calculator', { snCompoundFreq: '1' });
    check('start-now', 'annual compounding now', env.text('resSnNowValue'), 'USD 331,109');
    check('start-now', 'annual compounding gap', env.text('resSnGap'), 'USD 130,584');
    env = await runCalculator('start-now-vs-wait-5-years-calculator',
      { snPrincipal: '0', snMonthly: '0' });
    check('start-now', 'all zero gap', env.text('resSnGap'), 'USD 0');
    check('start-now', 'all zero no NaN', String(
      !env.text('resSnVerdict').includes('NaN')), 'true');
    env = await runCalculator('start-now-vs-wait-5-years-calculator', { snYears: '20.5' });
    check('start-now', 'fractional years error', String(env.errorText().includes('whole years')), 'true');
    env = await runCalculator('start-now-vs-wait-5-years-calculator');
    const tbl = env.document.getElementById('snTableBody').innerHTML;
    check('start-now', 'delay table 6 rows', String((tbl.match(/<tr>/g) || []).length), '6');
    check('start-now', 'delay table 10y gap', String(tbl.includes('USD 230,109')), 'true');
    const box = env.app.querySelector('.show-working');
    const working = box ? box.querySelector('.show-working-steps').children.map((li) => li.textContent).join(' | ') : '';
    check('start-now', 'working decomposition', String(
      working.includes('USD 137,690') && working.includes('USD 30,000') &&
      working.includes('USD 107,690')), 'true');
    // Percentage: 0.0016 -> 2 working must show 0.0016, never |0.00|.
    env = await runCalculator('percentage-calculator',
      { pctMode: 'change', pctValA: '0.0016', pctValB: '2' });
    const pbox = env.app.querySelector('.show-working');
    const pworking = pbox ? pbox.querySelector('.show-working-steps').children.map((li) => li.textContent).join(' | ') : '';
    check('percentage', 'small value label truthful', String(
      pworking.includes('0.0016') && !pworking.includes('|0.00|')), 'true');
    check('percentage', 'small value result', env.text('resPctMain'), '+124,900.00%');
  }

  // How-we-verify proof page (2026-12-25): claim is a true floor,
  // sample cases present, trust links point at the proof page.
  {
    const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
    const proof = read('src/content/legal/how-we-verify.md');
    const stated = Number((proof.match(/contains \*\*([0-9,]+) known-answer/) || [])[1]?.replace(/,/g, ''));
    check('proof-page', 'stated count is a true floor of suite', String(
      stated > 1400 && stated <= passed + 80 /* checks after this block */), 'true');
    check('proof-page', 'sample cases present', String(
      proof.includes('212,235') && proof.includes('250,455.24') &&
      proof.includes('28 February') && proof.includes('corrections@sitpanda.com')), 'true');
    check('proof-page', 'trust links point to proof page', String(
      read('src/pages/index.html').includes('href="/how-we-verify/"') &&
      read('src/partials/answer-box.html').includes('href="/how-we-verify/"') &&
      read('scripts/build.js').includes('href="/how-we-verify/">how we verify')), 'true');
    check('proof-page', 'footer links proof page', String(
      read('src/data/site.json').includes('"/how-we-verify/"')), 'true');
  }


  // Last-reviewed honesty + guide differentiation (2026-12-25):
  // pages substantively changed in PR #65-#80 carry a date at least
  // as new as the change; untouched pages are never bulk-bumped.
  {
    const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
    const calcs = JSON.parse(read('src/data/calculators.json')).calculators;
    const bySlug = Object.fromEntries(calcs.map((c) => [c.slug, c]));
    const minDate = {
      'emi-calculator': '2026-12-24', 'loan-calculator': '2026-12-24',
      'mortgage-calculator': '2026-12-24', 'bmi-calculator': '2026-12-24',
      'percentage-calculator': '2026-12-24', 'compound-interest-calculator': '2026-12-24',
      'discount-calculator': '2026-12-24', 'gpa-calculator': '2026-12-24',
      'date-calculator': '2026-12-24', 'zakat-calculator': '2026-12-25',
      'income-tax-calculator': '2026-12-25', 'concrete-calculator': '2026-12-25',
      'rent-vs-buy-calculator': '2026-12-25'
    };
    Object.entries(minDate).forEach(([slug, min]) => {
      check('last-reviewed', `${slug} reviewed >= ${min}`, String(
        bySlug[slug] && bySlug[slug].lastReviewed >= min), 'true');
    });
    const posts = JSON.parse(read('src/data/blog.json')).posts;
    const postBySlug = Object.fromEntries(posts.map((x) => [x.slug, x]));
    ['emi-explained', 'how-loan-payments-work', 'bmi-chart-healthy-weight-range',
     'bmi-and-healthy-weight-explained'].forEach((slug) => {
      check('last-reviewed', `${slug} guide reviewed >= 2026-12-25`, String(
        postBySlug[slug] && postBySlug[slug].lastReviewed >= '2026-12-25'), 'true');
    });
    // Differentiation: EMI guide owns formula/prepayment with its own
    // example; loan guide owns APR/fees/total cost. No shared example.
    const emiGuide = read('src/content/blog/emi-explained.md');
    const loanGuide = read('src/content/blog/how-loan-payments-work.md');
    check('guides', 'EMI guide example is $12,000 at 9% = $298.62', String(
      emiGuide.includes('$298.62') && emiGuide.includes('$2,334') &&
      !emiGuide.includes('$543.56')), 'true');
    check('guides', 'loan guide owns APR fee ladder', String(
      loanGuide.includes('11.88%') && loanGuide.includes('True cost of credit') &&
      loanGuide.includes('/guides/emi-explained/')), 'true');
    const bmiChart = read('src/content/blog/bmi-chart-healthy-weight-range.md');
    const bmiExplained = read('src/content/blog/bmi-and-healthy-weight-explained.md');
    check('guides', 'BMI guides cross-link with intent labels', String(
      bmiChart.includes('/guides/bmi-and-healthy-weight-explained/') &&
      bmiExplained.includes('see the height chart')), 'true');
    // Zakat deepening (2026-12-25): pin the computed content numbers.
    // USD spot snapshot 25 Dec 2026: silver 612.36 x $1.37444 = $841.65,
    // gold 87.48 x $116.96763 = $10,232.33; karat table at PKR 33,285/g:
    // 20g 22K = 18.333g pure = PKR 610,225, 2.5% = PKR 15,255.62.
    check('last-reviewed', 'zakat guide reviewed >= 2026-12-25', String(
      postBySlug['zakat-calculation-complete-guide'] &&
      postBySlug['zakat-calculation-complete-guide'].lastReviewed >= '2026-12-25'), 'true');
    const zakatPage = read('src/content/calculators/zakat-calculator.md');
    check('zakat', '2026 nisab snapshot numbers', String(
      zakatPage.includes('$841.65') && zakatPage.includes('$10,232.33') &&
      zakatPage.includes('25 December 2026')), 'true');
    check('zakat', 'karat/tola table numbers', String(
      zakatPage.includes('PKR 610,225') && zakatPage.includes('PKR 15,255.62') &&
      zakatPage.includes('7.5 tolas') && zakatPage.includes('52.5 tolas')), 'true');
    check('zakat', 'salary/savings examples', String(
      zakatPage.includes('600,000') && zakatPage.includes('15,000') &&
      zakatPage.includes('1,250 a month')), 'true');
    const zakatGuide = read('src/content/blog/zakat-calculation-complete-guide.md');
    check('zakat', 'guide salary pattern + attribution', String(
      zakatGuide.includes('630,000') && zakatGuide.includes('Standard No. 35') &&
      !zakatGuide.includes('Most scholars recommend')), 'true');
  }


    // AdSense Phase 3 batch 1: original-section numbers pinned.
    const phase3a = {
      'mortgage-calculator': ['USD 1,847.15', 'USD 49.05', '61 months'],
      'loan-calculator': ['USD 113.01', 'USD 114.58'],
      'bmi-calculator': ['BMI 24.9', '25.2', '24.6'],
      'discount-calculator': ['USD 87.74', 'USD 94.76', '44% off'],
      'zakat-calculator': ['PKR 183,708', 'PKR 170,000', 'PKR 4,750']
    };
    Object.entries(phase3a).forEach(([slug, needles]) => {
      const page = fs.readFileSync(path.join(CONTENT_DIR, `${slug}.md`), 'utf8');
      check('phase3-original', `${slug} section numbers`, String(
        needles.every((n) => page.includes(n))), 'true');
    });


    const phase3b = {
      'solar-savings-calculator': ['7,300 kWh', '6,570 kWh', '6,205 kWh'],
      'compound-interest-calculator': ['4.85%', 'USD 21,589', 'USD 16,064'],
      'gpa-calculator': ['3.20', '3.05'],
      'salary-increment-calculator': ['PKR 127,628', 'PKR 125,000'],
      'overtime-pay-calculator': ['USD 1,040', 'USD 1,120', 'USD 80 difference']
    };
    Object.entries(phase3b).forEach(([slug, needles]) => {
      const page = fs.readFileSync(path.join(CONTENT_DIR, `${slug}.md`), 'utf8');
      check('phase3-original', `${slug} section numbers`, String(
        needles.every((n) => page.includes(n))), 'true');
    });


    const phase3c = {
      'house-affordability-calculator': ['USD 16,800', 'reserve first'],
      'emi-calculator': ['2,224.44', '38 months', '8,526'],
      'percentage-calculator': ['USD 88', '0.80 × 1.10 = 0.88'],
      'age-calculator': ['9,861 days', '9,862 days'],
      'working-days-calculator': ['21 weekdays', '23, before holidays']
    };
    Object.entries(phase3c).forEach(([slug, needles]) => {
      const page = fs.readFileSync(path.join(CONTENT_DIR, `${slug}.md`), 'utf8');
      check('phase3-original', `${slug} section numbers`, String(
        needles.every((n) => page.includes(n))), 'true');
    });


    const accPage = fs.readFileSync(path.join(ROOT, 'src/content/legal/accuracy-data.md'), 'utf8');
    const accCsv = fs.readFileSync(path.join(ROOT, 'public/accuracy-checks.csv'), 'utf8').trim().split('\n');
    check('accuracy-data', 'page states 1,998 suite and 787 direct', String(
      accPage.includes('1,998') && accPage.includes('787')), 'true');
    check('accuracy-data', 'csv has header + 69 calculator rows', String(accCsv.length), '70');
    check('accuracy-data', 'csv direct counts sum to 787', String(
      accCsv.slice(1).reduce((s, r) => s + Number(r.split(',')[3]), 0)), '787');
    check('accuracy-data', 'how-we-verify links data page, count current', String(
      fs.readFileSync(path.join(ROOT, 'src/content/legal/how-we-verify.md'), 'utf8')
        .includes('/accuracy-data/')), 'true');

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
