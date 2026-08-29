// Desafio 01: O Gerenciador de Inventário Simples
// Imagine que você está começando o backend do seu projeto de e-commerce de crochê ou do MyList. Você precisa de uma função que processe uma lista de itens.

// O que fazer:
// Crie uma função chamada processarItens que recebe um array de objetos. Cada objeto tem nome (string) e preco (número).

// A função deve retornar um novo objeto contendo:
// A quantidade total de itens.
// O nome do item mais caro.
// A soma total dos preços.
// Exemplo de entrada:

// JavaScript
// const produtos = [
//   { nome: "Boneco Amigurumi", preco: 50 },
//   { nome: "Agulha de Crochê", preco: 15 },
//   { nome: "Linha Algodão", preco: 25 }
// ];

function processarItens(arr) {
  let totalSoma = 0;
  let itemMaisCaro = arr[0];

  arr.forEach((item) => {
    totalSoma += item.preco;

    if (item.preco > itemMaisCaro.preco) {
      itemMaisCaro = item;
    }
  });

  return {
    quantidade: arr.length,
    nomeMaisCaro: itemMaisCaro.nome,
    somaTotal: totalSoma,
  };
}

function processarItens(arr) {
  return {
    quantidade: arr.length,
    nomeMaisCaro: arr.reduce((maior, atual) =>
      atual.preco > maior.preco ? atual : maior,
    ).nome,
    somaTotal: arr.reduce((soma, atual) => soma + atual.preco, 0),
  };
}
