let alumno = prompt ("Alumno: ")
console.log("Alumno: "+alumno)
let matematicas = 10
let lengua = 8
let ingles = 9
const notas = [" Matematica"," Lengua", " Ingles"]
console.log("Materias inscripto: " + notas)

let avanzar = true
while(avanzar){
    let comision =parseInt(prompt("Escriba su hora de ingreso. (8 o 13)"))
if(comision == 8){
    console.log("Turno: Mañana.")
    avanzar=false
}
else if(comision== 13){
    console.log ("Turno: Tarde.")
    avanzar=false
}
else {
    avanzar=true
}
}
let continuar=true
while(continuar){
let materia = parseInt(prompt("Ingrese la nota que desea conocer: 1.Matematicas, 2.Lengua, 3.Inglés."))
switch(materia){
    case 1:
        console.log("Nota Matemáticas: " + matematicas) 
        break
    case 2:
        console.log("Nota Lengua: " + lengua)
        break
    case 3:
        console.log("Nota Inglés: " + ingles)
        break
    default:
        console.log("Opción Incorrecta.")
        break
}
let ingresar = prompt("Desea saber otra nota? (Si/no)")
if (ingresar == "no"){
continuar = false
}
}

alert("Recordemos que a partir de 20 faltas el alumno queda libre.")

const sumar= (numeroA,numeroB,numeroC)=>numeroA+numeroB+numeroC
promedio = sumar(matematicas, ingles,lengua)/3
console.log("Promedio: " + promedio)

let respuesta = confirm("¿Listo para saber si pasaste de curso?");
if (respuesta) {
    console.log("Aquí vamos...");
} else {
    console.log("Lamentamos tu respuesta, pero tenemos la obligacion de informarte que...");
}

function asistencias(){
    let inasistencias = parseInt(prompt("¿Cuantas inasistencias tiene en clase?"))
    let justificadas = parseInt(prompt("¿Cuantas inasistencias tiene justificadas?"))
    let total= inasistencias - justificadas

    return total
}
let total= asistencias()
console.log("El alumna/o " + alumno + " tiene " + total + " faltas en total.")

for(let i=5;i=>1;i--){
    console.log(i)
    if(i==1){
    break}
}
if (total<20&&(promedio>6)){
console.log("Felicidades! Usted fue promovido al proximo año")}
else{
    console.log ("Lo sentimos, no pasó de curso")
}

alert("Fin del boletín!")
