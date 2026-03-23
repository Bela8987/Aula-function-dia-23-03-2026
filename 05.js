const prompt = require("prompt-sync")();

let n1 = parseInt(prompt("Me de um número "));

function verifica (n1){
    if(n1 % 2 === 0){
    console.log("O número é par");
    }
    else{
        console.log("O número é impar");
    }
}
verifica(n1);
