/* ============================================================
   HEADER & FOOTER INJECTION
   Replaces the need to copy the header/footer markup into every
   HTML file. Instead, each page has two empty placeholders:

     <header data-site-header></header>
     <footer data-site-footer></footer>

   This script fills them with the templates defined below.

   HOW TO EDIT:
   - Change the header: edit getHeaderTemplate()
   - Change the footer: edit getFooterTemplate()
   - All pages update automatically.

   LINKS:
   - Links are computed based on the current page location.
   - On index.html:     links use #home, #explore, pages/about.html
   - On pages/*.html:   links use ../index.html, about.html, etc.

   LOAD ORDER:
   - Must be loaded BEFORE language.js, navigation.js, main.js
     (main.js calls initLanguage / initNavigation after this has
     already injected the DOM).
   ============================================================ */
   (function () {

    /* ----------------------------------------------------------
       getBasePath()
       Returns the relative prefix needed to reach the site root.
       - On the home page (index.html)  → ""  (no prefix)
       - On a subpage (pages/*.html)    → "../"  (go up one level)
       ---------------------------------------------------------- */
    function getBasePath() {
      return window.location.pathname.includes("/pages/") ? "../" : "";
    }
  
    /* ----------------------------------------------------------
       isIndexPage()
       True when the visitor is on index.html (or the site root).
       ---------------------------------------------------------- */
    function isIndexPage() {
      const path = window.location.pathname;
      const file = path.split("/").pop() || "index.html";
      return file === "index.html" || file === "";
    }
  
    /* ----------------------------------------------------------
       getHeaderTemplate()
       Builds the <nav> markup. All link targets are resolved
       based on whether we're on the home page or a subpage.
  
       - brand     : home page URL
       - home      : #home on home page, ../index.html on subpages
       - explore   : #explore on home page, ../index.html#explore on subpages
       - about     : pages/about.html on home page, about.html on subpages
       - contact   : #contact on home page, ../index.html#contact on subpages
       ---------------------------------------------------------- */
    function getHeaderTemplate() {
      const base = getBasePath();
      const index = isIndexPage();
  
      const brandHref   = index ? "index.html"             : base + "index.html";
      const homeHref    = index ? "#home"                  : base + "index.html";
      const exploreHref = index ? "#explore"               : base + "index.html#explore";
      const aboutHref   = index ? "pages/about.html"       : "about.html";
      const contactHref = index ? "#contact"               : base + "index.html#contact";
  
      return `
        <nav class="navbar container" aria-label="Main navigation">
  
          <!-- Brand wordmark -->
          <a class="brand" href="${brandHref}" aria-label="M. Zarei home">M<i>.</i><span>ZAREI</span></a>
  
          <!-- Mobile hamburger button -->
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
            <a href="${contactHref}" data-i18n="nav.contact">ارتباط</a>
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
       The current year is filled in by main.js.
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
       Injects header and footer into their placeholders.
       Safe to call multiple times: guarded by a data-flag so
       nothing is injected twice.
       ---------------------------------------------------------- */
    window.initComponents = function initComponents() {
  
      const headerEl = document.querySelector("[data-site-header]");
      if (headerEl && !headerEl.dataset.injected) {
        headerEl.innerHTML = getHeaderTemplate();
        headerEl.dataset.injected = "true";
      }
  
      const footerEl = document.querySelector("[data-site-footer]");
      if (footerEl && !footerEl.dataset.injected) {
        footerEl.innerHTML = getFooterTemplate();
        footerEl.dataset.injected = "true";
      }
    };
  
    /* ----------------------------------------------------------
       AUTO-INIT
       The script uses `defer`, so by the time it runs the DOM
       is already parsed. Still, guard for edge cases.
       ---------------------------------------------------------- */
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", window.initComponents);
    } else {
      window.initComponents();
    }
  
  })();