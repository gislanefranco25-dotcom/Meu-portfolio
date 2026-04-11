const projetos = [
    {
        titulo: "Sistema de Protocolo Administrativo",
        descricao: "Registro e controle de documentos oficiais da prefeitura.",
        imagem: "imagens/protocolo.jpg"
    },
    {
        titulo: "Agendamento de Atendimento ao Cidadão",
        descricao: "Organização de atendimentos nas secretarias municipais.",
        imagem: "imagens/atendimento.jpg"
    },
    {
        titulo: "Painel de Gestão Municipal",
        descricao: "Acompanhamento de indicadores e demandas administrativas.",
        imagem: "imagens/painel.jpg"
    }
];

const container = document.getElementById("lista-projetos");

projetos.forEach(projeto => {
    container.innerHTML += `
        <div class="card">
            <img src="${projeto.imagem}">
            <div class="card-content">
                <h3>${projeto.titulo}</h3>
                <p>${projeto.descricao}</p>
            </div>
        </div>
    `;
});
