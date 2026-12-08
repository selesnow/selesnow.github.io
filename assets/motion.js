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
        var sel = '#hero-downloads, #total-downloads, .star-count, .download-count, .js-dl-total, .js-stars';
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

    function boot() {
        initLangPill();
        initFilterPills();
        initFilterStagger();
        initNumberPops();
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
