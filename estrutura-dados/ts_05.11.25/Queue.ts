import * as readlineSync from 'readline-sync';

interface IQueue<T> {
  enqueue(item: T): void;   
  dequeue(): T | undefined; 
  peek(): T | undefined;    
  isEmpty(): boolean;
  size(): number;    
}

export class Queue<T> implements IQueue<T> {
  private items: T[] = [];

  enqueue(item: T): void {
    this.items.push(item);
  }

  dequeue(): T | undefined {
    return this.items.shift();
  }

  peek(): T | undefined {
    return this.items[0];
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  size(): number {
    return this.items.length;
  }

    getAll(): T[] {
    return [...this.items];
  }
}


/*Logica do funcionamento*/

let entrada: number;
const filaDePessoas = new Queue();

do {
console.log("\n            Bem-vindo(a)")
console.log(`
*****************************************
1 - Adicionar novo cliente na fila
2 - Listar todos os clientes
3 - Retirar cliente da fila
0 - Sair da aplicacao
*****************************************
`);
entrada = readlineSync.questionInt("Digite a opcao desejada: ");
  switch (entrada) {
    case 1:
      let nome = readlineSync.question("Digite o nome da pessoa: ");
      filaDePessoas.enqueue(nome);
      console.log(`\nPessoa ${nome} adicionada a fila`);
      break;
    case 2:
      if (filaDePessoas.isEmpty()) {
        console.log("A fila esta vazia...")
      } else  {
          console.log("\nClientes na fila:");
          const pessoas = filaDePessoas.getAll();
          pessoas.forEach((pessoa, i) => {
          console.log(`${i + 1}º - ${pessoa}`);
        })
      };
      break;
    case 3:
      if (filaDePessoas.isEmpty()) {
        console.log(" Nenhum cliente para atender.");
      } else {
        const atendido = filaDePessoas.dequeue();
        console.log(`Cliente ${atendido} foi atendido.`);
      }
      break;
    case 0:
      console.log("Saindo da aplicacao...");
      break;
    default:
      console.log("Valor invalido, favor digitar outra opcao.");
  } 
} while (entrada !== 0);