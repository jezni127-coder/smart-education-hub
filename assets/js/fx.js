/* SMART EDUCATION HUB - shared visual effects (reveal, tilt, page transitions, back-to-top). */
(function () {
  document.documentElement.classList.add("js");
  try {
    history.scrollRestoration = "manual";
    var nv = performance.getEntriesByType("navigation")[0], rl = nv ? nv.type === "reload" : (performance.navigation && performance.navigation.type === 1);
    
    if (rl) window.scrollTo(0, 0);
  } catch (e) {}
  window.reveal = function () {
    var gs = document.querySelectorAll("#lib .group:not(.in)"), i;
    if (!("IntersectionObserver" in window)) { for (i = 0; i < gs.length; i++) gs[i].classList.add("in"); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.08 });
    for (i = 0; i < gs.length; i++) io.observe(gs[i]);
  };
  var curCat = "all", CATL = { notes: "\uD83D\uDCDD Notes", paper: "\uD83D\uDCC4 Papers", book: "\uD83D\uDCDA Books", ques: "\u2753 Questions", prac: "\uD83E\uDDEA Practical", diag: "\uD83D\uDDBC\uFE0F Diagrams", info: "\uD83D\uDCCA Info" };
  function decorate() {
    var lib = document.getElementById("lib"); if (!lib) return;
    var gs = lib.querySelectorAll(".group"), bar = document.getElementById("libbar"), counts = {}, total = gs.length, i, k;
    if (!bar) { bar = document.createElement("div"); bar.id = "libbar"; lib.parentNode.insertBefore(bar, lib); }
    for (i = 0; i < total; i++) { k = gs[i].getAttribute("data-cat") || "book"; counts[k] = (counts[k] || 0) + gs[i].querySelectorAll(".item").length; }
    if (curCat !== "all" && !counts[curCat]) curCat = "all";
    Array.prototype.forEach.call(gs, function (g, idx) {
      if (!g.getAttribute("data-dec")) {
        g.setAttribute("data-dec", "1"); var h = g.querySelector(".ghead"), ch = document.createElement("span");
        ch.className = "chev"; ch.textContent = "\u25BE"; h.appendChild(ch); h.setAttribute("role", "button"); h.tabIndex = 0;
        var tg = function () { h.setAttribute("aria-expanded", g.classList.toggle("col") ? "false" : "true"); };
        h.addEventListener("click", tg); h.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tg(); } });
        if (total > 5 && idx > 0) g.classList.add("col");
        h.setAttribute("aria-expanded", g.classList.contains("col") ? "false" : "true");
      }
      g.style.display = (curCat === "all" || (g.getAttribute("data-cat") || "book") === curCat) ? "" : "none";
    });
    bar.textContent = ""; if (total < 4) return;
    function mkb(label, key) { var b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.textContent = label; b.setAttribute("aria-pressed", curCat === key ? "true" : "false"); b.addEventListener("click", function () { curCat = key; decorate(); }); return b; }
    var all = 0; for (k in counts) all += counts[k];
    bar.appendChild(mkb("All \u00b7 " + all, "all"));
    Object.keys(CATL).forEach(function (c) { if (counts[c]) bar.appendChild(mkb(CATL[c] + " \u00b7 " + counts[c], c)); });
    var tgl = document.createElement("button"); tgl.type = "button"; tgl.className = "chip"; tgl.textContent = "\u21C5 Open / close all";
    tgl.addEventListener("click", function () { var list = lib.querySelectorAll(".group"), anyOpen = false, j; for (j = 0; j < list.length; j++) if (list[j].style.display !== "none" && !list[j].classList.contains("col")) anyOpen = true; for (j = 0; j < list.length; j++) list[j].classList.toggle("col", anyOpen); });
    bar.appendChild(tgl);
  }
  var _rv = window.reveal; window.reveal = function () { decorate(); _rv(); };
  window.reveal();
  document.addEventListener("pointerdown", function (e) {
    var t = e.target.closest && e.target.closest(".open,.btn,.chip,.subject,.subnav a,.lang button,.item"); if (!t) return;
    var r = t.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2, i = document.createElement("span");
    i.className = "rip"; i.style.cssText = "width:" + s + "px;height:" + s + "px;left:" + (e.clientX - r.left - s / 2) + "px;top:" + (e.clientY - r.top - s / 2) + "px";
    t.appendChild(i); setTimeout(function () { i.remove(); }, 650);
  }, { passive: true });
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || a.target === "_blank" || !/^[a-z]+\.html$/.test(a.getAttribute("href"))) return;
    e.preventDefault(); document.body.classList.add("leaving"); setTimeout(function () { location.href = a.href; }, 220);
  });
  var tt = document.getElementById("totop");
  if (tt) {
    var rg = tt.querySelector(".ring");
    window.addEventListener("scroll", function () { var m = document.documentElement.scrollHeight - window.innerHeight || 1; tt.classList.toggle("show", window.scrollY > 300); if (rg) rg.style.transform = "rotate(" + (window.scrollY / m * 720) + "deg)"; }, { passive: true });
    tt.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }
  var so = document.getElementById("sov"), sq = document.getElementById("q");
  function openS() { so.hidden = false; document.body.style.overflow = "hidden"; setTimeout(function () { sq.focus(); }, 60); }
  function closeS() { so.hidden = true; document.body.style.overflow = ""; sq.value = ""; runSearch(""); }
  document.getElementById("sopen").addEventListener("click", openS);
  document.getElementById("sclose").addEventListener("click", closeS);
  so.addEventListener("click", function (e) { if (e.target === so) closeS(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !so.hidden) closeS(); });
  var sp = document.getElementById("splash");
  if (sp) { try { if (sessionStorage.getItem("dos-splash")) sp.remove(); else sessionStorage.setItem("dos-splash", "1"); } catch (e) {} }
  fetch("resources.json?t=" + Date.now()).then(function (r) { return r.ok ? r.json() : []; }).then(function (list) {
    if (!list || !list.length || typeof RES === "undefined") return;
    var changed = false;
    list.slice().reverse().forEach(function (x) {
      var s = RES.filter(function (q) { return q.id === x.s; })[0];
      if (!s) { s = { id: x.s, nameKey: SK[x.s], name: L(SN[x.s]), code: SC[x.s], groups: [] }; RES.push(s); }
      for (var i = 0; i < s.groups.length; i++) for (var j = 0; j < s.groups[i].items.length; j++) if (s.groups[i].items[j].u === x.u) return;
      var g = s.groups.filter(function (q) { return q.t.en === x.g; })[0];
      if (!g) { g = { t: L(x.g), items: [] }; s.groups.unshift(g); }
      g.items.unshift({ n: L(x.n), m: x.m, k: x.k === "d" ? "folder" : "file", u: x.u }); changed = true;
    });
    if (changed) { renderLibrary(); refreshCounts(); if (window.reveal) reveal(); }
  }).catch(function () {});
  function applyMed(anim) {
    document.documentElement.setAttribute("data-med", typeof MED === "undefined" ? "all" : MED);
    medUI(anim);
    if (anim) { var m = document.querySelector("main"); if (m) { m.classList.remove("medswap"); void m.offsetWidth; m.classList.add("medswap"); } }
  }
  function tagBadges() { Array.prototype.forEach.call(document.querySelectorAll(".badge:not([data-m])"), function (b) { var t = b.textContent.trim(); b.setAttribute("data-m", t.indexOf("\u00b7") >= 0 ? "mix" : t.toLowerCase()); }); }
  if (typeof window.setLang === "function") { var _sl = window.setLang; window.setLang = function (n) { _sl(n); applyMed(true); tagBadges(); }; }
  applyMed(false); tagBadges();
  var _bt; new MutationObserver(function () { clearTimeout(_bt); _bt = setTimeout(tagBadges, 40); }).observe(document.body, { childList: true, subtree: true });
  function medUI(anim) {
    var m = typeof MED === "undefined" ? "all" : MED, main = document.querySelector("main"), holder = document.getElementById("medtag");
    if (!holder && main) { holder = document.createElement("div"); holder.id = "medtag"; holder.className = "wrap"; main.insertBefore(holder, main.firstChild); }
    if (!holder) return; holder.textContent = "";
    if (m !== "all") {
      var D = { en: ["A", "English medium", "Showing only English medium resources."], ta: ["\u0B85", "Tamil medium", "Showing only Tamil medium resources."], si: ["\u0D85", "Sinhala medium", "Showing only Sinhala medium resources."] }[m];
      var box = document.createElement("div"), l = document.createElement("div"), t = document.createElement("div"), b = document.createElement("b"), s = document.createElement("small"), x = document.createElement("button");
      box.className = "medbox"; l.className = "ml"; l.textContent = D[0]; t.className = "mt"; b.textContent = D[1]; s.textContent = D[2]; t.appendChild(b); t.appendChild(s);
      x.type = "button"; x.textContent = "Show all"; x.addEventListener("click", function () { document.getElementById("med-all").click(); });
      box.appendChild(l); box.appendChild(t); box.appendChild(x); holder.appendChild(box);
    }
    if (anim && m !== "all") { var f = document.createElement("div"); f.className = "medflash"; document.body.appendChild(f); setTimeout(function () { f.remove(); }, 800); }
  }
  (function () {
    try { if (localStorage.getItem("skipgc") === "t" || (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && !localStorage.getItem("dos-test"))) return; } catch (e) { return; }
    var ns = "dos-" + (location.hostname.split(".")[0] + "-" + (location.pathname.split("/").slice(1, -1)[0] || "site")).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    function hit(k) { return fetch("https://abacus.jasoncameron.dev/hit/" + ns + "/" + k).then(function (r) { if (!r.ok) throw 0; }).catch(function () { return fetch("https://api.counterapi.dev/v1/" + ns + "/" + k + "/up").catch(function () {}); }); }
    var pg = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "") || "index"; if (pg === "index") pg = "home";
    var d = new Date(), ymd = d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
    try { if (sessionStorage.getItem("hit-" + pg)) return; sessionStorage.setItem("hit-" + pg, "1"); } catch (e) {}
    hit("views"); hit("p-" + pg); hit("d-" + ymd);
    if (!localStorage.getItem("dos-uv")) { localStorage.setItem("dos-uv", "1"); hit("uv"); }
  })();
})();

/* snow effect - temporarily OFF. To turn it on again, set SNOW_ON = true (and bump VERSION in sw.js). */
(function () {
  var SNOW_ON = false;
  if (!SNOW_ON) return;
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var c = document.createElement("canvas"), x = c.getContext("2d"), W, H, F = [];
  c.id = "snow"; c.setAttribute("aria-hidden", "true");
  c.style.cssText = "position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:9999";
  document.body.appendChild(c);
  function size() { W = c.width = window.innerWidth; H = c.height = window.innerHeight; }
  function flake(y) { return { x: Math.random() * W, y: y, r: 1 + Math.random() * 2.2, v: 0.4 + Math.random() * 0.9, p: Math.random() * 6 }; }
  size(); window.addEventListener("resize", size);
  for (var i = 0, n = W < 600 ? 40 : 90; i < n; i++) F.push(flake(Math.random() * H));
  (function draw() {
    x.clearRect(0, 0, W, H);
    x.fillStyle = document.documentElement.getAttribute("data-theme") === "light" ? "rgba(96,150,200,.6)" : "rgba(255,255,255,.75)";
    F.forEach(function (f, i) {
      f.y += f.v; f.p += 0.02; f.x += Math.sin(f.p) * 0.4;
      if (f.y > H + 5) F[i] = flake(-5);
      x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.3); x.fill();
    });
    requestAnimationFrame(draw);
  })();
})();
