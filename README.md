# Sabina Selikhanova — personal portfolio (TSIS #01, Software Engineering, KBTU)

A static, three-language (Kazakh / Russian / English) personal website built through a documented vibe-coding workflow and hosted on InfinityFree.

- **Live site:** see `04_Demo.txt` in the submission (InfinityFree HTTPS subdomain)
- **Vibe-coding tool:** Claude (Anthropic), model Claude Opus 5.5, claude.ai app with an agent workspace
- **Release tag:** `v1.0`

## What is inside

```
index.html            one page, semantic sections; visible text comes from data-i18n keys
404.html              friendly "page not found" in kk / ru / en
.htaccess             HTTPS redirect, UTF-8, security headers, 404 page, blocks docs files
css/style.css         all styles: CSS variables (light + dark theme), breakpoints 1000 / 760 / 440 px,
                      prefers-reduced-motion
js/content.js         ALL interface text in kk / ru / en + semesters, hobbies, activities, plans
js/projects.js        projects: screens, notes "on screen" / "under the hood", data map (kk / ru / en)
js/main.js            rendering, language switch, theme, project viewer, carousel, tabs, reveal effects
img/                  photo (owner's own), project screenshots, flowers.svg (generated)
docs/diagrams/*.mmd   Mermaid sources: sitemap, use-case view, sequence (language switch), components
docs/diagrams/*.svg   rendered diagrams
docs/wireframes/      low-fidelity wireframes (desktop + mobile), HTML source
docs/agentic-review.md  AI code review: findings, accepted / corrected / rejected suggestions
tests/run_tests.py    20 automated checks (Playwright + Chromium)
AGENTS.md             instructions for AI coding assistants
LICENSE               MIT for code; personal content and photo are not licensed for reuse
```

No build step, no package manager, no framework, no backend, no database, no login.

## Run locally

```bash
python3 -m http.server 8000
# open http://127.0.0.1:8000
```
(or VS Code "Live Server").

## Run the tests

```bash
pip install playwright && python3 -m playwright install chromium
python3 -m http.server 8000 &          # in the project folder
python3 tests/run_tests.py http://127.0.0.1:8000
# against the deployed site:
python3 tests/run_tests.py https://YOUR-SUBDOMAIN.infinityfreeapp.com tests/evidence-live
```
Set `CHROME=/path/to/chrome` if Chrome is not at `/usr/bin/google-chrome`. Results go to `tests/evidence/results.json` with screenshots.

## Deploy (InfinityFree)

1. Create a free InfinityFree account and a free subdomain (no purchases).
2. Control panel → *Online File Manager* (or FTP) → open `htdocs/`.
3. Upload: `index.html`, `404.html`, `.htaccess`, `css/`, `js/`, `img/`.
   Do **not** upload `docs/`, `tests/`, `.git/`.
4. Control panel → *Free SSL certificate* → install for the subdomain, then open the `https://` address.
5. Check all three languages, the menu, project windows and the phone layout on the live site.

## How languages work

- Every visible text element has `data-i18n="key"`; `main.js` fills it from `window.CONTENT[lang]`.
- Order of choice: `?lang=kk|ru|en` in the URL → saved choice (`localStorage`) → Russian.
- On switch: `<html lang>`, `<title>`, `<meta name="description">`, aria-labels and alt texts change, lists are rebuilt,
  the visitor stays at the same section, and `?lang=` is written to the address so a shared link opens in that language.

## Editing content

Change text only in `js/content.js` (and project texts in `js/projects.js`). Each key must exist in all three languages.

## Licenses and third-party items

| Item | Source | License / owner |
|---|---|---|
| Code (HTML, CSS, JS) | written with AI assistance, reviewed by the owner | MIT (see LICENSE) |
| Photo `img/sabina.jpg` | owner's own photo | © Sabina Selikhanova, not for reuse |
| Project screenshots | owner's own projects (Book Shop: team project, teammate name and owner e-mail blurred) | © authors of the projects |
| Movie posters visible inside Movie Club screenshots | film studios | shown only as part of the app UI |
| Icons, illustrations, `flowers.svg` | drawn in SVG for this site | MIT with the code |
| Fonts Nunito, Great Vibes | Google Fonts | SIL Open Font License 1.1 |
| Diagram renderer | Mermaid (used only to render docs, not shipped) | MIT |
| Test tool | Playwright (dev only, not shipped) | Apache-2.0 |
