//if this would have been any other language, this woudl ahve given error -> but 
// because of a currently unknown concept called as hoisting in JS it executes normally

//
greetPerson('naman') 
// checkEven(100)

function greetPerson(person){
    console.log(`Hi! Good morning ${person}. How are you doing today?`)
};

//a function which is stored as a variable is called as a function expression
const funcVariable = function greetPerson2 (person){
   console.log(`Hi! Good morning ${person}. How are you doing today?`)
}


function anotherFunction(value){
    value(); //what will be the output when this line is executed?
}
anotherFunction(funcVariable)

//arrow functions -> another way of writing functions. 
//arrow functions are always in the syntax form of function expressions

const checkEven = function(number){
    if(number %2 === 0){
        console.log('even')
    }
    else{
        console.log('odd')
    }
}
//easy way of writing -> 
const checkEvenArrow = (number) => {
    if(number %2 === 0){
        console.log('even')
    }
    else{
        console.log('odd')
    }
}
const checkEvenArrow2 = number => {
    if(number %2 === 0){
        console.log('even')
    }
    else{
        console.log('odd')
    }
}
//{} -> no need
const checkEvenArrow3 = number => number % 2 === 0 ? console.log('even') : console.log('odd')
checkEven(89);
checkEvenArrow(89);

