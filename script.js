const elementos = document.querySelectorAll('.fade-up, .fade-left, .fade-right');

function animar() {
    const alturaTela = window.innerHeight;

    elementos.forEach((el, i) => {
        const pos = el.getBoundingClientRect().top;

        if (pos < alturaTela - 80) {
            setTimeout(() => {
                el.classList.add('show');
            }, i * 120);
        }
    });
}

window.addEventListener('scroll', animar);
window.addEventListener('load', animar);
