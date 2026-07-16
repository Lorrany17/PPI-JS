class No {
    constructor(valor) {
        this.valor = valor;
        this.proximo = null;
    }
}

class ListaLigada {
    constructor() {
        this.cabeca = null;
    }

    adicionar(valor) {
        let novoNo = new No(valor);

        if (this.cabeca === null) {
            this.cabeca = novoNo;
            return;
        }

        let atual = this.cabeca;
        while (atual.proximo !== null) {
            atual = atual.proximo;
        }
        atual.proximo = novoNo;
    }

    paraArray() {
        let array = [];
        let atual = this.cabeca;

        while (atual !== null) {
            array.push(atual.valor);
            atual = atual.proximo;
        }

        return array;
    }
}

let lista = new ListaLigada();
lista.adicionar(5);
lista.adicionar(10);
console.log(lista.paraArray()); // [5, 10]