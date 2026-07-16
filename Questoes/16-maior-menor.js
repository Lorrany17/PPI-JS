function maiorMenor(arr) {
    let maior = arr[0];
    let menor = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > maior) {
            maior = arr[i];
        }
        if (arr[i] < menor) {
            menor = arr[i];
        }
    }

    return { maior: maior, menor: menor };
}

console.log(maiorMenor([10, 5, 20, 3, 8])); // { maior: 20, menor: 3 }