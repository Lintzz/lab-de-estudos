function limparEContar(lista) {
  const contagem = {};
  const listaArrumada = lista.map((item) => item.trim().toLowerCase());

  listaArrumada.forEach((element) => {
    if (!contagem[element]) {
      contagem[element] = 1;
    } else {
      contagem[element] += 1;
    }
  });

  return contagem;
}

function limparEContar(lista) {
  return lista.reduce((acc, item) => {
    const nomeLimpo = item.trim().toLowerCase();
    acc[nomeLimpo] = (acc[nomeLimpo] || 0) + 1;
    return acc;
  }, {});
}
