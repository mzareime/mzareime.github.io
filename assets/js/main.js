/* ============================================================
   MAIN ENTRY POINT
   ============================================================ */

/* ---- Inline SVG icons ---- */
const SUN_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
  'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<circle cx="12" cy="12" r="4"/>' +
  '<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41' +
  'M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>' +
  '</svg>';

const MOON_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
  'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>' +
  '</svg>';

const SEARCH_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
  'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<circle cx="11" cy="11" r="7"/>' +
  '<path d="M21 21l-4.35-4.35"/>' +
  '</svg>';

/* ---- Smooth scroll (enabled after first user interaction) ---- */
(function setupSmoothScroll() {
  let enabled = false;
  function enable() {
    if (enabled) return;
    enabled = true;
    document.documentElement.classList.add("smooth-scroll-enabled");
  }
  ["pointerdown", "keydown", "touchstart"].forEach((evt) => {
    document.addEventListener(evt, enable, { once: true, passive: true });
  });
})();

/* ---- Ambient backdrop ---- */
(function setupAmbientBackdrop() {
  function wrap() {
    const blobs = document.querySelectorAll(".ambient");
    if (!blobs.length) return;
    if (document.querySelector(".ambient-backdrop")) return;

    const backdrop = document.createElement("div");
    backdrop.className = "ambient-backdrop";
    backdrop.setAttribute("aria-hidden", "true");

    blobs[0].parentNode.insertBefore(backdrop, blobs[0]);
    blobs.forEach((blob) => backdrop.appendChild(blob));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wrap);
  } else {
    wrap();
  }
})();

/* ---- Theme + search button + language switch ---- */
(function setupTheme() {
  const STORAGE_KEY = "myspace-theme";

  function readStoredTheme() {
    try { return localStorage.getItem(STORAGE_KEY); }
    catch (error) { return null; }
  }

  function writeStoredTheme(theme) {
    try { localStorage.setItem(STORAGE_KEY, theme); }
    catch (error) {}
  }

  function applyTheme(theme) {
    const isLight = theme === "light";

    if (isLight) {
      document.documentElement.dataset.theme = "light";
    } else {
      document.documentElement.removeAttribute("data-theme");
    }

    const icon  = isLight ? MOON_SVG : SUN_SVG;
    const label = isLight ? "Switch to dark mode" : "Switch to light mode";

    document.querySelectorAll("[data-theme-switch]").forEach((button) => {
      button.innerHTML = icon;
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
    });
  }

  function injectButton() {
    document.querySelectorAll(".navbar").forEach((navbar) => {
      if (navbar.querySelector("[data-theme-switch]")) return;

      const langSwitch = navbar.querySelector("[data-language-switch]");

      // Search button
      const searchBtn = document.createElement("button");
      searchBtn.type = "button";
      searchBtn.className = "search-button icon-button";
      searchBtn.dataset.searchButton = "";
      searchBtn.setAttribute("aria-label", "Search");
      searchBtn.setAttribute("title", "Search (Ctrl+K)");
      searchBtn.innerHTML = SEARCH_SVG;

      // Theme button
      const button = document.createElement("button");
      button.type = "button";
      button.className = "theme-switch";
      button.dataset.themeSwitch = "";
      button.innerHTML = SUN_SVG;
      button.setAttribute("aria-label", "Switch to light mode");
      button.setAttribute("title", "Switch to light mode");

      if (langSwitch) {
        const wrapper = document.createElement("div");
        wrapper.className = "nav-actions";
        langSwitch.parentNode.insertBefore(wrapper, langSwitch);
        wrapper.appendChild(searchBtn);
        wrapper.appendChild(langSwitch);
        wrapper.appendChild(button);
      } else {
        navbar.appendChild(searchBtn);
        navbar.appendChild(button);
      }
    });
  }

  let currentTheme = readStoredTheme() === "light" ? "light" : "dark";
  applyTheme(currentTheme);

  function bootTheme() {
    injectButton();
    applyTheme(currentTheme);

    document.querySelectorAll("[data-theme-switch]").forEach((button) => {
      button.addEventListener("click", () => {
        currentTheme = currentTheme === "light" ? "dark" : "light";
        applyTheme(currentTheme);
        writeStoredTheme(currentTheme);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootTheme);
  } else {
    bootTheme();
  }
})();

/* ---- Back to top button ---- */
(function setupBackToTop() {
  const SHOW_AFTER = 400;

  function injectButton() {
    if (document.querySelector("[data-back-to-top]")) return;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "back-to-top";
    button.dataset.backToTop = "";
    button.setAttribute("aria-label", "Back to top");
    button.setAttribute("title", "Back to top");
    button.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12 19V5M5 12l7-7 7 7"/></svg>';

    document.body.appendChild(button);

    button.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function updateVisibility() {
    const button = document.querySelector("[data-back-to-top]");
    if (!button) return;
    button.classList.toggle("is-visible", window.scrollY > SHOW_AFTER);
  }

  function bootBackToTop() {
    injectButton();
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootBackToTop);
  } else {
    bootBackToTop();
  }
})();

/* ---- Main boot ---- */
async function boot() {
  if (window.initNavigation) window.initNavigation();
  if (window.initActiveNav)  window.initActiveNav();
  if (window.initAnimations) window.initAnimations();
  if (window.initSearch)     window.initSearch();
  if (window.initUserPanel)  window.initUserPanel();

  const year = document.querySelector("[data-current-year]");
  if (year) year.textContent = new Date().getFullYear();

  if (window.initLanguage) await window.initLanguage();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}