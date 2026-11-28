document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-btn');
  
  try {
    if (localStorage.getItem('sp_theme') === 'dark') {
      root.classList.add('dark');
      if(themeBtn) themeBtn.textContent = '☀️';
    }
  } catch(e) {}

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      root.classList.toggle('dark');
      const isDark = root.classList.contains('dark');
      themeBtn.textContent = isDark ? '☀️' : '🌙';
      try { localStorage.setItem('sp_theme', isDark ? 'dark' : 'light'); } catch(e) {}
    });
  }
});
