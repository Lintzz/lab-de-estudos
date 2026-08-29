// Crie uma função buscarMidia(lista, termo, filtroTipo) que:
// Receba a lista, o termo de busca (ex: "aru") e o tipo (ex: "Anime").
// Retorne os itens que contenham o termo no título (use .includes()) E sejam do tipo correto.
// Importante: A busca não deve diferenciar NARUTO de naruto (use .toLowerCase()).
// Exemplo de uso esperado:
// buscarMidia(midias, "pi", "Manga") -> deve retornar [{ titulo: "One Piece", tipo: "Manga" }]

const midias = [
  { titulo: "Naruto", tipo: "Anime" },
  { titulo: "One Piece", tipo: "Manga" },
  { titulo: "Bleach", tipo: "Anime" },
  { titulo: "Chainsaw Man", tipo: "Manga" },
];

function buscarMidia(lista, termo, filtroTipo) {
  return lista.filter(
    (n) =>
      n.titulo.toLowerCase().includes(termo.toLowerCase()) &&
      n.tipo === filtroTipo,
  );
}
