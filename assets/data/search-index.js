/* ============================================================
   SEARCH INDEX
   Defines what pages/sections are searchable.
   Title and description come from translations.js — only
   keywords are defined here (both Persian + English).

   To add a new searchable page: add an entry with:
   - url      : relative path to the page
   - anchor   : optional anchor (#section) on that page
   - key      : translation key prefix (title/description read from it)
   - keywords : extra search terms (both languages)
   ============================================================ */
   window.__SEARCH_INDEX__ = [
    {
      url: "index.html",
      anchor: "",
      key: "hero",
      keywords: ["home", "خانه", "welcome", "خوش آمدید", "digital", "دیجیتال", "main", "اصلی"]
    },
    {
      url: "index.html",
      anchor: "#explore",
      key: "sections",
      keywords: ["explore", "بخش‌ها", "quick access", "دسترسی سریع", "cards", "کارت‌ها", "navigation"]
    },
    {
      url: "index.html",
      anchor: "#contact",
      key: "cards.contact",
      keywords: ["contact", "ارتباط", "email", "ایمیل", "message", "پیام", "footer"]
    },
    {
      url: "pages/about.html",
      anchor: "",
      key: "pages.about",
      keywords: ["about", "درباره", "bio", "biography", "من", "me", "who am i", "معرفی"]
    },
    {
      url: "pages/projects.html",
      anchor: "",
      key: "pages.projects",
      keywords: ["projects", "پروژه", "portfolio", "نمونه کار", "کارها", "works", "نمونه‌کار"]
    },
    {
      url: "pages/blog.html",
      anchor: "",
      key: "pages.blog",
      keywords: ["blog", "وبلاگ", "notes", "یادداشت", "articles", "مقاله", "posts", "نوشته"]
    },
    {
      url: "pages/gallery.html",
      anchor: "",
      key: "pages.gallery",
      keywords: ["gallery", "گالری", "images", "تصاویر", "photos", "عکس", "pictures"]
    },
    {
      url: "pages/services.html",
      anchor: "",
      key: "pages.services",
      keywords: ["services", "خدمات", "skills", "مهارت", "expertise", "تخصص", "what i do"]
    }
  ];