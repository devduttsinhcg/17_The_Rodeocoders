(function () {
  "use strict";

  var STORAGE_KEY = "fcw_theme_v1";
  var currentTheme = "light";

  try {
    currentTheme = localStorage.getItem(STORAGE_KEY) === "dark" ? "dark" : "light";
  } catch (_) {}

  function applyTheme(theme) {
    currentTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", currentTheme);
    try {
      localStorage.setItem(STORAGE_KEY, currentTheme);
    } catch (_) {}
  }

  document.documentElement.setAttribute("data-theme", currentTheme);

  window.FairCanal = window.FairCanal || {};
  window.FairCanal.Theme = {
    init: function () {
      var headerActions = document.querySelector(".header-actions");
      if (!headerActions || document.getElementById("fcw-theme-toggle")) return;

      var authSlot = document.getElementById("fcw-auth-slot");
      var toggle = document.createElement("button");
      toggle.type = "button";
      toggle.id = "fcw-theme-toggle";
      toggle.className = "theme-toggle";
      toggle.addEventListener("click", function () {
        applyTheme(currentTheme === "dark" ? "light" : "dark");
        updateToggle();
      });

      function updateToggle() {
        var isDark = currentTheme === "dark";
        toggle.setAttribute("aria-pressed", isDark ? "true" : "false");
        toggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
        toggle.title = isDark ? "Switch to light mode" : "Switch to dark mode";
        toggle.innerHTML = "<span class=\"theme-toggle-icon\" aria-hidden=\"true\">" + (isDark ? "☀" : "◐") + "</span><span>" + (isDark ? "Light" : "Dark") + "</span>";
      }

      updateToggle();
      headerActions.insertBefore(toggle, authSlot || null);
    }
  };
})();
