// 51) Write a function that removes the spaces from the string, then return the resultant string.
// Examples (Input -> Output):
// "8 j 8   mBliB8g  imjB8B8  jl  B" -> "8j8mBliB8gimjB8B8jlB"
// "8 8 Bi fk8h B 8 BB8B B B  B888 c hl8 BhB fd" -> "88Bifk8hB8BB8BBBB888chl8BhBfd"
// "8aaaaa dddd r     " -> "8aaaaaddddr"

function noSpace(x) {
  return x.split(" ").join("");
}

function noSpace(x) {
  return x.replaceAll(" ", "");
}

// 52) When provided with a letter, return its position in the alphabet.
// Input :: "a"
// Output :: "Position of alphabet: 1"
// Note: Only lowercased English letters are tested

function position(letter) {
  return `Position of alphabet: ${letter.charCodeAt(0) - 96}`;
}

function position(letter) {
  const alphabet = "abcdefghijklmnopqrstuvwxyz";
  return alphabet.indexOf(letter) + 1;
}

// 53) Can you find the needle in the haystack?
// Write a function findNeedle() that takes an array full of junk but containing one "needle"
// After your function finds the needle it should return a message (as a string) that says:
// "found the needle at position " plus the index it found the needle, so:
// Example(Input --> Output)
// ["hay", "junk", "hay", "hay", "moreJunk", "needle", "randomJunk"] --> "found the needle at position 5"

function findNeedle(haystack) {
  // indexOf procura a string "needle" e retorna a posição numérica
  return "found the needle at position " + haystack.indexOf("needle");
}

function findNeedle(haystack) {
  // findIndex retorna a posição (número), enquanto find retorna o elemento (texto)
  var lugar = haystack.findIndex((n) => n === "needle");
  return `found the needle at position ${lugar}`;
}

// 54) Complete function saleHotdogs/SaleHotDogs/sale_hotdogs, function accepts 1 parameter:n, n is the number of hotdogs a customer will buy, different numbers have different prices (refer to the following table), return how much money will the customer spend to buy that number of hotdogs.
// number of hotdogs	price per unit (cents)
// n < 5	100
// n >= 5 and n < 10	95
// n >= 10	90

function saleHotdogs(n) {
  return n >= 10 ? 90 * n : n >= 5 ? 95 * n : 100 * n;
}

// 55) Write a function that takes a list of strings as an argument and returns a filtered list containing the same elements but with the 'geese' removed.
// The geese are any strings in the following array, which is pre-populated in your solution:
//   ["African", "Roman Tufted", "Toulouse", "Pilgrim", "Steinbacher"]
// For example, if this array were passed as an argument:
//  ["Mallard", "Hook Bill", "African", "Crested", "Pilgrim", "Toulouse", "Blue Swedish"]
// Your function would return the following array:
// ["Mallard", "Hook Bill", "Crested", "Blue Swedish"]
// The elements in the returned array should be in the same order as in the initial array passed to your function, albeit with the 'geese' removed. Note that all of the strings will be in the same case as those provided, and some elements may be repeated.

function gooseFilter(birds) {
  var geese = ["African", "Roman Tufted", "Toulouse", "Pilgrim", "Steinbacher"];

  return birds.filter((n) => !geese.includes(n));
}

// 56) Create a function that takes 2 integers in form of a string as an input, and outputs the sum (also as a string):
// Example: (Input1, Input2 -->Output)
// "4",  "5" --> "9"
// "34", "5" --> "39"
// "", "" --> "0"
// "2", "" --> "2"
// "-5", "3" --> "-2"
// Notes:
// If either input is an empty string, consider it as zero.
// Inputs and the expected output will never exceed the signed 32-bit integer limit (2^31 - 1)

function sumStr(a, b) {
  return `${Number(a) + Number(b)}`;
}

function sumStr(a, b) {
  // O + converte string para número
  // O String(...) converte o resultado de volta para texto
  return String(+a + +b);
}

function sumStr(a, b) {
  return `${+a + +b}`;
}

// 57) Complete the method that takes a boolean value and return a "Yes" string for true, or a "No" string for false.

function boolToWord(bool) {
  return bool === true ? "Yes" : "No";
}

// 58) Write a function that takes an array of numbers and returns the sum of the numbers. The numbers can be negative or non-integer. If the array does not contain any numbers then you should return 0.
// Examples
// Input: [1, 5.2, 4, 0, -1]
// Output: 9.2
// Input: []
// Output: 0
// Input: [-2.398]
// Output: -2.398

function sum(numbers) {
  return numbers.reduce((acc, n) => acc + n, 0);
}

// 59) Tarefa
// Consulte dois exemplos acima e escreva sua primeira função JS.
// missão 1:
// usar palavra-chave function para definir sua função, o nome da função deve ser helloWorld(não se esqueça do () and {})
// missão 2:
// usar palavra-chave var (ou let ou const) para definir uma variável str, valor de str deve ser uma string: "Hello World!"(não se esqueça do =).
// missão 3:
// digite o console.log() na próxima linha (não se esqueça de colocar o str entre parênteses).
// Quando terminar o trabalho, clique em "Executar testes" para ver se seu código está funcionando corretamente.
// No final, clique em "Enviar" para enviar seu código e passar este kata.

function helloWorld() {
  let palavra = "Hello World!";
  console.log(palavra);
}

// 60) Given three integers a, b, and c, return the largest number obtained after inserting the operators +, *, and parentheses (). In other words, try every combination of a, b, and c with the operators, without reordering the operands, and return the maximum value.
// Example
// With the numbers 1, 2, and 3, here are some possible expressions:
// 1 * (2 + 3) = 5
// 1 * 2 * 3 = 6
// 1 + 2 * 3 = 7
// (1 + 2) * 3 = 9

function expressionMatter(a, b, c) {
  const valores = [a * (b + c), a * b * c, a + b * c, (a + b) * c, a + b + c];

  return Math.max(...valores);
}

function expressionMatter(a, b, c) {
  return Math.max(a + b + c, a * b * c, (a + b) * c, a * (b + c));
}
