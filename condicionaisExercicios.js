/*
//Exercício 1 
let saldoBancario = 8000 
let destino = ""

if(saldoBancario>=15000){
    destino = "Disney"
}else if(saldoBancario<=15000 && saldoBancario>=5000){
    destino = "Minas Gerais"
}else{
    destino = "Litoral"
}
console.log(`Nessas férias Júlia vai para ${destino}`)
*/

/*
//Exercício 2
let nota = 5; 

if(nota>=7){
    console.log("Aprovado!");
}else{
    alert("Reprovado!");
}
*/
/*
//exercício 3

let saldo = 10000
if(saldo<3000){
    console.log("Carlos vai economizar")
}else if(saldo<10000){
    console.log("Carlos vai comprar um smartphone")
}else{
console.log("Carlos vai comprar um novo computador")
}
*/

/*
//Exercício 4 

let tempo = 1.5

if (tempo<1){
console.log("Ana recebe uma medalha de ouro")
}else if(tempo<=2){
    console.log("Ana recebe uma medalha de prata")
}else{
    console.log("Ana recebe uma medalha de bronze")
}
*/

/*
//Exercício 5

let dia = 1

switch(dia){
    case 1:
        console.log("Domingo")
        break;
    case 2:
        console.log("Segunda-feira")
        break;
    case 3:
        console.log("Terça-feira")
        break;
    case 4:
        console.log("Quarta-feira")
        break;
    case 5:
        console.log("Quinta-feira")
        break;
    case 6:
        console.log("Sexta-feira")
        break;
    case 7:
        console.log("Sábado")
        break;
    default:
        console.log("Número inválido")
        break;
}   
*/

/*
let nota = 'ff'

switch(nota.toUpperCase()){
    case 'A':
        console.log("Excelente")
        break
    case 'B':
        console.log("Bom")
        break
    case 'C':
        console.log("Regular")
        break
    case 'D':
        console.log("Ruim")
        break
    case 'F':
        console.log("Insuficiente")
        break
    default:
        console.log("Nota inválida")
} 

*/

let idade = 26
let identidade =true

if(idade>=18 && identidade==true){
    console.log("Liberado")

}else {
    console.log(" Não Liberado")
}