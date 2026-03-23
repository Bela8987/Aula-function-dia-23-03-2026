const prompt = require("prompt-sync")();

let numero = parseInt(prompt("Digite um número: "));

function contador(numero) {
    for (let i = 1; i <= numero; i++) {
        console.log(i);
    }
}
contador(numero);