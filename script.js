// PROJETOS
const projetos = [
  {
    nome: "Sistema de Protocolo",
    descricao: "Controle digital de documentos da prefeitura.",
    icone: "📄"
  },
  {
    nome: "Agendamento Público",
    descricao: "Organização de atendimentos nas secretarias.",
    icone: "📅"
  },
  {
    nome: "Painel de Gestão",
    descricao: "Dashboard com indicadores da administração municipal.",
    icone: "📊"
  }
];

const container = document.getElementById("lista-projetos");

projetos.forEach(projeto => {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <div class="icone">${projeto.icone}</div>
    <h3>${projeto.nome}</h3>
    <p>${projeto.descricao}</p>
    <a href="#">Abrir</a>
  `;

  container.appendChild(card);
});

// GRÁFICO
const ctx = document.getElementById('grafico');

new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['Protocolos', 'Atendimentos', 'Cidadãos'],
    datasets: [{
      label: 'Dados da Gestão',
      data: [120, 45, 300],
      backgroundColor: ['#2563eb', '#1e3a8a', '#16a34a']
    }]
  }
});

// ANIMAÇÃO
const elementos = document.querySelectorAll('.animar');

function animarScroll() {
  const alturaTela = window.innerHeight;

  elementos.forEach(el => {
    const topo = el.getBoundingClientRect().top;

    if (topo < alturaTela - 50) {
      el.classList.add('ativo');
    }
  });
}

window.addEventListener('scroll', animarScroll);
animarScroll();
