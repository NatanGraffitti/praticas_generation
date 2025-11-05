import readline from 'readline-sync'

let numero1 = readline.questionInt("Digite o primeiro numero: ");   
let numero2 = readline.questionInt("Digite o segundo numero (deve ser maior que o primeiro): ");
    if (numero2 < numero1) {
        console.log("Valor invalido, fechando a aplicação...")
        process.exit()
    }
    else {
        let temMultiplo = false;
        for (let i = numero1; i <= numero2; i++){
            if (i % 3 == 0 && i % 5 ==0) {
            console.log(`O numero ${i} é multiplo de 3 e 5.`);
            temMultiplo = true;
            }
        }
        if (temMultiplo == false){
            console.log(`No intervalo entre ${numero1} e ${numero2} não há multiplos de 3 e 5.`);
        }
        
    }