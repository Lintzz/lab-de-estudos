const midias = [
  { titulo: "Naruto", tipo: "Anime" },
  { titulo: "One Piece", tipo: "Manga" },
  { titulo: "Bleach", tipo: "Anime" },
  { titulo: "Chainsaw Man", tipo: "Manga" },
];

function agruparPorTipo(lista) {
  const resultado = {};

  lista.forEach((item) => {
    if (!resultado[item.tipo]) {
      resultado[item.tipo] = [];
    }
    resultado[item.tipo].push(item);
  });
  return resultado;
}

//ou

function agruparPorTipo(lista) {
  return lista.reduce((acumulador, itemAtual) => {
    const tipo = itemAtual.tipo;

    // Se a "gaveta" do tipo ainda não existe no acumulador, cria um array vazio
    if (!acumulador[tipo]) {
      acumulador[tipo] = [];
    }

    // Adiciona o item na gaveta correspondente
    acumulador[tipo].push(itemAtual);

    // No reduce, você PRECISA retornar o acumulador para a próxima volta do laço
    return acumulador;
  }, {}); // Esse {} no final é o valor inicial do acumulador
}
