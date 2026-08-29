function formatarPrecos(lista) {
  const formatador = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return lista.map((item) => ({
    ...item,
    preco: formatador.format(item.preco),
  }));
}

function formatarPrecos(lista) {
  return lista.map((item) => ({
    ...item,
    preco: item.preco.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    }),
  }));
}

//2. Criando uma função utilitária (Vida Real)
const toBRL = (val) =>
  val.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const formatarPrecos = (lista) =>
  lista.map((item) => ({ ...item, preco: toBRL(item.preco) }));
