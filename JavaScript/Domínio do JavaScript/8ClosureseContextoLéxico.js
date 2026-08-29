// Exercício 1: A Fábrica de Closures
// Crie uma função chamada criarFiltro(generoFiltrado).
// Dentro dela, ela deve retornar uma nova Arrow Function que recebe um (filme).
// Essa Arrow Function de dentro deve retornar true se o filme.genero for igual ao generoFiltrado que a função de fora recebeu, e false caso contrário.
// (Isso é muito usado para criar funções de filtro dinâmicas!)

function criarFiltro(generoFiltrado) {
  return (filme) => {
    return filme.genero === generoFiltrado;
  };
}

function criarFiltro(generoFiltrado) {
  return (filme) => filme.genero === generoFiltrado;
}

const filtroDeAcao = criarFiltro("Ação");
const filtroDeTerror = criarFiltro("Terror");

// E depois jogar direto nos métodos de Array da Fase 3:
const filmesAcao = listaFilmes.filter(filtroDeAcao);

// Exercício 2: O Arquiteto de Módulos
// Imagine que você tem dois arquivos.
// No arquivo logicaWishlist.js, você tem a seguinte estrutura exportada:

// JavaScript
// export const calcularTotal = (itens) => { ... };
// export const limparLista = () => { ... };
// export default function PainelWishlist() { ... };
// Você está no arquivo index.js e precisa usar tudo isso.
// Escreva a linha (ou as linhas) de código usando a sintaxe de import para trazer o PainelWishlist, a função calcularTotal e a função limparLista do arquivo './logicaWishlist.js'.

import PainelWishlist, {
  calcularTotal,
  limparLista,
} from "./logicaWishlist.js";
