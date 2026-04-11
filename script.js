// ANIMAÇÃO
const elementos = document.querySelectorAll('.fade');

window.addEventListener('scroll', () => {
    elementos.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 50) {
            el.classList.add('show');
        }
    });
});

// DARK MODE
const btn = document.getElementById("darkMode");

btn.onclick = () => {
    document.body.classList.toggle("dark");
};

// MODAL
function abrirModal(nome) {
    document.getElementById("modal").style.display = "block";
    document.getElementById("tituloProjeto").innerText = nome;
}

function fecharModal() {
    document.getElementById("modal").style.display = "none";
}
