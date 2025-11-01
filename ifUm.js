import readline from 'readline-sync'

let numeroA;
let numeroB;
let numeroC;

numeroA = readline.questionInt("Digite o primeiro numero(A): ");
numeroB = readline.questionInt("Digite o primeiro numero(B): ");
numeroC = readline.questionInt("Digite o primeiro numero(C): ");

let somaAB = numeroA + numeroB

if (somaAB > numeroC) {
    console.log("A soma de A + B e maior que C");
} else if (somaAB < numeroC) {
    console.log("A soma de A + B e menor que C");
} else {
    console.log("A soma de A + B e igual a C");
}