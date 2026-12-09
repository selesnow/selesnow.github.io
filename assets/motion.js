// Микродвижения сайта (идеи из transitions.dev): перетекающие пилюли языка и
// фильтров, pop-in счётчиков, stagger карточек. Подключается после site.js.
(function () {
    'use strict';

    // ---- Перетекающая пилюля под активным языком ----
    function initLangPill() {
        var sw = document.querySelector('.lang-switcher');
        if (!sw) return;
        var pill = sw.querySelector('.lang-pill');
        if (!pill) {
            pill = document.createElement('span');
            pill.className = 'lang-pill';
            pill.setAttribute('aria-hidden', 'true');
            sw.insertBefore(pill, sw.firstChild);
        }

        var firstPlace = true;
        function place() {
            var active = sw.querySelector('button.active');
            if (!active || !active.offsetWidth) {
                pill.style.opacity = '0';
                return;
            }
            if (firstPlace) pill.style.transition = 'none';
            sw.classList.add('has-pill');
            pill.style.width = active.offsetWidth + 'px';
            pill.style.height = active.offsetHeight + 'px';
            pill.style.transform = 'translate(' + active.offsetLeft + 'px,' + active.offsetTop + 'px)';
            if (firstPlace) {
                void pill.offsetWidth;
                pill.style.transition = '';
                firstPlace = false;
            }
        }

        place();
        // changeLang() меняет класс active у кнопок — следим и переставляем пилюлю.
        if ('MutationObserver' in window) {
            var obs = new MutationObserver(place);
            sw.querySelectorAll('button').forEach(function (b) {
                obs.observe(b, { attributes: true, attributeFilter: ['class'] });
            });
        }
        window.addEventListener('resize', place);
        window.addEventListener('load', place);
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
        setTimeout(place, 300);
    }

    // ---- Перетекающая пилюля у групп фильтров ----
    var filterPlacers = [];

    function initFilterPills() {
        var groups = {};
        document.querySelectorAll('[data-filter-group]').forEach(function (b) {
            var g = b.dataset.filterGroup;
            (groups[g] = groups[g] || []).push(b);
        });

        Object.keys(groups).forEach(function (g) {
            var btns = groups[g];
            var wrap = btns[0].parentElement;
            if (!wrap) return;
            if (btns.some(function (b) { return b.parentElement !== wrap; })) return;

            wrap.classList.add('m-filter-wrap');
            var pill = wrap.querySelector('.m-filter-pill');
            if (!pill) {
                pill = document.createElement('span');
                pill.className = 'm-filter-pill';
                pill.setAttribute('aria-hidden', 'true');
                wrap.insertBefore(pill, wrap.firstChild);
            }

            var firstPlace = true;
            function place() {
                var active = btns.find(function (b) { return b.classList.contains('active'); });
                if (!active || !active.offsetWidth) {
                    pill.style.opacity = '0';
                    return;
                }
                if (firstPlace) pill.style.transition = 'none';
                wrap.classList.add('has-pill');
                pill.style.width = active.offsetWidth + 'px';
                pill.style.height = active.offsetHeight + 'px';
                pill.style.transform = 'translate(' + active.offsetLeft + 'px,' + active.offsetTop + 'px)';
                if (firstPlace) {
                    void pill.offsetWidth;
                    pill.style.transition = '';
                    firstPlace = false;
                }
            }

            filterPlacers.push(place);
            place();
            btns.forEach(function (b) {
                b.addEventListener('click', function () { requestAnimationFrame(place); });
            });
        });
    }

    // ---- Stagger карточек после смены фильтра ----
    function initFilterStagger() {
        var items = Array.prototype.slice.call(document.querySelectorAll('[data-filter-item]'));
        if (!items.length) return;
        document.querySelectorAll('[data-filter-group]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                requestAnimationFrame(function () {
                    var visible = items.filter(function (el) { return !el.classList.contains('is-hidden'); });
                    visible.forEach(function (el, i) {
                        el.classList.remove('m-stagger-in');
                        void el.offsetWidth;
                        el.style.animationDelay = Math.min(i * 30, 300) + 'ms';
                        el.classList.add('m-stagger-in');
                    });
                });
            });
        });
    }

    // ---- Pop-in меняющихся счётчиков ----
    function initNumberPops() {
        var sel = '#hero-downloads:not([data-stat]), #total-downloads, .star-count, .download-count, .js-dl-total, .js-stars';
        var nodes = document.querySelectorAll(sel);
        if (!nodes.length) return;

        function pop(el) {
            var now = Date.now();
            if (el._lastPop && now - el._lastPop < 900) return;
            el._lastPop = now;
            el.classList.remove('m-num-pop');
            void el.offsetWidth;
            el.classList.add('m-num-pop');
        }

        // Первое появление в кадре — тоже проигрываем pop, чтобы эффект было
        // видно при прокрутке, а не только в момент загрузки данных.
        if ('IntersectionObserver' in window) {
            var io = new IntersectionObserver(function (entries) {
                entries.forEach(function (e) {
                    if (e.isIntersecting) { pop(e.target); io.unobserve(e.target); }
                });
            }, { threshold: 0.6 });
            nodes.forEach(function (el) { io.observe(el); });
        }

        // Обновление значения из stats.json — проигрываем снова.
        if ('MutationObserver' in window) {
            var obs = new MutationObserver(function (muts) {
                muts.forEach(function (m) {
                    var el = m.target.nodeType === 3 ? m.target.parentElement : m.target;
                    if (el) pop(el);
                });
            });
            nodes.forEach(function (el) {
                obs.observe(el, { childList: true, characterData: true, subtree: true });
            });
        }
    }

    // ---- P26: спиннинг-счётчик главных чисел (барабан 0–9) ----
    var REEL_STEP = 50 * Math.PI / 180;
    var REEL_ENTER_MS = 120;
    var REEL_FADE_END = 1.8;
    var REEL_LAND_AT = 0.6;
    var REEL_ARRIVE_AT = 0.29;
    var REEL_CLEAR_MS = 200;
    var REEL_DAMP = 3;
    var REEL_FREQ = 3;

    function reelSmooth(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
    function reelWave(s) {
        if (s >= 1) return 0;
        return Math.exp(-REEL_DAMP * s) * Math.cos(REEL_FREQ * Math.PI * s) * (1 - s);
    }
    var REEL_TROUGH = (function () {
        var lo = 0;
        for (var i = 1; i < 400; i++) lo = Math.min(lo, reelWave(i / 400));
        return -lo;
    })();

    function reelBuild(el, str) {
        el.textContent = '';
        var cols = [];
        for (var c = 0; c < str.length; c++) {
            var ch = str[c];
            if (ch >= '0' && ch <= '9') {
                var col = document.createElement('span');
                col.className = 'm-reel-col';
                col.setAttribute('aria-hidden', 'true');
                var sizer = document.createElement('span');
                sizer.className = 'm-reel-sizer';
                sizer.textContent = '0';
                col.appendChild(sizer);
                var cells = [];
                for (var k = 0; k < 10; k++) {
                    var cell = document.createElement('span');
                    cell.className = 'm-reel-digit';
                    cell.textContent = String(k);
                    col.appendChild(cell);
                    cells.push(cell);
                }
                el.appendChild(col);
                cols.push({ cells: cells, digit: +ch });
            } else {
                var sep = document.createElement('span');
                sep.className = 'm-reel-sep';
                sep.setAttribute('aria-hidden', 'true');
                // Неразрывный пробел: обычный пробел в flex-элементе не рендерится.
                sep.textContent = ch === ' ' ? '\u00A0' : ch;
                el.appendChild(sep);
            }
        }
        return cols;
    }

    function reelRest(col, digit) {
        col.cells.forEach(function (cell, d) {
            cell.style.transform = 'none';
            cell.style.filter = 'none';
            cell.style.zIndex = '';
            cell.style.opacity = d === digit ? '1' : '0';
        });
    }

    function reelLook(dist, middle, o) {
        var angle = Math.min(dist * REEL_STEP, Math.PI / 2);
        var face = (Math.cos(angle) - Math.cos(REEL_STEP)) / (1 - Math.cos(REEL_STEP));
        return {
            angle: angle,
            scale: o.sideScale + (middle - o.sideScale) * face,
            back: dist <= 1
                ? 1 + (o.sideOpacity - 1) * dist
                : o.sideOpacity * (1 - (dist - 1) / (REEL_FADE_END - 1))
        };
    }

    function reelPlace(col, pos, spread, middle, o, land) {
        var radius = o.offset / Math.sin(REEL_STEP);
        col.cells.forEach(function (cell, d) {
            var p = ((d - pos) % 10 + 10) % 10;
            if (p > 5) p -= 10;
            var dist = Math.abs(p);
            if (dist >= REEL_FADE_END) { cell.style.opacity = '0'; return; }
            var look = reelLook(dist, middle, o);
            var y = (p < 0 ? 1 : -1) * radius * Math.sin(look.angle);
            var blur = (o.centerBlur + (o.sideBlur - o.centerBlur) * Math.min(dist, 1)) * spread;
            var away = Math.max(0, Math.min(1, (dist - 0.3) / 0.5));
            var opacity = look.back * (1 - (1 - spread) * away);
            var scale = look.scale;
            var z = 100 - Math.round(dist * 10);
            if (land && d === col.digit) {
                y = y * land.arrive + land.lift;
                scale = land.scale;
                opacity = land.opacity;
                z = 200;
            }
            cell.style.transform = 'translateY(' + y.toFixed(2) + 'px) scale(' + scale.toFixed(4) + ')';
            cell.style.filter = blur > 0.01 ? 'blur(' + blur.toFixed(2) + 'px)' : 'none';
            cell.style.opacity = opacity.toFixed(3);
            cell.style.zIndex = String(z);
        });
    }

    function reelCurve() {
        var n = [0.35, -0.02, 0.43, 1];
        function at(a, b, t) { return 3 * a * t * (1 - t) * (1 - t) + 3 * b * t * t * (1 - t) + t * t * t; }
        return function (x) {
            if (x <= 0) return 0;
            if (x >= 1) return 1;
            var lo = 0, hi = 1, t = x;
            for (var i = 0; i < 20; i++) {
                if (at(n[0], n[2], t) < x) lo = t; else hi = t;
                t = (lo + hi) / 2;
            }
            return at(n[1], n[3], t);
        };
    }

    function reelSpin(el, str, reduce) {
        if (!/[0-9]/.test(str)) return;
        if (/[-–—]/.test(str)) return; // диапазоны («2019–2026») не крутим
        el.classList.add('m-reel');
        el.setAttribute('aria-label', str);
        el.dataset.reelValue = str;
        if (el._mReelRaf) cancelAnimationFrame(el._mReelRaf);
        var cols = reelBuild(el, str);
        if (reduce) {
            cols.forEach(function (c) { reelRest(c, c.digit); });
            return;
        }
        var fs = parseFloat(getComputedStyle(el).fontSize) || 32;
        var o = {
            offset: 0.52 * fs,
            sideScale: 0.7,
            sideBlur: 0.085 * fs,
            sideOpacity: 0.17,
            centerBlur: 0.042 * fs
        };
        var spins = 1, stepDur = 62, stagger = 55, anticDur = 100, landDur = 700;
        var anticScale = 0.94, anticLift = 0.125 * fs, landPeak = 1.03, centerScale = 0.9;
        var ease = reelCurve();
        cols.forEach(function (c) { c.from = 0; reelRest(c, 0); });

        // Страховка: если rAF вкладки приостановлен, числа всё равно
        // доедут до целевого значения, а не останутся на нулях.
        var maxEnd = 0;
        cols.forEach(function (c, i) {
            var total = spins * 10 + ((c.digit - c.from + 10) % 10);
            maxEnd = Math.max(maxEnd, i * stagger + total * stepDur + anticDur + landDur);
        });
        function finish() {
            cols.forEach(function (c) { if (!c.done) { reelRest(c, c.digit); c.done = true; } });
            if (el._mReelRaf) { cancelAnimationFrame(el._mReelRaf); el._mReelRaf = null; }
            if (el._mReelGuard) { clearTimeout(el._mReelGuard); el._mReelGuard = null; }
        }
        if (el._mReelGuard) clearTimeout(el._mReelGuard);
        el._mReelGuard = setTimeout(finish, maxEnd + 800);

        var t0 = performance.now();
        (function tick() {
            var t = performance.now() - t0;
            var running = false;
            cols.forEach(function (c, i) {
                if (c.done) return;
                var local = t - i * stagger;
                if (local <= 0) { running = true; return; }
                var total = spins * 10 + ((c.digit - c.from + 10) % 10);
                var pos = c.from + total * ease(local / (total * stepDur));
                var enter = Math.min(1, local / REEL_ENTER_MS);
                if (c.landAt === undefined && c.from + total - pos < REEL_LAND_AT) c.landAt = t;
                var since = c.landAt === undefined ? -1 : t - c.landAt;
                if (since >= anticDur + landDur) { reelRest(c, c.digit); c.done = true; return; }
                running = true;
                var middle = 1 + (centerScale - 1) * enter;
                var spread = enter, land = null;
                if (since >= 0) {
                    if (!c.landFrom) c.landFrom = reelLook(c.from + total - pos, middle, o);
                    var arrive = 1 - reelSmooth(since / (anticDur + landDur * REEL_ARRIVE_AT));
                    if (since < anticDur) {
                        var a = reelSmooth(since / anticDur);
                        land = {
                            scale: c.landFrom.scale + (anticScale - c.landFrom.scale) * a,
                            lift: -anticLift * a,
                            opacity: c.landFrom.back + (1 - c.landFrom.back) * a,
                            arrive: arrive
                        };
                    } else {
                        var sp = since - anticDur, sn = sp / landDur, w = reelWave(sn);
                        land = {
                            scale: sn < 1 / (2 * REEL_FREQ)
                                ? 1 + (anticScale - 1) * w
                                : 1 - (landPeak - 1) * w / REEL_TROUGH,
                            lift: -anticLift * w,
                            opacity: 1,
                            arrive: arrive
                        };
                        spread = 1 - Math.min(1, sp / REEL_CLEAR_MS);
                    }
                }
                reelPlace(c, pos, spread, middle, o, land);
            });
            if (running) {
                el._mReelRaf = requestAnimationFrame(tick);
            } else {
                el._mReelRaf = null;
                if (el._mReelGuard) { clearTimeout(el._mReelGuard); el._mReelGuard = null; }
            }
        })();
    }

    function initStats() {
        var els = Array.prototype.slice.call(document.querySelectorAll('[data-stat]'));
        if (!els.length) return;
        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        els.forEach(function (el) {
            var dynamic = el.hasAttribute('data-stat-dynamic');
            var started = false, timer = 0;
            el._reelStart = function () {
                if (started) return;
                if (dynamic) {
                    if (!timer) timer = setTimeout(start, 900);
                } else {
                    start();
                }
            };
            function start() {
                if (started) return;
                started = true;
                var txt = (el.textContent || '').trim();
                if (txt) reelSpin(el, txt, reduce);
            }
        });

        function inView(el) {
            var r = el.getBoundingClientRect();
            var h = window.innerHeight || document.documentElement.clientHeight || 0;
            return r.bottom > 40 && r.top < h - 40;
        }
        function check() {
            els.forEach(function (el) {
                if (!el._reelStart) return;
                if (inView(el)) el._reelStart();
            });
        }
        window.addEventListener('scroll', check, { passive: true });
        window.addEventListener('resize', check);
        window.addEventListener('load', check);
        setTimeout(check, 50);
    }

    // ---- Подписчики соцсетей на главной: реальные числа из *-stats.json ----
    function setLandingSubs(id, file) {
        var el = document.getElementById(id);
        if (!el || !window.fetch) return;
        fetch(file, { cache: 'no-store' })
            .then(function (r) { return r.ok ? r.json() : null; })
            .then(function (d) {
                if (d && typeof d.subscribers === 'number') {
                    el.textContent = String(d.subscribers).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
                }
            })
            .catch(function () {});
    }
    function initLandingSubs() {
        setLandingSubs('yt-subs-landing', 'assets/youtube-stats.json');
        setLandingSubs('tg-subs-landing', 'assets/telegram-stats.json');
    }

    function boot() {
        initLangPill();
        initFilterPills();
        initFilterStagger();
        initNumberPops();
        initLandingSubs();
        initStats();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
    window.addEventListener('resize', function () {
        filterPlacers.forEach(function (f) { f(); });
    });
})();
