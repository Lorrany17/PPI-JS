class ContaBancariaPrivada {
    #saldo;

    constructor(saldoInicial = 0) {
        this.#saldo = saldoInicial;
    }

    depositar(valor) {
        if (valor > 0) {
            this.#saldo = this.#saldo + valor;
        }
    }

    sacar(valor) {
        if (valor <= this.#saldo && valor > 0) {
            this.#saldo = this.#saldo - valor;
            return true;
        } else {
            return false;
        }
    }

    consultarSaldo() {
        return this.#saldo;
    }
}

let contaSegura = new ContaBancariaPrivada(50);
contaSegura.depositar(20);
console.log(contaSegura.consultarSaldo()); // 70