const teclasNum = [...document.querySelectorAll(".num")];
const teclasOp = [...document.querySelectorAll(".op")];
const teclaIgual = document.querySelector(".res");
const display = document.querySelector(".display");
const teclaCpy = document.querySelector("#tcpy");
const teclaLimpar = document.querySelector("#tlimpar");

// const teste = document.getElementById("teste");

let sinal = false;
let decimal = false;

teclasNum.forEach((el) => {
  el.addEventListener("click", (event) => {
    sinal = false;

    if (event.target.innerHTML == ",") {
      if (!decimal) {
        decimal = true;
        if (display.innerHTML == "0") {
          display.innerHTML = "0.";
        } else {
          display.innerHTML += ".";
        }
      }
    } else {
      if (display.innerHTML == "0") {
        display.innerHTML = "";
      }
      display.innerHTML += event.target.innerHTML;
    }
  });
});

teclasOp.forEach((el) => {
  el.addEventListener("click", (event) => {
    if (!sinal) {
      sinal = true;
      decimal = false;
      if (display.innerHTML == "0") {
        if (event.target.innerHTML == "x") {
          display.innerHTML = "0";
        } else if (event.target.innerHTML == "/") {
          display.innerHTML = "0";
        } else {
          display.innerHTML = "";
        }
      }
      if (event.target.innerHTML == "x") {
        display.innerHTML += "*";
      } else {
        display.innerHTML += event.target.innerHTML;
      }
    }
  });
});

teclaLimpar.addEventListener("click", (event) => {
  sinal = false;
  decimal = false;
  display.innerHTML = "0";
});

teclaIgual.addEventListener("click", (event) => {
  sinal = false;
  decimal = false;
  const res = eval(display.innerHTML);
  display.innerHTML = res;
});

teclaCpy.addEventListener("click", () => {
  navigator.clipboard.writeText(display.innerHTML);
  //   teste.select();
  //   teste.setSelectionRange(0, 999999); //mobile
  //   navigator.clipboard.writeText(teste.value);
});
