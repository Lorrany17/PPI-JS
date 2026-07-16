class Pilha {
    constructor() {
        this.itens = [];
    }

    empilhar(item) {
        this.itens.push(item);
    }

    desempilhar() {
        return this.itens.pop();
    }

    topo() {
        return this.itens[this.itens.length - 1];
    }

    estaVazia() {
        if (this.itens.length === 0) {
            return true;
        } else {
            return false;
        }
    }
}

let pilha = new Pilha();
pilha.empilhar(10);
pilha.empilhar(20);
console.log(pilha.topo()); // 20