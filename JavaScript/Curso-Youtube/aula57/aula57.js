class Carro {
  rodas = 4;
  constructor(pnome, ptipo) {
    this.nome = pnome;
    if (ptipo === 1) {
      this.tipo = "esportivo";
      this.velmax = 300;
    } else if (ptipo === 2) {
      this.tipo = "ultilitario";
      this.velmax = 100;
    } else if (ptipo === 3) {
      this.tipo = "passeio";
      this.velmax = 160;
    } else {
      this.tipo = "militar";
      this.velmax = 180;
    }
  }
  getNome() {
    return this.nome;
  }
  getTipo() {
    return this.tipo;
  }
  getVelmax() {
    return this.velmax;
  }
  getInfo() {
    return [this.nome, this.tipo, this.velmax];
  }
  setNome(nome) {
    this.nome = nome;
  }
  setTipo(tipo) {
    this.tipo = tipo;
  }
  setVelmax(velmax) {
    this.velmax = velmax;
  }
  info() {
    console.log(`Nome: ${this.nome}`);
    console.log(`Tipo: ${this.tipo}`);
    console.log(`Velocidade: ${this.velmax}`);
    console.log(`Rodas: ${this.rodas}`);
    console.log("-----------------");
  }
}

let c1 = new Carro("Rapidao", 1);
let c2 = new Carro("Super Luxo", 3);
let c3 = new Carro("Bombadao", 4);
let c4 = new Carro("Carregotudo", 2);

// console.log(c1.nome);
// console.log(c1.tipo);
// console.log(c1.velmax);

// console.log(c2.nome);
// console.log(c3.nome);
// console.log(c4.nome);

c1.info();
