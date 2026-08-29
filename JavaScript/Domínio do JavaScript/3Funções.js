// Exercício 1: Conversão Básica
// Transforme a função tradicional abaixo em uma Arrow Function e guarde-a em uma const. Mantenha as chaves e o return.

// JavaScript
// function calcularArea(largura, altura) {
//   const area = largura * altura;
//   return area;
// }

const calcularArea = (largura, altura) => {
  const area = largura * altura;
  return area;
};

// Exercício 2: O Retorno Implícito
// Pegue a função verificarEstoque que você fez no comecinho de tudo e transforme ela em uma Arrow Function de uma linha só, usando o retorno implícito (sem chaves e sem return).
// (Lembrando o código: recebia quantidade e retornava "Em estoque" ou "Esgotado" com ternário).

const verificarEstoque = (quantidade) =>
  quantidade > 0 ? "Em estoque" : "Esgotado";

// Exercício 3: O Perigo do Objeto
// Crie uma Arrow Function chamada gerarConfiguracao com retorno implícito de uma linha. Ela deve receber um parâmetro tema e retornar um objeto com essa estrutura: { temaAtual: tema, layout: "grid" }. Cuidado com a pegadinha das chaves!

const gerarConsfiguracao = (tema) => ({ temaAtual: tema, layout: "grid" });

// Exercício 4: Parâmetros Padrão
// Crie uma Arrow Function chamada criarMensagem que recebe dois parâmetros: usuario e nivelAcesso. Defina na própria declaração dos parâmetros que, se nivelAcesso não for passado, ele deve valer "visitante". A função deve retornar a string: "Usuário: [usuario] | Acesso: [nivelAcesso]".

const criarMensagem = (usuario, nivelAcesso = "visitante") =>
  `Usuário: ${usuario} | Acesso: ${nivelAcesso}`;
