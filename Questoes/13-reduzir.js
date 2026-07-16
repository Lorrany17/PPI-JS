function reduzir(fn, lista, inicial) {
    let acumulador = inicial;
    let inicio = 0;

    if (inicial === undefined) {
        acumulador = lista[0];
        inicio = 1;
    }

    for (let i = inicio; i < lista.length; i++) {
        acumulador = fn(acumulador, lista[i]);
    }

    return acumulador;
}

function somarDoisNumeros(a, b) {
    return a + b;
}

console.log(reduzir(somarDoisNumeros, [1, 2, 3, 4], 0)); // 10