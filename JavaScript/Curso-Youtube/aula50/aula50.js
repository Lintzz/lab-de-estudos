const p_array = document.querySelector("#array");
const btnVerificar = document.querySelector("#btnVerificar");
const resultado = document.querySelector("#resultado");

const elementos_array = [16, 12, 10, 17, 15, 13, 11, 19];
let aux = [];

p_array.innerHTML = "[" + elementos_array + "]";

// btnVerificar.addEventListener("click", (evt) => {
//   const ret = elementos_array.every((n, i) => {
//     if (n < 18) {
//       resultado.innerHTML = "Array nao conforme na posicao " + i;
//     }
//     return n >= 18;
//   });
//   if (ret) {
//     resultado.innerHTML = "OK";
//   }
// });

// btnVerificar.addEventListener("click", (evt) => {
//   const ret = elementos_array.some((n, i) => {
//     if (n < 18) {
//       resultado.innerHTML = "Array nao conforme na posicao " + i;
//     }
//     return n >= 18;
//   });
//   if (ret) {
//     resultado.innerHTML = "OK";
//   }
// });

btnVerificar.addEventListener("click", (evt) => {
  resultado.innerHTML = elementos_array.reduce((acc, atual) => {
    return acc + atual;
  });
});
