class Retangulo {
    constructor(largura, altura) {
        this.largura = largura;
        this.altura = altura;
    }

    area() {
        return this.largura * this.altura;
    }

    static saoEquivalentes(r1, r2) {
        if (r1.area() === r2.area()) {
            return true;
        } else {
            return false;
        }
    }
}

let ret1 = new Retangulo(10, 2);
let ret2 = new Retangulo(4, 5);
console.log(Retangulo.saoEquivalentes(ret1, ret2)); // true