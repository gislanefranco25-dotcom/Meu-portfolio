const elementos = document.querySelectorAll('.fade');

function animar() {
    const altura = window.innerHeight;

    elementos.forEach(el => {
        if (el.getBoundingClientRect().top < altura - 80) {
            el.classList.add('show');
        }
    });
}

window.addEventListener('scroll', animar);
window.addEventListener('load', animar);
