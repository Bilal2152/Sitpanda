(function initUnitConverter() {
  const U = window.SitPandaUtils;
  const C = window.SitPandaCalc;

  const RESULT_IDS = ['resUnitPrimary', 'resUnitReverse', 'resUnitFormula', 'resUnitLabel'];

  // factor = exact number of base units in one of this unit.
  // Base units: metre, kilogram, square metre, litre, metre/second.
  // Temperature is affine (offset + scale) and handled separately.
  const CATEGORIES = {
    length: {
      defaults: ['km', 'mile'],
      units: [
        { value: 'mm', label: 'Millimetres (mm)', short: 'mm', factor: 0.001 },
        { value: 'cm', label: 'Centimetres (cm)', short: 'cm', factor: 0.01 },
        { value: 'm', label: 'Metres (m)', short: 'm', factor: 1 },
        { value: 'km', label: 'Kilometres (km)', short: 'km', factor: 1000 },
        { value: 'inch', label: 'Inches (inch)', short: 'inch', factor: 0.0254 },
        { value: 'foot', label: 'Feet (foot)', short: 'foot', factor: 0.3048 },
        { value: 'yard', label: 'Yards (yard)', short: 'yard', factor: 0.9144 },
        { value: 'mile', label: 'Miles (mile)', short: 'mile', factor: 1609.344 }
      ]
    },
    weight: {
      defaults: ['kg', 'pound'],
      units: [
        { value: 'g', label: 'Grams (g)', short: 'g', factor: 0.001 },
        { value: 'kg', label: 'Kilograms (kg)', short: 'kg', factor: 1 },
        { value: 'tonne', label: 'Tonnes (tonne)', short: 'tonne', factor: 1000 },
        { value: 'ounce', label: 'Ounces (ounce)', short: 'ounce', factor: 0.028349523125 },
        { value: 'pound', label: 'Pounds (pound)', short: 'pound', factor: 0.45359237 }
      ]
    },
    temperature: {
      defaults: ['celsius', 'fahrenheit'],
      units: [
        { value: 'celsius', label: 'Degrees Celsius (°C)', short: '°C' },
        { value: 'fahrenheit', label: 'Degrees Fahrenheit (°F)', short: '°F' },
        { value: 'kelvin', label: 'Kelvin (K)', short: 'K' }
      ]
    },
    area: {
      defaults: ['sqm', 'sqft'],
      units: [
        { value: 'sqm', label: 'Square Metres (m²)', short: 'm²', factor: 1 },
        { value: 'sqkm', label: 'Square Kilometres (km²)', short: 'km²', factor: 1000000 },
        { value: 'hectare', label: 'Hectares (hectare)', short: 'hectare', factor: 10000 },
        { value: 'acre', label: 'Acres (acre)', short: 'acre', factor: 4046.8564224 },
        { value: 'sqft', label: 'Square Feet (ft²)', short: 'ft²', factor: 0.09290304 }
      ]
    },
    volume: {
      defaults: ['litre', 'gallon'],
      units: [
        { value: 'ml', label: 'Millilitres (ml)', short: 'ml', factor: 0.001 },
        { value: 'litre', label: 'Litres (litre)', short: 'litre', factor: 1 },
        { value: 'gallon', label: 'US Gallon', short: 'US gallon', factor: 3.785411784 }
      ]
    },
    speed: {
      defaults: ['km/h', 'mph'],
      units: [
        { value: 'km/h', label: 'Kilometres per Hour (km/h)', short: 'km/h', factor: 1000 / 3600 },
        { value: 'mph', label: 'Miles per Hour (mph)', short: 'mph', factor: 0.44704 },
        { value: 'm/s', label: 'Metres per Second (m/s)', short: 'm/s', factor: 1 },
        { value: 'knot', label: 'Knots (knot)', short: 'knot', factor: 1852 / 3600 }
      ]
    }
  };

  const TEMP_FORMULAS = {
    'celsius>fahrenheit': '°F = °C × 9/5 + 32',
    'fahrenheit>celsius': '°C = (°F − 32) × 5/9',
    'celsius>kelvin': 'K = °C + 273.15',
    'kelvin>celsius': '°C = K − 273.15',
    'fahrenheit>kelvin': 'K = (°F − 32) × 5/9 + 273.15',
    'kelvin>fahrenheit': '°F = (K − 273.15) × 9/5 + 32'
  };

  function unitOf(category, value) {
    return CATEGORIES[category].units.find((u) => u.value === value) || null;
  }

  // Up to 8 significant figures, trailing zeros trimmed, with commas:
  // 1.609344 stays 1.609344, 0.621371192… becomes 0.62137119.
  function formatTrimmed(num) {
    if (!Number.isFinite(num)) return '—';
    if (num === 0) return '0';
    const rounded = parseFloat(num.toPrecision(8));
    return rounded.toLocaleString('en-US', { maximumFractionDigits: 12 });
  }

  // Headline result: fixed 4 decimals (100 km -> 62.1371 mile), except
  // tiny non-zero results that would round to 0.0000 keep significant
  // figures instead of falsely displaying zero.
  function formatPrimary(num) {
    if (num !== 0 && Math.abs(num) < 0.00005) return formatTrimmed(num);
    return U.formatNumber(num, 4);
  }

  function optionsMatch(el, units) {
    if (!el || !el.options) return false;
    const values = Array.from(el.options).map((o) => o && o.value);
    return (
      values.length === units.length &&
      values.every((value, i) => value === units[i].value)
    );
  }

  // Rebuild a select's options with createElement/appendChild only
  // (never innerHTML), guarded so a minimal DOM stub cannot break it:
  // where appendChild does not maintain `options`, sync that array too.
  function rebuildOptions(el, units, selected) {
    if (!el) return;
    try {
      while (el.firstChild && typeof el.removeChild === 'function') {
        el.removeChild(el.firstChild);
      }
    } catch (_) {}
    try {
      if (el.options) el.options.length = 0;
    } catch (_) {}
    try {
      if (Array.isArray(el.children)) el.children.length = 0;
    } catch (_) {}
    units.forEach((unit) => {
      let opt = null;
      try {
        opt = document.createElement('option');
      } catch (_) {}
      if (opt) {
        opt.value = unit.value;
        opt.textContent = unit.label;
        if (typeof el.appendChild === 'function') {
          try {
            el.appendChild(opt);
          } catch (_) {}
        }
      }
      if (
        Array.isArray(el.options) &&
        !el.options.some((o) => o && o.value === unit.value)
      ) {
        el.options.push(opt || { value: unit.value, textContent: unit.label });
      }
    });
    el.value = selected;
  }

  // Make From/To options match the category, preserving any current
  // values that are valid in it (share-link restore / simultaneous
  // category+unit changes) and falling back to sensible defaults.
  function ensureUnitOptions(category) {
    const { units, defaults } = CATEGORIES[category];
    [
      ['unitFrom', defaults[0]],
      ['unitTo', defaults[1]]
    ].forEach(([id, fallback]) => {
      const el = document.getElementById(id);
      if (!el) return;
      const selected = unitOf(category, el.value) ? el.value : fallback;
      if (!optionsMatch(el, units)) rebuildOptions(el, units, selected);
      else if (el.value !== selected) el.value = selected;
    });
  }

  function currentCategory() {
    const el = document.getElementById('unitCategory');
    const value = el ? el.value : 'length';
    return CATEGORIES[value] ? value : 'length';
  }

  function toCelsius(value, from) {
    if (from === 'fahrenheit') return ((value - 32) * 5) / 9;
    if (from === 'kelvin') return value - 273.15;
    return value;
  }

  function fromCelsius(celsius, to) {
    if (to === 'fahrenheit') return (celsius * 9) / 5 + 32;
    if (to === 'kelvin') return celsius + 273.15;
    return celsius;
  }

  function convert(value, category, fromUnit, toUnit) {
    if (category === 'temperature') {
      return fromCelsius(toCelsius(value, fromUnit.value), toUnit.value);
    }
    return (value * fromUnit.factor) / toUnit.factor;
  }

  function calculate() {
    const category = currentCategory();
    // Sync options first: a category change (or a shared link that set
    // category/from/to before this runs) must never compute with stale
    // units from the previous category.
    ensureUnitOptions(category);

    const fromEl = document.getElementById('unitFrom');
    const toEl = document.getElementById('unitTo');
    const fromUnit = unitOf(category, fromEl ? fromEl.value : '');
    const toUnit = unitOf(category, toEl ? toEl.value : '');
    if (!fromUnit || !toUnit) {
      return C.showError('Please choose units to convert between.', RESULT_IDS);
    }

    const v = U.validateFields({
      value: ['unitValue', { label: 'the value to convert' }]
    });
    if (!v.ok) return C.showError(v.error, RESULT_IDS);
    const value = v.values.value;
    if (category !== 'temperature' && value < 0) {
      return C.showError(
        'The value to convert must be at least 0 for this category. Only temperature can be negative.',
        RESULT_IDS
      );
    }
    if (category === 'temperature' && toCelsius(value, fromUnit.value) < -273.15 - 1e-9) {
      return C.showError(
        'That temperature is below absolute zero (−273.15 °C / −459.67 °F / 0 K) and cannot exist.',
        RESULT_IDS
      );
    }
    const result = convert(value, category, fromUnit, toUnit);
    // Reverse rate: for affine temperature, 1 unit as an absolute value is
    // meaningless (1 °F = −17.22 °C); show the step size instead.
    const reverse =
      category === 'temperature'
        ? convert(1, category, toUnit, fromUnit) - convert(0, category, toUnit, fromUnit)
        : convert(1, category, toUnit, fromUnit);
    if (!U.isFiniteResult(result, reverse)) {
      return C.showError(U.OVERFLOW_ERROR, RESULT_IDS);
    }
    C.clearError();
    const primaryText = `${formatPrimary(result)} ${toUnit.short}`;

    const labelEl = document.getElementById('resUnitLabel');
    if (labelEl) {
      labelEl.textContent = `${formatTrimmed(value)} ${fromUnit.short} in ${toUnit.short}`;
    }
    const primaryEl = document.getElementById('resUnitPrimary');
    if (primaryEl) primaryEl.textContent = primaryText;
    const reverseEl = document.getElementById('resUnitReverse');
    if (reverseEl) {
      reverseEl.textContent =
        category === 'temperature'
          ? `1 ${toUnit.short} step = ${formatTrimmed(reverse)} ${fromUnit.short} step`
          : `1 ${toUnit.short} = ${formatTrimmed(reverse)} ${fromUnit.short}`;
    }
    const formulaEl = document.getElementById('resUnitFormula');
    if (formulaEl) {
      formulaEl.textContent =
        category === 'temperature'
          ? TEMP_FORMULAS[`${fromUnit.value}>${toUnit.value}`] ||
            `${toUnit.short} = ${fromUnit.short}`
          : `${formatTrimmed(value)} ${fromUnit.short} × ${formatTrimmed(fromUnit.factor / toUnit.factor)} = ${primaryText}`;
    }
  }

  // Bind the category handler before onAnyChange so options are
  // repopulated before calculate() runs for the same event; this also
  // makes shared-link category params rebuild From/To options before
  // the unitFrom/unitTo params are validated against them.
  const categoryEl = document.getElementById('unitCategory');
  if (categoryEl && typeof categoryEl.addEventListener === 'function') {
    categoryEl.addEventListener('input', () => ensureUnitOptions(currentCategory()));
    categoryEl.addEventListener('change', () => ensureUnitOptions(currentCategory()));
  }

  C.onAnyChange(calculate);

  const swapBtn = document.getElementById('swapUnits');
  if (swapBtn && typeof swapBtn.addEventListener === 'function') {
    swapBtn.addEventListener('click', () => {
      ensureUnitOptions(currentCategory());
      const fromEl = document.getElementById('unitFrom');
      const toEl = document.getElementById('unitTo');
      if (fromEl && toEl) {
        const previousFrom = fromEl.value;
        fromEl.value = toEl.value;
        toEl.value = previousFrom;
      }
      calculate();
    });
  }

  C.bindCopy('copyUnitResult', () => {
    const label = document.getElementById('resUnitLabel')?.textContent || '';
    const primary = document.getElementById('resUnitPrimary')?.textContent || '';
    const reverse = document.getElementById('resUnitReverse')?.textContent || '';
    return `SitPanda Unit Conversion\n${label}: ${primary}\nReverse Rate: ${reverse}\nhttps://sitpanda.com/everyday/unit-converter/`;
  });

  C.bindReset(
    'resetUnitForm',
    { unitCategory: 'length', unitValue: 100, unitFrom: 'km', unitTo: 'mile' },
    () => {
      // Resetting from another category leaves From/To holding values
      // with no matching option; resync (defaults km -> mile) first.
      ensureUnitOptions(currentCategory());
      calculate();
    }
  );

  calculate();
})();
