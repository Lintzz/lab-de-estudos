//POLIMORFISMO
class Carro {
  constructor(tipo, eficienciaTurbo) {
    this.turbo = new Turbo(eficienciaTurbo);
    switch (tipo) {
      case 1:
        this.velocidadeMaxima = 120;
        break;
      case 2:
        this.velocidadeMaxima = 150;
        break;
      case 3:
        this.velocidadeMaxima = 180;
        break;
      case 4:
        this.velocidadeMaxima = 220;
        break;
    }
    this.velocidadeMaxima += this.turbo.potencia * 0.5;
  }

  info() {
    return `
    Velocidade Máxima: ${this.velocidadeMaxima}
    Potência do Turbo: ${this.turbo.potencia}
    `;
  }
}

class Turbo {
  constructor(eficiencia) {
    switch (eficiencia) {
      case 0:
        this.potencia = 0;
        break;
      case 1:
        this.potencia = 50;
        break;
      case 2:
        this.potencia = 75;
        break;
      case 3:
        this.potencia = 90;
        break;
    }
  }
}

class Blindados extends Carro {
  constructor(eficienciaTurbo, blindagem) {
    super(5, eficienciaTurbo);
    this.velocidadeMaxima = 300 + this.turbo.potencia * 0.5;
    this.blindagem = blindagem;
  }

  info() {
    let infoPadrao = super.info();

    console.log(`
    ${infoPadrao}Blindagem: ${this.blindagem}
    `);
  }
}

const carro1 = new Carro(4, 3);
const carro2 = new Carro(2, 1);
const carro3 = new Blindados(3, 100);

console.log(carro1.info());
console.log(carro2.info());
carro3.info();
