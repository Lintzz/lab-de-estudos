// Exercício 1: O map do React
// Você tem uma lista de strings: const animes = ["Naruto", "Death Note", "Bleach"].
// Use o .map() para criar um novo array chamado listaHtml. Cada item do novo array deve ser uma string com a tag de lista: "<li>Naruto</li>", "<li>Death Note</li>", etc.

const animes = ["Naruto", "Death Note", "Bleach"];
const listaHtml = animes.map((n) => `<li>${n}</li>`);

// Como você fará no React:
const ListaDeAnimes = ({ animes }) => (
  <ul>
    {animes.map((anime) => (
      <li key={anime}>{anime}</li>
    ))}
  </ul>
);

// Exercício 2: O filter de exclusão
// Você tem um carrinho de compras:
// const carrinho = [{ id: 1, nome: "Boneco Goku" }, { id: 2, nome: "Boneco Vegeta" }];
// O usuário clicou para remover o Vegeta (que tem o id: 2). Use o .filter() para criar uma constante novoCarrinho que contenha apenas os itens cujo ID seja diferente de 2.

const carrinho = [
  { id: 1, nome: "Boneco Goku" },
  { id: 2, nome: "Boneco Vegeta" },
];

const novoCarrinho = carrinho.filter((n) => n.id !== 2);

// Exercício 3: O find de busca
// Use o mesmo array carrinho do exercício acima. Use o .find() para criar uma constante produtoBuscado que guarde exatamente o objeto que tem o nome igual a "Boneco Goku".

const carrinhoo = [
  { id: 1, nome: "Boneco Goku" },
  { id: 2, nome: "Boneco Vegeta" },
];

const produtoBuscado = carrinho.find((n) => n.nome === "Boneco Goku");

// Exercício 4: O reduce financeiro
// Você tem os valores dos pedidos do dia: const pedidos = [120.50, 45.00, 89.90, 200.00].
// Use o .reduce() para somar todos os valores e criar uma constante faturamentoTotal. Lembre-se de passar o valor inicial do acumulador.

const pedidos = [120.5, 45.0, 89.9, 200.0];

const faturamentoTotal = pedidos.reduce((acc, num) => acc + num, 0);

// Exercício 5: O Combo de Manipulação (Encadeamento)
// Você puxou do banco de dados a seguinte lista:

// JavaScript
// const produtos = [
//   { nome: "Teclado", preco: 150, disponivel: true },
//   { nome: "Mouse", preco: 80, disponivel: false },
//   { nome: "Monitor", preco: 800, disponivel: true }
// ];
// Crie uma constante nomesDisponiveis. Você deve encadear dois métodos:
// Primeiro, use .filter() para pegar apenas os produtos onde disponivel é true.
// Logo em seguida (colocando um ponto no final do filter), use o .map() para retornar apenas um array com os nomes desses produtos. O resultado final deve ser: ["Teclado", "Monitor"].

const produtos = [
  { nome: "Teclado", preco: 150, disponivel: true },
  { nome: "Mouse", preco: 80, disponivel: false },
  { nome: "Monitor", preco: 800, disponivel: true },
];

const nomesDisponiveis = produtos
  .filter((n) => n.disponivel === true)
  .map((n) => n.nome);

const nomesDisponiveiss = produtos
  .filter((n) => n.disponivel) // Se for true, ele passa!
  .map((n) => n.nome);
