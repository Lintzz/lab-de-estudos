// Exercício 1: O Enigma do Tempo
// Apenas leia o código abaixo. Qual será a ordem exata das mensagens impressas no console? (Não precisa rodar no código, apenas me diga a ordem mental que você acha que vai acontecer e por quê).

// JavaScript
// console.log("1. Iniciando o app...");

// setTimeout(() => {
//   console.log("2. Carregando dados do servidor...");
// }, 0);

// console.log("3. Renderizando a tela...");

(1, 3, 2);

// Exercício 2: Criando a sua primeira função Async
// Imagine que existe uma função pronta chamada pegarPerfil(), que demora 2 segundos para buscar os dados de um jogador e retorna uma Promise.
// Crie uma Arrow Function chamada carregarDashboard.
// Ela deve ser assíncrona (async).
// Dentro dela, crie uma constante perfil e use o await para esperar o resultado da função pegarPerfil().
// Na linha de baixo, dê um console.log(perfil).

const carregarDashboard = async () => {
  const perfil = await pegarPerfil();
  console.log(perfil);
};

// Exercício 3: O Escudo de Erros
// Pegue a mesma função carregarDashboard que você acabou de criar no Exercício 2 e envolva o conteúdo dela em um bloco try / catch.
// Se der certo, deve imprimir o perfil. Se der erro (no catch), deve imprimir "Erro ao carregar o perfil!".

const carregarDashboardd = async () => {
  try {
    const perfil = await pegarPerfil();
    console.log(perfil);
  } catch (error) {
    console.log("Erro ao carregar o perfil!");
    console.log(error);
  }
};
