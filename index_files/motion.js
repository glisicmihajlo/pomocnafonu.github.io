/* GSAP animacije: ulazak hero-a, kartice kurseva i brojači.
 * Učitava se posle gsap.min.js (CDN, defer). Ako GSAP ne stigne ili korisnik traži smanjen pokret,
 * ništa se ne menja i sav sadržaj ostaje vidljiv. */
(function () {
    var root = document.documentElement;
    // Inline skript u <head> drži hero skrivenim (.motion-wait) najviše 1.5s dok GSAP ne stigne.
    // Ako je to vreme isteklo, hero je već prikazan i ne animiramo ga ponovo (bez treptanja).
    var heroWaiting = root.classList.contains('motion-wait');
    function release() { root.classList.remove('motion-wait'); }

    if (!window.gsap) { release(); return; }

    // Približno --ease: cubic-bezier(0.2, 0.7, 0.2, 1) iz tokens.css
    var EASE = 'power3.out';
    var CLEAR = 'opacity,visibility,transform';

    var mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', function () {
        var cleanups = [];
        if (heroWaiting) hero();
        cards(cleanups);
        counters(cleanups);
        return function () { cleanups.forEach(function (fn) { fn(); }); };
    });
    release();

    /* ---------- Hero: tekst redom, pa vizual, pa trake sa činjenicama ---------- */
    function hero() {
        var head = document.querySelector('main .hero, main .page-head');
        if (!head) return;
        var text = head.querySelectorAll('.crumbs, .eyebrow, h1, .hero-lead, .hero-ctas, .hero-note, .filters');
        var side = head.querySelectorAll('.hero-grid > :nth-child(2)');
        var facts = head.querySelectorAll('.facts .fact');

        var tl = gsap.timeline({ defaults: { ease: EASE, duration: 0.45, clearProps: CLEAR } });
        if (text.length) tl.from(text, { autoAlpha: 0, y: 14, stagger: 0.06 });
        if (side.length) tl.from(side, { autoAlpha: 0, y: 20, duration: 0.6 }, text.length ? '<0.12' : 0);
        if (facts.length) tl.from(facts, { autoAlpha: 0, y: 10, stagger: 0.05 }, '<0.2');
    }

    /* ---------- Kartice kurseva: oznaka godine pa kartice, jedna za drugom ---------- */
    function cards(cleanups) {
        if (!('IntersectionObserver' in window)) return;
        var grids = document.querySelectorAll('.course-grid');
        if (!grids.length) return;

        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                io.unobserve(entry.target);
                var items = entry.target._motionItems;
                gsap.to(items, {
                    autoAlpha: 1, y: 0, duration: 0.45, ease: EASE, stagger: 0.07, clearProps: CLEAR
                });
            });
        }, { rootMargin: '0px 0px -8% 0px' });

        grids.forEach(function (grid) {
            var year = grid.closest('.year');
            // Godina više ne ulazi kao jedan blok (.reveal iz site.js): GSAP animira njene delove
            if (year) year.classList.remove('reveal', 'in');
            var label = year ? year.querySelector('.year-label') : null;
            var items = (label ? [label] : []).concat(Array.prototype.slice.call(grid.querySelectorAll('.course')));
            grid._motionItems = items;
            gsap.set(items, { autoAlpha: 0, y: 16 });
            // Skrivene grupe (filter na /kursevi) uđu tek kad se prikažu
            io.observe(grid);
        });

        cleanups.push(function () { io.disconnect(); });
    }

    /* ---------- Brojači: 427, „64h 32m”, 18 odbrojavaju kad se pojave ---------- */
    function counters(cleanups) {
        if (!('IntersectionObserver' in window)) return;
        var els = document.querySelectorAll('.prijemni-stats b, .score-foot b');
        if (!els.length) return;

        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                io.unobserve(entry.target);
                var el = entry.target, parts = el._motionParts, shown = el._motionShown;
                var state = { p: 0 };
                gsap.to(state, {
                    p: 1, duration: 0.9, ease: 'power2.out',
                    onUpdate: function () { shown.textContent = render(parts, state.p); }
                });
            });
        }, { rootMargin: '0px 0px -8% 0px' });

        els.forEach(function (el) {
            var original = el.textContent;
            var parts = original.split(/(\d+)/);
            if (parts.length < 2) return;
            el._motionParts = parts;
            el._motionOriginal = original;
            // Čitač ekrana uvek čuje konačnu vrednost; vidljivi broj odbrojava
            el.innerHTML = '';
            var shown = document.createElement('span');
            shown.setAttribute('aria-hidden', 'true');
            shown.textContent = render(parts, 0);
            var sr = document.createElement('span');
            sr.className = 'sr-only';
            sr.textContent = original;
            el.appendChild(shown);
            el.appendChild(sr);
            el._motionShown = shown;
            io.observe(el);
        });

        cleanups.push(function () {
            io.disconnect();
            els.forEach(function (el) { if (el._motionOriginal) el.textContent = el._motionOriginal; });
        });
    }

    function render(parts, p) {
        return parts.map(function (s, i) {
            return i % 2 ? String(Math.round(parseInt(s, 10) * p)) : s;
        }).join('');
    }
})();
