const episodios = ["Ep 1", "Ep 2", "Ep 3", "Ep 4", "Ep 5"];

function separarEpisodios(lista) {
  const [visto, ...paraAssistir] = lista;

  return { visto, paraAssistir };
}

function separarEpisodios(lista) {
  // Pega o primeiro, o segundo e o resto vira um array
  const [primeiro, segundo, ...futuros] = lista;
  return { primeiro, segundo, futuros };
}

function separarEpisodios(lista) {
  const [, ...semOPrimeiro] = lista; // A vírgula pula o índice 0
  return semOPrimeiro;
}
