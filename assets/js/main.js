// 1. Day/Night Theme Toggle with LocalStorage Memory
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('sitpanda-theme');

if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
  document.body.classList.add('dark');
  if (themeToggle) themeToggle.textContent = '☀️';
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('sitpanda-theme', isDark ? 'dark' : 'light');
  });
}

// 2. Live Search Filter + Ctrl/Cmd+K Shortcut (Homepage)
const searchInput = document.getElementById('searchInput');
const allCards = document.querySelectorAll('.calc-card');
const sections = document.querySelectorAll('.section');
const noResults = document.getElementById('noResults');

if (searchInput) {
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      searchInput.focus();
    }
  });

  searchInput.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase().trim();
    let totalVisible = 0;

    allCards.forEach(card => {
      const searchable = (card.innerText + ' ' + (card.dataset.name || '')).toLowerCase();
      const match = !q || searchable.includes(q);
      card.classList.toggle('hidden', !match);
      if (match) totalVisible++;
    });

    sections.forEach(sec => {
      const hasVisible = [...sec.querySelectorAll('.calc-card')].some(c => !c.classList.contains('hidden'));
      sec.classList.toggle('hidden', q && !hasVisible);
    });

    if (noResults) {
      noResults.style.display = (q && totalVisible === 0) ? 'block' : 'none';
    }
  });
}
