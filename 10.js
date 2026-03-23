const prompt = require("prompt-sync")();

let numero = parseInt(prompt("Digite um número: "));

function tabuada(numero) {
    for (let i = 1; i <= 10; i++) {
        console.log(numero + " x " + i + " = " + (numero * i));
    }
}

tabuada(numero);