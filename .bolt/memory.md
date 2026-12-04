# Project memory

## Product intent & audience

- Static multilingual personal website for Yerbolat Bekbayev (KBTU IS student, aspiring game developer).
- Deployed to free static hosting (InfinityFree, htdocs folder); must run as plain files with no build step or server runtime.
- Audience: visitors who want a quick overview of owner's education, courses, in-development Unity project, interests, and GitHub contact.
- Has grown beyond plain brochure: now includes a "game layer" (3D interest cube, sidebar mascot, easter eggs) while staying lightweight.

## Brand personality & voice

- Calm "cinema + games" tone: warm, understated, not flashy or neon.
- Factual and neutral; never invents details, awards, dates, plots, or statistics.
- Multilingual voice (Kazakh, Russian, English) with natural Kazakh wording; owner reviews KK translations.
- Playful micro-copy allowed for mascot/easter eggs, but generic — nothing copied from existing games/films.

## Visual design & UX direction

- Warm near-black background (#1b1714), lighter card tone #221d18, cream text (#ece3d4), base amber accent #d4a24c; no gradients, no glow, no neon.
- Per-page accent colors (all AA on both backgrounds): home amber #d4a24c, about sage #a9bd85, courses teal #7fb0a8, projects dusty blue #93a7c9, interests brick #c47350, contact rose #cf9aa6.
- Serif headings (Georgia stack), system sans-serif body, monospace small labels; must support Cyrillic and Kazakh letters.
- Layout: narrow sticky left sidebar (name, one-line role, "now" line, page links) with main prose on the right; stacks on mobile; burger below 1100px.
- Sidebar now includes a pixel-art mascot (inline SVG rects: cloaked survivor with lantern) as a real button showing a speech bubble with one of three lines.
- Home page has a CSS 3D interest cube: drag/touch/arrow-key rotation; four faces (games, films, olympiads, Unity) with icons; activation shows interest line + link; degrades to plain list without 3D transforms; auto-rotate disabled under reduced-motion.
- Depth via fixed vignette + faint 4px pixel-row pattern only.
- Courses lists renamed "Completed quests"/"Active quests" (course names untouched).
- Language switcher: plain text links KK · RU · EN, top right, consistent everywhere.
- Respect `prefers-reduced-motion`; responsive 320px–1920px, no horizontal scroll.
- Accessibility: semantic landmarks, one `h1` per page (not in sidebar/header), skip-to-content, visible focus, AA contrast, translated aria-labels (mascot, lantern, switcher, burger, nav); secret-room dialog is aria-modal with focus trap, Esc + visible close.
- Graphics: plain CSS + inline SVG (lines, dots, rects, generic icons); no photos, posters, characters, logos or icon tiles.

## Decisions, constraints & rationale

- Plain HTML/CSS/JS only; React/Next/runtime frameworks forbidden. Tailwind/Bootstrap allowed but not used.
- JS files: `i18n.js`, `nav.js`, `cube.js`, `mascot.js`, `easter.js`; styles in `css/style.css`; i18n data in `lang/{kk,ru,en}.json`.
- i18n: JSON with identical keys, `data-i18n` and `data-i18n-aria-label`, localStorage `lang`, `?lang=` support, updates `<html lang>`/`<title>`/meta description; failure keeps current language with small notice. Russian fallback baked into HTML.
- Easter eggs: Konami code → secret-room dialog; five lantern clicks → 5s page warm-up; typing "still" → toast. Footer shows "secrets found n/3" from localStorage key `secrets` (plain number list).
- Privacy is strict: no photo, address, phone, email, grades, GPA, documents, certificates, fake data, or copyrighted imagery; contact via GitHub only (github.com/yerbolat-bek, the only external link). Contact page states the only stored data is language choice + secrets counter.
- Page weight under 1.5 MB (current folder 120 KB); no unused deps, no secrets/tracking; footer states "No cookies, no analytics, no tracking."
- Six pages: `index`, `about`, `courses`, `projects`, `interests`, `contact`. Repo includes `README.md` (with "Assets" section attributing original AI-made art to Yerbolat Bekbayev), `AGENTS.md`, `LICENSE` (MIT, © 2026), `docs/`.
- Verified: 117 matching i18n keys across all three JSONs; all data-i18n/aria keys resolve non-empty on all six pages; exactly one h1 per page; all five JS files pass syntax check; no external host except github.com/yerbolat-bek.
- Lighthouse ≥95 is design-level only (system fonts, no external requests); could not run in-browser.

## Open questions & assumptions

- Kazakh translations (including all new game-layer keys) are AI-drafted and await owner review.
- "Still Nights" details intentionally omitted (in development); nothing added unless owner provides.
- Cube rotation, mascot placement and dialog styling not visually confirmed in a browser — needs owner check.
- No analytics or contact form; feedback path limited to GitHub.