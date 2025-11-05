import readline from 'readline-sync'

let numero;
let somaDigitados = 0;
do {
    numero = readline.questionInt("Digite um valor ou 0 para finalizar: ");
    if (numero > 0) {
        somaDigitados += numero;
    }
} 
while (numero != 0);

console.log(`O total da soma dos numeros positivos digitados foi ${somaDigitados}`);