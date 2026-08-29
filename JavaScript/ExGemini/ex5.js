function contadorTipos(lista) {
  const contagem = {};

  lista.forEach((element) => {
    if (!contagem[element.tipo]) {
      contagem[element.tipo] = 1;
    } else {
      contagem[element.tipo] += 1;
    }
  });

  return contagem;
}


function contadorTipos(lista) {
  return lista.reduce((acc, item) => {
    // Se acc[item.tipo] existe, soma 1. Se não (||), assume 0 e soma 1.
    acc[item.tipo] = (acc[item.tipo] || 0) + 1;
    return acc;
  }, {});
}
