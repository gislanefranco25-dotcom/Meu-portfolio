// LOGIN
function logar() {
  const user = document.getElementById("usuario").value;
  const senha = document.getElementById("senha").value;

  if (user === "admin" && senha === "123") {
    document.getElementById("login").style.display = "none";
    document.getElementById("sistema").style.display = "block";
  } else {
    alert("Usuário ou senha incorretos!");
  }
}

// PROJETOS
const projetos = [
  {
    nome: "Sistema de Protocolo",
    descricao: "Controle digital de documentos da prefeitura.",
    link: "#"
  },
  {
    nome: "Agendamento Público",
    descricao: "Organização de atendimentos nas secretarias.",
    link: "#"
  },
  {
    nome: "Painel de Gestão",
    descricao: "Dashboard com indicadores da administração municipal.",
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
    <a href="${projeto.link}">Ver projeto</a>
  `;

  container.appendChild(card);
});
