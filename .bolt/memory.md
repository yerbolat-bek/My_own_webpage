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

- Dark warm palette: deep navy + burgundy with amber accents; no neon, no flashing.
- Rounded cards, gentle fade-in and hover animations, subtle "cinema screen" glow on hero.
- Typography: Inter or Nunito via Google Fonts with system fallback; must support Cyrillic and Kazakh letters.
- Respect `prefers-reduced-motion` (disable animations/glows).
- Responsive 320px–1920px, no horizontal scroll, burger menu on mobile.
- Accessibility: semantic landmarks, one `h1` per page, skip-to-content link, visible keyboard focus, WCAG AA contrast, alt text.
- Graphics: abstract CSS/SVG only; no photos, posters, characters, or logos.
- Shared header/footer across six HTML pages; language switcher (KK | RU | EN) in header, stays on same page.

## Decisions, constraints & rationale

- Plain HTML/CSS/JS only; React/Next/runtime frameworks forbidden. Tailwind/Bootstrap allowed only if static, but not used.
- Content/presentation separation: `css/style.css`, `js/i18n.js`, `js/nav.js`, `lang/{kk,ru,en}.json`.
- i18n: JSON files with identical keys, `data-i18n` attributes, localStorage `lang`, URL `?lang=` support, updates `<html lang>`, `<title>`, meta description; failure keeps current language and shows a small notice.
- Russian fallback text baked into HTML so pages are readable without JS.
- Privacy is strict: no photo, address, phone, email, grades, GPA, credits, documents, certificates, student ID, fake data, or copyrighted imagery; contact via GitHub only.
- Page weight under 1.5 MB; no unused deps, no secrets/API keys/tracking.
- Repo includes `README.md` and `AGENTS.md` with scope, structure, conventions, privacy rules, and third-party credits/licenses.
- Six pages: `index`, `about`, `courses`, `projects`, `interests`, `contact`.
- Verified: 81 matching i18n keys across all three JSON files; each page has exactly one main heading; total folder ~110 KB.

## Open questions & assumptions

- Kazakh translations are owner-reviewed; current KK text assumed pending review.
- InfinityFree specifics (e.g., whether Google Fonts is reliably reachable for KK users) not confirmed; system font fallback assumed sufficient.
- "Still Nights" details intentionally omitted (in development); no plot/features/screenshots/dates to be added unless owner provides.
- No analytics or contact form (GitHub-only contact); feedback path limited to GitHub.