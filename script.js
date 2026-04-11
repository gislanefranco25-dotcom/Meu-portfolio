const elementos = document.querySelectorAll('.fade');

function animar() {
    const altura = window.innerHeight;

    elementos.forEach((el, i) => {
        const pos = el.getBoundingClientRect().top;

        if (pos < altura - 100) {
            setTimeout(() => {
                el.classList.add('show');
            }, i * 100);
        }
    });
}

window.addEventListener('scroll', animar);
window.addEventListener('load', animar);
