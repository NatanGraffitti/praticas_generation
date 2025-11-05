import readline from 'readline-sync'

let par = 0;
let impar = 0;

for (let i=0; i<10; i++) {
    let numero = readline.questionInt(`Digite o ${i+1} numero: `);

    if (numero % 2 ==0){
        par++ } 
    else {
        impar++
    };
};
console.log(`A quantidade de numeros pares é ${par} e impares é ${impar}`);