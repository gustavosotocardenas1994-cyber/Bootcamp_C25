const prompt = require('prompt-sync')();

let edad = parseInt(prompt("¿Cual es tu edad? "))
console.log(typeof(edad))

if (edad >=18) {
    console.log("Eres mayor de edad")
}else if(edad >= 12){
    console.log("Eres adolescente")
    break;
}else if(edad > 0){
    console.log("Es un niño")
}else{
    console.log("Edad no valida")
}

let i = 0;
while(i < 10){
    console.log("Esto se ejecuta hasta que se cumpla la condicion de salida")
    i++;
    console.log(i)
}

