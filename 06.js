const prompt = require("prompt-sync")();

let n1 = parseInt(prompt("Me de o primero número: "))
let n2 = parseInt(prompt("Me de o segundo número: "))

function maiorNumero(n1,n2){
    if(n1 > n2){
        console.log("O primeiro número é maior que o segundo! \nNúmero maior: " + n1)
    }
    else{
        console.log("O segundo número é maior que o primeiro! \nO número maior: " + n2)
    }
}
maiorNumero(n1,n2)