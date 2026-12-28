(function () {
  var STORAGE_KEY = "clay_theme";
  var LEGACY_KEY = "forge_theme";

  function getSavedTheme() {
    var saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_KEY);
    return saved === "dark" ? "dark" : "light";
  }

  function applyTheme(theme) {
    var normalized = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", normalized);
    try {
      localStorage.setItem(STORAGE_KEY, normalized);
      localStorage.setItem(LEGACY_KEY, normalized);
    } catch (e) {}

    var btn = document.getElementById("theme-toggle-btn");
    if (!btn) return;

    var isDark = normalized === "dark";
    btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    btn.setAttribute("title", isDark ? "Switch to light mode" : "Switch to dark mode");
    btn.setAttribute("aria-pressed", isDark ? "true" : "false");

    var icon = btn.querySelector("[data-theme-icon]") || btn.querySelector(".material-symbols-outlined");
    if (icon) {
      icon.textContent = isDark ? "light_mode" : "dark_mode";
    }
  }

  function initThemeToggle() {
    applyTheme(getSavedTheme());
    var btn = document.getElementById("theme-toggle-btn");
    if (!btn || btn.dataset.themeBound === "1") return;
    btn.dataset.themeBound = "1";
    btn.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initThemeToggle);
  } else {
    initThemeToggle();
  }
})();
