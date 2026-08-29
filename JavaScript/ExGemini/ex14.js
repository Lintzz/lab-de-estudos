const meusAnimes = [
  "Naruto",
  "One Piece",
  "Bleach",
  "Dragon Ball",
  "Death Note",
];

function gerenciarFavoritos(lista) {
  const top3 = lista.slice(0, 3);
  lista.splice(-1, 1);
  return {
    top3,
    listaAtualizada: lista,
  };
}

function gerenciarFavoritos(lista) {
  const top3 = lista.slice(0, 3);
  lista.pop(); // Remove o último elemento e altera o array original
  return { top3, listaAtualizada: lista };
}

function gerenciarFavoritos(lista) {
  return {
    top3: lista.slice(0, 3),
    listaAtualizada: lista.slice(0, -1), // Pega do início até o penúltimo
  };
}
