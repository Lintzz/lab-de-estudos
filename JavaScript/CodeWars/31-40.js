// 31) Very simple, given a number, find its opposite (additive inverse).
// Examples:
// 1: -1
// 14: -14
// -34: 34

function opposite(number) {
  return number * -1;
}

// 32) Character recognition software is widely used to digitise printed texts. Thus the texts can be edited, searched and stored on a computer.
// When documents (especially pretty old ones written with a typewriter), are digitised character recognition softwares often make mistakes.
// Your task is correct the errors in the digitised text. You only have to handle the following mistakes:
// S is misinterpreted as 5
// O is misinterpreted as 0
// I is misinterpreted as 1
// The test cases contain numbers only by mistake.

function correct(string) {
  const dic = { 5: "S", 0: "O", 1: "I" };

  return string
    .split("")
    .map((n) => {
      return dic[n] || n;
    })
    .join("");
}

function correct(string) {
  return string
    .split("")
    .map((char) => {
      if (char === "5") {
        return "S";
      } else if (char === "0") {
        return "O";
      } else if (char === "1") {
        return "I";
      } else {
        return char;
      }
    })
    .join("");
}

function correct(string) {
  return string
    .split("")
    .map(
      (n) =>
        n === "5"
          ? "S" // É 5? Então "S". Se não...
          : n === "0"
            ? "O" // É 0? Então "O". Se não...
            : n === "1"
              ? "I" // É 1? Então "I". Se não...
              : n, // Não é nenhum erro? Retorna o próprio "n"
    )
    .join("");
}

// 33)Your task is to create a function that does four basic mathematical operations.
// The function should take three arguments - operation(string/char), value1(number), value2(number).
// The function should return result of numbers after applying the chosen operation.
// Examples(Operator, value1, value2) --> output
// ('+', 4, 7) --> 11
// ('-', 15, 18) --> -3
// ('*', 5, 5) --> 25
// ('/', 49, 7) --> 7

function basicOp(operation, value1, value2) {
  var soma = 0;

  switch (operation) {
    case "+":
      soma = value1 + value2;
      break;
    case "-":
      soma = value1 - value2;
      break;
    case "*":
      soma = value1 * value2;
      break;
    case "/":
      soma = value1 / value2;
      break;
    default:
      console.log("erro");
  }

  return soma;
}

function basicOp(operation, value1, value2) {
  const calculos = {
    "+": value1 + value2,
    "-": value1 - value2,
    "*": value1 * value2,
    "/": value1 / value2,
  };

  return calculos[operation];
}

function basicOp(operation, value1, value2) {
  if (operation === "+") return value1 + value2;
  if (operation === "-") return value1 - value2;
  if (operation === "*") return value1 * value2;
  if (operation === "/") return value1 / value2;
  return 0; // Caso não seja nenhum
}
// 34)Your start-up's BA has told marketing that your website has a large audience in Scandinavia and surrounding countries. Marketing thinks it would be great to welcome visitors to the site in their own language. Luckily you already use an API that detects the user's location, so this is an easy win.
// The Task
// Think of a way to store the languages as a database. The languages are listed below so you can copy and paste!
// Write a 'welcome' function that takes a parameter 'language', with a type String, and returns a greeting - if you have it in your database. It should default to English if the language is not in the database, or in the event of an invalid input.

function greet(language) {
  const database = {
    english: "Welcome",
    czech: "Vitejte",
    danish: "Velkomst",
    dutch: "Welkom",
    estonian: "Tere tulemast",
    finnish: "Tervetuloa",
    flemish: "Welgekomen",
    french: "Bienvenue",
    german: "Willkommen",
    irish: "Failte",
    italian: "Benvenuto",
    latvian: "Gaidits",
    lithuanian: "Laukiamas",
    polish: "Witamy",
    spanish: "Bienvenido",
    swedish: "Valkommen",
    welsh: "Croeso",
  };

  return database[language] || "Welcome";
}
// 35) The Story:
// Bob is working as a bus driver. However, he has become extremely popular amongst the city's residents. With so many passengers wanting to get aboard his bus, he sometimes has to face the problem of not enough space left on the bus! He wants you to write a simple program telling him if he will be able to fit all the passengers.
// Task Overview:
// You have to write a function that accepts three parameters:
// cap is the amount of people the bus can hold excluding the driver.
// on is the number of people on the bus excluding the driver.
// wait is the number of people waiting to get on to the bus excluding the driver.
// If there is enough space, return 0, and if there isn't, return the number of passengers he can't take.
// Usage Examples:
// cap = 10, on = 5, wait = 5 --> 0 # He can fit all 5 passengers
// cap = 100, on = 60, wait = 50 --> 10 # He can't fit 10 of the 50 waiting

function enough(cap, on, wait) {
  var espacoLivre = cap - on;

  if (espacoLivre >= wait) {
    return 0;
  } else {
    return wait - espacoLivre;
  }
}

function enough(cap, on, wait) {
  const livre = cap - on;

  // Condição ? Valor se Verdadeiro : Valor se Falso
  return livre >= wait ? 0 : wait - livre;
}

function enough(cap, on, wait) {
  // Math.max pega o maior número.
  // Se a conta der negativa (tem espaço), o 0 ganha.
  // Se a conta der positiva (falta espaço), a conta ganha.
  return Math.max(0, wait - (cap - on));
}

// 36) Our football team has finished the championship.
// Our team's match results are recorded in a collection of strings. Each match is represented by a string in the format "x:y", where x is our team's score and y is our opponents score.
// For example: ["3:1", "2:2", "0:1", ...]
// Points are awarded for each match as follows:
// if x > y: 3 points (win)
// if x < y: 0 points (loss)
// if x = y: 1 point (tie)
// We need to write a function that takes this collection and returns the number of points our team (x) got in the championship by the rules given above.
// Notes:
// our team always plays 10 matches in the championship
// 0 <= x <= 4
// 0 <= y <= 4

function points(games) {
  let total = 0;

  games.forEach((game) => {
    const [x, y] = game.split(":");

    const placarX = +x;
    const placarY = +y;

    if (placarX > placarY) {
      total += 3;
    } else if (placarX === placarY) {
      total += 1;
    }
  });

  return total;
}

function points(games) {
  return games.reduce((acc, game) => {
    const [x, y] = game.split(":");
    // Soma ao acumulador: 3 se ganhou, 1 se empatou, 0 se perdeu
    return acc + (x > y ? 3 : x === y ? 1 : 0);
  }, 0);
}

// 37) Deoxyribonucleic acid, DNA is the primary information storage molecule in biological systems. It is composed of four nucleic acid bases Guanine ('G'), Cytosine ('C'), Adenine ('A'), and Thymine ('T').
// Ribonucleic acid, RNA, is the primary messenger molecule in cells. RNA differs slightly from DNA its chemical structure and contains no Thymine. In RNA Thymine is replaced by another nucleic acid Uracil ('U').
// Create a function which translates a given DNA string into RNA.
// For example:
// "GCAT"  =>  "GCAU"
// The input string can be of arbitrary length - in particular, it may be empty. All input is guaranteed to be valid, i.e. each input string will only ever consist of 'G', 'C', 'A' and/or 'T'.

function DNAtoRNA(dna) {
  return dna
    .split("")
    .map((n) => (n === "T" ? "U" : n))
    .join("");
}

function DNAtoRNA(dna) {
  const dict = { T: "U" };

  return dna
    .split("")
    .map((n) => {
      return dict[n] || n;
    })
    .join("");
}

// 38)Clock shows h hours, m minutes and s seconds after midnight.
// Your task is to write a function which returns the time since midnight in milliseconds.
// Example:
// h = 0
// m = 1
// s = 1
// result = 61000
function past(h, m, s) {
  return (h * 60 * 60 + m * 60 + s) * 1000;
}

function past(h, m, s) {
  return (h * 3600 + m * 60 + s) * 1000;
}

// 39) Who remembers back to their time in the schoolyard, when girls would take a flower and tear its petals, saying each of the following phrases each time a petal was torn
// "I love you"
// "a little"
// "a lot"
// "passionately"
// "madly"
// "not at all"
// If there are more than 6 petals, you start over with "I love you" for 7 petals, "a little" for 8 petals and so on.
// When the last petal was torn there were cries of excitement, dreams, surging thoughts and emotions.
// Your goal in this kata is to determine which phrase the girls would say at the last petal for a flower of a given number of petals. The number of petals is always greater than 0.

function howMuchILoveYou(nbPetals) {
  const frases = [
    "I love you",
    "a little",
    "a lot",
    "passionately",
    "madly",
    "not at all",
  ];

  return frases[(nbPetals - 1) % frases.length];
}

// 40)Bob needs a fast way to calculate the volume of a rectangular cuboid with three values: the length, width and height of the cuboid.
// Write a function to help Bob with this calculation.
class Kata {
  static getVolumeOfCuboid(length, width, height) {
    return length * width * height;
  }
}
