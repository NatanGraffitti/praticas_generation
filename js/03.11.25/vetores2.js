import readline from "readline-sync";

let numero;
let vetor = [];
let pares = [];
let impares = [];
let somaValores = 0;

for (let i = 0; i < 10; i++) {
  do {
    numero = readline.questionInt(`Digite o ${i + 1} numero: `);
  } while (vetor.includes(numero));
  vetor.push(numero);
  somaValores += numero;
  if (numero % 2 == 0) {
    pares.push(numero);
  } else {
    impares.push(numero);
  }
  console.log("O numero foi adicionado!");
}

let media = somaValores / 10;

console.log(`Os elementos impares sao: ${impares}`);
console.log(`Os elementos pares sao: ${pares}`);
console.log(`A soma dos elementos da o total de: ${somaValores}`);
console.log(`A media dos valores e: ${media.toFixed(2)}`);
