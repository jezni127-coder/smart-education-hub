/* SMART EDUCATION HUB - shared UI: theme toggle, SVG icons, bookmarks, filters */
(function () {
  "use strict";
  var d = document, root = d.documentElement;
  function $(s, r) { return (r || d).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function svg(p, cls) { return '<svg' + (cls ? ' class="' + cls + '"' : '') + ' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }

  /* ---------- icon library (emoji -> SVG) ---------- */
  var P = {
    megaphone: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    file: '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><path d="M14 2v6h6"/><path d="M16 13H8M16 17H8M10 9H8"/>',
    books: '<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',
    folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.7-.9l-.8-1.2A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/>',
    image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
    pencil: '<path d="M12 20h9"/><path d="M16.4 3.6a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    flask: '<path d="M10 2v7.5L4.7 18.4A2 2 0 0 0 6.4 21h11.2a2 2 0 0 0 1.7-2.6L14 9.5V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',
    chart: '<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    check: '<path d="M22 11.1V12a10 10 0 1 1-5.9-9.1"/><path d="m9 11 3 3L22 4"/>',
    hourglass: '<path d="M5 22h14M5 2h14"/><path d="M17 22v-4.2a2 2 0 0 0-.6-1.4L12 12l-4.4 4.4a2 2 0 0 0-.6 1.4V22"/><path d="M7 2v4.2a2 2 0 0 0 .6 1.4L12 12l4.4-4.4a2 2 0 0 0 .6-1.4V2"/>',
    news: '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8M15 18h-5M10 6h8v4h-8z"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"/>',
    palette: '<circle cx="13.5" cy="6.5" r=".6"/><circle cx="17.5" cy="10.5" r=".6"/><circle cx="8.5" cy="7.5" r=".6"/><circle cx="6.5" cy="12.5" r=".6"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.7-.7 1.7-1.7 0-.4-.2-.8-.5-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.7 1.7-1.7H16c3.1 0 5.6-2.5 5.6-5.6C22 6 17.5 2 12 2z"/>',
    cog: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',
    phone: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
    pin: '<path d="M12 17v5"/><path d="M9 10.8a2 2 0 0 1-1.1 1.8l-1.8.9A2 2 0 0 0 5 15.2V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.8a2 2 0 0 0-1.1-1.8l-1.8-.9a2 2 0 0 1-1.1-1.8V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',
    dna: '<path d="M2 15c6.7-6 13.3 0 20-6"/><path d="M9 22c1.8-2 2.5-4 2.8-6"/><path d="M15 2c-1.8 2-2.5 4-2.8 6"/><path d="m17 6-2.5-2.5M14 8l-1-1M7 18l2.5 2.5M3.5 14.5l.5.5M20 9l.5.5M6.5 12.5l1 1M16.5 10.5l1 1M10 16l1.5 1.5"/>',
    atom: '<circle cx="12" cy="12" r="1"/><path d="M20.2 20.2c2-2 0-7.4-4.5-11.9-4.5-4.5-9.9-6.5-11.9-4.5-2 2 0 7.400 4.500 11.900 4.500 4.500 9.900 6.500 11.900 4.500z"/><path d="M15.7 15.7c4.500-4.500 6.500-9.900 4.500-11.900-2-2-7.400 0-11.900 4.500-4.500 4.500-6.500 9.900-4.500 11.900 2 2 7.400 0 11.900-4.500z"/>',
    laptop: '<path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.300 2.600a1 1 0 0 1-.9 1.400H3.600a1 1 0 0 1-.9-1.400L4 16"/>',
    wrench: '<path d="M14.700 6.300a1 1 0 0 0 0 1.400l1.600 1.600a1 1 0 0 0 1.400 0l3.800-3.800a6 6 0 0 1-7.900 7.900l-6.900 6.900a2.100 2.100 0 0 1-3-3l6.900-6.900a6 6 0 0 1 7.900-7.900z"/>',
    key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.600 9.600M15.500 7.500l3 3L22 7l-3-3"/>',
    plus: '<path d="M5 12h14M12 5v14"/>',
    clip: '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>',
    receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1z"/><path d="M16 8H8M16 12H8M13 16H8"/>',
    ruler: '<path d="M21.300 15.300a2.400 2.400 0 0 1 0 3.400l-2.600 2.600a2.400 2.400 0 0 1-3.400 0L2.700 8.700a2.400 2.400 0 0 1 0-3.400l2.600-2.600a2.400 2.400 0 0 1 3.400 0z"/><path d="m14.500 12.500 2-2M11.500 9.500l2-2M8.500 6.500l2-2M17.500 15.500l2-2"/>',
    chat: '<path d="M7.900 20A9 9 0 1 0 4 16.100L2 22z"/>',
    flame: '<path d="M8.500 14.500A2.500 2.500 0 0 0 11 12c0-1.400-.5-2-1-3-1.100-2.100-.2-4.100 2-6 .5 2.500 2 4.900 4 6.500 2 1.600 3 3.500 3 5.500a7 7 0 1 1-14 0c0-1.200.4-2.400 1-3 0 1.700 1 3 2.500 3z"/>',
    calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    video: '<path d="m22 8-6 4 6 4V8z"/><rect width="14" height="12" x="2" y="6" rx="2"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-10 6L2 7"/>',
    bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>'
  };
  var EMO = {
    "📢": "megaphone", "📄": "file", "📚": "books", "📁": "folder", "🖼": "image",
    "📝": "pencil", "🧪": "flask", "📊": "chart", "❓": "help", "🔎": "search",
    "🔍": "search", "✅": "check", "⏳": "hourglass", "📰": "news", "🗂": "layers",
    "🌐": "globe", "🎨": "palette", "⚙": "cog", "📲": "phone", "📌": "pin",
    "🧬": "dna", "⚛": "atom", "💻": "laptop", "🛠": "wrench", "🔑": "key",
    "➕": "plus", "📋": "clip", "🧾": "receipt", "📐": "ruler", "💬": "chat",
    "🔥": "flame", "✉": "mail", "⚗": "flask", "📅": "calendar", "🎥": "video"
  };
  var emoRe = new RegExp("(" + Object.keys(EMO).join("|") + ")\\uFE0F?", "g");
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, TITLE: 1, SELECT: 1, OPTION: 1, NOSCRIPT: 1 };
  function iconSpan(name) { var s = d.createElement("span"); s.className = "ei"; s.setAttribute("aria-hidden", "true"); s.innerHTML = svg(P[name]); return s; }
  function convert(node) {
    if (!node) return;
    if (node.nodeType === 3) { fixText(node); return; }
    if (node.nodeType !== 1 || SKIP[node.nodeName] || (node.classList && node.classList.contains("ei"))) return;
    var w = d.createTreeWalker(node, NodeFilter.SHOW_TEXT, null), list = [], n;
    while ((n = w.nextNode())) { if (n.nodeValue && emoRe.test(n.nodeValue) && !(n.parentNode && SKIP[n.parentNode.nodeName])) list.push(n); emoRe.lastIndex = 0; }
    list.forEach(fixText);
  }
  function fixText(t) {
    var s = t.nodeValue; emoRe.lastIndex = 0;
    if (!t.parentNode || !emoRe.test(s)) return; emoRe.lastIndex = 0;
    var frag = d.createDocumentFragment(), last = 0, m;
    while ((m = emoRe.exec(s))) {
      if (m.index > last) frag.appendChild(d.createTextNode(s.slice(last, m.index)));
      frag.appendChild(iconSpan(EMO[m[1]])); last = m.index + m[0].length;
    }
    if (last < s.length) frag.appendChild(d.createTextNode(s.slice(last)));
    t.parentNode.replaceChild(frag, t);
  }
  var iconObs, iconQueued = false, pendingRoots = [];
  function runIcons() {
    iconQueued = false; var roots = pendingRoots; pendingRoots = [];
    iconObs.disconnect(); roots.forEach(convert);
    iconObs.observe(d.body, { childList: true, subtree: true, characterData: true });
  }
  function initIcons() {
    convert(d.body);
    iconObs = new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === "characterData") pendingRoots.push(m.target);
        else Array.prototype.forEach.call(m.addedNodes, function (n) { pendingRoots.push(n); });
      });
      if (!iconQueued) { iconQueued = true; requestAnimationFrame(runIcons); }
    });
    iconObs.observe(d.body, { childList: true, subtree: true, characterData: true });
  }

  /* ---------- theme toggle ---------- */
  function curTheme() { return root.getAttribute("data-theme") === "light" ? "light" : "dark"; }
  function paintBtn() {
    var b = $("#themeBtn"); if (!b) return; var l = curTheme() === "light";
    b.innerHTML = svg(l ? P.moon : P.sun);
    var txt = l ? "Switch to dark mode" : "Switch to light mode"; b.setAttribute("aria-label", txt); b.title = txt;
  }
  function setTheme(t) {
    root.setAttribute("data-theme", t); set("seh-theme", t);
    var m = $('meta[name="theme-color"]'); if (m) m.setAttribute("content", t === "light" ? "#f2f6fc" : "#061126");
    paintBtn();
  }
  function initHeader() {
    var tools = $(".tools") || $(".bar"); if (!tools) return;
    var join = $(".tools > a.btn, .bar > a.btn");
    var sv = d.createElement("a"); sv.className = "savedbtn"; sv.href = "saved.html"; sv.setAttribute("aria-label", "Saved resources"); sv.title = "Saved resources";
    sv.innerHTML = svg(P.bookmark) + '<b class="cnt" hidden>0</b>';
    var tb = d.createElement("button"); tb.type = "button"; tb.id = "themeBtn"; tb.className = "themebtn";
    tb.addEventListener("click", function () { setTheme(curTheme() === "light" ? "dark" : "light"); });
    if (join) { tools.insertBefore(sv, join); tools.insertBefore(tb, join); } else { tools.appendChild(sv); tools.appendChild(tb); }
    paintBtn(); paintCount();
  }

  /* ---------- bookmarks ---------- */
  var KB = "seh-saved";
  function saved() { try { return JSON.parse(get(KB) || "{}") || {}; } catch (e) { return {}; } }
  function putSaved(o) { set(KB, JSON.stringify(o)); paintCount(); }
  function paintCount() {
    var n = Object.keys(saved()).length;
    $$(".savedbtn .cnt").forEach(function (c) { c.textContent = n > 99 ? "99+" : String(n); c.hidden = !n; });
  }
  function itemInfo(it) {
    var a = $("a.open", it), nm = $(".nm", it), note = $(".note", it); if (!a || !nm) return null;
    var first = nm.firstChild ? nm.firstChild.nodeValue : nm.textContent;
    var bd = $(".badge", nm);
    return { u: a.href, n: (first || "").trim(), note: note ? note.textContent.trim() : "", m: bd ? bd.textContent.trim() : "", f: /\/folders\//.test(a.href) ? 1 : 0 };
  }
  var NEWMAP = null, NEW_DAYS = 21;
  function loadNew() {
    if (NEWMAP !== null || !window.fetch) return; NEWMAP = {};
    fetch("resources.json?t=" + Date.now()).then(function (r) { return r.ok ? r.json() : []; }).then(function (l) {
      var cut = Date.now() - NEW_DAYS * 864e5;
      (l || []).forEach(function (x) { if (x && x.u && x.date && new Date(x.date + "T00:00:00").getTime() >= cut) NEWMAP[x.u] = 1; });
      decorateItems(d);
    }).catch(function () {});
  }
  function decorateItems(scope) {
    var s = saved();
    $$(".item", scope).forEach(function (it) {
      var a = $("a.open", it); if (!a) return;
      var b = $(".bm", it);
      if (!b) {
        b = d.createElement("button"); b.type = "button"; b.className = "bm";
        b.innerHTML = svg(P.bookmark); a.parentNode.insertBefore(b, a);
      }
      if (!$(".sh", it)) {
        var sh = d.createElement("button"); sh.type = "button"; sh.className = "sh"; sh.innerHTML = svg(P.share);
        sh.setAttribute("aria-label", "Share this resource"); sh.title = "Share"; a.parentNode.insertBefore(sh, b);
      }
      var on = !!s[a.href]; b.setAttribute("aria-pressed", on ? "true" : "false");
      var lab = on ? "Remove from saved" : "Save for later"; b.setAttribute("aria-label", lab); b.title = lab;
      var nm = $(".nm", it);
      if (NEWMAP && NEWMAP[a.href] && nm && !$(".badge.new", nm)) { var nb = d.createElement("span"); nb.className = "badge new"; nb.textContent = "New"; nm.appendChild(nb); }
    });
  }
  /* ---------- share: link to this site (not the Drive link) ---------- */
  function resId(u) {
    var m = /\/(?:folders|d)\/([\w-]+)/.exec(u || "") || /whatsapp\.com\/channel\/[\w-]+\/([\w-]+)/.exec(u || "");
    return m ? m[1] : "";
  }
  function shareUrl(info) {
    var id = resId(info.u); if (!id) return info.u;
    var sv = PAGE_SAVED ? saved()[info.u] : null;
    if (PAGE_SAVED) {
      /* saved page: go to the page the item was saved from; old entries fall back to home search */
      if (sv && sv.p) return location.origin + sv.p + "#r=" + id;
      return location.origin + "/index.html#r=" + id + "&q=" + encodeURIComponent(info.n);
    }
    return location.origin + location.pathname + location.search + "#r=" + id;
  }
  function onShareClick(e) {
    var b = e.target.closest && e.target.closest(".sh"); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var info = itemInfo(b.closest(".item")); if (!info) return;
    var link = shareUrl(info);
    var title = info.n + " | SMART EDUCATION HUB", text = info.n + " - free A/L resource from SMART EDUCATION HUB";
    var coarse = window.matchMedia && matchMedia("(pointer: coarse)").matches;
    if (navigator.share && coarse) { navigator.share({ title: title, text: text, url: link }).catch(function () {}); return; }
    window.open("https://wa.me/?text=" + encodeURIComponent(text + "\n" + link), "_blank", "noopener");
  }

  /* ---------- open a shared link: find the resource on the page, scroll to it and highlight it ---------- */
  function initDeepLink() {
    var m = /[#&]r=([\w-]+)/.exec(location.hash); if (!m) return;
    var id = m[1], qm = /[#&]q=([^&]*)/.exec(location.hash), tries = 0, medReset = false, searched = false, done = false;
    var st = d.createElement("style");
    st.textContent = "@keyframes sehHl{0%,60%{box-shadow:0 0 0 3px var(--accent,#2563eb),0 0 24px var(--accent,#2563eb)}100%{box-shadow:0 0 0 0 transparent}}.item.seh-hl{animation:sehHl 4s ease-out 1;border-color:var(--accent,#2563eb)!important}";
    d.head.appendChild(st);
    function find() {
      var l = $$(".item a.open"); for (var i = 0; i < l.length; i++) if (resId(l[i].href) === id) return l[i].closest(".item");
      return null;
    }
    function show(it) {
      done = true;
      for (var g = it.closest(".group"); g; g = g.parentElement && g.parentElement.closest(".group")) g.classList.remove("col", "fhide");
      var ov = it.closest("#sov"); /* inside the search overlay: keep it open */
      it.classList.remove("fhide"); it.scrollIntoView({ block: "center", behavior: "smooth" });
      it.classList.add("seh-hl"); setTimeout(function () { it.classList.remove("seh-hl"); }, 4500);
    }
    function step() {
      if (done) return;
      var it = find(); if (it) { show(it); return; }
      tries++;
      if (tries === 12 && !medReset) { /* maybe hidden by the medium filter */
        var all = d.getElementById("med-all"); if (all && all.getAttribute("aria-pressed") !== "true") { medReset = true; all.click(); }
      }
      if (tries === 20 && !searched && qm && d.getElementById("sopen") && d.getElementById("q")) { /* home page: use the search overlay */
        searched = true; d.getElementById("sopen").click();
        setTimeout(function () { var q = d.getElementById("q"); q.value = decodeURIComponent(qm[1]); q.dispatchEvent(new Event("input", { bubbles: true })); }, 100);
      }
      if (tries < 60) setTimeout(step, 250);
    }
    step();
  }
  function onBookmarkClick(e) {
    var b = e.target.closest && e.target.closest(".bm"); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var it = b.closest(".item"), info = itemInfo(it); if (!info) return;
    var s = saved(); if (s[info.u]) delete s[info.u]; else s[info.u] = { n: info.n, note: info.note, m: info.m, f: info.f, t: Date.now(), p: PAGE_SAVED ? (s[info.u] && s[info.u].p) : location.pathname + location.search };
    putSaved(s); decorateItems(d); if (PAGE_SAVED) renderSaved(); applyFilter();
  }

  /* ---------- saved page ---------- */
  var PAGE_SAVED = d.body.getAttribute("data-page") === "saved";
  function mk(tag, cls, text) { var e = d.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
  function renderSaved() {
    var box = $("#savedList"); if (!box) return; box.textContent = "";
    var s = saved(), keys = Object.keys(s).sort(function (a, b) { return (s[b].t || 0) - (s[a].t || 0); });
    var cnt = $("#savedCount"); if (cnt) cnt.textContent = keys.length;
    if (!keys.length) {
      var em = mk("div", "empty"); em.innerHTML = svg(P.bookmark) + "<h3>Nothing saved yet</h3><p>Tap the bookmark icon on any paper, note or book to keep it here for later. Saved items stay on this device.</p>";
      var go = mk("a", "btn", "Browse resources"); go.href = "index.html#subjects"; em.appendChild(go); box.appendChild(em); return;
    }
    var grp = mk("div", "group"), list = mk("div", "items");
    keys.forEach(function (u) {
      var x = s[u], it = mk("div", "item"), ic = mk("span", "ico"); ic.appendChild(iconSpan(x.f ? "folder" : "file")); it.appendChild(ic);
      var txt = mk("span", "txt"), nm = mk("span", "nm", x.n); if (x.m) nm.appendChild(mk("span", "badge", x.m)); txt.appendChild(nm);
      txt.appendChild(mk("span", "note", x.note || (x.f ? "Folder" : "File"))); it.appendChild(txt);
      var op = mk("a", "open", "Open ↗"); op.href = u; op.target = "_blank"; op.rel = "noopener"; it.appendChild(op);
      list.appendChild(it);
    });
    grp.appendChild(list); box.appendChild(grp); decorateItems(box);
    var clr = $("#savedClear"); if (clr) clr.hidden = false;
  }

  /* ---------- filter bar (subject pages) ---------- */
  var fbar, fq, fyear, fsaved, fcount, lib;
  var YR = /\b(19[89]\d|20[0-4]\d)\b/g, RNG = /\b(19[89]\d|20[0-4]\d)\s*[–\-]\s*(19[89]\d|20[0-4]\d)\b/g;
  function yearsOf(t) {
    var o = {}, m; YR.lastIndex = 0; RNG.lastIndex = 0;
    while ((m = YR.exec(t))) o[m[1]] = 1;
    while ((m = RNG.exec(t))) { for (var y = +m[1]; y <= +m[2] && y - +m[1] < 40; y++) o[y] = 1; }
    return o;
  }
  function buildFilter() {
    lib = $("#lib"); if (!lib || PAGE_SAVED) return;
    fbar = mk("div", "fbar"); fbar.setAttribute("role", "search");
    var wrap = mk("label", "fq"); wrap.innerHTML = svg(P.search, "sico");
    fq = mk("input"); fq.type = "search"; fq.placeholder = "Filter… e.g. 2023, mcq"; fq.setAttribute("aria-label", "Filter resources on this page"); fq.autocomplete = "off";
    wrap.appendChild(fq); fbar.appendChild(wrap);
    fyear = mk("select"); fyear.className = "fyear"; fyear.setAttribute("aria-label", "Filter by year"); fbar.appendChild(fyear);
    fsaved = mk("button", "chip fsaved"); fsaved.type = "button"; fsaved.setAttribute("aria-pressed", "false"); fsaved.innerHTML = svg(P.bookmark) + "<span>Saved only</span>"; fbar.appendChild(fsaved);
    var clr = mk("button", "chip fclear", "Clear"); clr.type = "button"; clr.hidden = true; fbar.appendChild(clr);
    fcount = mk("span", "fcount"); fcount.setAttribute("aria-live", "polite"); fbar.appendChild(fcount);
    var ref = $("#jump") || lib; ref.parentNode.insertBefore(fbar, ref);
    fq.addEventListener("input", applyFilter); fyear.addEventListener("change", applyFilter);
    fsaved.addEventListener("click", function () { fsaved.setAttribute("aria-pressed", fsaved.getAttribute("aria-pressed") === "true" ? "false" : "true"); applyFilter(); });
    clr.addEventListener("click", function () { fq.value = ""; fyear.value = ""; fsaved.setAttribute("aria-pressed", "false"); applyFilter(); });
    fbar._clr = clr;
  }
  function refreshYears() {
    if (!fyear) return; var all = {}, keep = fyear.value;
    $$("#lib .item").forEach(function (it) { var ys = yearsOf($(".nm", it) ? $(".nm", it).textContent : it.textContent); for (var y in ys) all[y] = 1; });
    var yrs = Object.keys(all).sort(function (a, b) { return b - a; });
    fyear.textContent = ""; var o = mk("option", null, "All years"); o.value = ""; fyear.appendChild(o);
    yrs.forEach(function (y) { var op = mk("option", null, y); op.value = y; fyear.appendChild(op); });
    fyear.value = yrs.indexOf(keep) >= 0 ? keep : ""; fyear.hidden = yrs.length < 2;
  }
  function applyFilter() {
    if (!fbar || !lib) return;
    var words = fq.value.toLowerCase().split(/\s+/).filter(Boolean), yr = fyear.value, so = fsaved.getAttribute("aria-pressed") === "true", s = saved();
    var active = !!(words.length || yr || so), shown = 0, total = 0;
    $$("#lib .item").forEach(function (it) {
      total++; var ok = true, a = $("a.open", it), txt = it.textContent.toLowerCase();
      if (words.length) ok = words.every(function (w) { return txt.indexOf(w) >= 0; });
      if (ok && yr) ok = !!yearsOf(it.textContent)[yr];
      if (ok && so) ok = !!(a && s[a.href]);
      it.classList.toggle("fhide", !ok); if (ok) shown++;
    });
    $$("#lib .group").forEach(function (g) {
      var vis = $$(".item:not(.fhide)", g).length;
      g.classList.toggle("fhide", active && !vis);
      if (active && vis) g.classList.remove("col");
    });
    fbar.hidden = !total; fbar._clr.hidden = !active;
    fcount.textContent = active ? shown + " of " + total + " shown" : "";
    var emp = $("#fempty"); if (active && !shown) { if (!emp) { emp = mk("p", "soon", "No resources match these filters."); emp.id = "fempty"; lib.parentNode.insertBefore(emp, lib.nextSibling); } } else if (emp) emp.remove();
  }


  /* ---------- PWA: service worker + install link ---------- */
  function initPwa() {
    if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
      window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
    }
    var legal = $(".sf-legal"); if (!legal) return;
    var link = d.createElement("a"); link.href = "#"; link.id = "installApp"; link.hidden = true; link.textContent = "Install app"; legal.appendChild(link);
    var deferred = null;
    window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; link.hidden = false; });
    link.addEventListener("click", function (e) { e.preventDefault(); if (!deferred) return; deferred.prompt(); deferred.userChoice.finally(function () { deferred = null; link.hidden = true; }); });
    window.addEventListener("appinstalled", function () { link.hidden = true; });
  }

  /* ---------- watch for (re)rendered lists ---------- */
  function watch(el, fn) {
    var q = false, mo = new MutationObserver(function () { if (q) return; q = true; requestAnimationFrame(function () { q = false; mo.disconnect(); fn(); mo.observe(el, { childList: true, subtree: true }); }); });
    fn(); mo.observe(el, { childList: true, subtree: true });
  }

  /* ---------- home: mark streams with no resources yet as "Coming soon" ---------- */
  function initSubjects() {
    var box = $("#subjects"); if (!box) return;
    function mark() {
      $$("a.subject", box).forEach(function (a) { var b = $("b[data-count]", a); if (b) a.classList.toggle("is-soon", b.textContent.trim() === "0"); });
    }
    mark(); new MutationObserver(mark).observe(box, { childList: true, subtree: true, characterData: true });
  }
  function init() {
    initHeader(); initIcons(); initSubjects();
    d.addEventListener("click", onBookmarkClick, true); d.addEventListener("click", onShareClick, true); loadNew(); initPwa(); initDeepLink();
    var lb = $("#lib"); if (lb) { buildFilter(); watch(lb, function () { decorateItems(lb); refreshYears(); applyFilter(); }); }
    var rs = $("#results"); if (rs) watch(rs, function () { decorateItems(rs); });
    if (PAGE_SAVED) { renderSaved(); var c = $("#savedClear"); if (c) c.addEventListener("click", function () { if (confirm("Remove all saved resources?")) { putSaved({}); decorateItems(d); renderSaved(); } }); }
    window.addEventListener("storage", function (e) { if (e.key === KB) { paintCount(); decorateItems(d); if (PAGE_SAVED) renderSaved(); } });
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", init); else init();
})();

/* hero / page search bar: opens the search overlay, optionally with a preset query */
(function(){var d=document;function go(t){var o=d.getElementById("sopen"),q=d.getElementById("q");if(!o||!q)return;o.click();setTimeout(function(){q.focus();if(t){q.value=t;q.dispatchEvent(new Event("input",{bubbles:true}));}},90);}
Array.prototype.forEach.call(d.querySelectorAll("[data-hsearch]"),function(b){b.addEventListener("click",function(){go(b.getAttribute("data-hsearch"));});});})();

/* subject cards: resource counts (retry while resources.json loads) */
(function(){var W={en:["resources","Coming soon"],ta:["வளங்கள்","விரைவில்"],si:["සම්පත්","ඉක්මනින්"]};function upd(){if(typeof countOf!=="function")return;var lg=document.documentElement.lang,w=W[lg==="ta"||lg==="si"?lg:"en"];Array.prototype.forEach.call(document.querySelectorAll("[data-cnt]"),function(e){var n=countOf(e.getAttribute("data-cnt"));e.textContent=n?n+" "+w[0]:w[1];});}
window.__sehCnt=upd;upd();if(typeof refreshCounts==="function"){var r=refreshCounts;refreshCounts=function(){r();upd();};}setTimeout(upd,900);setTimeout(upd,2500);})();

/* subject / group names follow the selected language (EN / TA / SI) */
(function(){var D=document,SK={tech:"sTech",comm:"sComm",arts:"sArts"};
function tr(){var lg=D.documentElement.lang,l=lg==="ta"||lg==="si"?lg:"en",S={},G=window.SEH_GROUPS||{};(window.SEH_SUBJECTS||[]).forEach(function(s){S[s.id]=s;});
Array.prototype.forEach.call(D.querySelectorAll("[data-n]"),function(e){var s=S[e.getAttribute("data-n")];if(s)e.textContent=(l!=="en"&&s[l])||s.name;});
Array.prototype.forEach.call(D.querySelectorAll("[data-g]"),function(e){var k=e.getAttribute("data-g"),g=G[k];e.textContent=(l!=="en"&&g&&g[l])||k;});
var b=D.getElementById("sj-back"),k2=b&&b.getAttribute("data-st");if(k2&&typeof I18N!=="undefined"){var T=I18N[l]||I18N.en;b.textContent="\u2190 "+(T[SK[k2]]||(I18N.en[SK[k2]]));}
if(window.__sehCnt)window.__sehCnt();}
tr();new MutationObserver(tr).observe(D.documentElement,{attributes:true,attributeFilter:["lang"]});})();
