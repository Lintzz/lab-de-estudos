// Exercício 1: Adicionando no Array sem mutar
// Você tem uma lista de desejos de presentes: const presentes = ["Teclado", "Mouse"].
// Usando o Spread Operator (...), crie uma nova constante chamada novosPresentes que contenha todos os itens antigos e adicione "Monitor" no final da lista.

const presentes = ["Teclado", "Mouse"];
const novosPresentes = [...presentes, "monitor"];

// Exercício 2: Atualizando o Objeto Imutável
// Você tem o estado de um mascote virtual: const pet = { nome: "Dragon", fome: 80, energia: 100 }.
// Ele acabou de comer. Crie uma nova constante petAlimentado usando o Spread Operator. Ela deve ter todos os dados do pet original, mas a fome deve ser atualizada para 0 e você deve adicionar uma nova propriedade humor: "Feliz".

const pet = { nome: "Dragon", fome: 80, energia: 100 };
const petAlimentado = { ...pet, fome: 0, humor: "Feliz" };

// Exercício 3: Mesclando Arrays
// Você está montando um jogo de fazenda e tem dois arrays de vagões de trem:
// const vagoesCarga = ["Madeira", "Ferro"];
// const vagoesPassageiro = ["VIP", "Comum"];
// Crie uma constante tremCompleto que junte os dois arrays em um só, usando o Spread Operator.
const vagoesCarga = ["Madeira", "Ferro"];
const vagoesPassageiro = ["VIP", "Comum"];
const tremCompleto = [...vagoesCarga, ...vagoesPassageiro];

// Exercício 4: Desestruturação de Objetos
// Imagine que a API de filmes da Marvel te retornou o seguinte objeto:
// const filme = { titulo: "Vingadores", ano: 2012, diretor: "Joss Whedon", bilheteria: "1.5B" };
// Em uma única linha de código, crie duas constantes (titulo e diretor) extraindo esses valores de dentro do objeto usando Destructuring.

const filme = {
  titulo: "Vingadores",
  ano: 2012,
  diretor: "Joss Whedon",
  bilheteria: "1.5B",
};
const { titulo, diretor } = filme;

// Exercício 5: O Combo do Estado React
// Você está fazendo o site de roleta de filmes/séries. O estado atual da roleta é:
// const roleta = { girando: false, resultado: null, opcoes: ["Ação", "Comédia", "Terror"] }.
// O usuário clicou no botão de girar. Crie um novo objeto novaRoleta copiando os dados da roleta original, mas altere girando para true e adicione "Drama" dentro do array de opcoes (atenção: você vai precisar usar o spread duas vezes aqui, uma para o objeto e outra para o array lá dentro!).

const roleta = {
  girando: false,
  resultado: null,
  opcoes: ["Ação", "Comédia", "Terror"],
};
const novaRoleta = {
  ...roleta,
  girando: true,
  opcoes: [...roleta.opcoes, "Drama"],
};
