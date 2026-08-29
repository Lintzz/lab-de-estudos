class Npc {
  static alerta = false;
  constructor(energia) {
    this.energia = energia;
  }
  info = function () {
    console.log(`energia: ${this.energia}`);
    console.log(`alerta: ${Npc.alerta}`);
  };
  static alertar = function () {
    Npc.alerta = true;
  };
}

const npc1 = new Npc(100);

Npc.alerta = true;
Npc.alertar

npc1.info();
