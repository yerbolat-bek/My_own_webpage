# AGENTS.md

## Project scope

Static multilingual personal website for Yerbolat Bekbayev (kk / ru / en). Plain HTML, CSS and vanilla JavaScript only. No frameworks, no backend, no database, no build server. The output is uploaded as-is to free static hosting (InfinityFree `htdocs`).

## Commands

There is no build step. To preview locally:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. (Opening `index.html` directly works too, but some browsers restrict `fetch` of local JSON files.)

## Conventions

- All text lives in `lang/kk.json`, `lang/ru.json`, `lang/en.json` with identical keys. HTML elements carry `data-i18n="dotted.key"` attributes.
- Russian text is duplicated in the HTML as the no-JS fallback; Russian is the default language.
- Language switching: `js/i18n.js` fetches the JSON, replaces text, updates `<html lang>`, `<title>` and the meta description, saves the choice in `localStorage` key `lang`, and honors `?lang=kk|ru|en`.
- Shared header (nav + `KK | RU | EN` switcher + burger menu on mobile) and footer are duplicated in every HTML file; keep them in sync.
- Styles in `css/style.css` only; menu behavior in `js/nav.js`; translations in `js/i18n.js`.
- UTF-8 everywhere; Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) must render correctly.
- Dark warm palette (deep navy + burgundy, amber accents), rounded cards, gentle animations; respect `prefers-reduced-motion`; no neon or flashing effects.
- Semantic HTML: one `h1` per page, meaningful `<title>`, skip-to-content link, visible focus, WCAG AA contrast, responsive 320–1920 px.
- External links use `target="_blank" rel="noopener noreferrer"`.

## Acceptance criteria

- Pages open and are readable without JavaScript (Russian fallback text).
- Switching language on any page keeps the user on the same page and persists after reload.
- Kazakh Cyrillic letters render correctly in all three languages.
- No photos, address, phone, email, grades, GPA, certificates, student ID or other personal data.
- No fake data, fake projects, fake awards, lorem ipsum or placeholder text.
- No movie/game posters, characters or logos; abstract CSS/SVG graphics only.
- No build/runtime dependencies, no trackers, no secrets or API keys.
- Total page weight well under 1.5 MB per page.

## Privacy rules (strict)

Use ONLY the facts provided by the owner: name (Yerbolat Bekbayev / Ерболат Бекбаев), 3rd-year KBTU SITE student majoring in Information Systems, school No. 261 Kyzylorda with a gold medal, city olympiads in informatics and programming (no years/places), interests (video games, films/series; shooter, post-apocalypse, sci-fi, fantasy), Unity game "Still Nights" in development (no invented plot, features, screenshots or dates), career goal: game development, listed completed and in-progress courses, GitHub contact https://github.com/yerbolat_bek. Contact only via GitHub; publish no personal data.
