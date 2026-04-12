const elementos = document.querySelectorAll('.fade');

function animar() {
    const alturaTela = window.innerHeight;

    elementos.forEach((el, index) => {
        const posicao = el.getBoundingClientRect().top;

        if (posicao < alturaTela - 80) {
            setTimeout(() => {
                el.classList.add('show');
            }, index * 120);
        }
    });
}

let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            animar();
            ticking = false;
        });
        ticking = true;
    }
});

window.addEventListener('load', animar);
