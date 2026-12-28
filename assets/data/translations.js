/* ============================================================
   TRANSLATIONS DICTIONARY
   Stores all UI text in both languages (fa / en).
   language.js reads from window.__I18N__ and applies values
   to every element with a matching [data-i18n] attribute.

   HOW TO EDIT:
   - Change a value to update that text everywhere.
   - Keep keys identical in both "fa" and "en".
   - Add a new key → also add it to the HTML with data-i18n.
   ============================================================ */
   window.__I18N__ = {

    /* ==========================================================
       PERSIAN (fa) — default language
       ========================================================== */
    fa: {
  
      /* ---- Navigation ---- */
      "nav.openMenu": "باز کردن منو",
      "nav.home": "خانه",
      "nav.explore": "بخش‌ها",
      "nav.about": "درباره من",
      "nav.contact": "ارتباط",
  
      /* ---- Hero section (home page top) ---- */
      "hero.eyebrow": "به فضای دیجیتال من خوش آمدید",
      "hero.titleLine1": "ایده‌ها، تجربه‌ها و",
      "hero.titleLine2": "دنیای من.",
      "hero.description": "اینجا نقطه شروعی برای آشنایی با پروژه‌ها، علایق و چیزهایی است که می‌سازم و یاد می‌گیرم.",
      "hero.primary": "کاوش در سایت",
      "hero.secondary": "بیشتر درباره من",
      "hero.note": "یک فضای ساده، هدفمند و همیشه در حال رشد",
  
      /* ---- Explore section heading ---- */
      "sections.kicker": "دسترسی سریع",
      "sections.title": "از کجا شروع کنیم؟",
      "sections.description": "بخش موردنظرت را انتخاب کن و بیشتر کاوش کن.",
  
      /* ---- Explore cards (6 cards) ---- */
      "cards.projects.title": "پروژه‌ها",
      "cards.projects.description": "نگاهی به کارها، تجربه‌ها و پروژه‌هایی که ساخته‌ام.",
      "cards.about.title": "درباره من",
      "cards.about.description": "با مسیر، علایق و چیزهایی که برایم مهم‌اند آشنا شو.",
      "cards.blog.title": "یادداشت‌ها",
      "cards.blog.description": "ایده‌ها، آموخته‌ها و نوشته‌هایی که دوست دارم به اشتراک بگذارم.",
      "cards.gallery.title": "گالری",
      "cards.gallery.description": "مجموعه‌ای از تصاویر و لحظه‌های منتخب.",
      "cards.services.title": "مهارت‌ها",
      "cards.services.description": "زمینه‌هایی که در آن‌ها فعالیت می‌کنم و رشد می‌کنم.",
      "cards.contact.title": "ارتباط",
      "cards.contact.description": "برای گفت‌وگو، پیشنهاد یا همکاری با من در تماس باش.",
  
      /* ---- About strip (home page bottom) ---- */
      "about.kicker": "چند کلمه درباره این فضا",
      "about.title": "جایی برای ساختن، یادگرفتن و به‌اشتراک‌گذاشتن.",
      "about.description": "این وب‌سایت به‌مرور کامل‌تر می‌شود. می‌توانی از اینجا به بخش‌های مختلف آن سر بزنی و مسیر پیشرفت را دنبال کنی.",
      "about.link": "بیشتر بخوان",
  
      /* ---- Footer ---- */
      "footer.text": "طراحی و توسعه توسط محمد زارعی",
  
      /* ---- Shared across subpages ---- */
      "pages.back": "بازگشت به خانه",
  
      /* ---- Subpage: About ---- */
      "pages.about.kicker": "معرفی",
      "pages.about.title": "درباره من",
      "pages.about.text": "این صفحه برای معرفی من، علایق، مسیر یادگیری و تجربه‌هایم در نظر گرفته شده است. این متن را بعداً با اطلاعات واقعی خودت جایگزین کن.",
  
      /* ---- Subpage: Projects ---- */
      "pages.projects.kicker": "چیزهایی که ساخته‌ام",
      "pages.projects.title": "پروژه‌ها",
      "pages.projects.text": "در این بخش پروژه‌ها و نمونه‌کارهایت را معرفی کن. برای هر پروژه می‌توانی تصویر، توضیح کوتاه و لینک مشاهده یا کد منبع اضافه کنی.",
  
      /* ---- Subpage: Blog ---- */
      "pages.blog.kicker": "فکرها و یادداشت‌ها",
      "pages.blog.title": "وبلاگ و نوشته‌ها",
      "pages.blog.text": "این بخش برای انتشار مقاله‌ها، یادداشت‌ها و تجربه‌هاست. می‌توانیم بعداً برای نوشته‌ها صفحه‌های جداگانه بسازیم.",
  
      /* ---- Subpage: Gallery ---- */
      "pages.gallery.kicker": "منتخب‌ها",
      "pages.gallery.title": "گالری",
      "pages.gallery.text": "تصاویر دلخواهت را در پوشه assets/images قرار بده و در این صفحه به‌صورت گالری نمایش بده.",
  
      /* ---- Subpage: Services / Skills ---- */
      "pages.services.kicker": "توانایی‌ها",
      "pages.services.title": "مهارت‌ها و خدمات",
      "pages.services.text": "مهارت‌ها، تخصص‌ها یا خدماتی را که ارائه می‌کنی اینجا فهرست کن. محتوا فعلاً نمونه است و قابل ویرایش خواهد بود."
    },
  
    /* ==========================================================
       ENGLISH (en)
       Keys must match the Persian section exactly.
       ========================================================== */
    en: {
  
      /* ---- Navigation ---- */
      "nav.openMenu": "Open menu",
      "nav.home": "Home",
      "nav.explore": "Explore",
      "nav.about": "About",
      "nav.contact": "Contact",
  
      /* ---- Hero section (home page top) ---- */
      "hero.eyebrow": "Welcome to my digital space",
      "hero.titleLine1": "Ideas, experiences &",
      "hero.titleLine2": "my world.",
      "hero.description": "A starting point to discover my projects, interests, and the things I build and learn.",
      "hero.primary": "Explore the site",
      "hero.secondary": "More about me",
      "hero.note": "A simple, intentional space that keeps growing",
  
      /* ---- Explore section heading ---- */
      "sections.kicker": "QUICK ACCESS",
      "sections.title": "Where would you like to go?",
      "sections.description": "Choose a section and explore more.",
  
      /* ---- Explore cards (6 cards) ---- */
      "cards.projects.title": "Projects",
      "cards.projects.description": "A look at the work, experiments, and projects I have built.",
      "cards.about.title": "About me",
      "cards.about.description": "Get to know my journey, interests, and what matters to me.",
      "cards.blog.title": "Journal",
      "cards.blog.description": "Ideas, lessons, and notes I would like to share.",
      "cards.gallery.title": "Gallery",
      "cards.gallery.description": "A collection of selected images and moments.",
      "cards.services.title": "Skills",
      "cards.services.description": "The areas I work in and continue to develop.",
      "cards.contact.title": "Contact",
      "cards.contact.description": "Reach out for a conversation, suggestion, or collaboration.",
  
      /* ---- About strip (home page bottom) ---- */
      "about.kicker": "A NOTE ABOUT THIS SPACE",
      "about.title": "A place to create, learn, and share.",
      "about.description": "This website will grow over time. Explore its different sections and follow along as it develops.",
      "about.link": "Read more",
  
      /* ---- Footer ---- */
      "footer.text": "Designed & Developed by Mohammad Zarei",
  
      /* ---- Shared across subpages ---- */
      "pages.back": "Back to home",
  
      /* ---- Subpage: About ---- */
      "pages.about.kicker": "INTRODUCTION",
      "pages.about.title": "About me",
      "pages.about.text": "This page is for introducing myself, my interests, learning journey, and experience. Replace this sample text with your own details.",
  
      /* ---- Subpage: Projects ---- */
      "pages.projects.kicker": "THINGS I HAVE BUILT",
      "pages.projects.title": "Projects",
      "pages.projects.text": "Showcase your projects and portfolio here. Each project can include an image, a short description, and a live demo or source-code link.",
  
      /* ---- Subpage: Blog ---- */
      "pages.blog.kicker": "THOUGHTS & NOTES",
      "pages.blog.title": "Blog & writing",
      "pages.blog.text": "Use this section for articles, notes, and experiences. Individual pages for posts can be added later.",
  
      /* ---- Subpage: Gallery ---- */
      "pages.gallery.kicker": "SELECTED MOMENTS",
      "pages.gallery.title": "Gallery",
      "pages.gallery.text": "Add your images to assets/images and display them here as a gallery.",
  
      /* ---- Subpage: Services / Skills ---- */
      "pages.services.kicker": "WHAT I DO",
      "pages.services.title": "Skills & services",
      "pages.services.text": "List your skills, areas of expertise, or services here. This is placeholder content and can be customized."
    }
  };