// PROJETOS (ATUALIZADO COM ÍCONES)
const projetos = [
  {
    nome: "Sistema de Protocolo",
    descricao: "Controle digital de documentos da prefeitura.",
    link: "#",
    icone: "📄"
  },
  {
    nome: "Agendamento Público",
    descricao: "Organização de atendimentos nas secretarias.",
    link: "#",
    icone: "📅"
  },
  {
    nome: "Painel de Gestão",
    descricao: "Dashboard com indicadores da administração municipal.",
    link: "#",
    icone: "📊"
  }
];

const container = document.getElementById("lista-projetos");

projetos.forEach(projeto => {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <div style="font-size:30px">${projeto.icone}</div>
    <h3>${projeto.nome}</h3>
    <p>${projeto.descricao}</p>
    <a href="${projeto.link}">🔗 Ver projeto</a>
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
      backgroundColor: ['#2563eb', '#1e3a8a', '#60a5fa']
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
