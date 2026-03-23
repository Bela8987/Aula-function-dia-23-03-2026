const prompt = require("prompt-sync")();

let nota1 = parseInt(prompt("Me de a primeira nota: "))
let nota2 = parseInt(prompt("Me de a segunda nota: "))
let nota3 = parseInt(prompt("Me de a terceira nota: "))

function media(nota1,nota2,nota3){
    return (nota1 + nota2 + nota3) / 3
}
console.log("A média das suas notas é: " + media(nota1,nota2,nota3))