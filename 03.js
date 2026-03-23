const prompt = require("prompt-sync")();

let n1 = parseInt(prompt("Me de o primeiro número "));
let n2 =  parseInt(prompt("Me de o primeiro número "));

function soma (n1,n2){
    return n1 + n2;
}

console.log("A soma é " + soma(n1,n2))
