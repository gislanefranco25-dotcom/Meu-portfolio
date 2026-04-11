const elementos = document.querySelectorAll('.fade');

window.addEventListener('scroll', () => {
    elementos.forEach(el => {
        const topo = el.getBoundingClientRect().top;
        if (topo < window.innerHeight - 50) {
            el.classList.add('show');
        }
    });
});
