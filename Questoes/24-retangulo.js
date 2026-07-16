class Retangulo {
    constructor(largura, altura) {
        this.largura = largura;
        this.altura = altura;
    }

    area() {
        return this.largura * this.altura;
    }

    perimetro() {
        return 2 * (this.largura + this.altura);
    }
}

let meuRetangulo = new Retangulo(10, 5);
console.log(meuRetangulo.area()); // 50
console.log(meuRetangulo.perimetro()); // 30