// ARRAY DE PROJETOS
const projetos = [
  {
    nome: "Sistema de Protocolo",
    descricao: "Controle de documentos administrativos."
  },
  {
    nome: "Agendamento Público",
    descricao: "Organização de atendimentos ao cidadão."
  },
  {
    nome: "Painel de Gestão",
    descricao: "Indicadores administrativos."
  }
];

// RENDERIZAR NA TELA
const lista = document.getElementById("lista-projetos");

projetos.forEach(projeto => {
  const div = document.createElement("div");
  div.classList.add("card");

  div.innerHTML = `
    <h3>${projeto.nome}</h3>
    <p>${projeto.descricao}</p>
  `;

  lista.appendChild(div);
});
