const prompt = require("prompt-sync")();

let nome = prompt("Digite seu nome: ");

function mostrarNome(nome) {
    console.log("Olá, " + nome);
}

mostrarNome(nome);