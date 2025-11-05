const readlineSync = require('readline-sync')

let nota1 = readlineSync.questionFloat("Digite a 1a nota: ");
let nota2 = readlineSync.questionFloat("Digite a 2a nota: ");
let nota3 = readlineSync.questionFloat("Digite a 3a nota: ");
let nota4 = readlineSync.questionFloat("Digite a 4a nota: ");

let mediaFinal = (nota1+nota2+nota3+nota4)/4;

console.log(`Sua media final é: ${mediaFinal.toFixed(1)}`);