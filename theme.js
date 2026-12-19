/* The theme preference stays on this device; no accounts or external services. */
(function () {
  "use strict";
  var root = document.documentElement;
  var media = window.matchMedia("(prefers-color-scheme: dark)");
  var key = "fizzitech-theme";
  var preference = null;
  try { preference = localStorage.getItem(key); } catch (_) {}
  if (preference !== "light" && preference !== "dark") preference = null;
  function currentTheme() { return preference || (media.matches ? "dark" : "light"); }
  function render() {
    var theme = currentTheme();
    root.setAttribute("data-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#101010" : "#ffffff");
    var control = document.getElementById("theme-toggle");
    if (control) {
      control.textContent = theme === "dark" ? "Light mode" : "Dark mode";
      control.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
      control.hidden = false;
    }
  }
  render();
  document.addEventListener("DOMContentLoaded", function () {
    render();
    var control = document.getElementById("theme-toggle");
    if (control) control.addEventListener("click", function () {
      preference = currentTheme() === "dark" ? "light" : "dark";
      try { localStorage.setItem(key, preference); } catch (_) {}
      render();
    });
  });
  if (media.addEventListener) media.addEventListener("change", function () { if (!preference) render(); });
  else if (media.addListener) media.addListener(function () { if (!preference) render(); });
  window.addEventListener("storage", function (event) {
    if (event.key !== key && event.key !== null) return;
    preference = event.newValue === "dark" || event.newValue === "light" ? event.newValue : null;
    render();
  });
})();
