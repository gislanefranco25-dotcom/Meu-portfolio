const projetos = [
  {
    nome: "Sistema de Clínica",
    descricao: "Sistema de gestão de atendimentos.",
    link: "https://github.com/gislanefranco25-ponto-com"
  },
  {
    nome: "Controle de Estoque",
    descricao: "Aplicação de controle de produtos.",
    link: "https://github.com/gislanefranco25-ponto-com"
  }
];

const container = document.getElementById("projetos-container");

projetos.forEach(p => {
  const div = document.createElement("div");
  div.classList.add("card");

  div.innerHTML = `
    <h3>${p.nome}</h3>
    <p>${p.descricao}</p>
    <a href="${p.link}" target="_blank">Ver Projeto</a>
  `;

  container.appendChild(div);
});