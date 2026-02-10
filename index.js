const heroType = Object.freeze({
  WARRIOR: "GUERREIRO",
  WIZARD: "MAGO",
  MONKE: "MONGE",
  NINJA: "NINJA",
  UNKNOWN: "DESCONHECIDO"
});

const heroAttack = Object.freeze({
  SWORD: "ESPADA",
  MAGIC: "MAGIA",
  MARTIALARTS: "ARTES MARCIAIS",
  SHURIKEN: "SHURIKEN",
  UNKNOWN: "DESCONHECIDO"
});

class Hero{
  constructor(nome, idade, tipo){
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }
  
  getAttack(tipo) {
    switch (tipo) {
      case heroType.WARRIOR: return heroAttack.SWORD;
      case heroType.WIZARD: return heroAttack.MAGIC;
      case heroType.MONKE: return heroAttack.MARTIALARTS;
      case heroType.NINJA: return heroAttack.SHURIKEN;
      default: return heroAttack.UNKNOWN
    } 
  }
  
  atacar(){
    console.log("=========================================================================");
    console.log("| Retorno no padrão do desafio:");
    console.log(`| o tipo ${this.tipo} atacou usando ${this.getAttack(this.tipo)}`);
    console.log("|------------------------------------------------------------------------");
    console.log("| Retorno formatado:");
    console.log(`| O herói ${this.nome} (${this.idade} anos), da classe ${this.tipo} atacou usando ${this.getAttack(this.tipo)}`);
    console.log("=========================================================================");
    console.log("");
  }
}

const lucas = new Hero("Lucas", 22, heroType.WARRIOR);
lucas.atacar();

const pedro = new Hero("Pedro", 18, heroType.WIZARD);
pedro.atacar();

const joao = new Hero("João", 20, heroType.MONKE);
joao.atacar();

const marcos = new Hero("Marcos", 25, heroType.NINJA);
marcos.atacar();
