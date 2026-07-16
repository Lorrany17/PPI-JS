function aplicar(fn, lista) {
    let novoArray = [];

    for (let i = 0; i < lista.length; i++) {
        let resultado = fn(lista[i]);
        novoArray.push(resultado);
    }

    return novoArray;
}

function dobrar(numero) {
    return numero * 2;
}

console.log(aplicar(dobrar, [1, 2, 3])); // [2, 4, 6]