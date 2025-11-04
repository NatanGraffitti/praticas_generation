import readline from 'readline-sync'

const nomeColaborador = readline.question("Qual o nome do colaborador: ");
console.log();
console.log("1 - Gerente");
console.log("2 - Vendedor");
console.log("3 - Supervisor");
console.log("4 - Motorista");
console.log("5 - Estoquista");
console.log("6 - Tecnico de TI\n");
let codigoCargoColaborador = readline.questionInt("Digite o codigo do colaborador: ");
let salario = readline.questionFloat("Digite o salario atual: \n");

let nomeCargo;
let reajuste;
switch (codigoCargoColaborador) {
    case 1:
        nomeCargo = "Gerente";
        reajuste = 0.10;
        break;
    case 2:
        nomeCargo = "Vendedor";
        reajuste = 0.07;
        break;
    case 3:
        nomeCargo = "Supervisor";
        reajuste = 0.09;
        break;
    case 4:
        nomeCargo = "Motorista";
        reajuste = 0.06;
        break;
    case 5:
        nomeCargo = "Estoquista";
        reajuste = 0.05;
        break;
    case 6:
        nomeCargo = "Tecnico de TI";
        reajuste = 0.08;
        break;
    default:
        console.log("Esse valor é invalido, favor digitar outro.");
    };

let salarioReajustado = salario + (reajuste * salario);
console.log(`O(A) colaborador(a) ${nomeColaborador}, que tem o cargo ${nomeCargo} tera o salario ajustado para: R$${salarioReajustado}.`);
