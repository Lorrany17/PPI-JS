function fibonacci(n) {
    if (n <= 0) {
        return [];
    }
    if (n === 1) {
        return [0];
    }

    let seq = [0, 1];
    for (let i = 2; i < n; i++) {
        let proximo = seq[seq.length - 1] + seq[seq.length - 2];
        seq.push(proximo);
    }
    return seq;
}

console.log(fibonacci(6)); // [0, 1, 1, 2, 3, 5]