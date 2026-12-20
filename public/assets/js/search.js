(function initSearch() {
  let searchIndex = null;

  async function loadSearchIndex() {
    if (searchIndex) return searchIndex;
    try {
      const res = await fetch('/search-index.json');
      if (res.ok) searchIndex = await res.json();
    } catch (_) {
      searchIndex = [];
    }
    return searchIndex || [];
  }

  // A. Homepage Live Card Filter
  const homeInput = document.getElementById('homeSearchInput');
  const homeNoResults = document.getElementById('homeNoResults');

  if (homeInput) {
    const allCards = document.querySelectorAll('.calc-card');
    const sections = document.querySelectorAll('main .section');

    homeInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      let visibleCount = 0;

      allCards.forEach((card) => {
        const hay = (card.innerText + ' ' + (card.dataset.name || '')).toLowerCase();
        const match = !q || hay.includes(q);
        card.classList.toggle('hidden', !match);
        if (match) visibleCount++;
      });

      sections.forEach((sec) => {
        const hasVisible = [...sec.querySelectorAll('.calc-card')].some(
          (c) => !c.classList.contains('hidden')
        );
        sec.classList.toggle('hidden', q && !hasVisible);
      });

      if (homeNoResults) {
        homeNoResults.style.display = q && visibleCount === 0 ? 'block' : 'none';
      }
    });
  }

  // B. Global Search Modal (Header Button + Ctrl/Cmd+K)
  const modal = document.getElementById('searchModal');
  const backdrop = document.getElementById('searchBackdrop');
  const closeBtn = document.getElementById('closeSearchModal');
  const headerTrigger = document.getElementById('headerSearchBtn');
  const modalInput = document.getElementById('globalSearchInput');
  const resultsBox = document.getElementById('globalSearchResults');
  const input404 = document.getElementById('globalSearchInput404');

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderResults(items, query) {
    if (!resultsBox) return;
    if (!items.length) {
      resultsBox.innerHTML = `<div style="padding:18px;text-align:center;color:var(--muted);font-size:0.9rem;">No calculators found for "${escapeHtml(query)}".</div>`;
      return;
    }
    resultsBox.innerHTML = items
      .slice(0, 12)
      .map(
        (item) => `
        <a href="${escapeHtml(item.url)}" class="search-result-item">
          <span style="font-size:1.35rem;">${escapeHtml(item.icon || '🧮')}</span>
          <div>
            <div class="search-result-title">${escapeHtml(item.title)}</div>
            <div class="search-result-meta">${escapeHtml(item.siloTitle)} • ${escapeHtml(item.description)}</div>
          </div>
        </a>`
      )
      .join('');
  }
  async function filterAndRender(query) {
    const data = await loadSearchIndex();
    const q = query.toLowerCase().trim();
    const filtered = !q
      ? data.slice(0, 8)
      : data.filter((item) => {
          const hay = `${item.title} ${item.shortTitle} ${item.siloTitle} ${(item.keywords || []).join(' ')}`.toLowerCase();
          return hay.includes(q);
        });
    renderResults(filtered, query);
  }

  // Focus management: trap Tab inside the modal, make the background
  // inert while it is open, and return focus to the trigger on close.
  let returnFocusTo = null;
  let inerted = []; // [{el, ariaHidden}] background elements we made inert
  let suppress404Focus = false;

  function isModalOpen() {
    return !!(modal && modal.classList.contains('open'));
  }

  function setBackgroundInert(on) {
    if (on) {
      inerted = [];
      [...document.body.children].forEach((el) => {
        if (el === modal || el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return;
        inerted.push({ el, ariaHidden: el.getAttribute('aria-hidden') });
        el.inert = true;
        el.setAttribute('aria-hidden', 'true');
      });
    } else {
      inerted.forEach(({ el, ariaHidden }) => {
        el.inert = false;
        if (ariaHidden === null) el.removeAttribute('aria-hidden');
        else el.setAttribute('aria-hidden', ariaHidden);
      });
      inerted = [];
    }
  }

  function focusableInModal() {
    if (!modal) return [];
    const sel =
      'a[href], button:not([disabled]), input:not([disabled]), ' +
      'select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    return [...modal.querySelectorAll(sel)].filter(
      (el) => el.getClientRects().length > 0
    );
  }

  async function openModal(prefill = '', trigger = null) {
    if (!modal || !modalInput) return;
    if (!isModalOpen()) {
      const active = document.activeElement;
      returnFocusTo =
        trigger ||
        (active && active !== document.body && !modal.contains(active)
          ? active
          : headerTrigger);
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    }
    modalInput.value = prefill;
    modalInput.focus();
    if (!inerted.length) setBackgroundInert(true);
    await filterAndRender(prefill);
  }

  function closeModal() {
    if (!modal || !isModalOpen()) return;
    // Un-inert first so the trigger can receive focus again, move focus
    // out of the dialog, then hide it.
    setBackgroundInert(false);
    const target =
      returnFocusTo && document.contains(returnFocusTo)
        ? returnFocusTo
        : headerTrigger;
    returnFocusTo = null;
    if (target) {
      // Returning focus to the 404 input would re-open the modal via its
      // focus handler; suppress that one synthetic re-entry.
      if (target === input404) suppress404Focus = true;
      target.focus();
      suppress404Focus = false;
    }
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  if (headerTrigger)
    headerTrigger.addEventListener('click', () => openModal('', headerTrigger));
  if (backdrop) backdrop.addEventListener('click', closeModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  if (modalInput) {
    modalInput.addEventListener('input', (e) => filterAndRender(e.target.value));
  }

  if (input404) {
    input404.addEventListener('focus', () => {
      if (suppress404Focus) return;
      openModal(input404.value, input404);
    });
    input404.addEventListener('input', (e) => openModal(e.target.value, input404));
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (isModalOpen()) {
        if (modalInput) modalInput.focus();
      } else if (homeInput && document.activeElement !== homeInput) {
        homeInput.focus();
      } else {
        openModal('');
      }
    } else if (e.key === 'Escape' && isModalOpen()) {
      e.preventDefault();
      closeModal();
    } else if (e.key === 'Tab' && isModalOpen()) {
      const focusable = focusableInModal();
      if (!focusable.length) {
        e.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !modal.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !modal.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    }
  });
})();
