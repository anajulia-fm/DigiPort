
/*
let num_1 = 13
let num_2 = 20 
let num_3 = 5
let maior;
let menor;

if(num_1>=num_2 && num_1>= num_3){
    maior = num_1;
}else if (num_2>=num_1 && num_2>=num_3){
    maior = num_2;
}else {
    maior = num_3;
}console.log(`${maior} é o maior número`)

if(num_1<=num_2 && num_1<= num_3){
    maior = num_1;
}else if (num_2<=num_1 && num_2<=num_3){
    maior = num_2;
}else {
    maior = num_3;
}console.log(`${maior} é o menor número`)
*/

/*
let num = 0

if(num>0){
    console.log("O número é positivo");
}else if(num<0){
    console.log("O número é negativo");
}else{
    console.log("O número é 0");
}
*/

let turno = "d" 

switch(turno.toUpperCase()){
    case "D": 
    console.log("Bom dia!");
    break;
    case "T": 
    console.log("Boa tarde!");
    break;
    case "N": 
    console.log("Boa noite!");
    break;
    default:
        console.log("inválido!")
        break;
}