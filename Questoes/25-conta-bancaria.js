class ContaBancaria {
    constructor(saldoInicial = 0) {
        this.saldo = saldoInicial;
    }

    depositar(valor) {
        if (valor > 0) {
            this.saldo = this.saldo + valor;
        }
    }

    sacar(valor) {
        if (valor <= this.saldo && valor > 0) {
            this.saldo = this.saldo - valor;
            return true;
        } else {
            return false;
        }
    }

    consultarSaldo() {
        return this.saldo;
    }
}

let conta = new ContaBancaria(100);
conta.sacar(40);
console.log(conta.consultarSaldo()); // 60