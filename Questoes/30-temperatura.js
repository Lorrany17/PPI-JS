class Temperatura {
    constructor(celsius = 0) {
        this._celsius = celsius;
    }

    get celsius() {
        return this._celsius;
    }

    set celsius(valor) {
        this._celsius = valor;
    }

    get fahrenheit() {
        return (this._celsius * 9 / 5) + 32;
    }
}

let temp = new Temperatura(25);
console.log(temp.fahrenheit); // 77