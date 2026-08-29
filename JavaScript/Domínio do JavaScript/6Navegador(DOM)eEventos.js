// Exercício 1: O Selecionador
// Imagine que no seu HTML exista um parágrafo <p class="mensagem-erro">Erro genérico</p>.
// Escreva o código JavaScript para selecionar esse elemento usando querySelector e guarde-o em uma constante chamada textoErro. Na linha de baixo, mude o texto dele para "Senha incorreta!" usando .textContent.

const textoErro = document.querySelector(".mensagem-erro");
textoErro.textContent = "Senha incorreta!";

// Exercício 2: O Dark Mode (Classes)
// Você tem a tag <body> da sua página e um botão <button id="btn-tema">Trocar Tema</button>.
// Selecione o body e o botão.
// Adicione um addEventListener de clique no botão.
// Dentro do evento, use a função .classList.toggle('dark-theme') no body. (O toggle é mágico: se a classe não existe, ele adiciona; se existe, ele tira).

const body = document.querySelector("body");
const botao = document.querySelector("#btn-tema");

botao.addEventListener("click", () => {
  body.classList.toggle("dark-theme");
});

// Exercício 3: Capturando o que o usuário digita
// Você tem um campo de texto <input type="text" id="nome-usuario" />.
// Selecione esse input.
// Adicione um evento de 'input' (esse evento dispara a cada letra digitada).
// A função do evento deve receber o parâmetro (evento) e dar um console.log(evento.target.value). É assim que pegamos o texto que está lá dentro em tempo real!

const input = document.querySelector("#nome-usuario");

input.addEventListener("input", (evento) => {
  console.log(evento.target.value);
});

// Exercício 4: Parando o Form
// Você tem um formulário de cadastro <form id="form-cadastro">...</form>.
// Selecione o formulário e crie um evento de 'submit'. Dentro dele, impeça a página de recarregar usando o método correto e dê um console.log("Enviado com sucesso!").

const form = document.querySelector("#form-cadastro");
form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  console.log("Enviado com sucesso!");
});

// Exercício 5: O Combo (DOM + Array Methods)
// Vamos juntar a Fase 3 com a Fase 4!
// Você tem uma lista no HTML vazia: <ul id="lista-tecnologias"></ul>.
// Você tem um array no JS: const techs = ["JavaScript", "React", "Node"];
// Selecione a <ul>.
// O HTML de um elemento tem uma propriedade chamada .innerHTML (que aceita tags dentro dela).
// Use o .map() no array techs para transformá-lo em um array de strings do tipo "<li>Nome</li>". Em seguida, encadeie um .join('') no final do map para transformar esse array em um textão único.
// Jogue esse textão dentro do .innerHTML da <ul>.

const techs = ["JavaScript", "React", "Node"];
const lista = document.querySelector("#lista-tecnologias");

const texto = techs.map((n) => `<li>${n}</li>`).join("");

lista.innerHTML = texto;
