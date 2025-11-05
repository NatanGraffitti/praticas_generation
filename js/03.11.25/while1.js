import readline from 'readline-sync'

let menor = 0;
let maior = 0;
let total = 0;
let i = 0;

    while (i <= 1000) {
        let numero = readline.questionInt(`Digite uma idade para validar ou um valor negativo para fechar a aplicacao: `);
        if(numero < 0){
            break;
        }
        if (numero < 21) {
            menor +=1;
            total +=1;
            console.log("Menor de 21 anos.");
        }
        else if (numero > 50){
            maior +=1;
            total +=1;
            console.log("Maior de 50 anos.");
        }
        else {
            total +=1;
            console.log("Idade computada");
        }
    };

console.log(`O total de pessoas foi ${total}, sendo o total de menores de 21 anos, ${menor} e de maiores de 50 foram ${maior} pessoas.`);