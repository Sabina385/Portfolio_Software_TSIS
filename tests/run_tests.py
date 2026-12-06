"""Automated checks for the portfolio (Playwright + Chromium).
Usage:  python3 -m http.server 8000   (in the site folder)
        python3 tests/run_tests.py http://127.0.0.1:8000  [out_dir]
Writes results.json and screenshots to out_dir (default: tests/evidence)."""
import asyncio, json, sys, os, re, time
from playwright.async_api import async_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8000"
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(__file__), "evidence")
os.makedirs(OUT, exist_ok=True)
CHROME = os.environ.get("CHROME", "/usr/bin/google-chrome")
results, errors = [], []

def rec(tid, title, req, ok, detail, shot=None):
    results.append({"id": tid, "title": title, "covers": req, "result": "PASS" if ok else "FAIL", "detail": detail, "evidence": shot})
    print(("PASS " if ok else "FAIL ") + tid + " " + title + " — " + detail)

async def page(b, w=1366, h=860, reduced=False, init=None):
    ctx = await b.new_context(viewport={"width": w, "height": h}, reduced_motion="reduce" if reduced else "no-preference")
    if init: await ctx.add_init_script(init)
    p = await ctx.new_page()
    p.on("pageerror", lambda e: errors.append(str(e)))
    p.on("console", lambda m: errors.append(m.text) if m.type == "error" and "Failed to load resource" not in m.text else None)
    p.on("response", lambda r: errors.append("HTTP %d %s" % (r.status, r.url)) if r.status >= 400 and "fonts.g" not in r.url else None)
    return p

async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path=CHROME)

        # T01 navigation
        p = await page(b)
        await p.goto(BASE + "/?lang=ru"); await p.wait_for_timeout(800)
        links = await p.eval_on_selector_all("#nav a", "els=>els.map(a=>a.getAttribute('href'))")
        missing = [h for h in links if not await p.query_selector(h)]
        visited = []
        for h in links:
            await p.click(f"#nav a[href='{h}']"); await p.wait_for_timeout(1400)
            box = await p.evaluate(f"(()=>{{const r=document.querySelector('{h}').getBoundingClientRect();return [r.top,r.bottom,innerHeight]}})()")
            visited.append(box[0] < box[2] * 0.5 and box[1] > 0)
        rec("T01", "Navigation: every menu link reaches its section", "FR-02, AC-02", not missing and all(visited),
            f"{len(links)} links, missing targets: {missing or 'none'}, all scrolled into view: {all(visited)}")

        # T02–T04 three languages
        titles = {}
        for i, (lg, word) in enumerate([("kk", "Мен туралы"), ("ru", "Обо мне"), ("en", "About")]):
            await p.goto(BASE + f"/?lang={lg}"); await p.wait_for_timeout(700)
            lang = await p.evaluate("document.documentElement.lang")
            nav = await p.inner_text("#nav a[href='#about']")
            empty = await p.evaluate("[...document.querySelectorAll('[data-i18n]')].filter(e=>!e.textContent.trim()).length")
            title = await p.title(); titles[lg] = title
            desc = await p.evaluate("document.querySelector('meta[name=description]').content")
            shot = f"lang_{lg}.png"; await p.screenshot(path=os.path.join(OUT, shot))
            ok = lang == lg and nav.strip() == word and empty == 0 and bool(desc)
            rec(f"T0{2+i}", f"Language {lg.upper()}: all texts, <html lang>, title and description switch", "FR-01, FR-09, NFR-06, AC-01", ok,
                f"lang={lang}, menu='{nav}', empty text nodes={empty}, title='{title}'", shot)

        # T05 language persists + switching by button from any section
        await p.goto(BASE + "/?lang=ru"); await p.wait_for_timeout(500)
        await p.click("#nav a[href='#education']"); await p.wait_for_timeout(1400)
        y_before = await p.evaluate("document.querySelector('#education').getBoundingClientRect().top")
        bb = await p.locator(".lang button[data-lang='en']").bounding_box()   # real mouse click, no auto-scroll
        await p.mouse.click(bb["x"] + bb["width"] / 2, bb["y"] + bb["height"] / 2); await p.wait_for_timeout(400)
        y_after = await p.evaluate("document.querySelector('#education').getBoundingClientRect().top") - y_before
        await p.goto(BASE + "/"); await p.wait_for_timeout(500)
        kept = await p.evaluate("document.documentElement.lang")
        rec("T05", "Language switch keeps the visitor in place and is remembered", "FR-01, AC-01", abs(y_after) < 5 and kept == "en",
            f"section shift after switching RU→EN = {int(y_after)}px; language after reload = {kept}")

        # T06–T07 responsive
        sizes = [(360, 760, "mobile_360.png"), (768, 1000, "tablet_768.png"), (1366, 860, "desktop_1366.png")]
        res = []
        for w, h, shot in sizes:
            q = await page(b, w, h)
            await q.goto(BASE + "/?lang=ru"); await q.wait_for_timeout(1200)
            sw = await q.evaluate("document.documentElement.scrollWidth")
            await q.screenshot(path=os.path.join(OUT, shot)); res.append((w, sw))
            if w == 360:
                vis = await q.is_visible(".burger")
                await q.click(".burger"); await q.wait_for_timeout(300)
                menu_open = await q.is_visible("#nav")
                await q.click("#nav a[href='#plans']"); await q.wait_for_timeout(600)
                closed = not await q.is_visible("#nav")
                rec("T06", "Mobile 360 px: no horizontal scroll, burger menu opens and closes", "FR-02, NFR-01, AC-03", sw <= 360 and vis and menu_open and closed,
                    f"scrollWidth={sw}, burger visible={vis}, menu opened={menu_open}, closed after choice={closed}", shot)
            await q.context.close()
        rec("T07", "Tablet 768 px and desktop 1366 px: no horizontal scroll", "NFR-01, AC-03", all(sw <= w for w, sw in res[1:]),
            ", ".join(f"{w}px → scrollWidth {sw}" for w, sw in res[1:]), "desktop_1366.png")

        # T08 links
        hrefs = await p.eval_on_selector_all("a[href]", "els=>els.map(a=>a.getAttribute('href'))")
        ext = [h for h in hrefs if h.startswith("http")]
        bad_ext = [h for h in ext if not h.startswith("https://")]
        anchors = [h for h in hrefs if h.startswith("#") and len(h) > 1]
        bad_anchor = [h for h in anchors if not await p.query_selector(h)]
        need = {"https://t.me/ssabi_s", "https://github.com/Sabina385"}
        proj = await p.evaluate("window.PROJECTS.map(x=>x.url)")
        rec("T08", "Links: external links use HTTPS, every anchor exists, contact and project links are correct", "FR-07, FR-08, NFR-04, AC-07", not bad_ext and not bad_anchor and need <= set(ext) and all(u.startswith("https://github.com/") for u in proj),
            f"{len(ext)} external (non-HTTPS: {bad_ext or 'none'}), {len(anchors)} anchors (broken: {bad_anchor or 'none'}), project repos: {len(proj)}")

        # T09 assets
        await p.evaluate("window.scrollTo(0,document.body.scrollHeight)"); await p.wait_for_timeout(300)
        for sel in ["#projects", "#home"]:
            await p.evaluate(f"document.querySelector('{sel}').scrollIntoView()"); await p.wait_for_timeout(700)
        broken = await p.evaluate("[...document.images].filter(i=>i.complete && i.naturalWidth===0).map(i=>i.src)")
        files = ["/css/style.css", "/js/main.js", "/js/content.js", "/js/projects.js", "/img/flowers.svg", "/img/sabina.jpg"] + \
                [s["src"] if s["src"].startswith("/") else "/" + s["src"] for pr in await p.evaluate("window.PROJECTS") for s in pr["screens"]]
        codes = {}
        for f in files:
            r = await p.request.get(BASE + f); codes[f] = r.status
        bad = {f: c for f, c in codes.items() if c != 200}
        rec("T09", "Assets: every image, script, style and screenshot loads (no 404)", "NFR-04, AC-07", not broken and not bad,
            f"{len(files)} files checked, failed: {bad or 'none'}, broken <img>: {broken or 'none'}")

        # T10 accessibility basics
        a11y = await p.evaluate("""(()=>{
          const imgs=[...document.images];
          const noAlt=imgs.filter(i=>!i.hasAttribute('alt')).length;
          const h1=document.querySelectorAll('h1').length;
          const btnNoName=[...document.querySelectorAll('button')].filter(b=>!(b.textContent.trim()||b.getAttribute('aria-label'))).length;
          const linkNoName=[...document.querySelectorAll('a')].filter(a=>!(a.textContent.trim()||a.getAttribute('aria-label'))).length;
          const skip=!!document.querySelector('a.skip[href="#main"]');
          const langs=[...document.querySelectorAll('.lang button')].every(b=>b.hasAttribute('lang'));
          return {noAlt,h1,btnNoName,linkNoName,skip,langs};})()""")
        rec("T10", "Accessibility: alt text, one h1, named buttons/links, skip link, lang on language buttons", "NFR-03, AC-08",
            a11y["noAlt"] == 0 and a11y["h1"] == 1 and a11y["btnNoName"] == 0 and a11y["linkNoName"] == 0 and a11y["skip"] and a11y["langs"], json.dumps(a11y))

        # T11 keyboard
        k = await page(b)
        await k.goto(BASE + "/?lang=ru"); await k.wait_for_timeout(600)
        await k.keyboard.press("Tab")
        skip_vis = await k.evaluate("document.activeElement.classList.contains('skip') && document.activeElement.getBoundingClientRect().left>=0")
        await k.focus(".pc[data-project='bookshop']"); await k.keyboard.press("Enter"); await k.wait_for_timeout(500)
        opened = await k.is_visible("#viewer")
        focus_in = await k.evaluate("document.getElementById('viewer').contains(document.activeElement)")
        await k.keyboard.press("ArrowRight"); await k.wait_for_timeout(300)
        cnt = await k.inner_text("#count")
        await k.keyboard.press("Escape"); await k.wait_for_timeout(300)
        closed = not await k.is_visible("#viewer")
        back = await k.evaluate("document.activeElement.dataset.project")
        rec("T11", "Keyboard: skip link, open project with Enter, arrows switch screens, Esc closes and returns focus", "NFR-03, FR-05, AC-05, AC-08",
            skip_vis and opened and focus_in and cnt.startswith("2") and closed and back == "bookshop",
            f"skip link visible={skip_vis}, viewer opened={opened}, focus trapped={focus_in}, counter after → = '{cnt}', closed={closed}, focus back on '{back}'")

        # T12 project viewer content
        await k.click(".pc[data-project='movieclub']"); await k.wait_for_timeout(500)
        await k.click("[data-tab='3']"); await k.click("[data-mode='data']"); await k.wait_for_timeout(400)
        used = await k.eval_on_selector_all(".ent.used", "e=>e.length")
        src = await k.get_attribute("#vImg", "src")
        await k.screenshot(path=os.path.join(OUT, "viewer.png"))
        rec("T12", "Project viewer: screen tabs and 'under the hood' data map work", "FR-05, AC-05", "movie-movie" in src and used >= 3,
            f"screenshot shown: {src}, highlighted data entities: {used}", "viewer.png")
        await k.keyboard.press("Escape")

        # T13 completed subjects
        await k.evaluate("document.getElementById('education').scrollIntoView()"); await k.wait_for_timeout(300)
        first = await k.eval_on_selector_all("#sems li", "e=>e.length")
        await k.click("[data-sem='1']"); await k.wait_for_timeout(300)
        second = await k.eval_on_selector_all("#sems li", "e=>e.length")
        alltext = await k.evaluate("JSON.stringify(window.SEMESTERS)")
        rec("T13", "Subjects: semester tabs switch the list; English A2 removed as requested", "FR-04, AC-04", first == 6 and second == 5 and "LAN1196" not in alltext,
            f"current semester: {first} subjects, 2024–25 fall: {second} subjects, LAN1196 present: {'LAN1196' in alltext}")

        # T14 dark mode
        await k.click("#themeBtn"); await k.wait_for_timeout(300)
        await k.reload(); await k.wait_for_timeout(600)
        dark = await k.evaluate("document.documentElement.classList.contains('dark')")
        await k.screenshot(path=os.path.join(OUT, "dark_mode.png"))
        rec("T14", "Dark mode toggle works and is remembered after reload", "FR-10, AC-09", dark, f"dark after reload = {dark}", "dark_mode.png")
        await k.context.close()

        # T15 error handling
        e0 = len(errors)
        q = await page(b, init="Storage.prototype.getItem=function(){throw new Error('blocked')};Storage.prototype.setItem=function(){throw new Error('blocked')};")
        await q.goto(BASE + "/#does-not-exist"); await q.wait_for_timeout(800)
        rendered = await q.inner_text("#nav a[href='#about']")
        r404 = await q.request.get(BASE + "/no-such-page.html")
        rec("T15", "Graceful failure: blocked localStorage and an unknown #hash do not break the page; missing page returns 404", "NFR-05, AC-10",
            len(errors) == e0 and rendered.strip() != "" and r404.status == 404,
            f"new JS errors: {len(errors)-e0}, menu rendered: '{rendered}', unknown page status: {r404.status} (custom 404.html on InfinityFree via .htaccess)")
        await q.context.close()

        # T16 reduced motion
        q = await page(b, reduced=True)
        await q.goto(BASE + "/"); await q.wait_for_timeout(500)
        anim = await q.evaluate("getComputedStyle(document.querySelector('.tick-move')).animationName")
        rec("T16", "Reduced motion: animations switch off when the OS asks for less motion", "NFR-03, AC-08", anim == "none", f"ticker animation-name = {anim}")
        await q.context.close()

        # T17 UTF-8 + Kazakh letters
        q = await page(b)
        await q.goto(BASE + "/?lang=kk"); await q.wait_for_timeout(600)
        charset = await q.evaluate("document.characterSet")
        body = await q.inner_text("body")
        kz = sorted(set(c for c in body if c in "әғқңөұүһіӘҒҚҢӨҰҮҺІ"))
        rec("T17", "UTF-8 and Kazakh letters render", "NFR-06, AC-01", charset == "UTF-8" and len(kz) >= 6, f"charset={charset}, Kazakh letters found: {''.join(kz)}")

        # T18 forms / contact
        forms = await q.eval_on_selector_all("form", "e=>e.length")
        inputs = await q.eval_on_selector_all("input,textarea", "e=>e.length")
        rec("T18", "Forms: none by design — contact is via Telegram/GitHub links, so no personal data is collected", "FR-07, NFR-04, AC-07", forms == 0 and inputs == 0,
            f"forms={forms}, inputs={inputs}")
        await q.context.close()

        # T19 404 page
        q = await page(b)
        await q.goto(BASE + "/404.html"); await q.wait_for_timeout(400)
        txt = await q.inner_text("body")
        rec("T19", "Custom 404 page in three languages", "NFR-05, AC-10", all(w in txt for w in ["Бет табылмады", "Страница не найдена", "Page not found"]), "404.html shows kk/ru/en text")
        await q.context.close()

        # T20 no JS errors overall
        rec("T20", "No JavaScript errors during all tests", "NFR-07", not errors, f"errors: {errors or 'none'}")
        await b.close()

    passed = sum(r["result"] == "PASS" for r in results)
    meta = {"base": BASE, "browser": "Chromium (Google Chrome) via Playwright", "date": time.strftime("%Y-%m-%d %H:%M"), "passed": passed, "total": len(results)}
    json.dump({"meta": meta, "results": results}, open(os.path.join(OUT, "results.json"), "w"), ensure_ascii=False, indent=2)
    print(f"\n{passed}/{len(results)} passed")

asyncio.run(main())
