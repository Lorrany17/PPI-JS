function filtrar(pred, lista) {
    let novoArray = [];

    for (let i = 0; i < lista.length; i++) {
        if (pred(lista[i])) {
            novoArray.push(lista[i]);
        }
    }

    return novoArray;
}

function maiorQueDez(numero) {
    return numero > 10;
}

console.log(filtrar(maiorQueDez, [5, 12, 8, 20])); // [12, 20]