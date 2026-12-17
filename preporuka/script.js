/*
 * /preporuka: kad se korisnik prijavi (događaj "pnf:user" iz site-auth.js),
 * prikazuje njegov lični kod, link i dugmad za deljenje.
 */
(function () {
    var R = window.PNF_REF;
    var $ = function (id) { return document.getElementById(id); };
    var status = $('ref-status');
    var statusTimer;

    function say(text) {
        clearTimeout(statusTimer);
        status.textContent = text;
        statusTimer = setTimeout(function () { status.textContent = ''; }, 3000);
    }

    function copy(text, done) {
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(text).then(function () { say(done); }, fallback);
        } else {
            fallback();
        }
        function fallback() {
            var ta = document.createElement('textarea');
            ta.value = text;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand('copy'); say(done); } catch (e) { say('Kopiranje nije uspelo. Označi tekst i kopiraj ga ručno.'); }
            ta.remove();
        }
    }

    document.addEventListener('pnf:user', function (e) {
        var user = e.detail && e.detail.user;
        if (!user || !R) return;

        var code = R.code(user.uid);
        var link = location.origin + '/prijemni/?ref=' + code;
        var message =
            'Spremaš prijemni za FON? Ovaj kurs ti preporučujem: 427 rešenih zadataka i više od 64 sata videa, ' +
            'od nule do najtežih zadataka. Preko mog linka dobijaš ' + R.fmt(R.DISCOUNT) + ' RSD popusta: ' + link +
            ' (ili na stranici kursa ukucaj kod ' + code + ')';

        $('ref-code-big').textContent = code;
        $('ref-link').value = link;
        $('ref-wa').href = 'https://wa.me/?text=' + encodeURIComponent(message);
        $('ref-out').hidden = true;
        $('ref-in').hidden = false;

        $('ref-copy-link').onclick = function () { copy(link, 'Link je kopiran.'); track('copy_link'); };
        $('ref-copy-msg').onclick = function () { copy(message, 'Poruka je kopirana. Nalepi je u chat.'); track('copy_message'); };
        $('ref-wa').onclick = function () { track('whatsapp'); };
        $('ref-link').onfocus = function () { this.select(); };

        if (navigator.share) {
            var native = $('ref-native');
            native.hidden = false;
            native.onclick = function () {
                navigator.share({ title: 'Kurs za prijemni — Pomoć na fonu', text: message }).catch(function () { /* otkazano */ });
                track('native');
            };
        }
    });

    function track(method) {
        if (window.gtag) gtag('event', 'referral_share', { method: method });
    }
})();
