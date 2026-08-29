class barbershop {
  constructor(hair, money, style) {
    this.hair = hair;
    this.money = money;
    this.style = style;
  }
}

class User extends barbershop {
  constructor(hair, money, style, shoes) {
    super(hair, money, style);
    this.shoes = shoes;
  }
}

let n1 = new User("Americano", 20, "Liso", "Nike");

console.log(
  `Corte ${n1.hair} , preco:${n1.money} , style : ${n1.style} , Sapato${n1.shoes} `,
);
