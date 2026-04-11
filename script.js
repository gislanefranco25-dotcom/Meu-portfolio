// PROJETOS REAIS DA SUA ÁREA
const projetos = [
  {
    nome: "Sistema de Protocolo Administrativo",
    descricao: "Registro e controle de documentos oficiais da prefeitura.",
    icone: "📄",
    imagem: "images/protocolo.jpg"
  },
  {
    nome: "Agendamento de Atendimento ao Cidadão",
    descricao: "Organização de atendimentos nas secretarias municipais.",
    icone: "📅",
    imagem: "images/atendimento.jpg"
  },
  {
    nome: "Painel de Gestão Municipal",
    descricao: "Acompanhamento de indicadores e demandas administrativas.",
    icone: "📊",
    imagem: "images/dashboard.jpg"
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
  `;

  container.appendChild(card);
});
