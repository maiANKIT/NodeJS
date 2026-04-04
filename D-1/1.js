var prompt = require('prompt-sync')(); //this is complusory otherwise cannot take input in terminal
const age = prompt("please enter your age: ");
if(age>=18){
    console.log("You are adult now!");
}
else{
    console.log("You not an adult!");
}