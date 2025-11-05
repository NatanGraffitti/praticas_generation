import * as readlineSync from 'readline-sync';

interface IStack<T> {
  push(item: T): void;        
  pop(): T | undefined;       
  peek(): T | undefined;      
  isEmpty(): boolean;         
  size(): number;             
  getAll(): T[];              
}

export class Stack<T> implements IStack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);    
  }

  pop(): T | undefined {
    return this.items.pop();  
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  size(): number {
    return this.items.length;
  }

  getAll(): T[] {
    return [...this.items].reverse();
  }
}

/* ===== Lógica principal ===== */

const pilhaDeLivros = new Stack<string>();
let opcao: number;

do {
console.log("\n            Bem-vindo(a)");
console.log(`
*****************************************
1 - Adicionar livro na pilha
2 - Listar todas os livros
3 - Retirar livro da pilha
0 - Sair
*****************************************
`);
opcao = readlineSync.questionInt("Digite a opcao desejada: ");

  switch (opcao) {
    case 1:
      const nome = readlineSync.question("Digite o nome do livro: ");
      pilhaDeLivros.push(nome);
      console.log(`\nLivro ${nome} adicionado ao topo da pilha.`);
      break;

    case 2:
      if (pilhaDeLivros.isEmpty()) {
        console.log("\nA pilha está vazia.");
      } else {
        console.log("\nLivros na pilha: ");
        const livro = pilhaDeLivros.getAll();
        livro.forEach((livro, i) => {
          console.log(`${i + 1}º - ${livro}`);
        });
      }
      break;

    case 3:
      if (pilhaDeLivros.isEmpty()) {
        console.log("\nNenhum livro para remover.");
      } else {
        const removido = pilhaDeLivros.pop();
        console.log(`\nLivro ${removido} removido do topo.`);
      }
      break;

    case 0:
      console.log("\nSaindo da aplicação...");
      break;

    default:
      console.log("\nOpção inválida.");
  }

} while (opcao !== 0);
