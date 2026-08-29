

// 21) Create a function that takes an integer as an argument and returns "Even" for even numbers or "Odd" for odd numbers.

function evenOrOdd(number) {
  if (number % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
}

// 22) We need a function that can transform a string into a number. What ways of achieving this do you know? Note: Don't worry, all inputs will be strings, and every string is a perfectly valid representation of an integral number.

const stringToNumber = function (str) {
  return Number(str);
};

// ou

const stringToNumbe = function (str) {
  return parseInt(str, 10);
};

// 23) Create a function with two arguments that will return an array of the first n multiples of x. Assume both the given number and the number of times to count will be positive numbers greater than 0. Return the results as an array or list ( depending on language ). xamples x = 1, n = 10 --> [1,2,3,4,5,6,7,8,9,10] x = 2, n = 5  --> [2,4,6,8,10]

function countBy(x, n) {
  let z = [];

  for (let i = 1; i <= n; i++) {
    z.push(i * x);
  }

  return z;
}

// forma avancada

function countBy(x, n) {
  // length: n -> Cria n espaços
  // (_, i) -> Pega o índice (0, 1, 2...)
  // (i + 1) * x -> Faz a conta (transforma índice 0 em 1*x, índice 1 em 2*x...)
  return Array.from({ length: n }, (_, i) => (i + 1) * x);
}

// 24) Timmy & Sarah think they are in love, but around where they live, they will only know once they pick a flower each. If one of the flowers has an even number of petals and the other has an odd number of petals it means they are in love. Write a function that will take the number of petals of each flower and return true if they are in love and false if they aren't.

function lovefunc(flower1, flower2) {
  return flower1 % 2 !== flower2 % 2;
} // Se o resto da flor1 for DIFERENTE do resto da flor2 retorna true

// 25) Given a month as an integer from 1 to 12, return to which quarter of the year it belongs as an integer number. For example: month 2 (February), is part of the first quarter; month 6 (June), is part of the second quarter; and month 11 (November), is part of the fourth quarter.

const quarterOf = (month) => {
  return Math.ceil(month / 3);
};

// ou
const quarter = (month) => {
  if (month <= 3) {
    return 1;
  } else if (month <= 6) {
    return 2;
  } else if (month <= 9) {
    return 3;
  } else {
    return 4;
  }
};

// ou

const quarterO = (month) => {
  switch (true) {
    case month <= 3:
      return 1;
    case month <= 6:
      return 2;
    case month <= 9:
      return 3;
    default:
      return 4;
  }
};

// 26 ) Complete the function so that it finds the average of the three scores passed to it and returns the letter value associated with that grade.
// Numerical Score	Letter Grade
// 90 <= score <= 100	'A'
// 80 <= score < 90	'B'
// 70 <= score < 80	'C'
// 60 <= score < 70	'D'
// 0 <= score < 60	'F'
// Tested values are all between 0 and 100. Theres is no need to check for negative values or values greater than 100.

function getGrade(s1, s2, s3) {
  const score = (s1 + s2 + s3) / 3;

  if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else if (score >= 60) {
    return "D";
  } else {
    return "F";
  }
}

// 27) The cockroach is one of the fastest insects. Write a function which takes its speed in km per hour and returns it in cm per second, rounded down to the integer (= floored).

function cockroachSpeed(s) {
  return Math.trunc(s / 0.036);
} // kmh para cms so dividir por 0.036

// Math.trunc(12.75) -> Retorna 12 (despreza casas decimais).
// Math.floor(12.75) -> Retorna 12 (menor inteiro).
// Math.ceil(12.1) -> Retorna 13 (maior inteiro).
// Math.round(12.5) -> Retorna 13 (arredonda para o mais próximo).
// parseInt("12.75") -> Retorna 12 (converte string/número para inteiro).

// 28 ) Sum all the numbers of a given array ( cq. list ), except the highest and the lowest element ( by value, not by index! ). The highest or lowest element respectively is a single element at each edge, even if there are more than one with the same value. Mind the input validation.
// Example
// { 6, 2, 1, 8, 10 } => 16
// { 1, 1, 11, 2, 3 } => 6

function sumArray(array) {
  // 1. Validação (Se não tiver array ou tiver menos de 2 itens, retorna 0)
  if (!array || array.length <= 1) return 0;

  // 2. Ordenar (Do menor para o maior)
  // Lembre-se: O sort padrão do JS é alfabético, precisamos da função (a,b) => a-b
  const ordenado = array.sort((a, b) => a - b);

  // 3. Cortar as pontas (remove o primeiro e o último)
  // slice(1, -1) significa: comece no índice 1 e vá até o penúltimo
  const meio = ordenado.slice(1, -1);

  // 4. Somar o resto
  return meio.reduce((acc, cur) => acc + cur, 0);
}

function sumArray(array) {
  // 1. Validação de Segurança (Obrigatório)
  // Se for nulo ou tiver menos de 3 itens (não dá pra tirar 2 e sobrar algo), retorna 0
  if (array == null || array.length <= 2) {
    return 0;
  }

  return array
    .sort((a, b) => a - b) // Passo 1: Ordena numérico (crescente)
    .slice(1, -1) // Passo 2: Pula o índice 0 e para antes do último
    .reduce((acc, cur) => acc + cur, 0); // Passo 3: Soma o que sobrou
}

function sumArray(array) {
  // 1. Validação (Obrigatória para não dar erro no reduce ou Math)
  if (array == null || array.length <= 1) {
    return 0;
  }

  // 2. Achar o total
  const total = array.reduce((acc, cur) => acc + cur, 0);

  // 3. Achar o maior e o menor
  const max = Math.max(...array); // O ... espalha o array
  const min = Math.min(...array);

  // 4. A mágica
  return total - max - min;
}

function sumArray(array) {
  // 1. Validação: Se não tiver array ou tiver poucos números, devolve 0
  if (array == null || array.length <= 2) {
    return 0;
  }

  // 2. Inicialização das variáveis
  // Começamos assumindo que o primeiro número é o maior E o menor
  let maior = array[0];
  let menor = array[0];
  let somaTotal = 0;

  // 3. O Loop Único
  for (let i = 0; i < array.length; i++) {
    let numeroAtual = array[i];

    // Acumula na soma
    somaTotal = somaTotal + numeroAtual;

    // Verifica se é o novo recordista de Maior
    if (numeroAtual > maior) {
      maior = numeroAtual;
    }

    // Verifica se é o novo recordista de Menor
    if (numeroAtual < menor) {
      menor = numeroAtual;
    }
  }

  // 4. A Mágica Final
  return somaTotal - maior - menor;
}

// 29 ) Complete the function that takes two integers (a, b, where a < b) and return an array of all integers between the input parameters, including them.
// For example:
// a = 1
// b = 4
// --> [1, 2, 3, 4]

function between(a, b) {
  const arr = [];

  for (let i = a; i <= b; i++) {
    arr.push(i);
  }

  return arr;
}

function between(a, b) {
  return Array.from({ length: b - a + 1 }, (_, i) => a + i);
}

// 30) Given a string, you have to return a string in which each character (case-sensitive) is repeated once.
// Examples (Input -> Output):
// * "String"      -> "SSttrriinngg"
// * "Hello World" -> "HHeelllloo  WWoorrlldd"
// * "1234!_ "     -> "11223344!!__  "

function doubleChar(str) {
  const arr = [];
  for (let i = 0; i < str.length; i++) {
    arr.push(str[i]);
    arr.push(str[i]);
  }
  return arr.join("");
}

function doubleChar(str) {
  return str
    .split("") // Transforma "Oi" em ['O', 'i']
    .map((c) => c + c) // Transforma em ['OO', 'ii']
    .join(""); // Junta tudo em "OOii"
}
