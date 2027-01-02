/* SMART EDUCATION HUB - makes ads easy to find: home page box, count badge, floating button. */
(function () {
  "use strict";
  var page = location.pathname.split("/").pop() || "index.html";
  var isAds = page === "ads.html", isHome = page === "index.html";

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }

  var css = el("style");
  css.textContent =
    ".adcount{display:inline-block;min-width:1.5em;margin-left:6px;padding:0 5px;border-radius:999px;background:#e11d48;color:#fff;font-size:.75rem;line-height:1.5em;text-align:center}" +
    ".adfab{position:fixed;left:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:50;display:flex;align-items:center;padding:11px 16px;border-radius:999px;background:#ffc94a;color:#1a1200!important;font-weight:800;text-decoration:none;box-shadow:0 8px 24px rgba(0,0,0,.35)}" +
    ".adhome{margin-top:18px}.adhome-in{border:2px solid #ffc94a;border-radius:18px;padding:14px}" +
    ".adhome-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;font-weight:800}" +
    ".adhome-head a{color:#ffc94a;font-size:.9rem}" +
    ".adhome-list{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));min-width:0}" +
    ".adhome-item{min-width:0;display:flex;gap:12px;align-items:center;padding:10px;border-radius:12px;border:1px solid rgba(116,160,220,.3);color:inherit;text-decoration:none}" +
    ".adhome-item img{width:48px;height:48px;flex:none;object-fit:cover;border-radius:10px}" +
    ".adhome-item div{min-width:0;flex:1}.adhome-item b,.adhome-item small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
    "html[data-theme=light] .adhome-head a{color:#8a5a00}";
  document.head.appendChild(css);

  if (!isAds) {
    var fab = el("a", "adfab", "\uD83D\uDCE2 Ads");
    fab.href = "ads.html";
    document.body.appendChild(fab);
  }

  function live(a) { return a && a.title && (!a.until || new Date(a.until + "T23:59:59").getTime() >= Date.now()); }

  function show(all) {
    var ads = (Array.isArray(all) ? all : []).filter(live).sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
    if (!ads.length) return;
    Array.prototype.forEach.call(document.querySelectorAll('.subnav a[href="ads.html"], .adfab'), function (a) { a.appendChild(el("span", "adcount", String(ads.length))); });
    var main = document.querySelector("main");
    if (!isHome || !main) return;
    var box = el("section", "wrap adhome"), inner = el("div", "adhome-in"), head = el("div", "adhome-head"), list = el("div", "adhome-list");
    var more = el("a", "", "All ads \u2192"); more.href = "ads.html";
    head.appendChild(el("span", "", "\uD83D\uDCE2 Latest ads")); head.appendChild(more);
    ads.slice(0, 3).forEach(function (a) {
      var item = el("a", "adhome-item"), src = Array.isArray(a.img) ? a.img[0] : a.img, text = el("div");
      item.href = "ads.html";
      if (src) { var im = el("img"); im.src = src; im.alt = ""; im.loading = "lazy"; item.appendChild(im); }
      text.appendChild(el("b", "", a.title)); text.appendChild(el("small", "", (a.tag || "Ad") + (a.text ? " \u00b7 " + a.text : "")));
      item.appendChild(text); list.appendChild(item);
    });
    inner.appendChild(head); inner.appendChild(list); box.appendChild(inner);
    main.insertBefore(box, main.firstChild);
  }

  fetch("ads.json?t=" + Date.now())
    .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
    .then(show)
    .catch(function () {
      var seed = document.getElementById("ads-seed");
      if (seed) { try { show(JSON.parse(seed.textContent)); } catch (e) {} }
    });
})();
