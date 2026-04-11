const elementos = document.querySelectorAll('.fade');

function animar() {
    const alturaTela = window.innerHeight;

    elementos.forEach(el => {
        const pos = el.getBoundingClientRect().top;

        if (pos < alturaTela - 80) {
            el.classList.add('show');
        }
    });
}

window.addEventListener('scroll', animar);
window.addEventListener('load', animar);
