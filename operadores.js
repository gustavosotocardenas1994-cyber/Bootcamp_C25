//Matematicos
let a = 10;
let b = 5;

console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a%b);

//Operadores Asignacion
let x = 10;
x += 5; 
console.log(x);

//Operadores de comparacion
console.log(a == b); // false
console.log(a != b); // true
console.log(a > b); // true
console.log(a < b); // false
console.log(a >= b); // true
console.log(a <= b); // false

let edad = 18;
console.log(edad >= 18); // true
console.log(edad < 18); // false

//Operadores logicos
let esMayorDeEdad = true;
let tieneLicencia = false;

console.log(esMayorDeEdad && tieneLicencia); // false
console.log(esMayorDeEdad || tieneLicencia); // true
console.log(!esMayorDeEdad); // false

//operadores de incremento y decremento
let contador = 0;
contador++;
console.log(contador); // 1
contador--;
console.log(contador); // 0

//operador negacion
let esVerdadero = true;
console.log(!esVerdadero); // false

//Estrictamente igual
let numero1 = 5;
let numero2 = "5";
console.log(numero1 === numero2); // false
console.log(numero1 == numero2); // true

console.log(`Hola soy ${numero1} tengo ${numero2} años`);



let nombre = "hola"
nombre = "chao"

console.log(nombre);

let array = [1,"3",3]
console.log(array[2]);