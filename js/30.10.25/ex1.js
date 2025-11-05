const readlineSync = require('readline-sync')

let salario;
let abono;

salario = readlineSync.questionFloat("Digite o salário: ");
abono = readlineSync.questionFloat("Digite o abono: ");

let novoSalario = salario + abono;

console.log("O novo salario é: ", novoSalario.toFixed(2));