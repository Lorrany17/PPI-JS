function ehPalindromo(str) {
    let palavra = str.toLowerCase();
    let palavraInvertida = palavra.split('').reverse().join('');

    if (palavra === palavraInvertida) {
        return true;
    } else {
        return false;
    }
}

console.log(ehPalindromo("Arara")); // true
console.log(ehPalindromo("github")); // false