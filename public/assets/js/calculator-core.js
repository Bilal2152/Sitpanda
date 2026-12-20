window.SitPandaCalc = {
  // Sync range slider and number input bidirectionally
  bindSlider(inputId, sliderId, onUpdate) {
    const input = document.getElementById(inputId);
    const slider = document.getElementById(sliderId);
    if (!input || !slider) return;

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

  // Attach live calculation listener to all inputs/selects inside #calculatorApp
  onAnyChange(callback) {
    const app = document.getElementById('calculatorApp');
    if (!app) return;
    app.querySelectorAll('input, select, textarea').forEach((el) => {
      el.addEventListener('input', callback);
      el.addEventListener('change', callback);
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
      fields.forEach((el) => {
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
      btn.textContent = '🔗 Share';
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
        if (el) el.value = val;
      });
      if (onReset) onReset();
    });
  }
};

// Shareable URLs init: runs after the calculator's own script has bound
// its listeners (scripts load in order at the end of <body>), so applying
// shared-link params triggers a recalculation with the shared values.
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => window.SitPandaCalc.initShare());
} else {
  window.SitPandaCalc.initShare();
}
