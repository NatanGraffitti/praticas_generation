import readline from 'readline-sync'

let nomeDoador;
let idade;
let jaDoouAntes;

nomeDoador = readline.question("Digite o seu nome: ");
idade = readline.questionInt("Digite a idade: ");

if (idade < 18 || idade > 69) {
    console.log(`${nomeDoador} nao esta apto para doar sangue`);
} 
else if (idade >= 60 && idade <= 69) {
    jaDoouAntes = readline.question("E a primeira doacao de sangue? Digite true ou false: ") === "true";

    if (jaDoouAntes) { 
        console.log(`${nomeDoador} nao esta apto para doar sangue!`);
    } 
    else {
        console.log(`${nomeDoador} esta apto para doar sangue!`);
    }
} 
else {
    console.log(`${nomeDoador} esta apto para doar sangue`);
}
