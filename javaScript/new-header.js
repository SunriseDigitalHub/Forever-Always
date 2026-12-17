/* ===== HEADER AREA ====== */
let header = document.querySelector("header");
let hero = document.querySelector(".story-hearder");

window.addEventListener("scroll", function() {

    if (hero.getBoundingClientRect().bottom <= window.innerHeight / 2) {
        header.classList.add("sticky");
    } else {
        header.classList.remove("sticky");
    }

});
/* ===== HEADER END ====== */
