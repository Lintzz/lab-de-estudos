// Desafio 02: O Filtro de "Promoção" (Subindo o degrau)
// Agora que você viu como somar e comparar, vamos adicionar filtragem e transformação. Isso é essencial para o seu projeto de e-commerce.

// O que fazer:
// Imagine que sua loja de crochê quer dar 10% de desconto em todos os produtos que custam mais de R$ 20,00.

// Crie uma função gerarPromocao que:

// Receba o mesmo array de produtos.

// Filtre apenas os produtos com preço > 20.

// Transforme esses produtos, adicionando uma nova propriedade chamada precoComDesconto (valor original * 0.9).

// Retorne esse novo array de produtos "promocionais".

// Dica: Tente usar os métodos .filter() e .map() encadeados (um depois do outro).

const produtos = [
  { nome: "Boneco Amigurumi", preco: 50 },
  { nome: "Agulha de Crochê", preco: 15 },
  { nome: "Linha Algodão", preco: 25 },
];

function gerarPromocao(arr) {
  return arr
    .filter((n) => n.preco > 20)
    .map((n) => ({
      ...n,
      precoComDesconto: n.preco * 0.9,
    }));
}
