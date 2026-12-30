/* SMART EDUCATION HUB - New Year 2027 countdown, wish banner and fireworks.
   Hides itself automatically after 7 January 2027 (Sri Lanka time). */
(function () {
  "use strict";
  var START = Date.parse("2027-01-01T00:00:00+05:30");
  var END = Date.parse("2027-01-08T00:00:00+05:30");
  if (Date.now() >= END) return;
  try { if (sessionStorage.getItem("seh-ny-closed")) return; } catch (e) {}
  var header = document.querySelector("header");
  if (!header) return;

  var box = document.createElement("div");
  box.setAttribute("role", "region");
  box.setAttribute("aria-label", "New Year 2027");
  box.style.cssText = "position:relative;text-align:center;padding:12px 44px;background:linear-gradient(90deg,#0f3345,#0b7a85,#0f3345);color:#fff;font-weight:600;line-height:1.5";
  var text = document.createElement("div");
  var close = document.createElement("button");
  close.type = "button";
  close.textContent = "\u00d7";
  close.setAttribute("aria-label", "Close");
  close.style.cssText = "position:absolute;right:8px;top:50%;transform:translateY(-50%);background:transparent;border:0;color:#fff;font-size:24px;cursor:pointer;padding:4px 10px";
  box.appendChild(text);
  box.appendChild(close);
  header.parentNode.insertBefore(box, header.nextSibling);

  var timer, celebrated = false;
  close.addEventListener("click", function () {
    clearInterval(timer);
    box.remove();
    try { sessionStorage.setItem("seh-ny-closed", "1"); } catch (e) {}
  });

  function two(n) { return (n < 10 ? "0" : "") + n; }

  function tick() {
    var left = Math.ceil((START - Date.now()) / 1000);
    if (left > 0) {
      var d = Math.floor(left / 86400), h = Math.floor(left % 86400 / 3600), m = Math.floor(left % 3600 / 60), s = left % 60;
      text.textContent = "\u23F3 2027 பிறக்க இன்னும் " + (d ? d + " நாள் " : "") + two(h) + ":" + two(m) + ":" + two(s);
    } else if (!celebrated) {
      celebrated = true;
      clearInterval(timer);
      text.textContent = "\uD83C\uDF89 இனிய புத்தாண்டு வாழ்த்துகள் 2027! · Happy New Year! · සුභ නව වසරක් වේවා!";
      fireworks();
    }
  }

  function fireworks() {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var c = document.createElement("canvas"), x = c.getContext("2d");
    if (!x) return;
    c.setAttribute("aria-hidden", "true");
    c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999";
    var w = window.innerWidth, h = window.innerHeight;
    c.width = w; c.height = h;
    document.body.appendChild(c);
    var parts = [], colors = ["#ffd166", "#ef476f", "#06d6a0", "#4fd1c5", "#f78c6b"], began = Date.now(), last = 0;
    function burst() {
      var bx = w * (0.15 + Math.random() * 0.7), by = h * (0.15 + Math.random() * 0.35);
      var col = colors[Math.floor(Math.random() * colors.length)];
      for (var i = 0; i < 60; i++) {
        var a = Math.PI * 2 * i / 60, v = 1.5 + Math.random() * 3.5;
        parts.push({ x: bx, y: by, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, col: col });
      }
    }
    (function frame() {
      var now = Date.now();
      if (now - began < 6000 && now - last > 450) { burst(); last = now; }
      x.clearRect(0, 0, w, h);
      parts = parts.filter(function (p) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.04; p.life -= 0.012;
        if (p.life <= 0) return false;
        x.globalAlpha = p.life; x.fillStyle = p.col;
        x.beginPath(); x.arc(p.x, p.y, 2.5, 0, Math.PI * 2); x.fill();
        return true;
      });
      if (parts.length || now - began < 6000) requestAnimationFrame(frame); else c.remove();
    })();
  }

  timer = setInterval(tick, 1000);
  tick();
})();
