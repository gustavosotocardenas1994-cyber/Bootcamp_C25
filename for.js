
/*for(let i= 10; i >= 1; i--) {
    if(i % 2 == 0){
        console.log("Hey este numero es par",i);
    }else{
        console.log("Hey este numero es impar",i);
    }
}
*/

let frutas = ["manzana", "pera", "uvas", "sandia"];
for(let i = 0; i < frutas.length; i++){
    console.log(frutas[i]);
}

console.log("\n-------------------------------\n")

console.log(frutas[0])


console.log("\n-------------------------------\n")

for(let fruta of frutas){
    if(fruta.length){
        console.log("Hey esta fruta es una pera")
    }
}


console.log("\n-------------------------------\n")

for(let indice in frutas){
    console.log(indice)
}

console.log("\n---------------if----------------\n")

rol = "admin"
if(rol === "admin"){
    console.log("Tiene acceso total")
}else if(rol === "editor"){
    console.log("Tiene acceso limitado")
}else if(rol === "visitante"){
    console.log("Tiene acceso restringido")
}

console.log("\n---------------while---------------\n")
let rol = ""
while(rol !== "Salir" ){
    console.log("===MENU===")
    console.log("1. Admin")
    console.log("2. Editor")
    console.log("4. Salir")
    rol = prompt("Ingrese su rol: ")
    switch(rol.toLowerCase()){
        case "admin":
            console.log("Tiene acceso total")
            break
        case "editor":
            console.log("Tiene acceso limitado")
            break
        case "visitante":
            console.log("Tiene acceso restringido")
            break
        case "salir":
            console.log("Saliendo...")
            break
        default:
            console.log("Rol no válido")
    }
}

console.log("\n------------switch---------------\n")

const prompt = require('prompt-sync')(); String
rol= prompt("Ingrese su rol: ")
switch(rol){
    case "admin":
        console.log("Tiene acceso total")
        break
    case "editor":
        console.log("Tiene acceso limitado")
        break
    case "visitante":
        console.log("Tiene acceso restringido")
        break
    default:
        console.log("Rol no válido")
}
