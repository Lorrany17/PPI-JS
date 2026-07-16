function contarPalavras(frase) {
    let mapa = new Map();
    let palavras = frase.toLowerCase().split(" ");

    for (let i = 0; i < palavras.length; i++) {
        let palavra = palavras[i];

        if (palavra !== "") {
            if (mapa.has(palavra)) {
                let quantidadeAtual = mapa.get(palavra);
                mapa.set(palavra, quantidadeAtual + 1);
            } else {
                mapa.set(palavra, 1);
            }
        }
    }

    return mapa;
}

console.log(contarPalavras("dia lindo dia")); // Map { 'dia' => 2, 'lindo' => 1 }