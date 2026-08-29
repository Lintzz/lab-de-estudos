const Pessoa = {
  nome: document.querySelector("#f_nome"),
  idade: document.querySelector("#f_idade"),

  getNome: function () {
    return this.nome.value;
  },

  getIdade: function () {
    return this.idade.value;
  },

  setNome: function (nome) {
    this.nome = nome.value;
  },

  setIdade: function (idade) {
    this.idade = idade.value;
  },
};

const btn_add = document.querySelector("#btn_add");
const res = document.querySelector(".res");

const addPessoa = () => {
  const div = document.createElement("div"); //cria a div
  div.setAttribute("class", "pessoa"); //atribui a class
  div.innerHTML = `Nome: ${Pessoa.getNome()} <br>Idade: ${Pessoa.getIdade()}`;
  res.appendChild(div); //insere a div 'filha' criada
};

btn_add.addEventListener("click", () => {
  //cria o evento click no botão
  const f_nome = document.querySelector("#f_nome");
  const f_idade = document.querySelector("#f_idade");
  addPessoa(); //chama a função addPessoa
  f_nome.value = ""; //limpa o campo
  f_idade.value = ""; //limpa o campo
  f_nome.focus();
});
