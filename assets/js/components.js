/* ============================================================
   HEADER & FOOTER INJECTION
   Defines the site header and footer ONCE and injects them into
   every page. This replaces the need to copy the same markup
   into each HTML file.

   HOW IT WORKS:
   1. Each page has two empty placeholders:
        <header data-site-header></header>
        <footer data-site-footer></footer>
   2. This script fills them with the templates below.
   3. A `data-injected` flag prevents double-injection if the
      script runs more than once.

   HOW TO EDIT:
   - Header content  → edit getHeaderTemplate()
   - Footer content  → edit getFooterTemplate()
   - All pages update automatically.

   LINK RESOLUTION:
   Links are computed relative to the current page:
   - On index.html (root):  #home, #explore, pages/about.html
   - On pages/*.html:       ../index.html, about.html, etc.

   LOAD ORDER:
   This script must run BEFORE language.js, navigation.js, and
   main.js — those modules query the injected DOM elements.

   EXECUTION:
   Uses a DOMContentLoaded guard so it works whether the script
   is loaded with `defer` (normal case) or synchronously.
   ============================================================ */
   (function () {

    /* ----------------------------------------------------------
       getBasePath()
       Returns the relative prefix needed to reach the site root.
       - On the home page (index.html)  → ""
       - On a subpage (pages/*.html)    → "../"
       ---------------------------------------------------------- */
    function getBasePath() {
      return window.location.pathname.includes("/pages/") ? "../" : "";
    }
  
    /* ----------------------------------------------------------
       isIndexPage()
       True when the visitor is on index.html (or the site root).
       Used to decide which link targets to use.
       ---------------------------------------------------------- */
    function isIndexPage() {
      const path = window.location.pathname;
      const file = path.split("/").pop() || "index.html";
      return file === "index.html" || file === "";
    }
  
    /* ----------------------------------------------------------
       getHeaderTemplate()
       Builds the <nav> markup. All link targets are resolved based
       on whether we're on the home page or a subpage.
  
       Link targets:
       - brand     → home page URL
       - home      → #home on home page, ../index.html on subpages
       - explore   → #explore on home page, ../index.html#explore on subpages
       - about     → pages/about.html on home page, about.html on subpages
       - contact   → #contact on home page, ../index.html#contact on subpages
       - panel     → pages/panel.html on home page, panel.html on subpages
  
       The language switch button (data-language-switch) is a
       placeholder — its label is updated by language.js and it
       receives a click handler there as well.
       ---------------------------------------------------------- */
    function getHeaderTemplate() {
      const base = getBasePath();
      const index = isIndexPage();
  
      const brandHref   = index ? "index.html"             : base + "index.html";
      const homeHref    = index ? "#home"                  : base + "index.html";
      const exploreHref = index ? "#explore"               : base + "index.html#explore";
      const aboutHref   = index ? "pages/about.html"       : "about.html";
      const contactHref = index ? "#contact"               : base + "index.html#contact";
      const panelHref   = index ? "pages/panel.html"       : "panel.html";
  
      return `
        <nav class="navbar container" aria-label="Main navigation">
  
          <!-- Brand wordmark -->
          <a class="brand" href="${brandHref}" aria-label="M. Zarei home">M<i>.</i><span>ZAREI</span></a>
  
          <!-- Mobile hamburger button (hidden on desktop via CSS) -->
          <button class="icon-button menu-toggle" type="button"
                  aria-expanded="false" aria-controls="primary-nav"
                  data-menu-toggle>
            <span class="sr-only" data-i18n="nav.openMenu">باز کردن منو</span>
            <span aria-hidden="true">☰</span>
          </button>
  
          <!-- Primary navigation links -->
          <div class="nav-links" id="primary-nav" data-nav>
            <a href="${homeHref}"    data-i18n="nav.home">خانه</a>
            <a href="${exploreHref}" data-i18n="nav.explore">بخش‌ها</a>
            <a href="${aboutHref}"   data-i18n="nav.about">درباره من</a>
            <a href="${contactHref}" data-i18n="nav.contact">ارتباط با من</a>
            <a href="${panelHref}"   data-i18n="nav.panel">حساب کاربری</a>
          </div>
  
          <!-- Language switch button (toggles fa ↔ en) -->
          <button class="language-switch" type="button"
                  data-language-switch aria-label="Switch language">EN</button>
  
        </nav>
      `;
    }
  
    /* ----------------------------------------------------------
       getFooterTemplate()
       Builds the footer markup: brand, tagline, copyright year.
       The current year is filled in by main.js via the
       [data-current-year] placeholder.
       ---------------------------------------------------------- */
    function getFooterTemplate() {
      const base = getBasePath();
      const index = isIndexPage();
  
      const brandHref = index ? "index.html" : base + "index.html";
  
      return `
        <a class="brand" href="${brandHref}">M<i>.</i><span>ZAREI</span></a>
        <p data-i18n="footer.text">طراحی و توسعه توسط محمد زارعی</p>
        <span class="footer-copy">© <span data-current-year></span> M.ZAREI</span>
      `;
    }
  
    /* ----------------------------------------------------------
       initComponents()
       Public entry point. Injects the header and footer into
       their placeholders. Safe to call multiple times: guarded
       by a data-flag so nothing is injected twice.
  
       Exposed on `window` so main.js can call it explicitly if
       needed (currently called automatically on DOM ready).
       ---------------------------------------------------------- */
    window.initComponents = function initComponents() {
  
      // Header
      const headerEl = document.querySelector("[data-site-header]");
      if (headerEl && !headerEl.dataset.injected) {
        headerEl.innerHTML = getHeaderTemplate();
        headerEl.dataset.injected = "true";
      }
  
      // Footer
      const footerEl = document.querySelector("[data-site-footer]");
      if (footerEl && !footerEl.dataset.injected) {
        footerEl.innerHTML = getFooterTemplate();
        footerEl.dataset.injected = "true";
      }
    };
  
    /* ----------------------------------------------------------
       AUTO-INIT
       The script uses `defer`, so by the time it runs the DOM is
       already parsed. Still, guard for the edge case where the
       script is loaded synchronously before the DOM is ready.
       ---------------------------------------------------------- */
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", window.initComponents);
    } else {
      window.initComponents();
    }
  
  })();