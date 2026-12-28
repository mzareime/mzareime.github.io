/* ============================================================
   USER PANEL
   Interactive logic for pages/panel.html.
   Handles:
   - Display name (saved in localStorage as "myspace-name")
   - Theme toggle (works in sync with navbar's theme switch)
   - Language toggle (delegates to navbar's lang switch)
   - Clear all data (with confirmation)

   All values persist in localStorage.
   ============================================================ */
   (function () {

    const NAME_KEY = "myspace-name";
    const THEME_KEY = "myspace-theme";
    const LANG_KEY = "myspace-language";
  
    function readName() {
      try { return localStorage.getItem(NAME_KEY) || ""; }
      catch (e) { return ""; }
    }
  
    function saveName(name) {
      try { localStorage.setItem(NAME_KEY, name); } catch (e) {}
    }
  
    function getTranslation(key) {
      const lang = document.documentElement.lang === "en" ? "en" : "fa";
      const dict = window.__I18N__ && window.__I18N__[lang];
      return dict && dict[key] ? dict[key] : "";
    }
  
    function updateThemeLabel() {
      const label = document.querySelector("[data-panel-theme-label]");
      if (!label) return;
      const isLight = document.documentElement.dataset.theme === "light";
      label.textContent = isLight
        ? getTranslation("panel.preferences.themeLight") || "روشن"
        : getTranslation("panel.preferences.themeDark") || "تیره";
    }
  
    function updateLanguageLabel() {
      const label = document.querySelector("[data-panel-language-label]");
      if (!label) return;
      const isEn = document.documentElement.lang === "en";
      label.textContent = isEn ? "English" : "فارسی";
    }
  
    window.initUserPanel = function initUserPanel() {
      const nameInput = document.querySelector("[data-panel-name]");
      if (!nameInput) return; // not on panel page
  
      const saveBtn = document.querySelector("[data-panel-save]");
      const status = document.querySelector("[data-panel-status]");
      const resetBtn = document.querySelector("[data-panel-reset]");
      const themeBtn = document.querySelector("[data-panel-theme]");
      const langBtn = document.querySelector("[data-panel-language]");
  
      /* ---- Load saved name ---- */
      nameInput.value = readName();
  
      /* ---- Save name ---- */
      if (saveBtn) {
        saveBtn.addEventListener("click", () => {
          saveName(nameInput.value.trim());
          if (status) {
            status.textContent = getTranslation("panel.profile.saved") || "Saved";
            setTimeout(() => { status.textContent = ""; }, 2000);
          }
        });
      }
  
      /* ---- Theme toggle ---- */
      if (themeBtn) {
        themeBtn.addEventListener("click", () => {
          const isLight = document.documentElement.dataset.theme === "light";
          if (isLight) {
            document.documentElement.removeAttribute("data-theme");
            try { localStorage.setItem(THEME_KEY, "dark"); } catch (e) {}
          } else {
            document.documentElement.dataset.theme = "light";
            try { localStorage.setItem(THEME_KEY, "light"); } catch (e) {}
          }
          updateThemeLabel();
  
          // Sync the navbar theme switch icon
          const navbarThemeBtn = document.querySelector("[data-theme-switch]");
          if (navbarThemeBtn) navbarThemeBtn.click();
          // Reset local storage back (the click above flips it again)
          try { localStorage.setItem(THEME_KEY, isLight ? "dark" : "light"); } catch (e) {}
        });
      }
  
      /* ---- Language toggle ---- */
      if (langBtn) {
        langBtn.addEventListener("click", () => {
          const navbarLangBtn = document.querySelector("[data-language-switch]");
          if (navbarLangBtn) navbarLangBtn.click();
          // Language switch updates text asynchronously — wait a tick
          setTimeout(() => {
            updateLanguageLabel();
            updateThemeLabel();
          }, 50);
        });
      }
  
      /* ---- Reset all data ---- */
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          const msg = getTranslation("panel.danger.confirm") || "Are you sure?";
          if (confirm(msg)) {
            try {
              localStorage.removeItem(NAME_KEY);
              localStorage.removeItem(THEME_KEY);
              localStorage.removeItem(LANG_KEY);
            } catch (e) {}
            window.location.reload();
          }
        });
      }
  
      /* ---- Initial labels ---- */
      updateThemeLabel();
      updateLanguageLabel();
    };
  
  })();