/* ============================================================
   LANGUAGE SWITCHING (fa ↔ en)
   Handles bilingual text, direction (RTL/LTR), and persistence.

   HOW IT WORKS:
   1. Reads the saved language from localStorage (default: "fa").
   2. Loads the dictionary from window.__I18N__ (translations.js).
      Falls back to fetching a JSON file if translations.js
      has not been loaded — useful on file:// or a missing script.
   3. Applies translations to every [data-i18n] element.
   4. Updates <html> lang & dir attributes.
   5. Toggles a class on <html> (.is-english) used by CSS.
      NOTE: the class lives on <html> (not <body>) so the inline
      pre-render script in <head> can set it before <body> exists.
   6. Removes the .i18n-pending guard (added by the pre-render
      script) so translated text becomes visible.
   7. Updates the switch button label (EN / FA).
   8. Saves the choice to localStorage.

   USAGE:
   - main.js calls window.initLanguage() once on page load.
   - Clicking any [data-language-switch] button toggles the language.

   STORAGE:
   - On http(s) (GitHub Pages): preference persists across all pages.
   - On file://: some browsers isolate localStorage per file,
     so the preference may only persist within a single page.
   ============================================================ */
   (function () {

    const STORAGE_KEY = "myspace-language";
    const DEFAULT_LANGUAGE = "fa";
  
    /* ----------------------------------------------------------
       STORAGE HELPERS
       Wrapped in try/catch: localStorage may be unavailable
       (private mode, file://, etc.). Failures are silent.
       ---------------------------------------------------------- */
    function readStoredLanguage() {
      try {
        return localStorage.getItem(STORAGE_KEY);
      } catch (error) {
        return null;
      }
    }
  
    function writeStoredLanguage(language) {
      try {
        localStorage.setItem(STORAGE_KEY, language);
      } catch (error) {
        // localStorage might be unavailable on file:// in some browsers
      }
    }
  
    /* ----------------------------------------------------------
       getBasePath()
       Relative prefix needed to reach the site root.
       Used only by the JSON fallback loader below.
       ---------------------------------------------------------- */
    function getBasePath() {
      return window.location.pathname.includes("/pages/") ? "../" : "./";
    }
  
    /* ----------------------------------------------------------
       loadDictionary(language)
       Returns the dictionary object for the given language.
  
       Strategy:
       1. Prefer the inline dictionary from translations.js
          (works on file:// — no network request).
       2. Fallback: fetch assets/data/{language}.json
          (only useful if translations.js failed to load).
       ---------------------------------------------------------- */
    async function loadDictionary(language) {
      // 1. Inline dictionary (preferred — works on file://)
      if (window.__I18N__ && window.__I18N__[language]) {
        return window.__I18N__[language];
      }
  
      // 2. Fallback: JSON file
      const response = await fetch(`${getBasePath()}assets/data/${language}.json`);
      if (!response.ok) throw new Error(`Could not load ${language} translations`);
      return response.json();
    }
  
    /* ----------------------------------------------------------
       applyTranslations(dictionary)
       Writes the translated strings into every [data-i18n] element.
       Missing keys are skipped (element keeps its original text).
  
       The `void document.body.offsetHeight` line forces a layout
       reflow so the new text is measured correctly. This prevents
       the "text overflows its card until hovered" bug that can
       appear when text length changes between languages.
       ---------------------------------------------------------- */
    function applyTranslations(dictionary) {
      document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n;
        const value = dictionary[key];
        if (typeof value === "string") element.textContent = value;
      });
  
      // Force layout recalculation so the new text fits its container
      void document.body.offsetHeight;
    }
  
    /* ----------------------------------------------------------
       initLanguage()
       Public entry point. Sets up:
       - the initial language (from storage or default)
       - click listeners on every [data-language-switch] button
       ---------------------------------------------------------- */
    window.initLanguage = async function initLanguage() {
  
      const savedLanguage = readStoredLanguage();
      let currentLanguage = savedLanguage === "en" ? "en" : DEFAULT_LANGUAGE;
  
      /* --------------------------------------------------------
         setLanguage(language)
         Applies a language across the page and persists it.
         -------------------------------------------------------- */
      async function setLanguage(language) {
        try {
          const dictionary = await loadDictionary(language);
          applyTranslations(dictionary);
  
          // Update document direction & language attributes
          document.documentElement.lang = language;
          document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
  
          // Toggle the language class on <html> (not <body>) so the
          // inline pre-render script in <head> can set it early.
          document.documentElement.classList.toggle("is-english", language === "en");
  
          // Remove the pre-render guard so translated text becomes visible
          document.documentElement.classList.remove("i18n-pending");
  
          // Update the switch button label & accessible name
          document.querySelectorAll("[data-language-switch]").forEach((button) => {
            button.textContent = language === "fa" ? "EN" : "FA";
            button.setAttribute(
              "aria-label",
              language === "fa" ? "Switch to English" : "تغییر زبان به فارسی"
            );
          });
  
          writeStoredLanguage(language);
          currentLanguage = language;
        } catch (error) {
          console.error("Language initialization failed:", error);
          // Make sure text is never stuck hidden if something failed
          document.documentElement.classList.remove("i18n-pending");
        }
      }
  
      // Wire up the toggle button(s)
      document.querySelectorAll("[data-language-switch]").forEach((button) => {
        button.addEventListener("click", () => {
          setLanguage(currentLanguage === "fa" ? "en" : "fa");
        });
      });
  
      // Apply the initial language
      await setLanguage(currentLanguage);
    };
  
  })();