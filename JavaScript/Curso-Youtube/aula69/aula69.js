//ABSTRACT
class CarroPadrao {
  constructor() {
    //classes abstratas
    if (this.constructor === CarroPadrao) {
      throw new TypeError("Essa classe nao pode ser instaciada");
    }
    if (this.ligar === undefined) {
      throw new TypeError("e obrigatorio instaciar o metodo ligar");
    }
    if (this.desligar === undefined) {
      throw new TypeError("e obrigatorio instaciar o metodo desligar");
    }
    this.rodas = 4;
    this.portas = 4;
    this.ligado = false;
  }
}

class Carro extends CarroPadrao {
  constructor(tipo, eficienciaTurbo) {
    super();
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
    Rodas: ${this.rodas}
    Portas: ${this.portas}
    Desligado: ${this.ligado}
    `;
  }

  ligar() {
    this.ligado = true;
  }
  desligar() {
    this.ligado = false;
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
    this.velocidadeMaxima = 300 + this.turbo.potencia;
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

// const carro4 = new CarroPadrao();

console.log(carro1.info());
console.log(carro2.info());
carro3.info();
