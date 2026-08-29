function organizarPorData(lista) {
  return lista.sort((a, b) => {
    // Transformamos a string "2025-06-02" em um objeto de data real
    const dataA = new Date(a.data);
    const dataB = new Date(b.data);

    // Subtraímos um do outro. 
    // Se o resultado for negativo, 'a' vem primeiro.
    // Se for positivo, 'b' vem primeiro.
    return dataA - dataB; 
  });
}

// Ordem Crescente 
const organizarPorData = (lista) => lista.sort((a, b) => new Date(a.data) - new Date(b.data));

// Ordem Decrescente (Mais recentes primeiro)
const recentesPrimeiro = (lista) => lista.sort((a, b) => new Date(b.data) - new Date(a.data));

// Alguns programadores preferem ser bem claros e usar o getTime(), que retorna a data em milissegundos:
return lista.sort((a, b) => new Date(a.data).getTime() - new Date(b.data).getTime());