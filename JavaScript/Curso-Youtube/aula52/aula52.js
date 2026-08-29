//array
const caixa = document.querySelector("#caixa");

let cores = ["azul", "verde", "vermelho", ["a", "b", "c"]];
let cursos = ["html", "css", "JS", cores];

cursos.push("C++"); //adiciona em ultimo o lemento
cursos.unshift("Python"); //adiciona em primeiro o lemento

cursos.shift(); // retira do inicio
cursos.pop(); //retira o ultimo elemento

console.log(cursos[3][3][2]); //matrizes

cursos.map((el) => {
  let p = document.createElement("p");
  p.innerHTML = el;
  caixa.appendChild(p);
});
