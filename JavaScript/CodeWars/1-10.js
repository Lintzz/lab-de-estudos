// 1) Complete the square sum function so that it squares each number passed into it and then sums the results together.
// [1,2,2] return 9 because 1**2  + 2**2 + 2**2 = 9.

function squareSum(numbers) {
  return numbers
    .map((num) => num ** 2)
    .reduce((acumulador, valorAtual) => acumulador + valorAtual, 0);
} //map para pegar cada numro do array e colocar ao quadrado criando um novo array, usamos reduce para somar tudo

// ===========================================================================================

// 2) Complete the solution so that it reverses the string passed into it.
// 'world'  =>  'dlrow'

function solution(str) {
  return str.split("").reverse().join("");
} // split para fazer a string virar um array, reverse para esse array reverter tudo, join para transformar o array em uma string denovo

// ===========================================================================================

// 3) Every day you rent the car costs $40. If you rent the car for 7 or more days, you get $50 off your total. Alternatively, if you rent the car for 3 or more days, you get $20 off your total.

function rentalCarCost(d) {
  let valor = d * 40;

  if (d >= 7) {
    valor -= 50;
  } else if (d >= 3) {
    valor -= 20;
  }

  return valor;
} //variavel valor ja calcula o total  e fiz um if else if para colocar o desconto e retornei o valor

// 4) Given a set of numbers, return the additive inverse of each. Each positive becomes negatives, and the negatives become positives. [1, 2, 3, 4, 5] --> [-1, -2, -3, -4, -5]

function invert(array) {
  if (array === 0) {
    return [];
  }

  return array.map((num) => num * -1);
} // if para retorna array vazio caso array seja NaN, e um map pegando todos numeros e multiplicando por -1 para trocar o sinal

// 5) True or false to String "true" or "false"

function booleanToString(b) {
  return b.toString();
}

// 6) Given a string of digits, you should replace any digit below 5 with '0' and any digit 5 and above with '1'. Return the resulting string.

function fakeBin(x) {
  const numeros = x.split("");
  const valor = [];

  for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] >= 5) {
      valor.push(1);
    } else {
      valor.push(0);
    }
  }

  return valor.join("");
} // Minha cabeca

function fakeBin(x) {
  return x
    .split("")
    .map((n) => (n < 5 ? "0" : "1"))
    .join("");
} // forma simplificada

// 7) You were camping with your friends far away from home, but when it's time to go back, you realize that your fuel is running out and the nearest pump is 50 miles away! You know that on average, your car runs on about 25 miles per gallon. There are 2 gallons left.
//Considering these factors, write a function that tells you if it is possible to get to the pump or not.
//Function should return true if it is possible and false if not.

const zeroFuel = (distanceToPump, mpg, fuelLeft) => {
  return mpg * fuelLeft >= distanceToPump;
};

// 8) You are given two interior angles (in degrees) of a triangle. Write a function to return the 3rd.

function otherAngle(a, b) {
  return 180 - (a + b);
}

// 9) Given a non-negative integer, 3 for example, return a string with a murmur: "1 sheep...2 sheep...3 sheep...". Input will always be valid, i.e. no negative integers.

var countSheep = function (num) {
  var sheeps = "";

  for (let i = 1; i <= num; i++) {
    sheeps += `${i} sheep...`;
  }

  return sheeps;
};

// ou recomendado se for muito grande usar array para perfomace

const countSheep = function (num) {
  let result = [];

  for (let i = 1; i <= num; i++) {
    result.push(`${i} sheep...`);
  }

  return result.join("");
};

// 10) Take an array and remove every second element from the array. Always keep the first element and start removing with the next element. Example: ["Keep", "Remove", "Keep", "Remove", "Keep", ...] --> ["Keep", "Keep", "Keep", ...]

function removeEveryOther(arr) {
  const arrnovo = [];

  for (let i = 0; i < arr.length; i = i + 2) {
    arrnovo.push(arr[i]);
  }

  return arrnovo;
} // minha cabeca ATENCAO PARA NAO ESQUECER O .LENGTH E SE FOR ADICONAR UM ITEM DO ARRAY VC PASSA O ARRAY COM O INDICE ARR[i]

function removeEveryOther(arr) {
  return arr.filter((_, i) => i % 2 === 0);
} // forma reduzida usando filter, _ e o item tipo "BANANINHA" o i e o indice 0,1,2,3, usamos uma arrow funcion com uma pergunta de o i (indice) for TRUE adicona no array novo se for False nao adicona, no caso usamos uma formula para ver se o incice e par ou nao, ja que estamos pulando de 2 em 2 0,2,4,6
