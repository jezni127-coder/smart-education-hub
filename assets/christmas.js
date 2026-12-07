/*
 * Christmas season theme – lights, snow, Santa sleigh, click sparkles, 🎄 dock with countdown and the 25-day gift calendar.
 * Config: window.XMAS (App\Support\Christmas::config). ES5 on purpose: old Android WebViews / the store app.
 * Re-mounts after Livewire wire:navigate (admin panel) because the <body> is replaced there.
 */
(function () {
    'use strict';
    var C = window.XMAS;
    if (!C || window.__xmasLoaded) return;
    window.__xmasLoaded = true;

    var doc = document;
    var reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var small = !!(window.matchMedia && window.matchMedia('(max-width: 640px)').matches);
    var isAdmin = C.area === 'admin';

    /* ---------------- storage ---------------- */
    function load(k, d) { try { var v = localStorage.getItem('xmas-' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
    function save(k, v) { try { localStorage.setItem('xmas-' + k, JSON.stringify(v)); } catch (e) {} }

    function el(tag, cls, html) {
        var e = doc.createElement(tag);
        if (cls) e.className = cls;
        if (html !== undefined) e.innerHTML = html;
        return e;
    }
    function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
    function pad(n) { return (n < 10 ? '0' : '') + n; }

    /* ---------------- dates ---------------- */
    var todayParts = String(C.today).split('-'); // server date in Sri Lanka
    var tY = +todayParts[0], tM = +todayParts[1], tD = +todayParts[2];
    var xmasAt = Date.parse(C.christmas);
    // gift calendar year: December of this season (in January the boxes of last December stay open)
    var calYear = tM === 1 ? tY - 1 : tY;

    function dayUnlocked(d) {
        if (tY > calYear) return true;          // January: all open
        if (tM !== 12) return false;            // theme switched on before December
        return tD >= d;
    }

    function remaining() {
        var ms = xmasAt - Date.now();
        if (isNaN(ms) || ms <= 0) return null;
        var s = Math.floor(ms / 1000);
        return { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
    }

    /* ---------------- toast + confetti + sparkles ---------------- */
    var toastTimer;
    function toast(emoji, html, ms) {
        var t = doc.querySelector('.xm-toast');
        if (!t) { t = el('div', 'xm-toast'); t.setAttribute('role', 'status'); doc.body.appendChild(t); }
        t.innerHTML = '<span class="xm-t-emoji">' + emoji + '</span><span>' + html + '</span>';
        // reflow so the transition replays
        void t.offsetWidth;
        t.className = 'xm-toast xm-show';
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { t.className = 'xm-toast'; }, ms || 4200);
    }

    var COLORS = ['#ef4444', '#22c55e', '#facc15', '#ffffff', '#38bdf8', '#f472b6'];
    function confetti(n) {
        if (reduced) return;
        n = n || 70;
        for (var i = 0; i < n; i++) {
            var c = el('i', 'xm-confetti');
            c.style.left = (Math.random() * 100) + 'vw';
            c.style.background = COLORS[i % COLORS.length];
            c.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px');
            c.style.setProperty('--r', (Math.random() * 900 + 200) + 'deg');
            c.style.setProperty('--t', (Math.random() * 1.4 + 2) + 's');
            c.style.animationDelay = (Math.random() * .35) + 's';
            doc.body.appendChild(c);
            (function (c) { setTimeout(function () { c.parentNode && c.parentNode.removeChild(c); }, 4200); })(c);
        }
    }

    var SPARKS = ['❄', '✦', '✨', '❅', '⭐'];
    function sparkle(x, y) {
        for (var i = 0; i < 7; i++) {
            var s = el('span', 'xm-spark', SPARKS[Math.floor(Math.random() * SPARKS.length)]);
            var a = (Math.PI * 2 * i) / 7 + Math.random() * .5, r = 28 + Math.random() * 30;
            s.style.left = (x - 7) + 'px';
            s.style.top = (y - 7) + 'px';
            s.style.color = COLORS[i % 3 === 0 ? 2 : (i % 2 ? 3 : 0)];
            s.style.setProperty('--dx', Math.cos(a) * r + 'px');
            s.style.setProperty('--dy', Math.sin(a) * r + 'px');
            doc.body.appendChild(s);
            (function (s) { setTimeout(function () { s.parentNode && s.parentNode.removeChild(s); }, 950); })(s);
        }
    }

    function copyCode(btn) {
        var code = btn.getAttribute('data-xmas-copy');
        var done = function () { var t = btn.textContent; btn.textContent = 'Copied!'; setTimeout(function () { btn.textContent = t; }, 1400); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(done, done);
        else { var i = doc.createElement('input'); i.value = code; doc.body.appendChild(i); i.select(); try { doc.execCommand('copy'); } catch (e) {} doc.body.removeChild(i); done(); }
    }

    function promoHtml() {
        if (!C.promo) return '';
        return '<div class="xm-r-promo">🎁 Christmas offer: <b>' + esc(C.promo.label) + ' OFF</b> with code<br>' +
            '<button type="button" class="xm-copy" data-xmas-copy="' + esc(C.promo.code) + '">' + esc(C.promo.code) + '</button></div>';
    }

    /* ---------------- string lights ---------------- */
    function buildLights() {
        var w = Math.max(320, window.innerWidth || 1024);
        var gap = small ? 34 : 46, n = Math.ceil(w / gap) + 1;
        var box = el('div', 'xm-lights');
        box.setAttribute('aria-hidden', 'true');
        // sagging wire between bulbs
        var d = 'M0 4';
        for (var i = 0; i < n; i++) d += ' Q' + (i * gap + gap / 2) + ' 14 ' + ((i + 1) * gap) + ' 4';
        box.innerHTML = '<svg class="xm-wire" viewBox="0 0 ' + (n * gap) + ' 26" preserveAspectRatio="none" style="width:' + (n * gap) + 'px"><path d="' + d + '" fill="none" stroke="#3f3f46" stroke-width="1.6"/></svg>';
        for (var j = 0; j < n; j++) {
            var b = el('i', 'xm-bulb c' + (j % 5));
            b.style.left = (j * gap + gap / 2) + 'px';
            b.style.animationDelay = (-(j % 7) * .35) + 's, ' + (-(j % 5) * .7) + 's';
            box.appendChild(b);
        }
        return box;
    }

    /* ---------------- snow ---------------- */
    var snow = { canvas: null, ctx: null, flakes: [], raf: 0, on: false };
    // a special day with its own snow (Christmas Day in Admin → Special Days) already covers the page
    function specialDaySnow() {
        var sd = window.SPECIAL_DAYS, d = sd && sd.days;
        if (!d) return false;
        for (var i = 0; i < d.length; i++) if (d[i] && d[i].animation === 'snow') return true;
        return false;
    }
    function snowWanted() { return C.snow && !reduced && load('snow', true) !== false && !specialDaySnow(); }

    function snowStart() {
        if (snow.on || !snowWanted()) return;
        var cv = doc.querySelector('.xm-snow');
        if (!cv) { cv = el('canvas', 'xm-snow'); cv.setAttribute('aria-hidden', 'true'); doc.body.appendChild(cv); }
        snow.canvas = cv; snow.ctx = cv.getContext('2d');
        if (!snow.ctx) return;
        snowResize();
        var count = isAdmin ? 35 : (small ? 45 : Math.min(130, Math.round(window.innerWidth / 11)));
        snow.flakes = [];
        for (var i = 0; i < count; i++) snow.flakes.push(newFlake(true));
        snow.on = true;
        tick();
    }
    function snowStop() {
        snow.on = false;
        cancelAnimationFrame(snow.raf);
        if (snow.canvas && snow.canvas.parentNode) snow.canvas.parentNode.removeChild(snow.canvas);
        snow.canvas = null;
    }
    function snowResize() {
        if (!snow.canvas) return;
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        snow.w = window.innerWidth; snow.h = window.innerHeight;
        snow.canvas.width = snow.w * dpr; snow.canvas.height = snow.h * dpr;
        snow.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function newFlake(anywhere) {
        var r = Math.random() * 2.6 + .8;
        return { x: Math.random() * (snow.w || 1000), y: anywhere ? Math.random() * (snow.h || 800) : -10, r: r, vy: r * .35 + .25, sw: Math.random() * Math.PI * 2, ss: Math.random() * .02 + .005, o: Math.random() * .5 + (isAdmin ? .25 : .45) };
    }
    function tick() {
        if (!snow.on) return;
        var ctx = snow.ctx, f, i;
        ctx.clearRect(0, 0, snow.w, snow.h);
        ctx.fillStyle = '#fff';
        for (i = 0; i < snow.flakes.length; i++) {
            f = snow.flakes[i];
            f.sw += f.ss; f.y += f.vy; f.x += Math.sin(f.sw) * .5;
            if (f.y > snow.h + 5) { snow.flakes[i] = newFlake(false); continue; }
            ctx.globalAlpha = f.o;
            ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.2832); ctx.fill();
        }
        ctx.globalAlpha = 1;
        snow.raf = requestAnimationFrame(tick);
    }

    /* ---------------- Santa sleigh ---------------- */
    var sleighTimer;
    function scheduleSleigh(first) {
        clearTimeout(sleighTimer);
        if (!C.sleigh || reduced) return;
        sleighTimer = setTimeout(flySleigh, first ? 9000 : 45000 + Math.random() * 35000);
    }
    function flySleigh() {
        if (doc.hidden || doc.querySelector('.xm-sleigh') || doc.querySelector('.xm-modal')) return scheduleSleigh(false);
        var s = el('button', 'xm-sleigh', '<i class="xm-dust"></i><span>🎅</span><span class="xm-flip">🛷</span><span class="xm-flip">🦌</span><span class="xm-flip">🦌</span>');
        s.type = 'button';
        s.setAttribute('aria-label', 'Catch Santa for a surprise');
        s.title = 'Catch Santa!';
        s.addEventListener('click', function (e) {
            e.stopPropagation();
            if (s.className.indexOf('xm-caught') > -1) return;
            s.className += ' xm-caught';
            var n = (load('santa', 0) || 0) + 1;
            save('santa', n);
            confetti(90);
            var msg = '<b>Ho ho ho! You caught Santa!</b> (' + n + (n === 1 ? ' time' : ' times') + ')';
            if (C.promo) msg += '<br>Your gift: <code>' + esc(C.promo.code) + '</code> – ' + esc(C.promo.label) + ' off';
            toast('🎅', msg, 6500);
            updateDock();
            setTimeout(function () { s.parentNode && s.parentNode.removeChild(s); }, 1600);
        });
        s.addEventListener('animationend', function (e) { if (e.animationName === 'xm-fly' && s.parentNode) s.parentNode.removeChild(s); });
        doc.body.appendChild(s);
        scheduleSleigh(false);
    }

    /* ---------------- gift calendar ---------------- */
    function opened() { var o = load('gifts-' + calYear, []); return o && o.length !== undefined ? o : []; }
    function unopenedToday() {
        if (!C.gifts || !C.gifts.length) return 0;
        var o = opened(), n = 0;
        for (var d = 1; d <= 25; d++) if (dayUnlocked(d) && o.indexOf(d) === -1) n++;
        return n;
    }

    function renderCalendar(host) {
        if (!C.gifts || !C.gifts.length) { host.innerHTML = ''; return; }
        var o = opened(), html = '<div class="xm-cal">';
        for (var d = 1; d <= 25; d++) {
            var open = o.indexOf(d) > -1, unlocked = dayUnlocked(d), isToday = tM === 12 && tY === calYear && tD === d;
            var cls = 'xm-gift' + (open ? ' xm-opened' : '') + (isToday && !open ? ' xm-today' : '');
            html += '<button type="button" class="' + cls + '" data-xmas-day="' + d + '"' + (unlocked ? '' : ' data-locked="1" aria-disabled="true"') +
                ' aria-label="Gift ' + d + (unlocked ? (open ? ' (opened)' : '') : ' (opens on ' + d + ' December)') + '">' +
                '<span class="xm-box">' + (open ? '<span class="xm-emo">' + C.gifts[d - 1].emoji + '</span>' : '') + '</span>' +
                '<span class="xm-bow"></span><span class="xm-num">' + d + '</span>' + (unlocked ? '' : '<span class="xm-lock">🔒</span>') + '</button>';
        }
        html += '</div><div class="xm-reveal-slot"></div>';
        host.innerHTML = html;
    }

    function revealHtml(d) {
        var g = C.gifts[d - 1];
        var promo = C.promo && (d % 5 === 0 || d === 24 || d === 25) ? promoHtml() : '';
        return '<div class="xm-reveal"><div class="xm-r-emoji">' + g.emoji + '</div><div class="xm-r-day">Gift ' + d + ' · ' + d + ' December</div>' +
            '<div class="xm-r-title">' + esc(g.title) + '</div><div class="xm-r-text">' + esc(g.text) + '</div>' + promo + '</div>';
    }

    function openGift(btn) {
        var d = +btn.getAttribute('data-xmas-day');
        if (!d || btn.getAttribute('data-locked')) {
            toast('🔒', 'This gift opens on <b>' + d + ' December</b>. Come back then!');
            return;
        }
        var host = btn.closest ? btn.closest('[data-xmas-calendar]') : null;
        var o = opened(), first = o.indexOf(d) === -1;
        var show = function () {
            if (first) { o.push(d); save('gifts-' + calYear, o); }
            if (host) renderCalendar(host);
            var slot = host && host.querySelector('.xm-reveal-slot');
            if (slot) { slot.innerHTML = revealHtml(d); if (slot.scrollIntoView && host.getAttribute('data-xmas-calendar') === 'inline') slot.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
            if (first) confetti(60);
            updateDock();
        };
        if (first && !reduced) { btn.className += ' xm-opening'; setTimeout(show, 450); } else show();
    }

    function openCalendarModal() {
        if (!C.gifts || !C.gifts.length) return;
        closeModal();
        var m = el('div', 'xm-modal');
        m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'Christmas gift calendar');
        var left = unopenedToday();
        m.innerHTML = '<div class="xm-modal-card"><button type="button" class="xm-close" aria-label="Close">×</button>' +
            '<h3>🎁 Christmas Gift Calendar</h3><div class="xm-sub">' +
            (tM === 12 || tY > calYear ? 'A new surprise every day from 1 to 25 December. ' + (left ? '<b style="color:#fde68a">' + left + ' gift' + (left === 1 ? '' : 's') + ' waiting for you!</b>' : 'You have opened every gift so far – see you tomorrow!') : 'The first gift opens on 1 December.') +
            '</div><div data-xmas-calendar="modal"></div></div>';
        doc.body.appendChild(m);
        renderCalendar(m.querySelector('[data-xmas-calendar]'));
        m.addEventListener('click', function (e) { if (e.target === m || (e.target.className && String(e.target.className).indexOf('xm-close') > -1)) closeModal(); });
        var x = m.querySelector('.xm-close'); x && x.focus();
    }
    function closeModal() { var m = doc.querySelector('.xm-modal'); if (m && m.parentNode) m.parentNode.removeChild(m); }

    /* ---------------- countdowns ---------------- */
    function updateCountdowns() {
        var r = remaining();
        var list = doc.querySelectorAll('[data-xmas-countdown]');
        for (var i = 0; i < list.length; i++) {
            var box = list[i];
            if (!r) {
                if (box.getAttribute('data-done') !== '1') { box.setAttribute('data-done', '1'); box.className += ' xm-done'; box.innerHTML = '🎅 Merry Christmas!'; }
                continue;
            }
            var u = box.querySelectorAll('[data-u]');
            for (var j = 0; j < u.length; j++) {
                var k = u[j].getAttribute('data-u');
                u[j].textContent = k === 'd' ? r.d : pad(r[k]);
            }
        }
    }

    /* ---------------- dock ---------------- */
    function cdHtml() {
        return '<div class="xm-mini-cd" data-xmas-countdown><div><b data-u="d">0</b><span>Days</span></div><div><b data-u="h">00</b><span>Hrs</span></div><div><b data-u="m">00</b><span>Min</span></div><div><b data-u="s">00</b><span>Sec</span></div></div>';
    }
    function buildDock() {
        var d = el('div', 'xm-dock');
        var hasGifts = C.gifts && C.gifts.length;
        var greet = C.name ? 'Merry Christmas, ' + esc(C.name) + '!' : esc(C.title || 'Merry Christmas!');
        d.innerHTML =
            '<div class="xm-panel" role="dialog" aria-label="Christmas">' +
            '<h4>🎄 ' + greet + '</h4><div class="xm-sub">Countdown to Christmas Day</div>' + cdHtml() +
            (C.snow && !reduced ? '<div class="xm-row"><span>❄️ Falling snow</span><button type="button" class="xm-switch" role="switch" data-xmas-snow aria-label="Falling snow"></button></div>' : '') +
            (hasGifts ? '<button type="button" class="xm-btn" data-xmas-open-gifts>🎁 Open today\'s gift</button>' : '') +
            (C.offersUrl ? '<a class="xm-btn xm-red" href="' + esc(C.offersUrl) + '">🏷️ Christmas offers</a>' : '') +
            (C.sleigh ? '<div class="xm-sub" style="margin-top:10px;text-align:center" data-xmas-santa></div>' : '') +
            '</div>' +
            '<button type="button" class="xm-fab" aria-label="Christmas menu" aria-expanded="false"><span class="xm-ring"></span>🎄<span class="xm-badge" hidden></span></button>';
        return d;
    }
    function updateDock() {
        var d = doc.querySelector('.xm-dock');
        if (!d) return;
        var badge = d.querySelector('.xm-badge'), n = unopenedToday();
        if (badge) { if (n) { badge.hidden = false; badge.textContent = n > 9 ? '9+' : n; } else badge.hidden = true; }
        var sw = d.querySelector('[data-xmas-snow]');
        if (sw) sw.setAttribute('aria-checked', snowWanted() ? 'true' : 'false');
        var santa = d.querySelector('[data-xmas-santa]');
        if (santa) { var c = load('santa', 0) || 0; santa.textContent = c ? '🎅 You caught Santa ' + c + (c === 1 ? ' time' : ' times') + '!' : '🛷 Watch the sky – catch Santa for a surprise!'; }
        if (doc.querySelector('.sd-chip') && d.className.indexOf('xm-up') === -1) d.className += ' xm-up';
    }

    /* ---------------- events (bound once) ---------------- */
    function onClick(e) {
        var t = e.target;
        if (!t || !t.closest) return;
        var b;
        if ((b = t.closest('[data-xmas-day]'))) { e.preventDefault(); openGift(b); return; }
        if ((b = t.closest('[data-xmas-copy]'))) { e.preventDefault(); copyCode(b); return; }
        if (t.closest('[data-xmas-open-gifts]')) { e.preventDefault(); closeDock(); openCalendarModal(); return; }
        if ((b = t.closest('[data-xmas-snow]'))) {
            var on = !snowWanted();
            save('snow', on);
            on ? snowStart() : snowStop();
            updateDock();
            return;
        }
        if ((b = t.closest('.xm-fab'))) {
            var dock = b.parentNode, open = dock.className.indexOf('xm-open') === -1;
            dock.className = open ? dock.className + ' xm-open' : dock.className.replace(' xm-open', '');
            b.setAttribute('aria-expanded', open ? 'true' : 'false');
            if (open) updateCountdowns();
            return;
        }
        if (!t.closest('.xm-dock')) closeDock();
        if (C.sparkles && !reduced && e.clientX && !t.closest('input, textarea, select, .xm-modal')) sparkle(e.clientX, e.clientY);
    }
    function closeDock() {
        var d = doc.querySelector('.xm-dock.xm-open');
        if (d) { d.className = d.className.replace(' xm-open', ''); var f = d.querySelector('.xm-fab'); f && f.setAttribute('aria-expanded', 'false'); }
    }

    var bound = false;
    function bindOnce() {
        if (bound) return;
        bound = true;
        doc.addEventListener('click', onClick);
        doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeModal(); closeDock(); } });
        var rt;
        window.addEventListener('resize', function () {
            clearTimeout(rt);
            rt = setTimeout(function () {
                snowResize();
                var l = doc.querySelector('.xm-lights');
                if (l && C.lights) l.parentNode.replaceChild(buildLights(), l);
            }, 200);
        });
        doc.addEventListener('visibilitychange', function () {
            if (doc.hidden) { cancelAnimationFrame(snow.raf); } else if (snow.on) { tick(); }
        });
        setInterval(updateCountdowns, 1000);
        scheduleSleigh(true);
        // admin panel: Livewire swaps the <body> on wire:navigate
        doc.addEventListener('livewire:navigated', function () { snow.on = false; cancelAnimationFrame(snow.raf); mount(); });
    }

    /* ---------------- mount ---------------- */
    function mount() {
        if (!doc.body) return;
        if (C.lights && !doc.querySelector('.xm-lights')) doc.body.appendChild(buildLights());
        if (!doc.querySelector('.xm-dock')) doc.body.appendChild(buildDock());
        snowStart();
        var cals = doc.querySelectorAll('[data-xmas-calendar="inline"]');
        for (var i = 0; i < cals.length; i++) renderCalendar(cals[i]);
        updateDock();
        updateCountdowns();
        bindOnce();
        // the special-day chip is added later by its own script
        setTimeout(updateDock, 1500);
    }

    window.Xmas = { openGifts: openCalendarModal, confetti: confetti, toast: toast };

    if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', mount); else mount();
})();
