(function () {
  const STORAGE_KEY = "myspace-language";
  const DEFAULT_LANGUAGE = "fa";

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

  function getBasePath() {
    return window.location.pathname.includes("/pages/") ? "../" : "./";
  }

  async function loadDictionary(language) {
    // اول از دیکشنری جاسازی‌شده استفاده کن (روی file:// هم کار می‌کند)
    if (window.__I18N__ && window.__I18N__[language]) {
      return window.__I18N__[language];
    }
    // fallback: اگر translations.js لود نشده بود، از JSON بخوان
    const response = await fetch(`${getBasePath()}assets/data/${language}.json`);
    if (!response.ok) throw new Error(`Could not load ${language} translations`);
    return response.json();
  }

  function applyTranslations(dictionary) {
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      const value = dictionary[key];
      if (typeof value === "string") element.textContent = value;
    });
  
    // فورس بازمحاسبه‌ی layout تا متن جدید درست جا بگیرد
    void document.body.offsetHeight;
  }

  window.initLanguage = async function initLanguage() {
    const savedLanguage = readStoredLanguage();
    let currentLanguage = savedLanguage === "en" ? "en" : DEFAULT_LANGUAGE;

    async function setLanguage(language) {
      try {
        const dictionary = await loadDictionary(language);
        applyTranslations(dictionary);
        document.documentElement.lang = language;
        document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
        document.body.classList.toggle("is-english", language === "en");

        document.querySelectorAll("[data-language-switch]").forEach((button) => {
          button.textContent = language === "fa" ? "EN" : "FA";
          button.setAttribute("aria-label", language === "fa" ? "Switch to English" : "تغییر زبان به فارسی");
        });

        writeStoredLanguage(language);
        currentLanguage = language;
      } catch (error) {
        console.error("Language initialization failed:", error);
      }
    }

    document.querySelectorAll("[data-language-switch]").forEach((button) => {
      button.addEventListener("click", () => {
        setLanguage(currentLanguage === "fa" ? "en" : "fa");
      });
    });

    await setLanguage(currentLanguage);
  };
})();