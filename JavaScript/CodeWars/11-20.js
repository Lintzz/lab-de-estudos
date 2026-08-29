// 11) Given an array of integers as strings and numbers, return the sum of the array values as if all were numbers. Return your answer as a number.

function sumMix(x) {
  let soma = 0;

  x.forEach((num) => (soma += Number(num)));

  return soma;
} //usar forEach quando voce quer pecorrer cada item e fazer alguma coisa

function sumMix(x) {
  return x.reduce((acc, num) => acc + Number(num), 0);
} // com reduce

// 12) Nathan loves cycling. Because Nathan knows it is important to stay hydrated, he drinks 0.5 litres of water per hour of cycling. You get given the time in hours and you need to return the number of litres Nathan will drink, rounded down. For example: time = 3 ----> litres = 1 time = 6.7---> litres = 3 time = 11.8--> litres = 5

function litres(time) {
  return Math.floor(0.5 * time);
} // usei Math.floor para arredondar para baixo como o ex pediu

function litres(time) {
  return Math.trunc(time * 0.5);
}

function litres(time) {
  return parseInt(time * 0.5);
}

function litres(time) {
  return ~~(time * 0.5);
}

function litres(time) {
  return (time * 0.5) | 0;
}
// mas pemos usar Math.trunc para remover as casas decimais O parseInt serve para transformar texto em número inteiro, mas se você passar um número com vírgula, ele ignora o decimal. Funciona, mas é tecnicamente um pouco mais lento porque ele converte para string por baixo dos panos.

//13 The first century spans from the year 1 up to and including the year 100, the second century - from the year 101 up to and including the year 200, etc.

function century(year) {
  return Math.ceil(year / 100);
} // para descobrir o seculo e so dividir por 100 e arredondar Math.ceil arredonda pra cima

// 14 Write a function named setAlarm/set_alarm/set-alarm/setalarm (depending on language) which receives two parameters. The first parameter, employed, is true whenever you are employed and the second parameter, vacation is true whenever you are on vacation. The function should return true if you are employed and not on vacation (because these are the circumstances under which you need to set an alarm). It should return false otherwise. Examples:
//employed | vacation
//true     | true     => false
//true     | false    => true
//false    | true     => false
//false    | false    => false

function setAlarm(employed, vacation) {
  if (employed === true && vacation === true) {
    return false;
  } else if (employed === true && vacation === false) {
    return true;
  } else if (employed === false && vacation === false) {
    return false;
  } else {
    return false;
  }
} // minha cabeca

function setAlarm(employed, vacation) {
  // Retorna TRUE apenas se: estiver empregado E (&&) NÃO (!) estiver de férias
  return employed && !vacation;
} //melhor forma

// 15 Create a function that accepts a string and a single character, and returns an integer of the count of occurrences the 2nd argument is found in the first one. If no occurrences can be found, a count of 0 should be returned.
// ("Hello", 'o')  =>  1
// ("Hello", 'l')  =>  2
// ("", 'z')       =>  0

function strCount(str, letter) {
  const num = [];

  str.split("").filter((palavra) => {
    if (palavra === letter) {
      num.push(palavra);
    }
  });

  return num.length;
} // forma mais longa mas funciona, o filter nao precisa passar o i podemos so fazer ele olhar cada item sem ser o index , poderiamos usar forEach

function strCount(str, letter) {
  const letrasEncontradas = str
    .split("")
    .filter((palavra) => palavra === letter);

  return letrasEncontradas.length;
} //forma reduzida porque o filter por si ja cria um novo array nao precisamos adiconar o push

// 16) All of the animals are having a feast! Each animal is bringing one dish. There is just one rule: the dish must start and end with the same letters as the animal's name. For example, the great blue heron is bringing garlic naan and the chickadee is bringing chocolate cake. Write a function feast that takes the animal's name and dish as arguments and returns true or false to indicate whether the beast is allowed to bring the dish to the feast. Assume that beast and dish are always lowercase strings, and that each has at least two letters. beast and dish may contain hyphens and spaces, but these will not appear at the beginning or end of the string. They will not contain numerals.

function feast(beast, dish) {
  var animal = beast.split(" ").join("").split("");
  var prato = dish.split(" ").join("").split("");

  if (
    animal[0] === prato[0] &&
    animal[animal.length - 1] === prato[prato.length - 1]
  ) {
    return true;
  } else {
    return false;
  }
} // Minha cabeca, UMA STRING FUNCINA IGUAK UM ARRAY DA PARA USARS [] NAO PRECISAVA TRASNFORMA EM ARRAY E PEGAR

function feast(beast, dish) {
  return (
    beast[0] === dish[0] && beast[beast.length - 1] === dish[dish.length - 1]
  );
}

// 17) Create a function that accepts a parameter representing a name and returns the message: "Hello, <name> how are you doing today?".

function greet(name) {
  return `Hello, ${name} how are you doing today?`;
}

// 18) You will be given an array a and a value x. All you need to do is check whether the provided array contains the value. a can contain numbers or strings. x can be either. Return true if the array contains the value, false if not.

function check(a, x) {
  const Encontrado = a.filter((palavra) => palavra === x);

  return Encontrado.length > 0;
} // minha cabeca

function check(a, x) {
  return a.includes(x);
} // exite esse metodo que ja faz isso entao nao precisamo fazer tanta coisa

function check(a, x) {
  // Tradução: "Algum (some) item é igual a x?"
  return a.some((palavra) => palavra === x);
} // ou usar some se alguma palavra e igual ele retorna True

// 19) Your task is to find the first element of an array that is not consecutive. By not consecutive we mean not exactly 1 larger than the previous element of the array. E.g. If we have an array [1,2,3,4,6,7,8] then 1 then 2 then 3 then 4 are all consecutive but 6 is not, so that's the first non-consecutive number. If the whole array is consecutive then return null2. The array will always have at least 2 elements1 and all elements will be numbers. The numbers will also all be unique and in ascending order. The numbers could be positive or negative and the first non-consecutive could be either too!

function firstNonConsecutive(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i + 1] - arr[i] !== 1) {
      return arr[i + 1];
    }
  }
  return null;
} // meu ja esta otimo

function firstNonConsecutive(arr) {
  // Encontre um número (n) onde:
  // O índice (i) é maior que 0 E a diferença entre ele e o anterior (arr[i-1]) não é 1
  return arr.find((n, i) => i > 0 && n - arr[i - 1] !== 1) || null;
}

// 20) Build a function that returns an array of integers from n to 1 where n>0. Example : n=5 --> [5,4,3,2,1]

const reverseSeq = (n) => {
  const arr = [];
  for (let i = n; i > 0; i--) {
    arr.push(i);
  }
  return arr;
}; //Minha cabeca PERFEITO

const reverseSe = (n) => {
  // Cria um array de tamanho 'n'
  // O segundo argumento é uma função (map) que recebe (elemento, indice)
  return Array.from({ length: n }, (_, i) => n - i);
};
