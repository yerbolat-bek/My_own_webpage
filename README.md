# Personal website of Yerbolat Bekbayev

A static, multilingual personal website (Kazakh, Russian, English). Plain HTML, CSS and vanilla JavaScript — no backend, no database, no build step. Deploy by uploading the files to any static host (e.g. the `htdocs` folder on InfinityFree).

## Scope

- **index.html** — short intro, role, buttons to Projects and Contact, section cards
- **about.html** — education (KBTU / SITE, school No. 261 Kyzylorda, gold medal) and future plans
- **courses.html** — completed and in-progress university courses
- **projects.html** — "Still Nights" (Unity game, in development) and GitHub link
- **interests.html** — genres, city olympiads, learning Unity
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
css/style.css      — all styles
js/i18n.js         — language loading and switching
js/nav.js          — burger menu
lang/kk.json       — Kazakh texts
lang/ru.json       — Russian texts (default, also the HTML fallback)
lang/en.json       — English texts
README.md, AGENTS.md
```

## Languages

- Russian is the default and is embedded in the HTML as fallback, so pages are readable without JavaScript.
- The chosen language is stored in `localStorage` under the key `lang` and can also be set via the URL: `?lang=kk|ru|en`.
- If a translation file fails to load, the current (Russian) text stays visible and a small notice is shown.

## Credits and licenses

- **Nunito** font — Google Fonts, SIL Open Font License 1.1 (loaded from fonts.googleapis.com).
- All icons and graphics are inline SVG/CSS drawn for this site; no third-party images, posters, characters or logos.
- Everything else is original content. No trackers, no secrets, no external scripts.

## Privacy

No photos, address, phone number, email, grades or documents are published. Contact is via GitHub only: https://github.com/yerbolat_bek
