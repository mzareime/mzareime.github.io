/* ============================================================
   SEARCH MODAL
   Handles:
   - Building the search modal (injected into <body>)
   - Opening it from any [data-search-button] or [data-search-trigger]
   - Live search across window.__SEARCH_INDEX__
   - Keyboard navigation (Arrow Up/Down, Enter, Escape)
   - Ctrl+K / Cmd+K shortcut

   Translations are read dynamically from window.__I18N__ using
   the current <html lang> attribute. Modal placeholder updates
   each time it opens, so it always matches the active language.
   ============================================================ */
   (function () {

    let modal = null;
    let input = null;
    let results = null;
    let activeIndex = -1;
    let currentResults = [];
  
    /* ---- Translation helpers ---- */
    function getCurrentLanguage() {
      return document.documentElement.lang === "en" ? "en" : "fa";
    }
  
    function getTranslation(key) {
      const lang = getCurrentLanguage();
      const dict = window.__I18N__ && window.__I18N__[lang];
      return dict && dict[key] ? dict[key] : "";
    }
  
    /* ---- Core search ---- */
    function search(query) {
      const q = query.trim().toLowerCase();
      if (!q) return [];
  
      const index = window.__SEARCH_INDEX__ || [];
      const matches = [];
  
      index.forEach((entry) => {
        const title = getTranslation(entry.key + ".title") || "";
        const desc =
          getTranslation(entry.key + ".description") ||
          getTranslation(entry.key + ".text") ||
          getTranslation(entry.key + ".kicker") ||
          "";
  
        const searchable = [title, desc, ...(entry.keywords || [])]
          .join(" ")
          .toLowerCase();
  
        if (searchable.includes(q)) {
          matches.push({
            title: title,
            description: desc,
            url: entry.url + (entry.anchor || "")
          });
        }
      });
  
      return matches;
    }
  
    /* ---- Result rendering ---- */
    function renderResults(matches, query) {
      if (!results) return;
  
      if (!query.trim()) {
        const hint = getTranslation("search.hint") || "Type to search...";
        results.innerHTML = `<p class="search-empty">${hint}</p>`;
        currentResults = [];
        activeIndex = -1;
        return;
      }
  
      if (matches.length === 0) {
        const noRes = getTranslation("search.noResults") || "No results found";
        results.innerHTML = `<p class="search-empty">${noRes}</p>`;
        currentResults = [];
        activeIndex = -1;
        return;
      }
  
      results.innerHTML = matches
        .map(
          (m, i) => `
            <a class="search-result" href="${m.url}" data-search-result data-index="${i}">
              <span class="search-result__title">${m.title}</span>
              <span class="search-result__desc">${m.description}</span>
            </a>
          `
        )
        .join("");
  
      currentResults = matches;
      activeIndex = 0;
      updateActive();
    }
  
    function updateActive() {
      if (!results) return;
      results.querySelectorAll("[data-search-result]").forEach((el, i) => {
        el.classList.toggle("is-active", i === activeIndex);
      });
    }
  
    function scrollActiveIntoView() {
      if (!results) return;
      const active = results.querySelector(".search-result.is-active");
      if (active) active.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  
    /* ---- Modal build / open / close ---- */
    function buildModal() {
      if (modal) return;
  
      modal = document.createElement("div");
      modal.className = "search-modal";
      modal.dataset.searchModal = "";
      modal.setAttribute("aria-hidden", "true");
      modal.innerHTML = `
        <div class="search-modal__backdrop" data-search-close></div>
        <div class="search-modal__panel" role="dialog" aria-modal="true" aria-label="Search">
          <div class="search-modal__header">
            <svg class="search-modal__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7"/>
              <path d="M21 21l-4.35-4.35"/>
            </svg>
            <input class="search-modal__input" type="search" data-search-input autocomplete="off" spellcheck="false">
            <button class="search-modal__close" type="button" data-search-close aria-label="Close">×</button>
          </div>
          <div class="search-modal__results" data-search-results></div>
        </div>
      `;
      document.body.appendChild(modal);
  
      input = modal.querySelector("[data-search-input]");
      results = modal.querySelector("[data-search-results]");
  
      input.addEventListener("input", () => {
        const matches = search(input.value);
        renderResults(matches, input.value);
      });
  
      input.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          closeModal();
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          if (currentResults.length > 0) {
            activeIndex = (activeIndex + 1) % currentResults.length;
            updateActive();
            scrollActiveIntoView();
          }
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          if (currentResults.length > 0) {
            activeIndex = (activeIndex - 1 + currentResults.length) % currentResults.length;
            updateActive();
            scrollActiveIntoView();
          }
        } else if (e.key === "Enter") {
          e.preventDefault();
          if (currentResults[activeIndex]) {
            window.location.href = currentResults[activeIndex].url;
          }
        }
      });
  
      modal.querySelectorAll("[data-search-close]").forEach((el) => {
        el.addEventListener("click", closeModal);
      });
    }
  
    function openModal() {
      if (!modal) buildModal();
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (input) {
        input.value = "";
        input.placeholder = getTranslation("search.placeholder") || "Search...";
        input.focus();
      }
      renderResults([], "");
    }
  
    function closeModal() {
      if (!modal) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
  
    /* ---- Global keyboard shortcut + escape ---- */
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (modal && modal.classList.contains("is-open")) closeModal();
        else openModal();
      } else if (e.key === "Escape" && modal && modal.classList.contains("is-open")) {
        closeModal();
      }
    });
  
    /* ---- Public init ---- */
    window.initSearch = function initSearch() {
      buildModal();
      document.querySelectorAll("[data-search-button], [data-search-trigger]").forEach((btn) => {
        btn.addEventListener("click", openModal);
      });
    };
  
  })();