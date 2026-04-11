const projetos = [
  {
    nome: "Sistema de Protocolo Administrativo",
    descricao: "Registro e controle de documentos oficiais da prefeitura.",
    imagem: "images/protocolo.jpg"
  },
  {
    nome: "Agendamento de Atendimento ao Cidadão",
    descricao: "Organização de atendimentos nas secretarias municipais.",
    imagem: "images/atendimento.jpg"
  },
  {
    nome: "Painel de Gestão Municipal",
    descricao: "Acompanhamento de indicadores e demandas administrativas.",
    imagem: "images/dashboard.jpg"
  }
];

const lista = document.getElementById("lista-projetos");

projetos.forEach(p => {
  const div = document.createElement("div");
  div.classList.add("card");

  div.innerHTML = `
    <img src="${p.imagem}" class="img-card">
    <h3>${p.nome}</h3>
    <p>${p.descricao}</p>
  `;

  lista.appendChild(div);
});
