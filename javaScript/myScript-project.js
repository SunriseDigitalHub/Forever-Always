// ==== HERO CAROUSEL START ====
const carousel = document.getElementById('carouselExampleFade');
const videos = carousel.querySelectorAll('video');
const portraitQuery = window.matchMedia('(orientation: portrait)');

// Uses a phone version of a video if the tag has data-mobile and the screen is portrait
function pickSources() {
    videos.forEach(function (v) {
        if (!v.dataset.desktop) v.dataset.desktop = v.getAttribute('src');
        const wanted = (portraitQuery.matches && v.dataset.mobile) ? v.dataset.mobile : v.dataset.desktop;
        if (v.getAttribute('src') === wanted) return;
        const wasPlaying = !v.paused;
        v.setAttribute('src', wanted);
        v.load();
        if (wasPlaying) v.play().catch(function () {});
    });
}
pickSources();
portraitQuery.addEventListener('change', pickSources);

// When a slide starts to appear: rewind and play the incoming video
carousel.addEventListener('slide.bs.carousel', function (event) {
    const nextVideo = event.relatedTarget.querySelector('video');
    nextVideo.currentTime = 0;
    nextVideo.play().catch(function () {});
});

// After the transition finishes: pause the videos that are now hidden
carousel.addEventListener('slid.bs.carousel', function () {
    carousel.querySelectorAll('.carousel-item:not(.active) video').forEach(function (v) {
        v.pause();
    });
});
// ==== HERO CAROUSEL END ====


// ==== WEDDING COUNTDOWN START ===
const weddingDate = new Date('2026-12-31T00:00:00').getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const gap = weddingDate - now;

    if (gap <= 0) {
        document.querySelector('.timer').innerHTML = '<h3>Today is the day!</h3>';
        clearInterval(timerId);
        return;
    }

    const second = 1000;
    const minute = second * 60;
    const hour = minute * 60;
    const day = hour * 24;

    const days = Math.floor(gap / day);
    const hours = Math.floor((gap % day) / hour);
    const minutes = Math.floor((gap % hour) / minute);
    const seconds = Math.floor((gap % minute) / second);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

const timerId = setInterval(updateCountdown, 1000);
updateCountdown();

// ==== WEDDING COUNTDOWN END ===

// ==== Groomsmen & Bridesmaid START ====
const track = document.querySelector('.team-track');
const nextBtn = document.querySelector('.team-btn.next');
const prevBtn = document.querySelector('.team-btn.prev');

function stepSize() {
    const card = track.querySelector('.team-card');
    return card.offsetWidth + 20;         // card width + the 20px gap
}

function slideNext() {
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 5;
    if (atEnd) {
        track.scrollTo({ left: 0, behavior: 'smooth' });   // back to the start
    } else {
        track.scrollBy({ left: stepSize(), behavior: 'smooth' });
    }
}

function slidePrev() {
    if (track.scrollLeft <= 5) {
        track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });  // jump to the end
    } else {
        track.scrollBy({ left: -stepSize(), behavior: 'smooth' });
    }
}

nextBtn.addEventListener('click', slideNext);
prevBtn.addEventListener('click', slidePrev);

// Auto slide every 2 seconds, pause while the mouse is over it
let auto = setInterval(slideNext, 2000);
track.addEventListener('mouseenter', () => clearInterval(auto));
track.addEventListener('mouseleave', () => { auto = setInterval(slideNext, 2000); });

//    ==== Groomsmen & Bridesmaid END ====


/* ===== HEADER AREA ====== */
let header = document.querySelector("header");
let hero = document.querySelector(".hero");

window.addEventListener("scroll", function() {

    if (hero.getBoundingClientRect().bottom <= window.innerHeight / 2) {
        header.classList.add("sticky");
    } else {
        header.classList.remove("sticky");
    }

});
/* ===== HEADER END ====== */


// ==== NAVBAR DROPDOWN START ====
(function () {
    const siteHeader = document.querySelector('header');
    const toggle = document.querySelector('.menu-toggle');
    if (!siteHeader || !toggle) return;

    function setMenu(open) {
        siteHeader.classList.toggle('menu-open', open);
        toggle.setAttribute('aria-expanded', open);
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }

    // open and close with the button
    toggle.addEventListener('click', function () {
        setMenu(!siteHeader.classList.contains('menu-open'));
    });

    // close after a link is chosen
    siteHeader.querySelectorAll('.navebar a').forEach(function (a) {
        a.addEventListener('click', function () { setMenu(false); });
    });

    // close when clicking anywhere outside the header
    document.addEventListener('click', function (e) {
        if (!siteHeader.contains(e.target)) setMenu(false);
    });

    // close if the screen becomes wide again (button disappears)
    window.addEventListener('resize', function () {
        if (getComputedStyle(toggle).display === 'none') setMenu(false);
    });
})();
// ==== NAVBAR DROPDOWN END ====

// javaScript for order pages start



