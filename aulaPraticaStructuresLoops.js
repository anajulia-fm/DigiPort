/*

let numeros = [1,2,3,4,5,6,7,8,9,10]

for(let i =0;i<numeros.length;i++){
    if(numeros[i]%2==0){
        console.log(`O número ${numeros[i]} é par.`)
    }else
        console.log(`O número ${numeros[i]} é impar.`)
}
*/
/*
let dias = ["segunda", "terça", "quarta", "quinta", "sexta", "sábado", "domingo"]
let prompt = require('prompt-sync')();
for(let i = 0;i<dias.length;i++){
  let maca = prompt("Quantas maças joão colheu hoje?")
  
  if(dias[i]=="sábado"|| dias[i]=="domingo"){
    console.log(`João colheu ${maca} maçãs no ${dias[i]}`) 
  }else{
    console.log(`João colheu ${maca} maçãs na ${dias[i]}`)
  }
}*/

let prompt = require('prompt-sync')();

for(let i=1;i<=10;i++){
    let num = prompt("Qual o número?")
    if(num > 0){
       console.log("O número é positivo")
    }else if(num < 0){
        console.log("O número é negativo")
    }else{
        console.log("O número é zero")
    }
}
