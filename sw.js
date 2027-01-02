/* SMART EDUCATION HUB service worker: offline support + fast repeat visits */
const VERSION = "seh-v12";
const PRECACHE = [
  "index.html",
  "subject.html",
  "biology.html",
  "chemistry.html",
  "physics.html",
  "maths.html",
  "ict.html",
  "general.html",
  "technology.html",
  "biological.html",
  "physical.html",
  "commerce.html",
  "arts.html",
  "ads.html",
  "doubts.html",
  "saved.html",
  "about.html",
  "faq.html",
  "contact.html",
  "privacy.html",
  "terms.html",
  "offline.html",
  "404.html",
  "assets/css/1151d15e6a.css",
  "assets/css/2948acef50.css",
  "assets/css/33f931948b.css",
  "assets/css/408ecf0eeb.css",
  "assets/css/54dee5d219.css",
  "assets/css/5fed76c152.css",
  "assets/css/6d380fe5bc.css",
  "assets/css/8803b78b2a.css",
  "assets/css/a61893e040.css",
  "assets/css/bdff2e80e0.css",
  "assets/css/d655539432.css",
  "assets/css/da75ea42ed.css",
  "assets/css/fe2c53b947.css",
  "assets/css/site-extra.css",
  "assets/css/theme.css",
  "assets/img/apple-touch-icon.png",
  "assets/img/favicon.png",
  "assets/img/icon-192.png",
  "assets/img/icon-512.png",
  "assets/img/icon-maskable-512.png",
  "assets/img/seh-logo-circle.png",
  "assets/js/core.js",
  "assets/js/fx.js",
  "assets/js/newyear.js",
  "assets/js/ads-promo.js",
  "assets/js/site-ui.js",
  "assets/js/subjects.js",
  "assets/smart-education-hub-logo.png"
];
const SHELL = VERSION + "-shell", RUNTIME = VERSION + "-runtime";

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => Promise.all(PRECACHE.map((u) => c.add(u).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.indexOf(VERSION) !== 0).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

function networkFirst(req, fallbackUrl) {
  return fetch(req).then((res) => {
    if (res && res.ok) { const copy = res.clone(); caches.open(RUNTIME).then((c) => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || (fallbackUrl ? caches.match(fallbackUrl) : Response.error())));
}
function staleWhileRevalidate(req) {
  return caches.match(req).then((hit) => {
    const net = fetch(req).then((res) => { if (res && (res.ok || res.type === "opaque")) { const copy = res.clone(); caches.open(RUNTIME).then((c) => c.put(req, copy)); } return res; }).catch(() => hit);
    return hit || net;
  });
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isFont = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (!sameOrigin && !isFont) return;
  if (isFont) { e.respondWith(staleWhileRevalidate(req)); return; }
  if (req.mode === "navigate") { e.respondWith(networkFirst(req, "offline.html")); return; }
  if (/\.json$/.test(url.pathname)) { e.respondWith(networkFirst(req)); return; }
  e.respondWith(staleWhileRevalidate(req));
});
