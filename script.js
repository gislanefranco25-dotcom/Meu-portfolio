const elementos = document.querySelectorAll('.card, .sobre, .hero');

function animarScroll() {
    const altura = window.innerHeight;

    elementos.forEach(el => {
        const pos = el.getBoundingClientRect().top;

        if (pos < altura - 100) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }
    });
}

/* roda ao rolar */
window.addEventListener('scroll', animarScroll);

/* roda ao carregar */
window.addEventListener('load', animarScroll);
