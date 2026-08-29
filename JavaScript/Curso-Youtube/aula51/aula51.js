const valores = [2, 423, 2, 3, 42, 41];

const it_valores = valores[Symbol.iterator]();

console.log(it_valores.next());
console.log(it_valores.next());
console.log(it_valores.next());
console.log(it_valores.next());
console.log(it_valores.next());
console.log(it_valores.next());
console.log(it_valores.next());
