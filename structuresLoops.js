

/*
const alunas = [
    {nome:"Ana", sabor:"Chocolate"},
    {nome:"maria", sabor:"Baunilha"},
    {nome:"Julia", sabor:"Morango"},
    {nome:"Fernanda", sabor:"Flocos"},
]

for (const aluna of alunas){

  console.log(`Nome: ${aluna.nome}, Sabor: ${aluna.sabor}`)
}
*/
/*
const donuts = [1,2,3,4,5,6,7,8,9,10]

for (let i=0;i<donuts.length;i++){
    if(donuts[i]%3 == 0){
      console.log(`Donut ${i+1}: Chocolate`)
    }else{
      console.log(`Donut ${i+1}: Baunilha`)
    }

}
*/
let op = 0
while(op!="4"){
  console.log("----------Lanchonete da Júlia!------------\n",
  "1 - Ver cardápio\n",
  "2 - Fazer um pedido\n",
  "3 - Falar com atendente\n",
  "4 - Sair\n")

  let prompt = require('prompt-sync')();
  let op = prompt("Qual opção deseja?")
  console.log(`Opção ${op} escolhida`)

  switch(op){
    case "1":
      console.log("Carregando cardápio...");
      break;
    case "2":
      console.log("Pedido feito!");
      break;
    case "3":
      console.log("Um atendente está indo!");
      break;
    case "4":
      console.log("Saindo...");
      break;
    default:
      console.log("Opção inválida!");
      break;
  }
 }

