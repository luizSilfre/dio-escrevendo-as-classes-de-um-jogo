# 🧙‍♂️ Escrevendo as Classes de um Jogo

Projeto desenvolvido como parte da **Formação em Lógica de Programação** da DIO, no desafio **Escrevendo as classes de um Jogo**, com foco na aplicação prática de **Programação Orientada a Objetos (POO)**.

O objetivo do desafio é consolidar conceitos fundamentais da programação por meio da criação de uma classe genérica que represente um herói e seu comportamento dentro de um jogo.

---

## 📌 Descrição do Desafio

Criar uma classe que represente um **herói de uma aventura**, contendo:

### Propriedades

* `nome`
* `idade`
* `tipo` (guerreiro, mago, monge, ninja)

### Comportamento

* Um método `atacar()` que exiba a mensagem:

```
o {tipo} atacou usando {ataque}
```

Onde o tipo de ataque varia conforme a classe do herói:

| Tipo      | Ataque Utilizado |
| --------- | ---------------- |
| Mago      | Magia            |
| Guerreiro | Espada           |
| Monge     | Artes marciais   |
| Ninja     | Shuriken         |

---

## 🧠 Conceitos Aplicados

Neste projeto foram utilizados:

* Variáveis e constantes
* Operadores
* Estruturas de decisão (`switch case`)
* Funções
* **Classes e Objetos**
* Encapsulamento de comportamento
* Organização e clareza de código

Esses conceitos formam a base da Programação Orientada a Objetos e são amplamente utilizados em aplicações reais.

---

## 🛠️ Implementação

### Definição dos tipos e ataques

```javascript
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
```

---

### Classe Hero

```javascript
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
      default: return heroAttack.UNKNOWN;
    }
  }
  
  atacar(){
    console.log(`o ${this.tipo} atacou usando ${this.getAttack(this.tipo)}`);
  }
}
```

---

### Exemplo de Uso

```javascript
const lucas = new Hero("Lucas", 22, heroType.WARRIOR);
lucas.atacar();
```

### Saída esperada

```
o GUERREIRO atacou usando ESPADA
```

---

## 📁 Estrutura do Repositório

```
📦 escrevendo-classes-de-um-jogo
 ┣ 📜 index.js
 ┗ 📜 README.md
```

---

## 🎯 Aprendizados

Este desafio reforçou:

* A importância de modelar problemas usando classes
* A separação clara entre dados e comportamento
* O uso de métodos para encapsular regras de negócio
* Como a lógica bem estruturada facilita a leitura e manutenção do código

Quando os fundamentos estão sólidos, a Programação Orientada a Objetos se torna natural.

---

## 🙏 Agradecimentos

Agradeço à **DIO** pela proposta do desafio e pela formação que incentiva o aprendizado contínuo e a construção de um portfólio sólido no GitHub.

---

## 👨‍💻 Autor

**Luiz Freitas**
Desenvolvedor de Software
Em constante evolução 🚀
