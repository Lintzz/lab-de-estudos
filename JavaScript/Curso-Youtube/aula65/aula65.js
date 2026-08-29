// Json e Objetos
const pessoa = {
  nome: "bruno",
  canal: "cbcursos",
  curso: "js",
  aulas: {
    aula01: "introducao",
    aula02: "variaveis",
    aula03: "condicional",
  },
};

const pessoa_json = JSON.stringify(pessoa);

const objeto_pessoa = JSON.parse(pessoa_json);
