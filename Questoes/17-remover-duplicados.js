function removerDuplicados(arr) {
    let conjunto = new Set(arr);
    let arraySemRepetidos = Array.from(conjunto);
    return arraySemRepetidos;
}

console.log(removerDuplicados([1, 2, 2, 3, 4, 4, 5])); // [1, 2, 3, 4, 5]