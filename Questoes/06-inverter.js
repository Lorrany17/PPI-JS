function inverter(str) {
    let letras = str.split('');
    let letrasInvertidas = letras.reverse();
    let palavraFinal = letrasInvertidas.join('');

    return palavraFinal;
}

console.log(inverter("código")); // "ogídoc"