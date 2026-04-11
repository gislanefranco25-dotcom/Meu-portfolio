const elementos = document.querySelectorAll('.fade');

function mostrarAnimacao() {
    const topoTela = window.innerHeight;

    elementos.forEach(el => {
        const posicao = el.getBoundingClientRect().top;

        if (posicao < topoTela - 100) {
            el.classList.add('show');
        }
    });
}

window.addEventListener('scroll', mostrarAnimacao);
window.addEventListener('load', mostrarAnimacao);
