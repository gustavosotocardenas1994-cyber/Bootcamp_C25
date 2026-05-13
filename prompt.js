
const prompt = require('prompt-sync')(); String
let nombre = prompt("¿Cual es tu nombre? ")
let trabajo = prompt("¿Para que trabajo estas entrenando? ")
let adjetivo = prompt("¿Como es tu grupo? ")
let adjetivo2 = prompt("¿Como es tu profesor? ")
let primeraComida = prompt("¿Que tienes para almorzar? ")
let segundaComida = prompt("¿Que postre comeras?")
let sentimiento = prompt("¿Como te sientes en el curso? ")

console.log(`${nombre} comenzó hoy su primer curso de Generation.
    Está entrenando para ser ${trabajo}
    Encontró que su grupo era muy ${adjetivo}, pero su profesor era, al menos, ${adjetivo2}.
    y mi segunda comida favorita es ${primeraComida}
    Para el almuerzo tiene ${primeraComida} y ${segundaComida}mientras revisa sus apuntes.
    Se siente ${sentimiento}, pero está decidido a completar el curso.`)