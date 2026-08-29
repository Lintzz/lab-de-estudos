const produtos = [
  { nome: "Agulha", preco: "R$ 5,00" },
  { nome: "Lã", preco: "R$ 15,00" },
];

function buscarPorNome(lista, nomeBusca) {
  const item = lista.find((n) => n.nome === nomeBusca);
  return item
    ? `O item ${item.nome} custa ${item.preco}`
    : "Item não encontrado";
}

//Usando Desestruturação (Nível Profissional)
function buscarPorNome(lista, nomeBusca) {
  const item = lista.find((n) => n.nome === nomeBusca);

  if (!item) return "Item não encontrado";

  // Extraímos nome e preco de dentro do item
  const { nome, preco } = item;
  return `O item ${nome} custa ${preco}`;
}
