function contarVogais(str) {
    let contador = 0;
    let vogais = "aeiou";
    let texto = str.toLowerCase();

    for (let i = 0; i < texto.length; i++) {
        if (vogais.includes(texto[i])) {
            contador++;
        }
    }

    return contador;
}

console.log(contarVogais("javascript")); // 3