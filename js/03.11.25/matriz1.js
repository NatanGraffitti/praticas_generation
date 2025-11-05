import readline from "readline-sync";

const TAMANHO = 3;
let matriz = [];
let diagonalPrincipal = [];
let diagonalSecundaria = [];
let somaPrincipal = 0;
let somaSecundaria = 0;

for (let i = 0; i < TAMANHO; i++) {
    matriz[i] = [];
    
    for (let j = 0; j < TAMANHO; j++) {
        let numero = readline.questionInt(`Digite o elemento [${i}][${j}]: `);
        matriz[i][j] = numero;

        if (i === j) {
            diagonalPrincipal.push(numero);
            somaPrincipal += numero;
        }

        if (i + j === TAMANHO - 1) {
            diagonalSecundaria.push(numero);
            somaSecundaria += numero;
        }
    }
}

console.log("\n Diagonal Principal");
console.log(`Elementos: [${diagonalPrincipal.join(', ')}]`);
console.log(`Soma: ${somaPrincipal}`);

console.log("\n Diagonal Secundária");
console.log(`Elementos: [${diagonalSecundaria.join(', ')}]`);
console.log(`Soma: ${somaSecundaria}`);
