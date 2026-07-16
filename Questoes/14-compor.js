function compor(f, g) {
    return function (x) {
        return f(g(x));
    };
}

function somarUm(x) { return x + 1; }
function dobrar(x) { return x * 2; }

let dobrarESomar = compor(somarUm, dobrar);
console.log(dobrarESomar(5)); // 11