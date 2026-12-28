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
