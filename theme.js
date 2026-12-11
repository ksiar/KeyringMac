(() => {
  const root = document.documentElement;
  const storageKey = 'keyring-color-theme';
  const themeColor = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.dataset.theme = theme;
    themeColor.content = theme === 'light' ? '#f5f6fc' : '#11121b';
  }

  try {
    applyTheme(localStorage.getItem(storageKey) === 'light' ? 'light' : 'dark');
  } catch {
    applyTheme('dark');
  }

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.theme-switch');
    button.setAttribute('aria-pressed', String(root.dataset.theme === 'light'));
    button.hidden = false;

    button.addEventListener('click', () => {
      const next = root.dataset.theme === 'light' ? 'dark' : 'light';
      applyTheme(next);
      button.setAttribute('aria-pressed', String(next === 'light'));
      try {
        localStorage.setItem(storageKey, next);
      } catch {
        // Keep the choice for this page when storage is unavailable.
      }
    });
  });
})();
