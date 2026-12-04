
document.addEventListener("DOMContentLoaded", function () {

  const listas = document.querySelectorAll(".lista-check");

  listas.forEach(function (lista, indiceLista) {

    const secao = lista.closest("section");
    const identificador = secao.id || "lista-" + indiceLista;
    const usuario = localStorage.getItem("frame-usuario") || "visitante";
    const chave = "frame-checklist-" + usuario + "-" + identificador;

    const tarefas = lista.querySelectorAll('input[type="checkbox"]');

    // Recupera as marcações salvas
    const dadosSalvos = JSON.parse(
      localStorage.getItem(chave) || "[]"
    );

    tarefas.forEach(function (tarefa, indice) {
      tarefa.checked = dadosSalvos[indice] === true;

      tarefa.addEventListener("change", function () {
        salvarLista();
      });
    });

    // Cria a área de progresso
    const progresso = document.createElement("p");
    progresso.className = "progresso";

    // Cria o botão de limpar
    const limpar = document.createElement("button");
    limpar.className = "botao-limpar";
    limpar.textContent = "LIMPAR MARCAÇÕES";

    lista.after(progresso);
    progresso.after(limpar);

    function salvarLista() {
      const marcacoes = Array.from(tarefas).map(
        function (tarefa) {
          return tarefa.checked;
        }
      );

      localStorage.setItem(
        chave,
        JSON.stringify(marcacoes)
      );

      atualizarProgresso();
    }

    function atualizarProgresso() {
      const concluidas = Array.from(tarefas).filter(
        function (tarefa) {
          return tarefa.checked;
        }
      ).length;

      progresso.textContent =
        concluidas + " de " + tarefas.length +
        " tarefas concluídas";
    }

    limpar.addEventListener("click", function () {
      tarefas.forEach(function (tarefa) {
        tarefa.checked = false;
      });

      salvarLista();
    });

    atualizarProgresso();

  });

});

// LOGIN DO FRAME

const telaLogin = document.getElementById("tela-login");
const campoNome = document.getElementById("nome-usuario");
const botaoEntrar = document.getElementById("entrar");

const usuarioAtual = localStorage.getItem("frame-usuario");

const botaoSair = document.getElementById("sair-usuario");

if (usuarioAtual) {
  telaLogin.style.display = "none";
  botaoSair.style.display = "block";
} else {
  botaoSair.style.display = "none";
}

botaoEntrar.addEventListener("click", function () {
  const nome = campoNome.value.trim();

  if (nome === "") {
    alert("Digite seu nome ou apelido para entrar.");
    return;
  }

  localStorage.setItem("frame-usuario", nome);
  telaLogin.style.display = "none";
  location.reload();
});

// SAIR E TROCAR DE USUÁRIO

botaoSair.addEventListener("click", function () {
  localStorage.removeItem("frame-usuario");
  location.reload();
});
