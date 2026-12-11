(() => {
  const root = document.documentElement;
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const storageKey = "keyring-color-theme";
  const themeColor = document.querySelector('meta[name="theme-color"]');
  let choice;
  let toggle;

  try {
    const stored = localStorage.getItem(storageKey);
    if (stored === "dark" || stored === "light") choice = stored;
  } catch {
    // Theme controls still work if storage is unavailable.
  }

  function applyTheme() {
    const theme = choice ?? (systemTheme.matches ? "dark" : "light");
    const next = theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    themeColor.content = theme === "dark" ? "#111624" : "#f8f6f0";
    if (toggle) {
      toggle.textContent = next === "dark" ? "Dark mode" : "Light mode";
      toggle.setAttribute("aria-label", `Switch to ${next} mode`);
    }
  }

  applyTheme();
  systemTheme.addEventListener("change", applyTheme);

  document.addEventListener("DOMContentLoaded", () => {
    toggle = document.getElementById("theme-switch");
    applyTheme();
    toggle.hidden = false;
    toggle.addEventListener("click", () => {
      choice = root.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(storageKey, choice);
      } catch {
        // Keep the choice for this page when storage is unavailable.
      }
      applyTheme();
    });
  });
})();
