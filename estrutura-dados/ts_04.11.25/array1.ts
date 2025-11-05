import * as readlineSync from 'readline-sync';

let cor: string;
let cores: string[] = [];

for (let i = 0; i<5; i++ ) {
    cor = readlineSync.question(`Digite a ${i+1} cor: `, {limitMessage:`Invalido, favor digitar uma cor!`});
    cores.push(cor);
}

console.log();

console.log("\nLista de todas as cores:");
for (let i=0; i < cores.length; i++) {
    console.log(cores[i]);
}

console.log("\nOrdenando as cores:")
for (let i=0; i < cores.length; i++) {
    cores.sort();
    console.log(cores[i]);
}

const total: number = cores.length;
console.log(`\nO total de cores e ${total}`)