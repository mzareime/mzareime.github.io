# MySpace — Personal Portfolio

A lightweight, bilingual (Persian / English) static portfolio website built with
plain HTML, CSS, and vanilla JavaScript. No build step, no dependencies, no
framework — just clean web standards.

## Features

- **Bilingual (fa / en)** — switch languages on the fly; text, direction
  (RTL / LTR), and font all update together. The preference is saved in
  `localStorage`.
- **Light / Dark theme** — toggle in the navbar; the choice is remembered.
- **RTL / LTR aware** — layout, typography, and navigation adapt to the
  active language.
- **Component injection** — the header and footer are defined once in
  JavaScript and injected into every page. Edit them in one place.
- **Active nav highlighting** — the link for the current page (or anchor)
  is visually marked.
- **Reveal-on-scroll animations** — powered by `IntersectionObserver`,
  with a graceful fallback for older browsers.
- **Back-to-top button** — appears after scrolling; smooth-scrolls to the top.
- **Accessible** — semantic HTML, `aria-*` attributes, keyboard support,
  and `prefers-reduced-motion` handling.
- **No flash on reload** — an inline script applies the saved theme and
  language before the page is painted, so there's no brief flash of the
  wrong state.
- **Works offline** — the site runs from `file://` as well as from a
  web server. Translation data is embedded in JavaScript, and no runtime
  `fetch()` is required.

## Project structure

```
.
├── index.html              # Home page
├── pages/
│   ├── about.html          # About
│   ├── blog.html           # Blog / journal
│   ├── gallery.html        # Gallery
│   ├── projects.html       # Projects
│   └── services.html       # Skills & services
├── assets/
│   ├── css/
│   │   ├── main.css        # Design tokens, reset, base, light theme
│   │   ├── components.css  # Header, footer, cards, buttons, etc.
│   │   ├── animations.css  # Keyframes & reveal transitions
│   │   └── responsive.css  # Mobile breakpoints
│   ├── js/
│   │   ├── main.js         # Boot sequence, theme, back-to-top
│   │   ├── components.js   # Injects header & footer
│   │   ├── language.js     # Bilingual switching
│   │   ├── navigation.js   # Mobile menu + active nav
│   │   └── animations.js   # Reveal-on-scroll
│   └── data/
│       └── translations.js # Persian + English dictionary
├── .gitignore
└── README.md
```

## Run locally

The site does **not** require a local server — you can open `index.html`
directly in your browser. However, a server is recommended during development
so `localStorage` (theme / language preference) persists reliably across
pages in all browsers.

With Python installed, from the project folder:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

Alternatively, use the **Live Server** extension in VS Code.

> **Note about `file://`:** some browsers isolate `localStorage` per file,
> so on `file://` the theme and language preference may only persist within
> a single page. On `http://` or `https://` it persists across all pages.

## Publish with GitHub Pages

1. Push the contents of this folder to the root of your GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then save.
5. Wait a minute — GitHub Pages will publish the site and show the URL.

Because all asset paths are relative, the site works whether it's served
from a **user site** (`username.github.io`) or a **project site**
(`username.github.io/repo-name`).

## Customization

### Text & translations

All UI text lives in **`assets/data/translations.js`**, organized into two
objects: `fa` (Persian) and `en` (English).

To change a string, edit its value. To add a new string:

1. Add the key to both the `fa` and `en` objects.
2. In the HTML, add `data-i18n="your.key"` to the element.

Keys follow a `section.element` convention — e.g. `hero.titleLine1`,
`cards.projects.title`, `pages.about.text`.

### Header and footer

Both are defined **once** in **`assets/js/components.js`** and injected into
every page. Edit `getHeaderTemplate()` or `getFooterTemplate()` — all pages
update automatically.

### Design tokens (colors, fonts, layout)

Edit the CSS custom properties in **`assets/css/main.css`**:

- Dark theme tokens live in `:root`.
- Light theme tokens live in `html[data-theme="light"]`.

Change a token once and it propagates everywhere.

### Component styles

Edit **`assets/css/components.css`** for cards, buttons, navbar, footer,
back-to-top button, and light-theme overrides.

### Responsive behavior

Edit **`assets/css/responsive.css`**. Two breakpoints:

- `max-width: 760px` — tablets and large phones
- `max-width: 480px` — small phones

### Animations

Edit **`assets/css/animations.css`** for keyframes and reveal transitions.

### Images

Place images in `assets/images/`. When you start using the gallery or
project pages, you can create subfolders such as `assets/images/gallery/`
and `assets/images/projects/`.

## How the pieces fit together

**Load order in `<head>`** (this order matters):

1. `translations.js` — Persian/English dictionary (defines `window.__I18N__`)
2. `components.js` — injects header and footer into their placeholders
3. `language.js` — language switching (reads the dictionary)
4. `navigation.js` — mobile menu + active nav highlighting
5. `animations.js` — reveal-on-scroll observer
6. `main.js` — theme switch, back-to-top button, and the main boot sequence

**Page placeholders** — every page contains two empty elements:

```html
<header class="site-header" data-site-header></header>
<footer class="site-footer container" data-site-footer></footer>
```

`components.js` fills them on load.

**Pre-render state** — an inline script in `<head>` (runs before the body
is parsed) applies the saved theme and language so there is no flash of
the wrong state on page load.

**Translations** — elements marked with `data-i18n="some.key"` get their
text replaced when the language changes. The dictionary is embedded in
`translations.js` (no network request, works offline).

**Theme** — toggling sets or removes `data-theme="light"` on `<html>`.
All light-theme styles are scoped to `html[data-theme="light"]`.

## Browser support

Modern browsers — Chrome, Firefox, Safari, Edge (latest two versions).
The site degrades gracefully:

- Without JavaScript: header/footer placeholders stay empty, but the
  `.reveal` elements remain visible (no hidden content).
- Without `IntersectionObserver`: reveal animations are skipped and all
  elements are shown immediately.
- With `prefers-reduced-motion`: animations and transitions are disabled.

## License

Personal project. All content © Mohammad Zarei.