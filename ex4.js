const readlineSync = require('readline-sync')

let numero1;
let numero2;
let numero3;
let numero4;

numero1 = readlineSync.questionInt("Digite o primeiro numero: ");
numero2 = readlineSync.questionInt("Digite o segundo numero: ");
numero3 = readlineSync.questionInt("Digite o terceiro numero: ");
numero4 = readlineSync.questionInt("Digite o quarto numero: ");

let calculo = (numero1 * numero2) - (numero3 * numero4);

console.log(`A diferença entre o primeiro e segundo pelo do terceiro e quarto é ${calculo}`);