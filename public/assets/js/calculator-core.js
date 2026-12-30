window.SitPandaCalc = {
  // Sync range slider and number input bidirectionally
  bindSlider(inputId, sliderId, onUpdate) {
    const input = document.getElementById(inputId);
    const slider = document.getElementById(sliderId);
    if (!input || !slider) return;
    onUpdate = onUpdate ? this.guarded(onUpdate) : onUpdate;

    input.addEventListener('input', () => {
      // Keep the slider thumb within its own range even when the typed
      // value is empty or beyond the slider's min/max; the typed value
      // itself is preserved for calculation.
      const typed = parseFloat(input.value);
      if (Number.isFinite(typed)) {
        const min = parseFloat(slider.min);
        const max = parseFloat(slider.max);
        let pos = typed;
        if (Number.isFinite(min)) pos = Math.max(min, pos);
        if (Number.isFinite(max)) pos = Math.min(max, pos);
        slider.value = pos;
      }
      if (onUpdate) onUpdate();
    });

    slider.addEventListener('input', () => {
      input.value = slider.value;
      if (onUpdate) onUpdate();
    });
  },

  // Result value elements follow the res* id convention (reset buttons
  // excluded). Used by the overflow safety net below.
  _resultElements() {
    const app = document.getElementById('calculatorApp');
    if (!app) return [];
    return Array.from(
      app.querySelectorAll('strong, div, span, p, output')
    ).filter(
      (el) => el.id && /^res/.test(el.id) && !/^reset/i.test(el.id)
    );
  },

  // Safety net wrapping every calculator callback bound through
  // onAnyChange/bindSlider/bindReset: an uncaught exception (e.g. a
  // RangeError on a huge paste), a leaked NaN/Infinity/undefined, or an
  // overflow "—" in a result becomes a visible error with every result
  // blanked — never stale results, never a partial dash with no error.
  // A bare "—" is legitimate for a few fields (zakat before assets are
  // entered, solar payback with no savings, a proper fraction's mixed
  // form); those calculators guard their own overflow explicitly.
  guarded(callback) {
    const LEGIT_DASH_IDS = new Set([
      'resZakatDue', 'resZakatAssets', 'resZakatDebt', 'resZakatNet',
      'resSolPayback', 'resFracMixed'
    ]);
    const LEAK = /(^|[^A-Za-z])(NaN|Infinity|undefined)([^A-Za-z]|$)/;
    // Overflow dash: alone, at either end, or glued to $/%/°/× — but not
    // an em dash used as punctuation between words ("Never — no saving").
    const OVERFLOW_DASH = /^—($|[\s%°\/:])|[\s($×:]—$|—[%°]|\$—/;
    const self = this;
    return function guardedCallback(...args) {
      let result;
      try {
        result = callback.apply(this, args);
      } catch (_) {
        const ids = self._resultElements().map((el) => el.id);
        return self.showError(
          'Those values produce a result too large to represent. Please use smaller values.',
          ids
        );
      }
      if (!self._hasError) {
        const bad = self._resultElements().some((el) => {
          const text = String(el.textContent == null ? '' : el.textContent);
          if (LEAK.test(text)) return true;
          if (text === '—' && LEGIT_DASH_IDS.has(el.id)) return false;
          return OVERFLOW_DASH.test(text);
        });
        if (bad) {
          const ids = self._resultElements().map((el) => el.id);
          return self.showError(
            'Those values produce a result too large to represent. Please use smaller values.',
            ids
          );
        }
      }
      return result;
    };
  },

  // Show an inline validation error and blank the result fields so a
  // confident-looking wrong answer is never presented for invalid input.
  showError(message, resultIds = []) {
    this._hasError = true;
    const app = document.getElementById('calculatorApp');
    if (app) {
      let box = app.querySelector('.calc-error');
      if (!box) {
        box = document.createElement('p');
        box.className = 'calc-error';
        box.setAttribute('role', 'alert');
        box.setAttribute('aria-live', 'polite');
        const panel = app.querySelector('.result-panel');
        if (panel) panel.prepend(box);
        else app.prepend(box);
      }
      box.textContent = message.charAt(0).toUpperCase() + message.slice(1);
      box.style.display = 'block';
      // Blank-on-error covers the worked steps too: stale working for
      // invalid input would look like a confident wrong answer.
      const working = app.querySelector('.show-working');
      if (working) working.style.display = 'none';
    }
    this._blankedIds = resultIds.slice();
    resultIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.textContent = '—';
        if (el.classList) el.classList.add('is-blank');
      }
    });
    return false;
  },

  clearError() {
    this._hasError = false;
    (this._blankedIds || []).forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.classList) el.classList.remove('is-blank');
    });
    this._blankedIds = [];
    const box = document.querySelector('#calculatorApp .calc-error');
    if (box) {
      box.textContent = '';
      box.style.display = 'none';
    }
  },

  // Show-your-working (queue item 6): formula with the user's own
  // numbers substituted, rendered under the result. Lines are set via
  // textContent only. Empty lines hide the block. showError hides it
  // too, so invalid input never leaves stale working on screen.
  showWorking(lines) {
    const app = document.getElementById('calculatorApp');
    if (!app) return;
    let box = app.querySelector('.show-working');
    if (!lines || !lines.length) {
      if (box) box.style.display = 'none';
      return;
    }
    if (!box) {
      box = document.createElement('div');
      box.className = 'show-working';
      const heading = document.createElement('h3');
      heading.textContent = 'Show your working';
      box.appendChild(heading);
      const list = document.createElement('ol');
      list.className = 'show-working-steps';
      box.appendChild(list);
      const panel = app.querySelector('.result-panel');
      const actions = panel ? panel.querySelector('.calc-actions') : null;
      if (panel && actions && panel.insertBefore) panel.insertBefore(box, actions);
      else if (panel) panel.appendChild(box);
      else app.appendChild(box);
    }
    const list = box.querySelector('.show-working-steps');
    if (list) {
      list.textContent = ''; // children is read-only in browsers; this clears prior steps
      lines.forEach((line) => {
        const li = document.createElement('li');
        li.textContent = line;
        list.appendChild(li);
      });
    }
    box.style.display = 'block';
  },

  // Attach live calculation listener to all inputs/selects inside #calculatorApp
  onAnyChange(callback) {
    const app = document.getElementById('calculatorApp');
    if (!app) return;
    const guarded = this.guarded(callback);
    app.querySelectorAll('input, select, textarea').forEach((el) => {
      el.addEventListener('input', guarded);
      el.addEventListener('change', guarded);
    });
  },

  // Copy result summary to clipboard with button feedback
  bindCopy(buttonId, getSummaryText) {
    const btn = document.getElementById(buttonId);
    if (!btn) return;
    btn.addEventListener('click', async () => {
      // Never copy a blanked/invalid summary as if it were a result.
      if (this._hasError) {
        const orig = btn.textContent;
        btn.textContent = 'Fix the inputs first';
        setTimeout(() => (btn.textContent = orig), 1800);
        return;
      }
      const text = getSummaryText();
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.textContent = '✓ Copied!';
        setTimeout(() => (btn.textContent = orig), 1800);
      } catch (_) {
        alert('Could not copy automatically. Please select and copy the result.');
      }
    });
  },

  // Shareable result URLs: input values <-> query params, generic for
  // every calculator. Params only ever set values of fields that already
  // exist on the page (select values must match a real option), and are
  // never injected as HTML. Range sliders are excluded — the paired
  // number input is the source of truth and re-syncs the slider.
  initShare() {
    const app = document.getElementById('calculatorApp');
    if (!app || app.dataset.shareInit) return;
    app.dataset.shareInit = '1';

    const fields = Array.from(app.querySelectorAll('input, select, textarea')).filter(
      (el) => el.id && el.type !== 'range' && el.type !== 'hidden'
    );
    if (!fields.length) return;

    let applyingParams = false;
    let userInteracted = false;
    let replaceTimer = null;

    const buildShareUrl = () => {
      const params = new URLSearchParams();
      // Compare-mode fields only travel in the URL while compare is on,
      // so ordinary share links stay exactly as they were before.
      const compareToggle = fields.find(
        (el) => el.dataset && el.dataset.compareToggle
      );
      const compareOn = !!(compareToggle && compareToggle.checked);
      fields.forEach((el) => {
        if (el.dataset && el.dataset.compareToggle && !el.checked) return;
        if (el.dataset && el.dataset.compareField && !compareOn) return;
        if (el.type === 'checkbox') {
          // Only the setting travels in the URL (1/0), never a value.
          params.set(el.id, el.checked ? '1' : '0');
          return;
        }
        const value = String(el.value == null ? '' : el.value).trim();
        if (value !== '') params.set(el.id, value);
      });
      const qs = params.toString();
      return window.location.origin + window.location.pathname + (qs ? `?${qs}` : '');
    };

    const scheduleReplaceState = () => {
      if (!userInteracted || applyingParams) return;
      clearTimeout(replaceTimer);
      replaceTimer = setTimeout(() => {
        try {
          window.history.replaceState(null, '', buildShareUrl());
        } catch (_) {}
      }, 400);
    };

    fields.forEach((el) => {
      const onUserEdit = () => {
        if (applyingParams) return;
        userInteracted = true;
        scheduleReplaceState();
      };
      el.addEventListener('input', onUserEdit);
      el.addEventListener('change', onUserEdit);
    });

    // Reset buttons change values programmatically; refresh the URL too.
    app.querySelectorAll('button').forEach((btn) => {
      if (/^reset/i.test(btn.id || '')) {
        btn.addEventListener('click', () => {
          if (userInteracted) scheduleReplaceState();
        });
      }
    });

    // Inject a Share button into each actions row, next to Copy/Reset.
    app.querySelectorAll('.calc-actions').forEach((actions) => {
      if (actions.querySelector('.btn-share')) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-share';
      btn.textContent = 'Share';
      btn.setAttribute('aria-label', 'Share — copy a link to this calculation');
      btn.addEventListener('click', async () => {
        const url = buildShareUrl();
        const orig = btn.textContent;
        try {
          await navigator.clipboard.writeText(url);
          btn.textContent = '✓ Link copied!';
        } catch (_) {
          // Clipboard API unavailable (permissions/insecure context):
          // fall back to a temporary textarea + execCommand, else prompt.
          let copied = false;
          try {
            const ta = document.createElement('textarea');
            ta.value = url;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            copied = document.execCommand('copy');
            ta.remove();
          } catch (_) {}
          btn.textContent = copied ? '✓ Link copied!' : 'Copy link from address bar';
          if (!copied) {
            userInteracted = true;
            scheduleReplaceState();
          }
        }
        setTimeout(() => (btn.textContent = orig), 2000);
      });
      actions.appendChild(btn);
    });

    // Apply incoming params (shared link) and recalculate.
    try {
      const params = new URLSearchParams(window.location.search || '');
      let applied = false;
      applyingParams = true;
      params.forEach((value, id) => {
        const el = fields.find((f) => f.id === id);
        if (!el) return; // unknown param: ignore
        if (el.tagName === 'SELECT') {
          const valid = Array.from(el.options || []).some((o) => o.value === value);
          if (!valid) return;
        }
        if (el.type === 'checkbox') el.checked = value === '1';
        else el.value = value;
        applied = true;
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
      });
      applyingParams = false;
      if (applied) userInteracted = true;
    } catch (_) {
      applyingParams = false;
    }
  },

  // Reset form inputs to default values
  bindReset(buttonId, defaults, onReset) {
    const btn = document.getElementById(buttonId);
    if (!btn) return;
    btn.addEventListener('click', () => {
      Object.entries(defaults).forEach(([id, val]) => {
        const el = document.getElementById(id);
        if (!el) return;
        if (typeof val === 'boolean') el.checked = val;
        else el.value = val;
      });
      if (onReset) this.guarded(onReset)();
    });
  },

  /* ---------------------------------------------------------------- */
  /* Compare mode (Scenario A vs Scenario B)                           */
  /*                                                                   */
  /* One reusable pattern: a checkbox toggle reveals a Scenario B     */
  /* panel; Scenario A is always the calculator's main inputs. The    */
  /* first time compare is switched on, Scenario B is seeded from A   */
  /* (with one meaningful tweak supplied by the calculator, e.g. a    */
  /* 15-year term against a 30-year one) unless B already carries     */
  /* values from a shared link or a previous edit — those are never   */
  /* overwritten. Both scenarios travel in the share URL (see         */
  /* initShare) and a shared compare link reopens in compare mode.    */
  /* ---------------------------------------------------------------- */
  bindCompare({ toggleId, panelId, copyButtonId, fieldIdsB, seedB, copyA }) {
    const toggle = document.getElementById(toggleId);
    const panel = document.getElementById(panelId);
    if (!toggle || !panel) return { isOn: () => false };

    const initialB = {};
    fieldIdsB.forEach((id) => {
      const el = document.getElementById(id);
      initialB[id] = el ? String(el.value) : '';
    });
    const bIsPristine = () =>
      fieldIdsB.every((id) => {
        const el = document.getElementById(id);
        return el && String(el.value) === initialB[id];
      });

    // A shared link carrying Scenario B (or the toggle itself) opens
    // straight into compare mode. Values are applied by initShare.
    try {
      const params = new URLSearchParams(window.location.search || '');
      const shared =
        params.get(toggleId) === '1' ||
        fieldIdsB.some((id) => params.has(id));
      if (shared) toggle.checked = true;
    } catch (_) {}

    const syncPanel = () => {
      panel.hidden = !toggle.checked;
      toggle.setAttribute('aria-expanded', toggle.checked ? 'true' : 'false');
    };
    syncPanel();

    toggle.addEventListener('change', () => {
      if (toggle.checked && bIsPristine() && seedB) seedB();
      syncPanel();
    });

    const copyBtn = copyButtonId
      ? document.getElementById(copyButtonId)
      : null;
    if (copyBtn && copyA) {
      copyBtn.addEventListener('click', () => {
        copyA();
        // Fire input so calculation + share-URL auto-update both run.
        const first = document.getElementById(fieldIdsB[0]);
        if (first) {
          first.dispatchEvent(new Event('input', { bubbles: true }));
          first.dispatchEvent(new Event('change', { bubbles: true }));
        }
      });
    }

    return {
      isOn: () => !!toggle.checked,
      syncPanel
    };
  },


  // Next-step journeys: question-framed links under the result whose
  // hrefs carry the user's current values into the next calculator
  // (target param -> source field id, plus fixed params). Only
  // non-empty values travel; invalid/blank source fields are dropped
  // so the next tool never receives a plausible-looking wrong input.
  initNextSteps() {
    const links = Array.from(document.querySelectorAll('[data-next-step]'));
    if (!links.length) return;
    const update = () => {
      links.forEach((a) => {
        let carry = {}; let fixed = {};
        try { carry = JSON.parse(a.dataset.carry || '{}'); } catch (_) {}
        try { fixed = JSON.parse(a.dataset.fixed || '{}'); } catch (_) {}
        const base = a.getAttribute('href').split('?')[0];
        const params = new URLSearchParams();
        Object.entries(fixed).forEach(([k, v]) => params.set(k, String(v)));
        Object.entries(carry).forEach(([param, sourceId]) => {
          const el = document.getElementById(sourceId);
          if (!el) return;
          const value = String(el.value == null ? '' : el.value).trim();
          if (value === '') return;
          if (el.type === 'number' && !Number.isFinite(Number(value))) return;
          params.set(param, value);
        });
        const qs = params.toString();
        a.setAttribute('href', base + (qs ? `?${qs}` : ''));
      });
    };
    update();
    const app = document.getElementById('calculatorApp');
    if (app) {
      app.addEventListener('input', update);
      app.addEventListener('change', update);
    }
  },

  // Signed delta formatting for compare tables: "+USD 717" / "-USD 212,235"
  // / "USD 0". Values that round to zero never show a misleading sign.
  // Embed snippet copy button (queue item 3). Clipboard API with a
  // select-and-copy fallback; feedback goes to the aria-live note.
  initEmbedCopy() {
    document.querySelectorAll('[data-embed-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const area = document.getElementById(btn.getAttribute('data-embed-copy'));
        const note = btn.parentElement.querySelector('[data-embed-note]');
        if (!area) return;
        let ok = false;
        try { await navigator.clipboard.writeText(area.value); ok = true; }
        catch (e) {
          area.focus(); area.select();
          try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
        }
        if (note) note.textContent = ok
          ? 'Embed code copied — paste it into your page HTML.'
          : 'Copy failed — select the code above and copy it manually.';
      });
    });
  },

  // Print / save-as-PDF (queue item 5): button injected into the
  // calculator actions; print stylesheet shows inputs + result +
  // compare verdict only, with a dated SitPanda footer. No ads print.
  initPrint() {
    const app = document.getElementById('calculatorApp');
    if (!app || app.querySelector('.btn-print')) return;
    const actions = app.querySelector('.calc-actions');
    if (!actions) return;
    // Render the print footer up front (hidden on screen by CSS) so it
    // is in the DOM for Ctrl+P / browser-menu printing too, not only
    // when our button is clicked.
    let foot = app.querySelector('.print-footer');
    if (!foot) {
      foot = document.createElement('p');
      foot.className = 'print-footer';
      app.appendChild(foot);
    }
    const stampFooter = () => {
      const title = (document.querySelector('h1') || {}).textContent || 'SitPanda calculator';
      foot.textContent = title.trim() + ' — SitPanda · ' + window.location.href.split('?')[0] +
        ' · Printed ' + new Date().toISOString().slice(0, 10) +
        ' · Tested against 1,400+ known-answer checks';
    };
    stampFooter();
    if (window.addEventListener) window.addEventListener('beforeprint', stampFooter);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-print';
    btn.textContent = 'Print / Save PDF';
    btn.setAttribute('aria-label', 'Print this result or save it as PDF');
    btn.addEventListener('click', () => { stampFooter(); window.print(); });
    // Sit beside Copy Result (the primary result action), not at the
    // end of the row after Reset/Share.
    const copyBtn = actions.querySelector('.btn-copy');
    if (copyBtn && copyBtn.nextSibling) actions.insertBefore(btn, copyBtn.nextSibling);
    else if (copyBtn) actions.appendChild(btn);
    else if (actions.insertBefore) actions.insertBefore(btn, actions.firstChild);
    else actions.appendChild(btn);
  },

  formatDelta(value, formatFn) {
    if (!Number.isFinite(value)) return '—';
    if (Math.abs(value) < 0.5) return formatFn(0);
    return (value > 0 ? '+' : '') + formatFn(value);
  }
};

// Shareable URLs init: runs after the calculator's own script has bound
// its listeners (scripts load in order at the end of <body>), so applying
// shared-link params triggers a recalculation with the shared values.
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => { window.SitPandaCalc.initShare(); window.SitPandaCalc.initNextSteps(); window.SitPandaCalc.initEmbedCopy(); window.SitPandaCalc.initPrint(); });
} else {
  window.SitPandaCalc.initShare();
  window.SitPandaCalc.initNextSteps();
  window.SitPandaCalc.initEmbedCopy();
  window.SitPandaCalc.initPrint();
}
