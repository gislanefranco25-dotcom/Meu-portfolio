const projetos = [
  {
    nome: "Portfólio",
    descricao: "Site pessoal desenvolvido com HTML, CSS e JavaScript.",
    link: "#"
  },
  {
    nome: "Sistema Clínica",
    descricao: "Sistema acadêmico para gestão de atendimentos.",
    link: "#"
  }
];

const container = document.getElementById("lista-projetos");

projetos.forEach(projeto => {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <h3>${projeto.nome}</h3>
    <p>${projeto.descricao}</p>
    <a href="${projeto.link}" target="_blank">🔗 Ver projeto</a>
  `;

  container.appendChild(card);
});
