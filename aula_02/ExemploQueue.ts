import leia = require("readline-sync");
import Queue = require("./Queue");


const fila = new Queue<string>();

fila.enqueue("Renan")
fila.enqueue("Vivian")
fila.enqueue("Erick")
fila.enqueue(leia.question("Digite um nome: "))

console.log("***Fila Original***")
fila.printQueue();

console.log("\n")

fila.dequeue();

fila.printQueue();
console.log("*** Fila após a remocao de um elemento ***")
console.log("Tamanho da fila", fila.count());

let busca = "Erick"
busca.toLocaleLowerCase

console.log("O erick está na fila ?", fila.contains("Erick"))