# Project memory

## Product intent & audience

- Static multilingual personal website for Yerbolat Bekbayev (KBTU IS student, aspiring game developer).
- Deployed to free static hosting (InfinityFree, htdocs folder); must run as plain files with no build step or server runtime.
- Audience: visitors who want a quick overview of owner's education, courses, in-development Unity project, interests, and GitHub contact.

## Brand personality & voice

- Calm "cinema + games" tone: warm, understated, not flashy or neon.
- Factual and neutral; never invents details, awards, dates, plots, or statistics.
- Multilingual voice (Kazakh, Russian, English) with natural Kazakh wording; owner reviews KK translations.

## Visual design & UX direction

- Warm near-black background (#1b1714), cream text (#ece3d3), one muted amber accent (#d4a24c), dull brick red only for tiny details; no gradients, no glow, no neon.
- Serif headings (Georgia stack), system sans-serif body, monospace small labels; must support Cyrillic and Kazakh letters.
- Layout: narrow sticky left sidebar (name, one-line role, "now" line, page links) with main prose on the right; stacks on mobile; nav collapses into burger below 1100px.
- Mostly prose and plain lists; project card styled as a cinema ticket stub (dashed divider, slight rotation).
- Language switcher: plain text links KK · RU · EN, top right of header, same position on every page and screen size.
- Respect `prefers-reduced-motion` (disable animations).
- Responsive 320px–1920px, no horizontal scroll, burger menu on mobile.
- Accessibility: semantic landmarks, exactly one `h1` per page equal to the page title (sidebar/header name is not an h1), skip-to-content link, visible keyboard focus, WCAG AA contrast, translated aria-labels for switcher, burger and site navigation.
- Graphics: plain CSS only (lines, dots, dashes); no photos, posters, characters, logos or icon tiles.

## Decisions, constraints & rationale

- Plain HTML/CSS/JS only; React/Next/runtime frameworks forbidden. Tailwind/Bootstrap allowed only if static, but not used.
- System font stacks only; no external requests at all except the GitHub profile link (github.com/yerbolat-bek).
- Content/presentation separation: `css/style.css`, `js/i18n.js`, `js/nav.js`, `lang/{kk,ru,en}.json`.
- i18n: JSON files with identical keys, `data-i18n` attributes, `data-i18n-aria-label` for aria-labels, localStorage `lang`, URL `?lang=` support, updates `<html lang>`, `<title>`, meta description; failure keeps current language and shows a small notice.
- Russian fallback text baked into HTML so pages are readable without JS.
- Privacy is strict: no photo, address, phone, email, grades, GPA, credits, documents, certificates, student ID, fake data, or copyrighted imagery; contact via GitHub only.
- Page weight under 1.5 MB; no unused deps, no secrets/API keys/tracking; footer states "No cookies, no analytics, no tracking."
- Repo includes `README.md`, `AGENTS.md`, `LICENSE` (MIT, © 2026 Yerbolat Bekbayev) and `docs/` placeholder for diagram sources.
- Six pages: `index`, `about`, `courses`, `projects`, `interests`, `contact`.
- Verified: 92 matching i18n keys across all three JSON files; each page has exactly one main heading equal to the page title.

## Open questions & assumptions

- Kazakh translations are owner-reviewed; current KK text assumed pending review.
- "Still Nights" details intentionally omitted (in development); no plot/features/screenshots/dates to be added unless owner provides.
- No analytics or contact form (GitHub-only contact); feedback path limited to GitHub.
