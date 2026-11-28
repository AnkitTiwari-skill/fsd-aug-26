// const arr1 = [];
// const arr2 = new Array();
// const arr3 = new Array(10);
// const arr4 = new Array(20).fill(2);
// console.log(arr1)
// console.log(arr2)
// console.log(arr3)
// console.log(arr4)

// const arr5 = [1,2,3,4,5,5,6,7,8,9];

// console.log(arr5[arr5.length - 1])
// console.log(arr5[2])

// arr5.push(100);
// arr5.push(200);
// arr5.push(500);

// console.log(arr5);

// arr5.unshift(900)
// console.log(arr5);

// arr5.shift()
// arr5.shift()
// console.log(arr5);

// arr5.pop();
// arr5.pop();
// console.log(arr5);

// mutation methods non mutating methods ->

//a method which makes changes in the orignial array in which we apply the operation
//is called a mutation or mutating methods
// a method which does not make chnages to the original array is called as non mutating metho

//map ->> mutating ?? ya non mutating??

// const arr5 = [1,2,3,4,5,6,7,8,9];

//slice and splice ->
//slice non mutating method

// const newArr = arr5.slice(0, 6) //initial index - final index (non inclusive)
// console.log(arr5);
// console.log(newArr)

// const newArr2 = arr5.slice(3, 6) //initial index - final index (non inclusive)
// console.log(arr5);
// console.log(newArr2);

// const newArr3 = arr5.slice(3) //initial index - final index (non inclusive)
// console.log(newArr3)

//splice -> mutating method

// removedElements = originalArray.splice()
// const arr6 = [1,2,3,4,5,6,7,8,9];

// const removedElements = arr6.splice(3, 3) //startingIndex, number of elements
// console.log(removedElements)
// console.log(arr6)

// let arr = [10, 20, 30, 40, 50, 60];

// let a = arr.slice(1, 5);
// // a= [20, 30, 40, 50]

// let b = arr.splice(2, 2);
// // b = [30, 40]
// //arr = [10, 20, 50, 60]

// let c = a.splice(1, 2, 99, 100, 200, 300);
// //a = [20, 99, 100, 200, 300 , 50]
// //c =  [30, 40]

// console.log(arr);  //[10, 20, 50, 60]
// console.log(a); // [20, 99, 100, 200, 300 , 50]
// console.log(b)//[30, 40]
// console.log(c)//[30, 40]

// const a = [42, 7, 89, 15, 63, 28, 94, 51, 3, 76];
//even value to same number add, else add half of the number

// const b= a.map(num=> num%2==0 ? num= num*2 : num=num+num/2)

// const b = [1,2,23,4,4,5]
//finally return the sum of new array indexes along with old array indexes
// const c = [43, 9, 112,]

// const b = a.map((val)=>{
//     return val % 2 === 0 ? val * 2 : (val + val/2)
// })
// const c = [];
// for(let i=0; i<b.length; i++){
//     c[i] = a[i] + b[i]
// }
// console.log(c)
// const c = a.map((val, index) => {
//     return val + b[index]
// })
// console.log(c)



// function customMap(cb){
//     const newArr = []
//     for(let i=0; i<arr.length; i++){
//         const returnedOutput = cb(arr[i], i);
//         newArr.push(returnedOutput) //undefined
//     }
//     return newArr;
// }
// const d = a.map(()=>{})
// //[undefined, unde]
// console.log(d) //try on your own, do not ask ai



//foreach

// const a = [43, 7, 89, 15, 63, 28, 94, 51, 3, 76];
// //mutating 

// let sum = 0;
// //normal loop
// a.forEach((val)=>{
//     sum = sum + val;
// })
// console.log(sum)
// // console.log(b)

// const element = a.findIndex((val)=>{
//     return val % 2231 === 0
// })
// console.log(element)



// const a = [43, 7, 89, 15, 63, 28, 94, 51, 3, 76];
// //mutating 
// a.reverse();
// console.log(a)

// const a = [1,2,34,5,6,7];
// const b = ['a', 'b', 'c']
// const combined = a.concat(b)
// console.log(combined);

// const fruits = ["banana", "orange", "grapes"]
// const fruitSentance = fruits.join("-") //it converts it into string
// console.log(fruitSentance)

// const str = " I am naman jindal"
// console.log(str.replace("naman", "rahul"))


// const str = " I am naman jindal"
// // console.log(str.includes('naman'))

// const str2 = "1,2,3,4,5";
// const arr = str2.split(",");
// console.log(arr)

// const numbArr = [43, 7, 89, 15, 63, 28, 94, 51, 3, 76];

// const fruits = ["banana",'baw', "oranges", "grapes"]
// fruits.sort();
// console.log(fruits)

// const returned = numbArr.sort()
// console.log(returned); //???? [15, 28, 3, 43, 51, 63, 7, 76, 89, 94]

//this is the most strange thing -> 
// numbers in javascript are not sorted in a manner that you expect 

//now how to then properly handle this

//comporator
// const returned2 = numbArr.sort((a, b) => b - a )
// console.log(returned2)


// const num1 = [1,2,23,4,5,67]
// const num2 = [2,5,6,7,89,0];

// const num3 = [...num1, 10, 20, 30, ...num2];
// console.log(num3);

// const num3 = [24, 44, 68, 3, 54, 43, 91, 47, 60, 16]
// const num4 = [...num3].slice(2);
// console.log(num4)


// function collect(...collectedValues){//rest operator
//     console.log(collectedValues) 

// }
// collect(1,23,4,4,5,5,66,7,78,8,9,1)

// const temp = [1,23,4,4,5,5,66,7,78,8,9,1]
// const [item, item2, item3, ...item4] = [1,23,4,4,5,5,66,7,78,8,9,1];
// console.log(item)
// console.log(item2)
// console.log(item3)
// console.log(item4)

//shallow copy and deep copy -> 5 mins 8:21 resume -> 


// const arr1 = [1,2,3,4,5,6]
// const arr2 = arr1;

// arr2.push(100); //when I do this only and only arr2 should change, arr1 should not
// //change, how will I be able to reach at this stage? what code modifications I
// // need to do?

// console.log(arr1); //? ->
// console.log(arr2); //? ->



// let numb1 = 100;
// let numb2 = numb1;

// numb2 = 300;
// console.log(numb1);
// console.log(numb2); 


// const randomArr = [1,2,3,4,5]
// randomArr.pop();
// randomArr.push(1002)
// console.log(randomArr)

import lodash from 'lodash'

const deepCLoned= lodash.deeepClone(arr1)

//shallow copy -> 

const arr1 = [1,2,3,4,5,6, [6,7,8]]
const arr2 = [...arr1]; //new array 

const arr3 = JSON.parse(JSON.stringify(arr1)) //this is a little ineffficient

const arr4 = structuredClone(arr1) //deepcopy use krne hai -> strucutredClone
// console.log(arr3)

// arr2.push(100); //when I do this only and only arr2 should change, arr1 should not
//change, how will I be able to reach at this stage? what code modifications I
// need to do?

arr4[6][1] = 22

console.log(arr1); //? ->
console.log(arr4); //? ->


// const nestedArr = [1,2,3,4,5, [6,7,8, [3,5,9]]]
// console.log(nestedArr[5][3][1])

//deep copy -> custom code 
//library use kro -> Lodash
