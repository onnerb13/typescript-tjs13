// Cria um array, do tipo number, chamado notas e inicializa
const notas: Array<number> = new Array<number>(7.0, 5.0, 4.0, 10.0);

/* Mostra na tela todas as notas adicionadas.
   Observe que para exibir as notas utilizamos 
   o Laço for..of */

console.log("\nNotas cadastradas: ");

for(let nota of notas){

    console.log(nota.toFixed(1));

}

/*Adiciona uma nova Nota - duplicada */
notas.push(4.0);

/**
 * Exibe na tela todas as notas, 
 * inclusive a nota duplicada.
 */
console.log("\nNotas cadastradas: ");

for(let nota of notas){

    console.log(nota.toFixed(1));
}