(function () {
  "use strict";
  var LANGS = ["kk", "ru", "en"];
  var DEFAULT = "ru";
  var C = window.CONTENT;
  var root = document.documentElement;
  var lang = DEFAULT;
  var calm = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  root.classList.add("js");

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function store(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; }
  }
  function each(sel, fn, ctx) { Array.prototype.forEach.call((ctx || document).querySelectorAll(sel), fn); }
  function list(items) { return items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join(""); }

  // Language: ?lang= in URL > saved choice > Russian
  function initialLang() {
    var q = null;
    try { q = new URLSearchParams(location.search).get("lang"); } catch (e) {}
    if (LANGS.indexOf(q) > -1) return q;
    var saved = store("sabina-lang");
    return LANGS.indexOf(saved) > -1 ? saved : DEFAULT;
  }

  var ICONS = {
    heart: '<path d="M24 40s-14-8.5-14-19a8 8 0 0 1 14-5.3A8 8 0 0 1 38 21c0 10.5-14 19-14 19z"/>',
    tennis: '<circle cx="24" cy="24" r="15"/><path d="M11 15c6 4 6 14 0 18M37 15c-6 4-6 14 0 18"/>',
    ball: '<circle cx="24" cy="24" r="15"/><path d="M12 19c6 2 14-1 18-7M14 35c1-8 8-13 18-11M24 9c-3 7-2 18 6 26"/>',
    draw: '<path d="M33 8l7 7-21 21-9 2 2-9z"/><path d="M29 12l7 7"/><path d="M8 42c6-3 12 1 18-2"/>',
    mount: '<path d="M4 38l14-22 8 12 5-7 13 17z"/><path d="M14 22l4 3 4-3"/><circle cx="36" cy="11" r="4"/>',
    music: '<path d="M18 34V11l20-5v23"/><ellipse cx="13" cy="35" rx="5" ry="4"/><ellipse cx="33" cy="30" rx="5" ry="4"/>',
    book: '<path d="M8 10h12a4 4 0 0 1 4 4v24a3 3 0 0 0-3-3H8z"/><path d="M40 10H28a4 4 0 0 0-4 4v24a3 3 0 0 1 3-3h13z"/><circle cx="33" cy="22" r="3"/>',
    tv: '<rect x="6" y="12" width="36" height="24" rx="4"/><path d="M18 42h12M19 4l5 8 5-8"/>',
    cap: '<path d="M4 18l20-9 20 9-20 9z"/><path d="M12 22v9c0 3 6 6 12 6s12-3 12-6v-9"/><path d="M44 18v12"/>',
    wave: '<path d="M4 30c4-4 8-4 12 0s8 4 12 0 8-4 12 0 4 2 4 2"/><path d="M4 38c4-4 8-4 12 0s8 4 12 0 8-4 12 0"/><circle cx="30" cy="12" r="4"/><path d="M16 24l8-8 6 6"/>',
    plane: '<path d="M6 26l36-14-10 28-8-10-10 6 2-10z"/><path d="M24 30l18-18"/>',
    chart: '<path d="M8 8v32h32"/><path d="M14 32l8-10 6 6 10-14"/><circle cx="38" cy="14" r="2.5"/>',
    team: '<circle cx="17" cy="17" r="5"/><circle cx="32" cy="17" r="5"/><path d="M8 36c0-6 4-10 9-10s9 4 9 10M23 36c0-6 4-10 9-10s9 4 9 10"/>'
  };
  var semIdx = 0, planIdx = 0, stickIdx = -1;

  // letter-by-letter reveal for headings
  function splitText(el) {
    var txt = el.textContent, i = 0;
    el.setAttribute("aria-label", txt);
    el.innerHTML = txt.split(" ").map(function (w) {
      return '<span aria-hidden="true" style="display:inline-block;white-space:nowrap">' +
        w.split("").map(function (ch) { return '<span class="ch" style="--i:' + (i++) + '">' + esc(ch) + "</span>"; }).join("") + "</span>";
    }).join('<span class="sp" aria-hidden="true"> </span>');
  }

  function render(l) {
    lang = l;
    var t = C[l];
    var col = LANGS.indexOf(l) + 1;
    root.lang = l;
    document.title = t.meta.title;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t.meta.description);

    each("[data-i18n]", function (el) {
      var v = t[el.getAttribute("data-i18n")];
      if (typeof v === "string") el.textContent = v;
    });
    each("[data-i18n-alt]", function (el) {
      var v = t[el.getAttribute("data-i18n-alt")];
      if (v) el.setAttribute("alt", v);
    });
    each("[data-i18n-aria]", function (el) {
      var v = t[el.getAttribute("data-i18n-aria")];
      if (v) el.setAttribute("aria-label", v);
    });
    each(".split", function (el) { splitText(el); if (el.dataset.seen) el.classList.add("in"); });
    var bw = $("bigWord"), word = t["cover.word"];
    bw.innerHTML = word.split("").map(function (ch, i) { return '<span class="ch" aria-hidden="true" style="--i:' + i + '">' + esc(ch) + "</span>"; }).join("");
    document.querySelector(".cover-title").setAttribute("aria-label", t["name.first"] + " " + t["name.last"] + " — " + word);

    $("hobbies").innerHTML = window.HOBBIES.map(function (h, i) {
      return '<button type="button" class="hob" aria-pressed="false" data-hob="' + i + '"><span class="in">' +
        '<span class="face front"><span class="tape" aria-hidden="true"></span><svg viewBox="0 0 48 48" aria-hidden="true">' + (ICONS[h.icon] || "") + "</svg><b>" + esc(h.n[l]) + '</b><span class="mono">№ 02.' + (i + 1) + "</span></span>" +
        '<span class="face back"><span class="mono">№ 02.' + (i + 1) + "</span><b>" + esc(h.n[l]) + "</b><p>" + esc(h.t[l]) + "</p></span></span></button>";
    }).join("");

    $("projectList").innerHTML = window.PROJECTS.map(function (p, i) {
      var pic = p.screens.length ? '<img src="' + esc(p.screens[0].src) + '" alt="" loading="lazy" decoding="async">' : '<span class="ph">' + esc(p.name.charAt(0)) + "</span>";
      return '<button type="button" class="pc" data-project="' + esc(p.id) + '" aria-label="' + esc(t.open + ": " + p.name) + '"><span class="tape" aria-hidden="true"></span>' +
        '<span class="pic">' + pic + '</span><span class="mono">' + esc(p.status[l]) + "</span><h3>" + esc(p.name) + "</h3><p>" + esc(p.short[l]) + '</p><span class="go">' + esc(t.open) + " →</span></button>";
    }).join("");

    renderSems(t, col);

    $("actList").innerHTML = window.ACTIVITIES.map(function (a, i) {
      return '<div class="tag"><svg viewBox="0 0 48 48" aria-hidden="true">' + (ICONS[a.icon] || "") +
        '</svg><span class="mono">0' + (i + 1) + "</span><h3>" + esc(a.title[l]) + "</h3><p>" + esc(a.text[l]) + "</p></div>";
    }).join("");

    $("planSteps").innerHTML = window.PLAN_STEPS.map(function (p, i) {
      var bg = ["#e4ddff", "#d8f3e8", "#fde4df", "#fff3c4"][i % 4];
      return '<article class="slide-c" data-plan="' + i + '" style="--bg-s:' + bg + '"><svg viewBox="0 0 48 48" aria-hidden="true">' + (ICONS[p.icon] || "") + "</svg>" +
        '<span class="yr">0' + (i + 1) + " · " + esc(p.yr[l]) + "</span><h3>" + esc(p.t[l]) + "</h3><p>" + esc(p.d[l]) + "</p>" +
        '<ul class="tags2">' + list(p.tags[l]) + "</ul>" + (i === 0 ? '<span class="here">' + esc(t["plans.here"]) + "</span>" : "") + "</article>";
    }).join("");
    $("planDots").innerHTML = window.PLAN_STEPS.map(function (p, i) {
      return '<button type="button" data-dot="' + i + '" aria-label="' + esc(p.t[l]) + '"></button>';
    }).join("");
    markPlan();

    $("ticker").innerHTML = t.ticker.concat(t.ticker, t.ticker).map(function (w) { return "<span>" + esc(w) + " ✦</span>"; }).join("");
    each(".lang button", function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === l)); });
    if (openId) fillViewer(openId);

    store("sabina-lang", l);
    try {
      var u = new URL(location.href);
      u.searchParams.set("lang", l);
      history.replaceState(null, "", u.pathname + u.search + u.hash);
    } catch (e) { /* sandboxed viewers may refuse; the page still works */ }
  }

  function renderSems(t, col) {
    $("semTabs").innerHTML = window.SEMESTERS.map(function (s, i) {
      return '<button type="button" role="tab" data-sem="' + i + '" aria-selected="' + (i === semIdx) + '">' + esc(s.title[lang]) +
        (s.now ? "<em>" + esc(t.now) + "</em>" : "") + "</button>";
    }).join("");
    $("sems").innerHTML = window.SEMESTERS[semIdx].items.map(function (r, i) {
      return '<li class="course" style="animation-delay:' + (i * 50) + 'ms"><code>' + esc(r[0]) + "</code><span>" + esc(r[col]) + "</span></li>";
    }).join("");
  }

  /* ---------- carousel ---------- */
  var track = $("planSteps");
  function markPlan() {
    each(".slide-c", function (s) { s.classList.toggle("cur", +s.getAttribute("data-plan") === planIdx); });
    each("[data-dot]", function (d) { d.setAttribute("aria-current", String(+d.getAttribute("data-dot") === planIdx)); });
  }
  function goPlan(i) {
    var n = window.PLAN_STEPS.length;
    planIdx = (i + n) % n;
    var s = track.querySelector('[data-plan="' + planIdx + '"]');
    if (s) track.scrollTo({ left: s.offsetLeft - (track.clientWidth - s.offsetWidth) / 2, behavior: calm ? "auto" : "smooth" });
    markPlan();
  }
  document.querySelector(".arr.prev").addEventListener("click", function () { goPlan(planIdx - 1); stopAuto(); });
  document.querySelector(".arr.next").addEventListener("click", function () { goPlan(planIdx + 1); stopAuto(); });
  $("planDots").addEventListener("click", function (e) {
    var d = e.target.closest ? e.target.closest("[data-dot]") : null; if (d) { goPlan(+d.getAttribute("data-dot")); stopAuto(); }
  });
  track.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { goPlan(planIdx + 1); stopAuto(); }
    if (e.key === "ArrowLeft") { goPlan(planIdx - 1); stopAuto(); }
  });
  var scrollT;
  track.addEventListener("scroll", function () {
    clearTimeout(scrollT);
    scrollT = setTimeout(function () {
      var mid = track.scrollLeft + track.clientWidth / 2, best = 0, bd = 1e9;
      each(".slide-c", function (s) {
        var d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid);
        if (d < bd) { bd = d; best = +s.getAttribute("data-plan"); }
      });
      if (best !== planIdx) { planIdx = best; markPlan(); }
    }, 80);
  }, { passive: true });
  track.addEventListener("pointerdown", stopAuto);
  // WCAG 2.2.2: moving content can be paused — hovering or focusing the carousel stops autoplay
  track.addEventListener("mouseenter", stopAuto);
  track.addEventListener("focusin", stopAuto);
  var auto = calm ? null : setInterval(function () {
    var r = track.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0 && viewer.hidden) goPlan(planIdx + 1);
  }, 5000);
  function stopAuto() { if (auto) { clearInterval(auto); auto = null; } }


  $("hobbies").addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest(".hob") : null; if (!b) return;
    var on = b.classList.toggle("on"); b.setAttribute("aria-pressed", String(on));
  });
  $("projectList").addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-project]") : null;
    if (b) openProject(b.getAttribute("data-project"), b);
  });
  $("semTabs").addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-sem]") : null; if (!b) return;
    semIdx = +b.getAttribute("data-sem"); renderSems(C[lang], LANGS.indexOf(lang) + 1);
  });
  // switching language keeps the visitor at the same section (texts change length between languages)
  function anchorSection() {
    var secs = document.querySelectorAll("main section[id]");
    for (var i = 0; i < secs.length; i++) {
      var r = secs[i].getBoundingClientRect();
      if (r.bottom > 90) return { el: secs[i], top: r.top };
    }
    return null;
  }
  each(".lang button", function (b) {
    b.addEventListener("click", function () {
      var a = anchorSection();
      render(b.getAttribute("data-lang"));
      if (a) window.scrollBy({ top: a.el.getBoundingClientRect().top - a.top, behavior: "instant" });
    });
  });

  // copy buttons with a small toast
  var toast = $("toast"), toastT;
  document.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-copy]") : null; if (!b) return;
    var txt = b.getAttribute("data-copy");
    function done() {
      toast.textContent = C[lang].copied + ": " + txt;
      toast.classList.add("on"); clearTimeout(toastT);
      toastT = setTimeout(function () { toast.classList.remove("on"); }, 1800);
    }
    try { navigator.clipboard.writeText(txt).then(done, done); } catch (err) { done(); }
  });

  /* ---------- project viewer ---------- */
  var viewer = $("viewer");
  var lastFocus = null, idx = 0, mode = "look", openId = null;

  function findProject(id) {
    for (var i = 0; i < window.PROJECTS.length; i++) if (window.PROJECTS[i].id === id) return window.PROJECTS[i];
    return null;
  }
  function entitiesHtml(p, onlyScreen) {
    var t = C[lang];
    return p.entities.map(function (e) {
      var used = onlyScreen !== null && e.s.indexOf(onlyScreen) > -1;
      return '<div class="ent' + (used ? " used" : "") + '"><b>' + esc(e.n[lang]) + "</b>" +
        (used ? "<small>" + esc(t.usedHere) + "</small>" : "") +
        "<span>" + e.f[lang].map(function (f) { return "<i>" + esc(f) + "</i>"; }).join("") + "</span></div>";
    }).join("");
  }
  function fillViewer(id) {
    var p = findProject(id); if (!p) return;
    var t = C[lang];
    $("vKind").textContent = p.status[lang];
    $("vTitle").textContent = p.name;
    $("vDesc").textContent = p.intro[lang];
    $("vMeta").innerHTML = p.meta.map(function (m) { return "<div><dt>" + esc(m[0][lang]) + "</dt><dd>" + esc(m[1][lang]) + "</dd></div>"; }).join("");
    $("vStack").innerHTML = list(p.stack);
    $("vLink").href = p.url;
    $("vLink").textContent = t.view;
    var m = $("vMedia");
    if (p.screens.length) {
      m.innerHTML = '<div class="tabs" role="tablist">' + p.screens.map(function (sc, i) {
          return '<button type="button" role="tab" data-tab="' + i + '" aria-selected="' + (i === idx) + '">' + esc(sc.tab[lang]) + "</button>";
        }).join("") + "</div>" +
        '<figure class="screen"><img id="vImg" alt=""><figcaption id="vCap"></figcaption></figure>' +
        '<div class="nav-row"><button type="button" data-step="-1" aria-label="←">‹</button><span id="count"></span><button type="button" data-step="1" aria-label="→">›</button></div>';
    } else {
      m.innerHTML = '<div class="v-ph"><span>' + esc(p.name.charAt(0)) + "</span></div>";
    }
    showScreen(p);
  }
  function showScreen(p) {
    var t = C[lang], body = $("vBody");
    if (!p.screens.length) {
      body.innerHTML = '<h3 class="label">' + esc(t.features) + '</h3><ul class="vlist">' + list(p.features[lang]) + "</ul>" +
        '<h3 class="label">' + esc(t.dataMap) + '</h3><div class="ents">' + entitiesHtml(p, null) + "</div>";
      return;
    }
    var sc = p.screens[idx], img = $("vImg");
    img.classList.remove("in"); void img.offsetWidth; img.classList.add("in");
    img.src = sc.src; img.alt = sc.desc[lang];
    $("vCap").textContent = sc.tab[lang];
    $("count").textContent = (idx + 1) + " / " + p.screens.length;
    each("[data-tab]", function (b) { b.setAttribute("aria-selected", String(+b.getAttribute("data-tab") === idx)); }, viewer);
    body.innerHTML =
      '<div class="toggle" role="group"><button type="button" data-mode="look" aria-pressed="' + (mode === "look") + '">' + esc(t.onScreen) + "</button>" +
      '<button type="button" data-mode="data" aria-pressed="' + (mode === "data") + '">' + esc(t.underHood) + "</button></div>" +
      '<p class="sdesc">' + esc(sc.desc[lang]) + "</p>" +
      (mode === "look"
        ? '<h3 class="label">' + esc(t.look) + '</h3><ul class="vlist">' + list(sc.look[lang]) + "</ul>"
        : '<h3 class="label">' + esc(t.dataLbl) + '</h3><ul class="vlist">' + list(sc.data[lang]) + "</ul>" +
          '<h3 class="label">' + esc(t.dataMap) + '</h3><div class="ents">' + entitiesHtml(p, idx) + "</div>");
  }
  function go(step) {
    var p = findProject(openId);
    if (!p || !p.screens.length) return;
    idx = (idx + step + p.screens.length) % p.screens.length;
    showScreen(p);
  }
  function openProject(id, opener) {
    if (!findProject(id)) return;
    openId = id; idx = 0; mode = "look";
    lastFocus = opener || document.activeElement;
    fillViewer(id);
    viewer.hidden = false;
    document.body.classList.add("lock");
    viewer.querySelector(".v-close").focus();
    try { history.replaceState(null, "", location.pathname + location.search + "#" + id); } catch (e) {}
  }
  function closeProject() {
    if (viewer.hidden) return;
    viewer.hidden = true; openId = null;
    document.body.classList.remove("lock");
    try { history.replaceState(null, "", location.pathname + location.search + "#projects"); } catch (e) {}
    if (lastFocus) lastFocus.focus();
  }
  viewer.addEventListener("click", function (e) {
    if (e.target.hasAttribute("data-close")) closeProject();
    var st = e.target.getAttribute("data-step"); if (st) go(parseInt(st, 10));
    var tab = e.target.getAttribute("data-tab");
    if (tab !== null) { idx = parseInt(tab, 10); showScreen(findProject(openId)); }
    var md = e.target.getAttribute("data-mode");
    if (md) { mode = md; showScreen(findProject(openId)); }
  });


  /* ---------- mobile menu ---------- */
  var nav = $("nav"), burger = document.querySelector(".burger");
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
  });

  document.addEventListener("keydown", function (e) {
    if (viewer.hidden) { if (e.key === "Escape") { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } return; }
    if (e.key === "Escape") closeProject();
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "Tab") {
      var f = viewer.querySelectorAll("button, a[href]");
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
      else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
    }
  });

  /* ---------- progress, reveal, active link, glowing blob ---------- */
  var bar = $("progress"), ticking = false;
  function onScroll() {
    ticking = false;
    var h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
  }
  addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

  each(".lineart .ln", function (p, i) { p.setAttribute("pathLength", "1"); p.style.setProperty("--k", i % 30); });
  each(".slide:not(.cover) > *:not(.sp)", function (el) { el.classList.add("reveal"); });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); en.target.dataset.seen = "1"; io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    each(".reveal, .split, .draw", function (el) { io.observe(el); });
    var links = {};
    each("a", function (a) { links[a.getAttribute("href").slice(1)] = a; }, nav);
    var navObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove("on"); });
          links[en.target.id].classList.add("on");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    each("main section[id]", function (sct) { navObs.observe(sct); });
  } else {
    each(".reveal, .split, .draw", function (el) { el.classList.add("in"); el.dataset.seen = "1"; });
  }

  /* ---------- dark mode ---------- */
  var themeBtn = $("themeBtn");
  function setTheme(dark, save) {
    root.classList.toggle("dark", dark);
    themeBtn.setAttribute("aria-pressed", String(dark));
    var tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.setAttribute("content", dark ? "#191513" : "#e6dccf");
    if (save) store("sabina-theme", dark ? "dark" : "light");
  }
  var savedTheme = store("sabina-theme");
  setTheme(savedTheme ? savedTheme === "dark" : !!(window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches), false);
  themeBtn.addEventListener("click", function () { setTheme(!root.classList.contains("dark"), true); });

  render(initialLang());
  onScroll();
  var h0 = location.hash.slice(1);
  if (findProject(h0)) openProject(h0);
})();
