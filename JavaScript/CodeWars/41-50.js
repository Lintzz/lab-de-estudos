// 41)Given a random non-negative number, you have to return the digits of this number within an array in reverse order.
// Example (Input => Output):
// 35231 => [1,3,2,5,3]
// 0     => [0]

function digitize(n) {
  var str = n.toString();
  return [...str].reverse().map((n) => Number(n));
}

function digitize(n) {
  return Array.from(String(n), Number).reverse();
}

function digitize(n) {
  return n.toString().split("").reverse().map(Number);
}

// 42)The starship Enterprise has run into some problem when creating a program to greet everyone as they come aboard. It is your job to fix the code and get the program working again!
// Example output:
// Hello, Mr. Spock

function sayHello(name) {
  return "Hello" + `, ${name}`;
}

// 43) Write a function that accepts a non-negative integer n and a string s as parameters, and returns a string of s repeated exactly n times.

// Examples (input -> output)
// 6, "I"     -> "IIIIII"
// 5, "Hello" -> "HelloHelloHelloHelloHello"

function repeatStr(n, s) {
  return s.repeat(n);
}

function repeatStr(n, s) {
  // 1. Cria array de tamanho n e preenche cada vaga com 's'
  // 2. O .join('') cola tudo numa string só
  return Array.from({ length: n }, () => s).join("");
}

// 44) This kata is about multiplying a given number by eight if it is an even number and by nine otherwise.

function simpleMultiplication(n) {
  return n % 2 === 0 ? n * 8 : n * 9;
}

// 45) Issue
// Looks like some hoodlum plumber and his brother has been running around and damaging your stages again.
// The pipes connecting your level's stages together need to be fixed before you receive any more complaints.
// The pipes are correct when each pipe after the first is 1 more than the previous one.
// Task
// Given a list of unique numbers sorted in ascending order, return a new list so that the values increment by 1 for each index from the minimum value up to the maximum value (both included).
// Example
// Input:  1,3,5,6,7,8 Output: 1,2,3,4,5,6,7,8

function pipeFix(numbers) {
  let min = numbers[0];
  let max = numbers[numbers.length - 1];

  return Array.from({ length: max - min + 1 }, (_, i) => i + min);
}

// 46) Complete the function that takes a non-negative integer n as input, and returns a list of all the powers of 2 with the exponent ranging from 0 to n ( inclusive ).
// Examples
// n = 0  ==> [1]        # [2^0]
// n = 1  ==> [1, 2]     # [2^0, 2^1]
// n = 2  ==> [1, 2, 4]  # [2^0, 2^1, 2^2]

function powersOfTwo(n) {
  return Array.from({ length: n + 1 }, (_, i) => 2 ** i);
}

// 47)Write a function that always returns 5
// Sounds easy right? Just bear in mind that you can't use any of the following characters: 0123456789*+-/
// Good luck :)
function unusualFive() {
  return "ABCDE".length;
}

// 48) Your function takes two arguments:
// current father's age (years)
// current age of his son (years)
// Сalculate how many years ago the father was twice as old as his son (or in how many years he will be twice as old). The answer is always greater or equal to 0, no matter if it was in the past or it is in the future.

function twiceAsOld(dadYearsOld, sonYearsOld) {
  // Pega a diferença e remove o sinal negativo, se houver
  return Math.abs(dadYearsOld - sonYearsOld * 2);
}

function twiceAsOld(dadYearsOld, sonYearsOld) {
  let dobroFilho = sonYearsOld * 2;

  // Se o pai já passou do dobro da idade:
  if (dadYearsOld > dobroFilho) {
    return dadYearsOld - dobroFilho;
  }
  // Se o pai ainda não chegou lá (futuro):
  else {
    return dobroFilho - dadYearsOld;
  }
}

// 49) Now you have to write a function that takes an argument and returns the square of it.
function square(n) {
  return n ** 2;
}

// 50)
// Write a function which takes a number and returns the corresponding ASCII char for that value.
// Example:
// 65 --> 'A'
// 97 --> 'a'
// 48 --> '0

function getChar(c) {
  return String.fromCharCode(c);
}
