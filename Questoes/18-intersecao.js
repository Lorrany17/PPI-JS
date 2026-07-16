function intersecao(a, b) {
    let resultado = [];

    for (let i = 0; i < a.length; i++) {
        let elemento = a[i];

        if (b.includes(elemento) && !resultado.includes(elemento)) {
            resultado.push(elemento);
        }
    }

    return resultado;
}

console.log(intersecao([1, 2, 3], [2, 3, 4])); // [2, 3]