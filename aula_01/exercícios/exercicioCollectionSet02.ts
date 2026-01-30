import leia = require("readline-sync");

const numeros: Set<number> = new Set<number>([2, 5, 1, 3, 4, 9, 7, 8, 10, 6]);



const valor = leia.questionInt(" Fale um numero: ")
if(numeros.has(valor)){
    console.log(`O numero ${valor} foi encontrado`)
}else {

    console.log(`O numero ${valor} nao foi encontrado`)
}