// Exercício 1: Escopo de Bloco
// Você está criando a lógica de dano de uma arma.
// Escreva uma função calcularDano(temCritico). Dentro dela, declare uma variável danoBase = 50 (escolha se será let ou const). Crie um if (temCritico) e, dentro do bloco do if, crie uma variável multiplicador = 2 e faça o danoBase ser multiplicado por ele. Tente retornar o danoBase final fora do if.

function calcularDano(temCritico) {
  let danoBase = 50;
  if (temCritico) {
    const multiplacador = 2;
    danoBase *= multiplacador;
  }
  return danoBase;
}

// Exercício 2: Mutabilidade do const
// Imagine o estado do seu gerenciador de listas de animes. Crie um objeto constante chamado myListConfig com a propriedade tema: "dark". Em seguida, na linha de baixo, altere a propriedade tema para "light". Depois adicione uma nova propriedade chamada idioma com o valor "pt-BR". Tudo isso sem mudar a declaração const.

const myListConfig = { tema: "dark" };
myListConfig.tema = "light";
myListConfig.idioma = "pt-BR";

// Exercício 3: Corrigindo o Vazamento
// O código abaixo tem um bug clássico de vazamento de escopo que gera problemas na hora de fechar um pedido no e-commerce. Refatore o código corrigindo as declarações de variáveis para que não haja vazamentos e usando as boas práticas (const onde puder, let onde precisar).

// JavaScript
// function calcularFrete(distancia) {
//   var taxa = 10;
//   if (distancia > 50) {
//     var taxaAdicional = 20;
//     taxa = taxa + taxaAdicional;
//   }
//   // O sistema não deveria saber o que é "taxaAdicional" fora do if, mas sabe.
//   return taxa;
// }

function calcularFrete(distancia) {
  let taxa = 10;
  if (distancia > 50) {
    const taxaAdicional = 20;
    taxa += taxaAdicional;
  }
  return taxa;
}

// Exercício 4: Hoisting na prática (A Ordem Importa)
// O JavaScript moderno (let/const) sofre de um negócio chamado "Zona Morta Temporal" (Temporal Dead Zone). Significa que você não pode usar uma variável antes de declará-la na leitura de cima para baixo.
// Escreva uma função iniciarJogo() onde você tenta dar um console.log em uma variável chamada pontuacao na linha 1, e só a declara (com let, valendo 0) na linha 2. Veja o erro acontecer no seu console. Mande o código que você usou para gerar o erro e depois o código corrigido.

function iniciarJogo() {
  console.log(pontuacao);
  let pontuacao = 0;
}

function iniciarJogo() {
  let pontuacao = 0;
  console.log(pontuacao);
}

// Exercício 5: Refatoração Limpa
// Pegue esse código "velho" e transforme em código moderno. Use const e let corretamente, e sinta-se à vontade para usar template literals e os operadores curtos (||, &&) que você aprendeu na Fase 1 para enxugar o código.

// JavaScript
// function montarPerfil(usuario) {
//   var nome = usuario.nome;
//   if (!nome) {
//     nome = "Visitante";
//   }

//   var status = "Offline";
//   if (usuario.isOnline) {
//     status = "Online";
//   }

//   var perfilCompleto = "Usuário: " + nome + " | Status: " + status;
//   return perfilCompleto;
// }

function montarPerfil(usuario) {
  const nome = usuario.nome;
  const status = usuario.isOnline;
  return `Usuário: ${nome || "Visitante"} | Status: ${status ? "Online" : "Offline"}`;
}
