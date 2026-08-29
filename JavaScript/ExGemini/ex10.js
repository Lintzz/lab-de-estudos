const dadosBrutos = [
  { titulo: "  naruto ", tipo: "anime", valor: 45 },
  { titulo: "one piece", tipo: "manga", valor: 30 },
  { titulo: "bleach", tipo: "anime", valor: 40 },
  { titulo: "  dragon ball", tipo: "anime", valor: 50 },
  { titulo: "solo leveling", tipo: "manga", valor: 25 },
];
function processarBiblioteca(lista) {
  return lista
    .filter((item) => item.valor > 35)
    .map((item) => ({
      ...item,
      titulo: item.titulo.trim().toLowerCase(),
      valor: item.valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      }),
    }))
    .reduce((acc, item) => {
      if (!acc[item.tipo]) {
        acc[item.tipo] = [];
      }
      acc[item.tipo].push(item);
      return acc;
    }, {});
}

//A forma "Moderninha" (Usando Object.groupBy)
//Recentemente, o JavaScript adicionou um método chamado Object.groupBy que substitui o reduce para esses casos de agrupamento. Olha como ficaria limpo:
function processarBiblioteca(lista) {
  const limpos = lista
    .filter((i) => i.valor > 35)
    .map((i) => ({
      ...i,
      titulo: i.titulo.trim().toLowerCase(),
      valor: i.valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      }),
    }));

  return Object.groupBy(limpos, (item) => item.tipo);
}

// Como fazíamos antes /////////////////////////////////////////////////
const produtos = [
  { nome: "iPhone", categoria: "eletrônicos", preco: 5000 },
  { nome: "Notebook", categoria: "eletrônicos", preco: 3000 },
  { nome: "Camiseta", categoria: "roupas", preco: 50 },
  { nome: "Calça", categoria: "roupas", preco: 120 },
];

const agrupados = produtos.reduce((acc, produto) => {
  const categoria = produto.categoria;
  if (!acc[categoria]) acc[categoria] = [];
  acc[categoria].push(produto);
  return acc;
}, {});

///////////////////////////////////////////////////////////////////////
const produtosPorCategoria = Object.groupBy(
  produtos, // aqui a lista
  (produto) => produto.categoria, // e aqui a função
);

console.log(produtosPorCategoria);
console.log(produtosPorCategoria instanceof Object); // true
///////////////////////////////////////////////////////////////////////
