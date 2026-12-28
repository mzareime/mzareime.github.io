# MySpace — GitHub Pages starter

A lightweight bilingual (Persian / English) static website built with plain HTML, CSS, and JavaScript ES modules.

## Run locally

Because the site loads translation files with `fetch()`, open it through a local web server rather than directly as a `file://` URL.

With Python installed, run this command from the project folder:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Publish with GitHub Pages

1. Upload the contents of this folder to the root of your GitHub repository.
2. Open **Settings → Pages**.
3. Choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then save.
5. Wait for GitHub Pages to publish the site.

## Customize

- Edit translations in `assets/data/fa.json` and `assets/data/en.json`.
- Edit colors and global design tokens in `assets/css/main.css`.
- Edit components in `assets/css/components.css`.
- Add images to `assets/images/`.
- Replace placeholder page text in `pages/` and its matching translation keys.

## Important

The project uses relative asset paths so it works when published from either a user site or a repository site on GitHub Pages. The language preference is stored in the visitor's browser.
