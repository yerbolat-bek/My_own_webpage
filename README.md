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

## Features

- Per-page "level color" accents and a soft vignette/pixel-pattern background for depth.
- Original pixel-art mascot (a survivor with a lantern) in the sidebar on every page; pressing it shows a short friendly speech bubble.
- Interactive 3D cube on the home page (CSS 3D transforms, no libraries): drag with mouse/touch or use arrow keys; each of the four active faces shows one interest as an inline SVG icon, and activating a face shows the interest line plus a link to the Interests page. Falls back to a plain list when 3D transforms are unsupported. Auto-rotation is disabled when `prefers-reduced-motion` is set.
- Courses page labels the two lists "Completed quests" / "Active quests" (translations only; course names unchanged).
- Genre icons next to the genre words on the Interests page.
- Three easter eggs: Konami code (up up down down left right left right B A) opens a secret-room dialog; clicking the mascot's lantern 5 times lights the page warmly for 5 seconds; typing the word "still" shows a toast. A "secrets found n/3" counter in the footer is stored in `localStorage` under the key `secrets` (a plain number list, no personal data). The dialog has focus trapping, Esc to close and a visible close button.
- All new texts are translated in kk/ru/en; every interaction works with keyboard and touch; all animations respect `prefers-reduced-motion`.

## Assets

All drawings on this site are original graphics, not taken from any existing game, film or series.

| Asset | Source | Owner |
| --- | --- | --- |
| Pixel-art mascot: survivor with a lantern (inline SVG) | Original drawing created with AI in Bolt | Yerbolat Bekbayev |
| Cube face icons: gamepad, film camera, star, extended grid (inline SVG) | Original drawing created with AI in Bolt | Yerbolat Bekbayev |
| Genre icons: crosshair, horizon silhouette, planet with ring, play triangle (inline SVG) | Original drawing created with AI in Bolt | Yerbolat Bekbayev |

## How to test the game features

1. **Cube**: open `index.html`, drag the cube with mouse or touch, or focus it and use the arrow keys; press a face (or Enter/Space) to see the interest line and link below.
2. **Mascot**: press the sprite in the sidebar (click or Enter/Space) to see a speech bubble; click the lantern 5 times to light the page warmly for 5 seconds.
3. **Konami code**: press up up down down left right left right B A anywhere — the secret room dialog opens (Esc or the close button closes it).
4. **"still" toast**: type `still` on any page (outside inputs) — a toast appears.
5. **Secrets counter**: the footer shows "secrets found n/3" and the value persists in `localStorage` under the key `secrets`.

## Structure

```
index.html, about.html, courses.html, projects.html, interests.html, contact.html
css/style.css      — all styles (system fonts only)
js/i18n.js         — language loading and switching
js/nav.js          — burger menu
js/cube.js         — home-page 3D cube
js/mascot.js       — sidebar mascot sprite
js/easter.js       — easter eggs and secrets counter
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
