import readline from 'readline-sync'

let numero;

numero = readline.questionInt("Digite um valor: ");

if (numero % 2 == 0 && numero > 0) {
    console.log("O valor digitado e par e positivo");
} else if (numero % 2 == 0 && numero < 0) {
    console.log("O valor digitado e par e negativo");
} else if (numero % 2 != 0 && numero > 0) {
    console.log("O valor digitado e impar e positivo");
} else {
    console.log("O valor digitado e impar e negativo");
}