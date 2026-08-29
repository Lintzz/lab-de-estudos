const listaAnimes = [
  { id: 101, nome: "Naruto" },
  { id: 102, nome: "One Piece" },
  { id: 103, nome: "Bleach" },
];

function criarDicionario(lista) {
  const arr = lista.map((n) => [n.id, n.nome]);
  return Object.fromEntries(arr);
}

const criarDicionario = (lista) =>
  Object.fromEntries(lista.map((n) => [n.id, n.nome]));

function criarDicionario(lista) {
  return lista.reduce((acc, n) => {
    acc[n.id] = n.nome;
    return acc;
  }, {});
}
