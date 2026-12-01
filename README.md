# Personal website of Yerbolat Bekbayev

A static, multilingual personal website (Kazakh, Russian, English). Plain HTML, CSS and vanilla JavaScript — no backend, no database, no build step, no external requests. Deploy by uploading the files to any static host (e.g. the `htdocs` folder on InfinityFree).

## Scope

- **index.html** — first-person intro and a plain list of links to the other pages
- **about.html** — education timeline (school No. 261 Kyzylorda, KBTU / SITE) and future plans
- **courses.html** — completed and in-progress university courses, one line each
- **projects.html** — "Still Nights" (Unity game, in development) as a ticket-stub card, plus GitHub
- **interests.html** — short paragraphs on games, films, olympiads and Unity
- **contact.html** — GitHub link and privacy statement

## How to run locally

Open `index.html` in a browser, or serve the folder (recommended, so `fetch` of translation files works in all browsers):

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Structure

```
index.html, about.html, courses.html, projects.html, interests.html, contact.html
css/style.css      — all styles (system fonts only)
js/i18n.js         — language loading and switching
js/nav.js          — burger menu
lang/kk.json       — Kazakh texts
lang/ru.json       — Russian texts (default, also the HTML fallback)
lang/en.json       — English texts
docs/              — reserved for diagram sources (placeholder)
LICENSE            — MIT license
README.md, AGENTS.md
```

## Languages

- Russian is the default and is embedded in the HTML as fallback, so pages are readable without JavaScript.
- The chosen language is stored in `localStorage` under the key `lang` and can also be set via the URL: `?lang=kk|ru|en`.
- The language switcher (KK · RU · EN) sits at the top right of the header on every page and screen size; switching keeps the user on the same page.
- If a translation file fails to load, the current (Russian) text stays visible and a small notice is shown.

## Credits and licenses

- Fonts: system font stacks only (serif for headings, system sans-serif for body, monospace for labels) — no external requests.
- All graphics are plain CSS (lines, dots, dashes); no third-party images, posters, characters or logos.
- Everything else is original content. No cookies, no analytics, no tracking, no secrets.
- License: MIT (see `LICENSE`), © 2026 Yerbolat Bekbayev.

## Privacy

No photos, address, phone number, email, grades or documents are published. Contact is via GitHub only: https://github.com/yerbolat-bek
