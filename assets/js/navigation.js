(function () {
  window.initNavigation = function initNavigation() {
    const toggle = document.querySelector("[data-menu-toggle]");
    const navigation = document.querySelector("[data-nav]");

    if (!toggle || !navigation) return;

    const closeMenu = () => {
      navigation.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) closeMenu();
    });
  };

  window.initActiveNav = function initActiveNav() {
    const links = document.querySelectorAll(".nav-links a[href]");
    if (!links.length) return;

    // پاک کردن حالت فعال قبلی
    links.forEach((link) => {
      link.classList.remove("is-active");
      link.removeAttribute("aria-current");
    });

    const path = window.location.pathname;
    const currentFile = path.split("/").pop() || "index.html";
    const isIndexPage = currentFile === "index.html" || currentFile === "";
    const hash = window.location.hash || "";

    links.forEach((link) => {
      const href = link.getAttribute("href");
      let isCurrent = false;

      if (isIndexPage) {
        // اگه hash داریم و لینک همونه → فعال
        if (hash && href === hash) {
          isCurrent = true;
        }
        // اگه hash نداریم (یا #home هست) → لینک خانه فعال
        else if ((!hash || hash === "#home") && (href === "#home" || href.endsWith("index.html"))) {
          isCurrent = true;
        }
      } else {
        // در صفحات داخلی: با نام فایل تطبیق بده
        if (!href.startsWith("#")) {
          const file = href.split("/").pop().split("#")[0];
          if (file === currentFile) isCurrent = true;
        }
      }

      if (isCurrent) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
    });
  };

  // اگه کاربر روی لینک‌های لنگر کلیک کنه (مثل #explore)، حالت فعال به‌روز بشه
  window.addEventListener("hashchange", () => {
    if (window.initActiveNav) window.initActiveNav();
  });
})();