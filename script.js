const elementos = document.querySelectorAll('.fade');

window.addEventListener('scroll', () => {
    elementos.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 50) {
            el.classList.add('show');
        }
    });
});
