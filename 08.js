const prompt = require("prompt-sync")();

let celsius = parseFloat(prompt("Me de a temperatura em celsius: "))

function converterCelsius(celsius) {
    return celsius * 9/5 + 32;
}
console.log("Em Fahrenheit: " + converterCelsius(celsius));