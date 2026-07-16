class Motor {
    ligar() {
        return "Motor ligado! Vrummm!";
    }
}

class Carro {
    constructor() {
        this.motor = new Motor();
    }

    ligar() {
        return this.motor.ligar();
    }
}

let meuCarro = new Carro();
console.log(meuCarro.ligar()); // "Motor ligado! Vrummm!"