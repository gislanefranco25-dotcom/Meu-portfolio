const elementos = document.querySelectorAll('.fade');

function animar() {
    const altura = window.innerHeight;

    elementos.forEach((el) => {
        const pos = el.getBoundingClientRect().top;

        if (pos < altura - 100) {
            el.classList.add('show');
        }
    });
}

window.addEventListener('scroll', animar);
window.addEventListener('load', animar);
