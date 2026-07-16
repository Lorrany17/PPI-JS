function coroDeAnimais(animais) {
    let resultado = [];

    for (let i = 0; i < animais.length; i++) {
        let animal = animais[i];
        let texto = animal.nome + ": " + animal.emitirSom();
        resultado.push(texto);
    }

    return resultado;
}

// Supondo as classes Cachorro e Gato da questão 28:
// let lista = [new Cachorro("Rex"), new Gato("Garfield")];
// console.log(coroDeAnimais(lista));