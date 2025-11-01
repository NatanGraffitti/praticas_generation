import readline from 'readline-sync'

let nome;
let preco;

console.log("Bem-vindo ao restaurante, o que temos no cardápio no momento:\n");
console.log("1 - Cachorro quente");
console.log("2 - X-salada");
console.log("3 - X-bacon");
console.log("4 - Bauru");
console.log("5 - Refrigerante");
console.log("6 - Suco de laranja\n");
let pedido = readline.questionInt("Digite o numero referente ao produto desejado: \n"); 
let quantidade = readline.questionInt("Digite a quantidade desejada: ");

switch (pedido) {
    case 1:
        nome = "Cachorro quente";
        preco = 10.00
        break;
    case 2:
        nome = "X-salada";
        preco = 15.00;
        break;
    case 3:
        nome = "X-bacon";
        preco = 18.00;
        break;
    case 4:
        nome = "Bauru";
        preco = 12.00;
        break;
    case 5:
        nome = "Refrigerante";
        preco = 8.00;
        break;
    case 6:
        nome = "Suco de laranja";
        preco = 13.00;
        break;
    default:
        console.log("Opção inválida! Digite novamente");
}

let total = quantidade * preco
console.log(`O total do pedido de ${quantidade} ${nome}(s) é ${total} reais`);