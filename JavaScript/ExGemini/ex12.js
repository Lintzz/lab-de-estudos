function listarTodosOsTitulos(lista) {
  return lista.flatMap((i) => i.titulos);
}

function listarTodosOsTitulos(lista) {
  return lista.map((i) => i.titulos).flat();
}

function listarTodosOsTitulos(lista) {
  return lista.reduce((acc, i) => {
    return [...acc, ...i.titulos];
  }, []);
}
