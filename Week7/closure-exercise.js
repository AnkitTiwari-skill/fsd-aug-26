// function createIncrement() {
//   let count = 0; //1 2 3
//   function increment() { 
//     count++;
//   }
  
//   //Count is 0
//   function log() {
//     let message = `Count is ${count}`;
//     console.log(message);
//   }
  
//   return [increment, log];
// }
// const [increment, log] = createIncrement();
// increment(); 
// increment(); 
// increment(); 
// log();

//I need to modify the above code such that, when I log info at the end 
//on the basis of current code it should have returned me 3


// function multiply(num1, num2) {
//     if(num2 === undefined){
//         return (num3) => {
//             console.log(num1 * num3)
//         }
//     }
//     console.log(num1 * num2)
//   // Write your code here...
// }
// // const anotherFunc = multiply(num1)
// multiply(4, 5); // => 20
// multiply(3, 3); // => 9
// // const double = 
// multiply(2)(5);
// multiply(2)(11);
// double(5);  // => 10
// double(11); // => 22
//If multiply(num1, numb2) is invoked with 2 arguments, it should return 
// the multiplication of the 2 arguments.
//But if invoked with 1 argument const anotherFunc = multiply(num1), 
// the function should return another function. 
// The returned function when called anotherFunc(num2) 
// performs the multiplication num1 * num2



//write a function such that we are able to get the below outputs

//infintie curryng
// add(10)(20)(30)(40)(50)(); //150
// add(10)(20)(30)(40)(50)(1)(1)(1)(1)(1)(); //155
// add(10)(2)(1)(1)(1)(1)(); //16
// add(30)(); //30 
// add(30)(2)();//32

// function add(num) {
//   let sum = num;
//   return function inner(nextNum) {
//     if (nextNum === undefined) {
//       return sum;
//     }
//     sum += nextNum;
//     return inner;
//   };
// }


//a function is called higher order function if it returns another function 
// or if it accepts another function in the parameters

// function higher(cb){
//     cb();
// }

// function higher2(){
//     return function(){
//         console.log('returning another function')
//     }
// }

// function lower(){
//     console.log('1:lower')
// }
// higher(lower)

// // higher2()();
// const anotherFunction = higher2();
// anotherFunction();


//map -> a sort of a loop -> 

function handleSomething(cb1, cb2, cb3){
    return cb1()(300) + cb2()(2) + cb3(200)
}








// function random2(){
//    const sum = 5;
//    return (numb) => {
//     return sum + 20 + numb; //300 + 5 + 20 + 2 + 5 + 20 + 300 -> 652
//    }
// }

// const answer = handleSomething(random2, random2, () => 300)
// console.log(answer)

//inbuilt higher order function ki around discussion kr

//without understanding how they are internally handlede

//internal working ko -> polyfill -> 
//map filter reduce -> all of them came into the picture 
//in es6 -> 

//polyfill -> how that function is actually made if JS did not provide that to us. 


// const arr = [1,23,45,67]

// function customMap(cb){
//     const newArr = []
//     for(let i=0; i<arr.length; i++){
//         const returnedOutput = cb(arr[i], i);
//         newArr.push(returnedOutput)
//     }
//     return newArr;
// }
// //map is retunring me a new array rather than manipulating the same array
// const newArr = arr.map((val, index)=>{
//     return val + 200 + index
// })
// console.log(arr);
// console.log(newArr)

// const newArr2 = customMap((val, index)=>{
//     return val + 200 + index
// })

// console.log(newArr) //[201, 224, 247, 270]
// console.log(newArr2) 

// const arr = [1,2,3,4,5,6,7, 22, 90];
// const filteredArray = arr.filter((val, index)=>{
//     return false
//     // if(val % 2 !=0 || val > 20){
//     //     return true //
//     // }
// })
// console.log(filteredArray) //[1,3,5,7,22,90]
// console.log(arr)

// //you need to make a polyfill for the filter

// const arr10 = [1,2,3,4,5,6,7,8];

// function customfilter(cb){
//  const newarr = [];
 
//  for(let i = 0; i < arr10.length; i++){
//     const bool = cb(arr10[i], i);
    
//     if(bool){
//       newarr.push(arr10[i]);
//     }
//  }
 
//  return newarr;
// }

// const array100 =[1,3,4];
//addition reduce -> 

// initial value -> 0 

//our previousValue at the the starting point is initialValue, then whatever we return
//currentValue keeps iterating from 0 to n
// const final = array100.reduce((previousValue, currentValue) => {
//     console.log(currentValue)
//     console.log(previousValue)
//     return previousValue + currentValue;
// }, 0) //initial //1 // 4
// console.log(final)

// 0 + 1
// 1  + 3
// 4 + 4

//8



// const arr = [1,2,3,4,5];

//final output = {1:1, 2:2, 3:3, 4:4, 5:5}
//use reduce to handle this
//{}

// const arr = [1,2,3,4,5];
// const newobject = arr.reduce((accumulator, current)=>{
//     accumulator[current]=current; //this I will repeat -> object
//     return accumulator;
// }, {}); //{ 1:1 } -> push 
// console.log(newobject);

// //{} -> { 1:1, 2:2,  }

// const obj = {}
// obj.abcd = 1
// console.log(obj)

//dynamic objects ??

// . []