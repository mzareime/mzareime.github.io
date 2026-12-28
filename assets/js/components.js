/* ============================================================
   HEADER & FOOTER INJECTION
   ============================================================ */
   (function () {

    function getBasePath() {
      return window.location.pathname.includes("/pages/") ? "../" : "";
    }
  
    function isIndexPage() {
      const path = window.location.pathname;
      const file = path.split("/").pop() || "index.html";
      return file === "index.html" || file === "";
    }
  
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
  
          <a class="brand" href="${brandHref}" aria-label="M. Zarei home">M<i>.</i><span>ZAREI</span></a>
  
          <button class="icon-button menu-toggle" type="button"
                  aria-expanded="false" aria-controls="primary-nav"
                  data-menu-toggle>
            <span class="sr-only" data-i18n="nav.openMenu">باز کردن منو</span>
            <span aria-hidden="true">☰</span>
          </button>
  
          <div class="nav-links" id="primary-nav" data-nav>
            <a href="${homeHref}"    data-i18n="nav.home">خانه</a>
            <a href="${exploreHref}" data-i18n="nav.explore">بخش‌ها</a>
            <a href="${aboutHref}"   data-i18n="nav.about">درباره من</a>
            <a href="${contactHref}" data-i18n="nav.contact">ارتباط</a>
            <a href="${panelHref}"   data-i18n="nav.panel">پنل کاربری</a>
          </div>
  
          <button class="language-switch" type="button"
                  data-language-switch aria-label="Switch language">EN</button>
  
        </nav>
      `;
    }
  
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
  
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", window.initComponents);
    } else {
      window.initComponents();
    }
  
  })();