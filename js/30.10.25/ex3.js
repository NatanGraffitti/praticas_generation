const readlineSync = require('readline-sync')

let salarioBruto;
let adicionalNoturno;
let horasExtras;
let descontos;

salarioBruto = readlineSync.questionFloat("Digite o salario bruto: ");
adicionalNoturno = readlineSync.questionFloat("Digite o adicional noturno: ");
horasExtras = readlineSync.questionFloat("Digite o total de horas extras: ");
descontos = readlineSync.questionFloat("Digite o total de descontos: ")

let salarioLiquido = salarioBruto + adicionalNoturno + (horasExtras *5) - descontos;

console.log(`O salario liquido é: R$ ${salarioLiquido}`);