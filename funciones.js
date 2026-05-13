const prompt = require('prompt-sync')();
function saludar(nombre){
    console.log("Hola " + nombre)
}

const nombre = prompt("¿Cuál es tu nombre? ");
saludar(nombre)

console.log("\n---------------------------\n")

let funcion = () => {
    console.log("Hola esta es una función flecha")
}
funcion()