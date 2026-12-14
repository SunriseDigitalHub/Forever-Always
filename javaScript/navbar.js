(function () {
    const siteHeader = document.querySelector('header');
    if (!siteHeader) return;

    // ---------- DROPDOWN MENU ----------
    const toggle = siteHeader.querySelector('.menu-toggle');

    if (toggle) {
        function setMenu(open) {
            siteHeader.classList.toggle('menu-open', open);
            toggle.setAttribute('aria-expanded', open);
            toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        }

        toggle.addEventListener('click', function () {
            setMenu(!siteHeader.classList.contains('menu-open'));
        });

        siteHeader.querySelectorAll('.navebar a').forEach(function (a) {
            a.addEventListener('click', function () { setMenu(false); });
        });

        document.addEventListener('click', function (e) {
            if (!siteHeader.contains(e.target)) setMenu(false);
        });

        window.addEventListener('resize', function () {
            if (getComputedStyle(toggle).display === 'none') setMenu(false);
        });
    }

    // ---------- STICKY HEADER ----------
    const topSection = document.querySelector('.hero, .story-hearder');

    if (topSection) {
        function checkSticky() {
            if (topSection.getBoundingClientRect().bottom <= window.innerHeight / 2) {
                siteHeader.classList.add('sticky');
            } else {
                siteHeader.classList.remove('sticky');
            }
        }
        window.addEventListener('scroll', checkSticky);
        checkSticky();
    }
})();