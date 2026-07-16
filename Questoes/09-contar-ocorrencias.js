function contarOcorrencias(str) {
    let contagem = {};

    for (let i = 0; i < str.length; i++) {
        let letra = str[i];

        if (contagem[letra]) {
            contagem[letra] = contagem[letra] + 1;
        } else {
            contagem[letra] = 1;
        }
    }

    return contagem;
}

console.log(contarOcorrencias("aab")); // { a: 2, b: 1 }