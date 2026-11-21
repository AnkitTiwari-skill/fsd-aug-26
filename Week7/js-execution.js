// num1: undefined ; num2: undefined, ans: undefiend -> hoisting  calculateSum -> undefined
// console.log(num10); //value??? undefined ???  Error 

// let and const were made such that we have to impose certain strict restrictions -> 
// let and const still do hoisting -> 

//whenever we are accessing variables which are let and const based -> 
//there is additional layer of code that they have to go through

// undefined() -> error

//normal function me I can execute them even before the declaration whereas 
//in function expressions I cannot do that. 
// console.log(calculateSum(10,20)); //line output?? ?? Error ->>>
// let num1 = 200;
// let num2 = 400;
// let calculateSum = function calculateSumInternal(a,b){
//     var num3 = 400;
//     calculateSum();
//     return num3 + a + b;
// }
// let ans = calculateSum(num1, num2);
// console.log(ans);
// let count = 0;
// if(true){
//     // count = count + 1;
//     console.log(count)
// };//
// console.log(count);
// for(let i; i<10; i++){}//
// {
//     let naman = 'nj';
//     console.log(naman)
// }
// console.log(naman);

// {
//     var abcd = '10' // var is not blocked via a block scope it needs atleast a function scope to 
//     //block it
// }
// console.log(abcd)


// // function random(){
// //     var 
// // }
// function random(){
//     var defg = 10; //cannot get outside the function scope but can get outside a block scope.
// }
// console.log(defg)

// let abcd = 200;
// {
//     let abcd = 500;
//     console.log(abcd) //?500
// }
// console.log(abcd) //?200


// let abcd = 200;
// {
//     abcd = 500;
//     console.log(abcd) //?500
// }
// console.log(abcd) //?200


// var x = 1;
// function func(){
//     //hoisting -> x: undefined 
//     console.log(x);  //undefined
//     var x =2;
//     console.log(x); //2
// }
// func();



//talk about shadow scope

// var x = 10;
 
// function test()
// {
//     //x : undefined
//     if (x > 20) {
//         var x = 50; //will not get executed
//     }
 
//     console.log(x);  //will print undefined
// }
 
// test();

//immediately invoked function expressions -> iife

// function ram(){
//     console.log('ram')
// }

// (function ram2(){
//     console.log('defined and')
// })();

// const arr1 = () => {

// }

// (() => {
//     console.log('function executed')
// })();
// "use strict"
// var variable = 10;
// // var variable_2: 15 -> edge case -> 
// (()=>{
//     //variable_3: 45
//    variable_3 = 35;
//    console.log(variable_3);  //35
//    var variable_3 = 45;
//    variable_2 = 15; //var | let | const
//    console.log(variable);
// })();

// console.log(variable_2);
// console.log(variable_3);
// var variable=30;


// let abcd = 500
// {
//     let abcd = 200;
//     console.log(abcd)
// }
// console.log(abcd)

// function test() {
//     {
//         let letVariable = 10;
//         const constVariable = 30;
//     }
//     var ab = 20;
//     // console.log(letVariable); //error
//     // console.log(constVariable); //error
//     console.log(ab); //20
//     // console.log(letVariable); //error
//     // console.log(constVariable); //error
// }

// test();
// console.log(ab);  //error
// console.log(letVariable); //error
// console.log(constVariable); //error

    // function test(){

    //     //abcd2: undefined -> 10 -> 40 -> 500

    //     var abcd2 = 10;
    //     console.log(abcd2);// 10
    //     {
    //         var abcd2 = 40;
    //         console.log(abcd2);//
    //     }
    //     {
    //         let abcd2 = 50;
    //         console.log(abcd2);//
    //     }
    //     {
    //         abcd2 = 500;
    //         console.log(abcd2);//
    //     }
    //     {
    //         let abcd2 = 100;
    //         console.log(abcd2);//
    //     }
    //     let abcd3 = 20;
    //     console.log(abcd2);// 500
    // }
    // test();


    // for(let i = 0; i< 100; i++){
    //     i++; //0
    // }
    // console.log(i);//output?? 100

//     function tempExplain(){
//     let a = 10; //100
//     {
//         let a = 300;
//         console.log(a); //300
//     }
//     {
//         console.log(a); //10
//         a = 100;
//     }
    
//     console.log(a);
// }
// tempExplain();

// let a = 100;
// {
//     var a = 200;
//     console.log(a);
// }
// console.log(a)


// let a = 50;
// var b = 40; //90
// {
//     console.log(b); //?40
//     // console.log(a); //?error - TDZ
//     var b = 90; // koi frk ni padta
//     let a = 200;
//     function call(){
//         // console.log(b); //?error
//         console.log(a); //?undefined
//         let b = 55;
//         var a = 65;
//         console.log(a); //?65
//         console.log(b); //?55
//     } 
//     call();
//     console.log(a); //?200
//     console.log(b); //?90
// }
// console.log(a); //?50
// console.log(b); //?90
// {
// 	console.log(a);//?50
// 	console.log(b);//?90
// }

//js engine -> automatic garbage collector -> 
// function outer(){
//     let a = 200;
//     let b = 400;
//     return function inner(){
//         console.log(a)
//         console.log(b)
//     }
// }
// const innerFunction = outer();
// innerFunction();

//currying -> 
//classess -> 


//scenario -> dusre developers -> 
function createStack(){
    //items encapusalte krdiya
    const items = []; //private -> closure -> only my internal functions 
    const salaries = [];
    //can accesss them
    return {
        //mere safety checks 
        push(item){
            console.log(item)
            console.log(item.toString().length)
            if(item.toString().length > 3){
                items.push(item);
            }
        },
        pop(){
            return items.pop();
        },
        view(){
            //if you are an admin then only you can see the above 
            //
            return items
        },
        viewSalary(){
            //if you are in finance team or an admin 
            //return salaries
        }
    }
}

const stack = createStack();
stack.push(10000);
stack.push(202232);
stack.push(202232);
stack.push(202232);
stack.push(202232);
stack.pop();
console.log(stack.items)
console.log(stack.view())


//closuers -> 
//child function -> parent -> closure -> values retained rhti hai -> 


//factory functions - design pattern 
//debouncing 
//memoisation
//