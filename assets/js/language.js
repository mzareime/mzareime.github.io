const STORAGE_KEY = "myspace-language";
const DEFAULT_LANGUAGE = "fa";

function getBasePath() {
  // Works both from the root page and from files inside /pages/.
  return window.location.pathname.includes("/pages/") ? "../" : "./";
}

async function loadDictionary(language) {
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
}

export async function initLanguage() {
  const savedLanguage = localStorage.getItem(STORAGE_KEY);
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

      localStorage.setItem(STORAGE_KEY, language);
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
}
