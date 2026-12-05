/*
 * Program preporuka za kurs za prijemni ("Preporuči i zaradi").
 *
 * - Svaki nalog ima lični kod od 6 znakova, izveden iz Firebase UID-a (isti na /preporuka i u adminu),
 *   pa ništa ne mora da se upisuje u bazu.
 * - Maturant otvori /prijemni?ref=KOD (ili ukuca kod): cena pada na 12.000 RSD (uplatnica već postoji)
 *   i kod se dopisuje u WhatsApp poruku uz potvrdu uplate. Tako se vidi kome ide nagrada.
 * - Kod se pamti 60 dana na uređaju maturanta.
 *
 * Učitava se posle promo.js (defer), da bi videla cenu koju je akcija eventualno već spustila.
 */
(function () {
    var ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // bez 0/O i 1/I, da se ne pobrkaju
    var RE = /^[A-HJ-NP-Z2-9]{6}$/;
    var STORE = 'pnfRef';
    var TTL = 60 * 24 * 3600 * 1000;

    var REGULAR = 15000;      // redovna cena kursa za prijemni
    var REF_PRICE = 12000;    // cena uz kod preporuke
    var REWARD = 2000;        // nagrada studentu po kupcu

    function code(uid) {
        var h = 0x811c9dc5; // FNV-1a
        for (var i = 0; i < uid.length; i++) {
            h ^= uid.charCodeAt(i);
            h = Math.imul(h, 0x01000193) >>> 0;
        }
        var out = '';
        for (var k = 0; k < 6; k++) { out += ALPHABET[h & 31]; h >>>= 5; }
        return out;
    }

    function normalize(s) { return String(s || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, ''); }
    function valid(s) { return RE.test(s); }
    var fmt = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };

    window.PNF_REF = {
        code: code, valid: valid, normalize: normalize,
        REGULAR: REGULAR, PRICE: REF_PRICE, DISCOUNT: REGULAR - REF_PRICE, REWARD: REWARD, fmt: fmt
    };

    /* ---------- Stranica /prijemni ---------- */
    var box = document.querySelector('[data-ref-box]');
    if (!box) return;

    function save(c) {
        try { localStorage.setItem(STORE, JSON.stringify({ c: c, t: Date.now() })); } catch (e) { /* storage blokiran */ }
    }
    function load() {
        try {
            var v = JSON.parse(localStorage.getItem(STORE) || 'null');
            if (v && valid(v.c) && Date.now() - v.t < TTL) return v.c;
        } catch (e) { /* ignore */ }
        return null;
    }

    var params = new URLSearchParams(location.search);
    var fromUrl = normalize(params.get('ref'));
    if (params.has('ref')) {
        // Ukloni ?ref iz adrese da se ne bi delila dalje sa tuđim kodom
        params.delete('ref');
        var q = params.toString();
        history.replaceState(null, '', location.pathname + (q ? '?' + q : '') + location.hash);
    }
    if (valid(fromUrl)) save(fromUrl);

    var btn = document.querySelector('.price-card [data-pay]');
    var card = btn && btn.closest('.price-card');
    var ok = box.querySelector('.ref-ok');
    var form = box.querySelector('.ref-form');
    var input = box.querySelector('#ref-code');
    var msg = box.querySelector('.ref-msg');
    var enter = box.querySelector('.ref-enter');
    if (btn && !btn.dataset.waBase) btn.dataset.waBase = btn.dataset.wa || '';

    function apply(c) {
        if (!btn) return;
        var lowered = false;

        if (/uplatnica-15000\.png/.test(btn.dataset.image || '')) {
            btn.dataset.image = '/images/uplatnica-' + REF_PRICE + '.png';
            btn.dataset.label = 'Kurs za prijemni — ' + fmt(REF_PRICE) + ' RSD (kod preporuke)';
            lowered = true;

            var price = card.querySelector('.price');
            if (price) price.innerHTML = '<span class="old">' + fmt(REGULAR) + '</span>' + fmt(REF_PRICE) + ' <small>RSD</small>';

            var saveEl = card.querySelector('.save');
            if (!saveEl) {
                saveEl = document.createElement('span');
                saveEl.className = 'save';
                price.insertAdjacentElement('afterend', saveEl);
            }
            saveEl.textContent = 'Kod preporuke — uštediš ' + fmt(REGULAR - REF_PRICE) + ' RSD';

            document.querySelectorAll('.buy-steps b').forEach(function (b) {
                if (b.textContent.trim() === 'Uplati ' + fmt(REGULAR) + ' RSD') b.textContent = 'Uplati ' + fmt(REF_PRICE) + ' RSD';
            });
        }
        btn.dataset.wa = btn.dataset.waBase + ' · Kod preporuke: ' + c;

        ok.querySelector('b').textContent = c;
        ok.querySelector('span').textContent = lowered
            ? ' je aktiviran: kurs je ' + fmt(REF_PRICE) + ' umesto ' + fmt(REGULAR) + ' RSD.'
            : ' je zabeležen i ide uz tvoju potvrdu uplate.';
        ok.hidden = false;
        if (enter) enter.hidden = true;

        // Obaveštenje i u hero delu, da maturant odmah vidi popust
        var ctas = document.getElementById('hero-ctas');
        if (lowered && ctas && !document.getElementById('ref-hero')) {
            var note = document.createElement('p');
            note.id = 'ref-hero';
            note.className = 'ref-hero';
            note.innerHTML = '<i class="ic ic-gift" aria-hidden="true"><svg><use href="/index_files/icons.svg#i-gift"/></svg></i> <span>Imaš kod preporuke <b></b>: kurs je <b>' +
                fmt(REF_PRICE) + ' RSD</b> umesto ' + fmt(REGULAR) + ' RSD.</span>';
            note.querySelector('b').textContent = c;
            ctas.insertAdjacentElement('beforebegin', note);
        }
    }

    form && form.addEventListener('submit', function (e) {
        e.preventDefault();
        var c = normalize(input.value);
        if (!valid(c)) {
            input.setAttribute('aria-invalid', 'true');
            msg.textContent = 'Kod ima 6 znakova (slova i brojevi), npr. K7MRQ2. Proveri ga sa osobom koja ti ga je poslala.';
            return;
        }
        input.removeAttribute('aria-invalid');
        msg.textContent = '';
        save(c);
        apply(c);
        if (window.gtag) gtag('event', 'referral_code', { method: 'manual' });
    });
    input && input.addEventListener('input', function () { input.removeAttribute('aria-invalid'); msg.textContent = ''; });

    var current = valid(fromUrl) ? fromUrl : load();
    if (current) {
        apply(current);
        if (valid(fromUrl) && window.gtag) gtag('event', 'referral_code', { method: 'link' });
    }
})();
