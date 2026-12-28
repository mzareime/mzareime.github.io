/* ============================================================
   MAIN ENTRY POINT
   Boots every interactive feature on the page.

   WHAT THIS FILE DOES (in order):
   1. Marks <html> with .js-ready so CSS knows JS is active.
   2. Wraps the .ambient blobs in a fixed, clipped backdrop
      (prevents horizontal drift on Android Chrome).
   3. Sets up the light/dark theme toggle.
   4. Injects the "back to top" floating button.
   5. On DOM ready, runs the main boot sequence:
      - navigation (mobile menu)
      - active nav link highlighting
      - reveal-on-scroll animations
      - footer copyright year
      - language switching (last, since it awaits the dictionary)

   LOAD ORDER (in every HTML <head>):
      translations.js → components.js → language.js →
      navigation.js → animations.js → main.js
   ============================================================ */


/* ============================================================
   INLINE SVG ICONS
   Used by the theme switch button.
   - SUN_SVG  : shown in dark mode (click → go light)
   - MOON_SVG : shown in light mode (click → go dark)
   ============================================================ */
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
 
 
 /* ============================================================
    REVEAL ANIMATIONS FLAG
    Adds .js-ready to <html> so CSS (animations.css) can hide
    .reveal elements before they animate in.
    Without this class, .reveal elements stay visible by default
    — a safety net for when JS doesn't run (e.g. file:// with
    modules blocked, or JS disabled).
    ============================================================ */
 document.documentElement.classList.add("js-ready");
 
 
 /* ============================================================
    AMBIENT BACKDROP WRAPPER
    Wraps the two .ambient blobs in a fixed, viewport-sized
    container with overflow: hidden.
 
    WHY: the blobs use position: fixed with negative insets that
    extend 140-160px beyond the viewport. On Android Chrome this
    lets the visual viewport wobble horizontally while scrolling.
    Clipping them inside a viewport-sized fixed container removes
    that overflow entirely.
 
    The backdrop is inserted before the first blob, then the blobs
    are moved inside it. CSS (main.css) flips them to position:
    absolute so they're positioned relative to the backdrop.
    ============================================================ */
 (function setupAmbientBackdrop() {
   function wrap() {
     const blobs = document.querySelectorAll(".ambient");
     if (!blobs.length) return;
     if (document.querySelector(".ambient-backdrop")) return;
 
     const backdrop = document.createElement("div");
     backdrop.className = "ambient-backdrop";
     backdrop.setAttribute("aria-hidden", "true");
 
     // Insert the backdrop where the first blob currently sits
     blobs[0].parentNode.insertBefore(backdrop, blobs[0]);
 
     // Move every blob into the backdrop
     blobs.forEach((blob) => backdrop.appendChild(blob));
   }
 
   if (document.readyState === "loading") {
     document.addEventListener("DOMContentLoaded", wrap);
   } else {
     wrap();
   }
 })();
 
 
 /* ============================================================
    THEME SETUP (light / dark)
    - Reads the saved theme from localStorage (default: dark).
    - Injects a toggle button into every .navbar, wrapped next
      to the language switch inside a .nav-actions group.
    - Toggles html[data-theme="light"] and persists the choice.
    - Updates the button icon (sun ↔ moon) and its a11y label.
    ============================================================ */
 (function setupTheme() {
 
   const STORAGE_KEY = "myspace-theme";
 
   /* ----------------------------------------------------------
      Storage helpers — wrapped in try/catch because localStorage
      can be unavailable (private mode, file:// restrictions).
      ---------------------------------------------------------- */
   function readStoredTheme() {
     try {
       return localStorage.getItem(STORAGE_KEY);
     } catch (error) {
       return null;
     }
   }
 
   function writeStoredTheme(theme) {
     try {
       localStorage.setItem(STORAGE_KEY, theme);
     } catch (error) {
       // localStorage might be unavailable on file:// in some browsers
     }
   }
 
   /* ----------------------------------------------------------
      applyTheme(theme)
      Sets or removes the data-theme attribute on <html> and
      updates every theme-switch button's icon and label.
      ---------------------------------------------------------- */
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
 
   /* ----------------------------------------------------------
      injectButton()
      Adds the theme switch button to every .navbar.
      If a language switch exists, both are grouped inside
      a .nav-actions wrapper so they sit next to each other
      (see CSS: .nav-actions { display: flex; gap: 8px; }).
      ---------------------------------------------------------- */
   function injectButton() {
     document.querySelectorAll(".navbar").forEach((navbar) => {
       if (navbar.querySelector("[data-theme-switch]")) return;
 
       const langSwitch = navbar.querySelector("[data-language-switch]");
 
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
         wrapper.appendChild(langSwitch);
         wrapper.appendChild(button);
       } else {
         navbar.appendChild(button);
       }
     });
   }
 
   /* ----------------------------------------------------------
      Determine initial theme from storage (default: dark).
      ---------------------------------------------------------- */
   let currentTheme = readStoredTheme() === "light" ? "light" : "dark";
   applyTheme(currentTheme);
 
   /* ----------------------------------------------------------
      bootTheme()
      Runs after DOM is ready: inject the button, re-apply the
      theme (so the newly-injected button gets the right icon),
      and wire up the click listener.
      ---------------------------------------------------------- */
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
 
 
 /* ============================================================
    BACK TO TOP BUTTON
    - Injects a floating circular button into <body>.
    - Appears after the user scrolls past SHOW_AFTER pixels.
    - Clicking scrolls smoothly to the top.
    - Positioned bottom-right (see CSS: .back-to-top).
    ============================================================ */
 (function setupBackToTop() {
 
   const SHOW_AFTER = 400; // pixels scrolled before the button appears
 
   /* ----------------------------------------------------------
      injectButton()
      Creates the button and appends it to <body>.
      ---------------------------------------------------------- */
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
 
   /* ----------------------------------------------------------
      updateVisibility()
      Toggles .is-visible based on current scroll position.
      ---------------------------------------------------------- */
   function updateVisibility() {
     const button = document.querySelector("[data-back-to-top]");
     if (!button) return;
     button.classList.toggle("is-visible", window.scrollY > SHOW_AFTER);
   }
 
   /* ----------------------------------------------------------
      bootBackToTop()
      Injects the button, sets initial visibility, and subscribes
      to the scroll event. { passive: true } → better scroll
      performance on touch devices.
      ---------------------------------------------------------- */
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
 
 
 /* ============================================================
    MAIN BOOT SEQUENCE
    Runs all feature initializers in a safe order:
    1. Navigation (mobile menu, close-on-escape, resize handling)
    2. Active nav link highlighting
    3. Reveal-on-scroll animations
    4. Footer copyright year
    5. Language switching (awaited — needs the dictionary)
 
    Every call is guarded with `if (window.X)` so a missing
    script never throws and blocks the rest of the boot.
    ============================================================ */
 async function boot() {
 
   if (window.initNavigation) window.initNavigation();
   if (window.initActiveNav)  window.initActiveNav();
   if (window.initAnimations) window.initAnimations();
 
   const year = document.querySelector("[data-current-year]");
   if (year) year.textContent = new Date().getFullYear();
 
   if (window.initLanguage) await window.initLanguage();
 }
 
 if (document.readyState === "loading") {
   document.addEventListener("DOMContentLoaded", boot);
 } else {
   boot();
 }