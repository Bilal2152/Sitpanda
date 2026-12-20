(function initCookingConverter() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;
  const IDS = ['resCookPrimary', 'resCookReverse', 'resCookFormula', 'resCookLabel'];

  // Exact US customary definitions in millilitres / grams.
  const CATEGORIES = {
    volume: {
      defaults: ['cup', 'ml'],
      units: [
        { value: 'tsp', label: 'Teaspoons (tsp)', short: 'tsp', factor: 4.92892159375 },
        { value: 'tbsp', label: 'Tablespoons (tbsp)', short: 'tbsp', factor: 14.78676478125 },
        { value: 'floz', label: 'Fluid Ounces (fl oz)', short: 'fl oz', factor: 29.5735295625 },
        { value: 'cup', label: 'US Cups', short: 'cup', factor: 236.5882365 },
        { value: 'pint', label: 'US Pints', short: 'pint', factor: 473.176473 },
        { value: 'ml', label: 'Millilitres (ml)', short: 'ml', factor: 1 },
        { value: 'liter', label: 'Litres (L)', short: 'L', factor: 1000 }
      ]
    },
    weight: {
      defaults: ['g', 'oz'],
      units: [
        { value: 'g', label: 'Grams (g)', short: 'g', factor: 1 },
        { value: 'kg', label: 'Kilograms (kg)', short: 'kg', factor: 1000 },
        { value: 'oz', label: 'Ounces (oz)', short: 'oz', factor: 28.349523125 },
        { value: 'lb', label: 'Pounds (lb)', short: 'lb', factor: 453.59237 }
      ]
    },
    temperature: {
      defaults: ['celsius', 'fahrenheit'],
      units: [
        { value: 'celsius', label: 'Degrees Celsius (°C)', short: '°C' },
        { value: 'fahrenheit', label: 'Degrees Fahrenheit (°F)', short: '°F' },
        { value: 'gasmark', label: 'Gas Mark', short: 'Gas Mark' }
      ]
    }
  };

  const unitOf = (cat, val) => CATEGORIES[cat].units.find((u) => u.value === val) || null;
  const trim = (n) => {
    if (n === 0) return '0';
    return parseFloat(n.toPrecision(8)).toLocaleString('en-US', { maximumFractionDigits: 12 });
  };
  // Below 1, fixed 2dp loses real value (1 ml = 0.00422675 cup showed
  // "0.00 cup"; 1 tsp = 0.0208333 cup showed "0.02"). Keep significant
  // figures there, like the unit converter; 2dp at and above 1.
  const primary = (n) => (n !== 0 && Math.abs(n) < 1 ? trim(n) : U.formatNumber(n, 2));

  function optionsMatch(el, units) {
    if (!el || !el.options) return false;
    const values = Array.from(el.options).map((o) => o && o.value);
    return values.length === units.length && values.every((v, i) => v === units[i].value);
  }

  function rebuildOptions(el, units, selected) {
    if (!el) return;
    try { while (el.firstChild && el.removeChild) el.removeChild(el.firstChild); } catch (_) {}
    try { if (el.options) el.options.length = 0; } catch (_) {}
    try { if (Array.isArray(el.children)) el.children.length = 0; } catch (_) {}
    units.forEach((unit) => {
      let opt = null;
      try { opt = document.createElement('option'); } catch (_) {}
      if (opt) {
        opt.value = unit.value;
        opt.textContent = unit.label;
        if (el.appendChild) { try { el.appendChild(opt); } catch (_) {} }
      }
      if (Array.isArray(el.options) && !el.options.some((o) => o && o.value === unit.value)) {
        el.options.push(opt || { value: unit.value, textContent: unit.label });
      }
    });
    el.value = selected;
  }

  function ensureOptions(category) {
    const { units, defaults } = CATEGORIES[category];
    [['cookFrom', defaults[0]], ['cookTo', defaults[1]]].forEach(([id, fallback]) => {
      const el = document.getElementById(id);
      if (!el) return;
      const selected = unitOf(category, el.value) ? el.value : fallback;
      if (!optionsMatch(el, units)) rebuildOptions(el, units, selected);
      else if (el.value !== selected) el.value = selected;
    });
  }

  function currentCategory() {
    const el = document.getElementById('cookCategory');
    return el && CATEGORIES[el.value] ? el.value : 'volume';
  }

  // Gas Mark is approximate by convention: ¼ = 225 °F, ½ = 250 °F,
  // 1 = 275 °F, then each mark +25 °F. The fractional marks are NOT on
  // the +25 °F line (that would put ½ at 262.5 °F), so convert
  // piecewise through the conventional anchor points. There is no
  // Gas Mark below ¼.
  function gasMarkToFahrenheit(gm) {
    if (gm < 0.5) return 225 + (gm - 0.25) * 100;
    if (gm < 1) return 250 + (gm - 0.5) * 50;
    return 250 + gm * 25;
  }
  function fahrenheitToGasMark(f) {
    if (f < 250) return 0.25 + (f - 225) / 100;
    if (f < 275) return 0.5 + (f - 250) / 50;
    return (f - 250) / 25;
  }
  function toCelsius(value, from) {
    if (from === 'fahrenheit') return ((value - 32) * 5) / 9;
    if (from === 'gasmark') return ((gasMarkToFahrenheit(value) - 32) * 5) / 9;
    return value;
  }
  function fromCelsius(c, to) {
    if (to === 'fahrenheit') return (c * 9) / 5 + 32;
    if (to === 'gasmark') return fahrenheitToGasMark((c * 9) / 5 + 32);
    return c;
  }

  function convert(value, category, from, to) {
    if (category === 'temperature') return fromCelsius(toCelsius(value, from.value), to.value);
    return (value * from.factor) / to.factor;
  }

  function calculate() {
    const category = currentCategory();
    ensureOptions(category);
    const from = unitOf(category, document.getElementById('cookFrom').value);
    const to = unitOf(category, document.getElementById('cookTo').value);
    if (!from || !to) return C.showError('Please choose units to convert between.', IDS);
    const v = U.validateFields({ value: ['cookValue', { label: 'the amount to convert' }] });
    if (!v.ok) return C.showError(v.error, IDS);
    const value = v.values.value;
    if (category !== 'temperature' && value < 0) {
      return C.showError('The amount to convert must be at least 0. Only temperature can be negative.', IDS);
    }
    if (category === 'temperature' && from.value === 'gasmark' && value < 0.25) {
      return C.showError('Gas Mark starts at ¼ (225 °F / about 107 °C) — there is no Gas Mark below that, so enter 0.25 or more.', IDS);
    }
    if (category === 'temperature' && toCelsius(value, from.value) < -273.15 - 1e-9) {
      return C.showError('That temperature is below absolute zero (−273.15 °C / −459.67 °F) and cannot exist.', IDS);
    }
    const result = convert(value, category, from, to);
    // Temperature/Gas Mark are affine: show step size, not absolute 1.
    const reverse =
      category === 'temperature'
        ? convert(1, category, to, from) - convert(0, category, to, from)
        : convert(1, category, to, from);
    if (!U.isFiniteResult(result, reverse)) {
      return C.showError(U.OVERFLOW_ERROR, IDS);
    }
    C.clearError();
    // Below 225 °F there is no Gas Mark: say so instead of showing a
    // negative mark (0 °C used to display "-8.72 Gas Mark").
    const belowGasMark = category === 'temperature' && to.value === 'gasmark' && result < 0.25;
    const primaryText = belowGasMark ? 'Below Gas Mark ¼' : `${primary(result)} ${to.short}`;
    const label = document.getElementById('resCookLabel');
    if (label) label.textContent = `${trim(value)} ${from.short} in ${to.short}`;
    document.getElementById('resCookPrimary').textContent = primaryText;
    document.getElementById('resCookReverse').textContent =
      category === 'temperature' && (from.value === 'gasmark' || to.value === 'gasmark')
        ? 'Gas Mark ¼ = 225 °F · ½ = 250 °F · 1 = 275 °F, then +25 °F per mark'
        : category === 'temperature'
          ? `1 ${to.short} step = ${trim(reverse)} ${from.short} step`
          : `1 ${to.short} = ${trim(reverse)} ${from.short}`;
    document.getElementById('resCookFormula').textContent =
      category === 'temperature'
        ? belowGasMark
          ? 'The lowest Gas Mark is ¼ = 225 °F (about 107 °C); this temperature is below it.'
          : '°F = °C × 9/5 + 32 · Gas Mark ¼ = 225 °F, ½ = 250 °F, 1 = 275 °F, then +25 °F per mark'
        : `${trim(value)} ${from.short} × ${trim(from.factor / to.factor)} = ${primaryText}`;
  }

  const categoryEl = document.getElementById('cookCategory');
  if (categoryEl) {
    categoryEl.addEventListener('input', () => ensureOptions(currentCategory()));
    categoryEl.addEventListener('change', () => ensureOptions(currentCategory()));
  }
  C.onAnyChange(calculate);
  const swap = document.getElementById('swapCookUnits');
  if (swap) {
    swap.addEventListener('click', () => {
      ensureOptions(currentCategory());
      const f = document.getElementById('cookFrom');
      const t = document.getElementById('cookTo');
      const prev = f.value;
      f.value = t.value;
      t.value = prev;
      calculate();
    });
  }
  C.bindCopy('copyCookResult', () => {
    const t = (id) => document.getElementById(id).textContent;
    return `SitPanda Cooking Conversion\n${t('resCookLabel')}: ${t('resCookPrimary')}\nReverse: ${t('resCookReverse')}\nhttps://sitpanda.com/everyday/cooking-converter/`;
  });
  C.bindReset('resetCookForm', { cookCategory: 'volume', cookValue: 1, cookFrom: 'cup', cookTo: 'ml' }, () => {
    ensureOptions(currentCategory());
    calculate();
  });
  calculate();
})();
