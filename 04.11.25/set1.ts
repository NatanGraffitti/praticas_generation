import * as readlineSync from 'readline-sync';

const conjuntoNumeros: Set<number> = new Set<number>();
const META: number = 10;

while (conjuntoNumeros.size < META) {
    const indiceAtual = conjuntoNumeros.size + 1;

    let novoNumero: number = readlineSync.questionInt(`Digite o ${indiceAtual} numero unico: `);

    if (conjuntoNumeros.has(novoNumero)) {
        console.log(`ERRO: O numero ${novoNumero} ja foi digitado.`);
    } else {
        conjuntoNumeros.add(novoNumero);
    }
}

const numerosOrdenados: number[] = Array.from(conjuntoNumeros).sort((a, b) => a - b);

console.log("\nNumeros digitados (em ordem crescente):\n");
for (const num of numerosOrdenados) {
    console.log(num);
}