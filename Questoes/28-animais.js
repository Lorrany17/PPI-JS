class Animal {
    constructor(nome) {
        this.nome = nome;
    }

    emitirSom() {
        return "Som genérico de animal";
    }
}

class Cachorro extends Animal {
    emitirSom() {
        return "Au au!";
    }
}

class Gato extends Animal {
    emitirSom() {
        return "Miau!";
    }
}

let dog = new Cachorro("Rex");
console.log(dog.emitirSom()); // "Au au!"