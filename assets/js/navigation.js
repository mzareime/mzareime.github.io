/* ============================================================
   NAVIGATION CONTROLLER
   Handles two independent features:

   1. MOBILE MENU (initNavigation)
      - Toggles the .nav-links dropdown when the hamburger
        button is clicked.
      - Updates aria-expanded for accessibility.
      - Closes the menu when:
          • a nav link is clicked (so anchor jumps work)
          • the Escape key is pressed
          • the viewport grows past 760px (desktop layout)

   2. ACTIVE NAV LINK (initActiveNav)
      - Highlights the link that matches the current page
        (e.g. "About" on pages/about.html).
      - On index.html: also highlights the matching anchor
        (#explore, #contact) when present in the URL hash.
      - Re-runs on hashchange so clicking an anchor link
        updates the highlight without a full reload.

   USAGE:
   - main.js calls window.initNavigation() and
     window.initActiveNav() on boot.
   - The nav DOM is injected by components.js BEFORE this
     file runs, so querySelector finds the elements.
   ============================================================ */
   (function () {

    /* ==========================================================
       MOBILE MENU
       ========================================================== */
    window.initNavigation = function initNavigation() {
  
      const toggle     = document.querySelector("[data-menu-toggle]");
      const navigation = document.querySelector("[data-nav]");
  
      // Bail out if either element is missing (e.g. a page without a nav)
      if (!toggle || !navigation) return;
  
      /* --------------------------------------------------------
         closeMenu()
         Hides the dropdown and resets the toggle button state.
         -------------------------------------------------------- */
      const closeMenu = () => {
        navigation.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      };
  
      /* --------------------------------------------------------
         Toggle button click
         Flips .is-open and mirrors the state on aria-expanded.
         -------------------------------------------------------- */
      toggle.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(isOpen));
      });
  
      /* --------------------------------------------------------
         Close after navigating
         Clicking any nav link closes the dropdown so the target
         section is not covered by the menu.
         -------------------------------------------------------- */
      navigation.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
      });
  
      /* --------------------------------------------------------
         Escape key closes the menu (keyboard accessibility).
         -------------------------------------------------------- */
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeMenu();
      });
  
      /* --------------------------------------------------------
         Close when the viewport grows beyond the mobile breakpoint
         (matches the 760px breakpoint in responsive.css).
         -------------------------------------------------------- */
      window.addEventListener("resize", () => {
        if (window.innerWidth > 760) closeMenu();
      });
  
    };
  
  
    /* ==========================================================
       ACTIVE NAV LINK
       ========================================================== */
    window.initActiveNav = function initActiveNav() {
  
      const links = document.querySelectorAll(".nav-links a[href]");
      if (!links.length) return;
  
      /* --------------------------------------------------------
         STEP 1 — Clear any previous active state.
         -------------------------------------------------------- */
      links.forEach((link) => {
        link.classList.remove("is-active");
        link.removeAttribute("aria-current");
      });
  
      /* --------------------------------------------------------
         STEP 2 — Gather context about the current URL.
         -------------------------------------------------------- */
      const path        = window.location.pathname;
      const currentFile = path.split("/").pop() || "index.html";
      const isIndexPage = currentFile === "index.html" || currentFile === "";
      const hash        = window.location.hash || "";
  
      /* --------------------------------------------------------
         STEP 3 — Decide which link (if any) is "current".
  
         On index.html:
           - If a hash is present (e.g. #explore), match the link
             whose href is exactly that hash.
           - Otherwise, mark the home link (href="#home" or ending
             with "index.html").
  
         On a subpage (e.g. pages/about.html):
           - Ignore hash-only links.
           - Match by filename (about.html, projects.html, ...).
         -------------------------------------------------------- */
      links.forEach((link) => {
  
        const href = link.getAttribute("href");
        let isCurrent = false;
  
        if (isIndexPage) {
          if (hash && href === hash) {
            // Anchor link on the home page
            isCurrent = true;
          } else if (
            (!hash || hash === "#home") &&
            (href === "#home" || href.endsWith("index.html"))
          ) {
            // Home link when no hash is set (or #home)
            isCurrent = true;
          }
        } else {
          if (!href.startsWith("#")) {
            // Strip any "#..." suffix before comparing filenames
            const file = href.split("/").pop().split("#")[0];
            if (file === currentFile) isCurrent = true;
          }
        }
  
        /* ------------------------------------------------------
           Apply the active state and announce it to screen readers
           via aria-current="page".
           ------------------------------------------------------ */
        if (isCurrent) {
          link.classList.add("is-active");
          link.setAttribute("aria-current", "page");
        }
  
      });
  
    };
  
  
    /* ==========================================================
       Re-evaluate the active link whenever the hash changes.
       This handles in-page anchor navigation (e.g. clicking
       "Explore" scrolls to #explore and updates the highlight).
       ========================================================== */
    window.addEventListener("hashchange", () => {
      if (window.initActiveNav) window.initActiveNav();
    });
  
  })();