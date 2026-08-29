function validarLista(lista) {
  let temEstoqueEsgotado = lista.some((i) => i.estoque === 0);
  let todosDisponiveis = lista.every((i) => i.estoque > 0);

  return {
    temEstoqueEsgotado,
    todosDisponiveis,
  };
}

const validarLista = (lista) => ({
  temEstoqueEsgotado: lista.some((i) => i.estoque === 0),
  todosDisponiveis: lista.every((i) => i.estoque > 0),
});
