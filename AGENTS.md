# AGENTS.md — instructions for AI coding assistants

## Scope
Static personal portfolio of Sabina Selikhanova (KBTU, Information Systems, 3rd year).
One page with sections: cover (`#home`), about (`#about`), hobbies (`#hobbies-sec`), projects (`#projects` + viewer dialog),
education and subjects (`#education`), activities (`#activities`), plans (`#plans`), contact + privacy (`#contact`).
Three languages: Kazakh (`kk`), Russian (`ru`, default), English (`en`). Light and dark theme.
Out of scope: backend, database, login, contact form, analytics, cookies, paid hosting or domains.

## Repository map
- `index.html` — structure only; visible text via `data-i18n`, `data-i18n-aria`, `data-i18n-alt`
- `js/content.js` — interface text (`CONTENT.kk|ru|en`), `SEMESTERS`, `HOBBIES`, `ACTIVITIES`, `PLAN_STEPS`
- `js/projects.js` — `PROJECTS` (screens, notes, data entities) in three languages
- `js/main.js` — rendering and interaction; `esc()` escapes all data before `innerHTML`
- `css/style.css` — CSS variables; dark theme = `html.dark`; motion off under `prefers-reduced-motion`
- `.htaccess`, `404.html` — hosting behaviour on InfinityFree (Apache)
- `tests/run_tests.py` — automated acceptance checks; `docs/` — diagrams, wireframes, review notes

## Commands
- Preview: `python3 -m http.server 8000` → http://127.0.0.1:8000
- Tests: `python3 tests/run_tests.py http://127.0.0.1:8000` (needs Playwright + Chromium)
- No build, no npm packages are shipped.

## Conventions
- Never hard-code visible text in `index.html` or `main.js`; add a key to `content.js` in **all three** languages.
- Kazakh uses Cyrillic letters ә ғ қ ң ө ұ ү һ і — files stay UTF-8.
- Anything rendered from data goes through `esc()`; no inline `<script>`; external links use `https://` and `rel="noopener"`.
- Semantic HTML: one `<h1>`, `<h2>` per section, alt text on images, buttons for actions, links for navigation.
- Tap targets ≥ 40 px, visible focus, all motion disabled under `prefers-reduced-motion`.
- Do not invent facts (achievements, grades, certificates, dates). Ask the owner.
- Never add phone number, home address, e-mail, grades, IDs or documents. Contacts: Telegram `@ssabi_s`, GitHub `Sabina385`.
- Photos of other people need their permission; blur names/e-mails in screenshots.

## Acceptance criteria (summary — full list in the report)
- AC-01 language switch from every section changes all text, `<html lang>`, title, description; choice remembered
- AC-02 every menu link reaches its section; AC-03 no horizontal scroll at 360 / 768 / 1366 px
- AC-04 education shows KBTU, major, school and subjects by semester
- AC-05 project viewer opens with mouse and keyboard, Esc closes, focus returns
- AC-07 contact links work and no form collects personal data; AC-08 basic accessibility checks pass
- AC-09 dark mode toggles and is remembered; AC-10 failures (blocked storage, unknown hash, missing page) are handled
- All 20 checks in `tests/run_tests.py` pass before a release.
