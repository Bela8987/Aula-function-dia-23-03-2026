const prompt = require("prompt-sync")();

let n1 = parseInt(prompt("Me de o primeiro número "));

function dobro (n1){
    return n1 * 2;
}

console.log("O dobro é " + dobro(n1))
