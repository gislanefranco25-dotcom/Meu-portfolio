// PROJETOS COM IMAGEM
const projetos = [
  {
    nome: "Sistema de Protocolo",
    descricao: "Controle digital de documentos da prefeitura.",
    icone: "📄",
    imagem: "https://images.unsplash.com/photo-1521791136064-7986c2920216"
  },
  {
    nome: "Agendamento Público",
    descricao: "Organização de atendimentos nas secretarias.",
    icone: "📅",
    imagem: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe"
  },
  {
    nome: "Painel de Gestão",
    descricao: "Dashboard com indicadores administrativos.",
    icone: "📊",
    imagem: "https://images.unsplash.com/photo-1551288049-bebda4e38f71"
  }
];

const container = document.getElementById("lista-projetos");

projetos.forEach(p => {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <img src="${p.imagem}" class="img-projeto">
    <div class="icone">${p.icone}</div>
    <h3>${p.nome}</h3>
    <p>${p.descricao}</p>
    <a href="#">Abrir</a>
  `;

  container.appendChild(card);
});

// CONTADOR
document.querySelectorAll('.contador').forEach(contador => {
  const alvo = +contador.dataset.num;
  let atual = 0;
  const incremento = alvo / 50;

  const timer = setInterval(() => {
    atual += incremento;
    if (atual >= alvo) {
      contador.innerText = alvo;
      clearInterval(timer);
    } else {
      contador.innerText = Math.floor(atual);
    }
  }, 30);
});

// GRÁFICO
new Chart(document.getElementById('grafico'), {
  type: 'bar',
  data: {
    labels: ['Protocolos', 'Atendimentos', 'Cidadãos'],
    datasets: [{
      data: [120, 45, 300],
      backgroundColor: ['#2563eb', '#1e3a8a', '#16a34a']
    }]
  },
  options: {
    animation: { duration: 2000 }
  }
});

// ANIMAÇÃO
const elementos = document.querySelectorAll('.animar');

function animar() {
  const tela = window.innerHeight;

  elementos.forEach(el => {
    if (el.getBoundingClientRect().top < tela - 50) {
      el.classList.add('ativo');
    }
  });
}

window.addEventListener('scroll', animar);
animar();

// DARK MODE
if (localStorage.getItem("modo") === "dark") {
  document.body.classList.add("dark");
}

document.getElementById("darkModeBtn").onclick = () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("modo", document.body.classList.contains("dark") ? "dark" : "light");
};
