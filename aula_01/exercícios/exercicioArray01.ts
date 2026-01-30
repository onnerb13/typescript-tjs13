import leia = require("readline-sync");

const numeros: Array<string> = new Array<string>();

for (let i = 0; i < 5; i++) {
    numeros.push(leia.question(" Fale uma cor: "))
    
}
function exibe(cor:string) {
    console.log(cor)
}
console.log(`listar todas as cores`)
numeros.forEach(exibe)
console.log(`\n`)
const numerosOrdenados = numeros.toSorted()
numerosOrdenados.forEach(exibe)
