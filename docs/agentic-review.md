# Agentic code review — 6 Dec 2026

**Agent:** Claude (Anthropic), model Claude Opus 5.5, in the claude.ai agent workspace.
**Prompt given to the agent (context engineering):** the assignment PDF, the repository map from AGENTS.md,
the requirement list (FR/NFR/AC) and the files `index.html`, `css/style.css`, `js/main.js`, `js/content.js`,
`js/projects.js`, `.htaccess`, with the instruction:
*"Review the code against the requirements, security, accessibility and maintainability. For each finding give file,
evidence, risk and a concrete fix. Then verify each finding by running it."*

Every finding below was verified by running a script or a test (evidence column).

| ID | Finding (agent) | Evidence used to verify | Decision | What was done |
|---|---|---|---|---|
| R-1 | 78 text keys in `content.js` and two data sets (`STICKERS`, `SKILLS`) are never used — leftovers from earlier design iterations; violates "remove unused code". | Script that collects every `data-i18n*` key and every `t[...]` use, compared with `CONTENT.ru` keys → 78 unused; after cleanup "missing: [] / still unused: []". | **Accepted** | Keys and data removed; 67 keys remain, identical in kk/ru/en. |
| R-2 | `index.html` is 216 KB because the flower-strip SVG is pasted 14 times; slow first load on mobile. | `wc -c index.html` = 216 501 bytes. | **Accepted** | One shared `img/flowers.svg`, strips use it as an animated background → `index.html` = 14 KB. |
| R-3 | `.htaccess` has no security headers. | Read the file. | **Accepted** | Added CSP, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy` inside `<IfModule mod_headers.c>`, plus a 404 page and blocking of `.md/.json/...`. |
| R-4 | After switching language the visitor jumps to another part of the page, because texts change length (requirement: switch "without becoming lost"). | Test T05 first failed: section moved by 658 px. | **Accepted** | `main.js` remembers the section in view and restores its offset after rendering → shift 0 px (T05 passes). |
| R-5 | The plans carousel moves automatically and there is no way to pause it (WCAG 2.2.2). Agent suggested **removing all animations and the autoplay**. | Read the code; checked that `prefers-reduced-motion` already disables motion. | **Corrected** | Animations are an explicit, encouraged part of the brief, so they were kept. Instead: autoplay stops on hover, focus, touch or any click; it only runs while the carousel is on screen; strips and ticker pause on hover; everything is off under reduced motion (T16). |
| R-6 | The project dialog link had `href="#"` as a placeholder. | T08 crashed on the selector `#`. | **Accepted** | Default link points to the GitHub profile; the dialog sets the real repo link. |
| R-7 | Agent suggested adding a contact form (name, e-mail, message) with PHP `mail()`. | — | **Rejected** | A form would collect personal data of visitors, needs spam protection and server mail, which free hosting limits. The brief asks for "a clear contact method that does not expose unnecessary personal data": Telegram and GitHub links meet it with no data collection (T18). |
| R-8 | Agent suggested a strict CSP without `'unsafe-inline'` for styles. | Tested a copy with `style-src 'self'`: Chrome reported 21 CSP violations and the `--i` variable on the letters of the cover word was empty, so the staggered animation broke. | **Rejected** (kept `'unsafe-inline'` for **styles only**) | Scripts stay strictly `'self'` (no inline scripts at all); inline *style* is low risk here because all data passes through `esc()`. |

Unused CSS was also removed with PurgeCSS (34.9 KB → 33.0 KB) and the page was re-checked visually in light/dark and on mobile.
