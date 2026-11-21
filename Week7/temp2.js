const marks = 45;

function calculateGrade(){
    switch (true){
        
        case (marks > 0 && marks < 10):
            return 'F'
        
        case marks >= 10 && marks < 30:
            return 'D'
        
        case marks >= 30 && marks < 50:
            return 'C'
        
        case marks >= 50 && marks < 70:
            return 'C+'
        
        case marks >= 70 && marks < 80:
            return 'B'
        
        case marks >= 80 && marks < 85:
            return 'B+'
        
        case marks >= 85 && marks < 95:
            return 'A'
        
        case marks >= 85:
            return 'A+'
        
        default:
            return 'abcd'
    }
}
const answer = calculateGrade();
console.log(answer)



///
let username = ""; // Input is empty

if (!!username) {
    console.log("Welcome!");
} else {
    console.log("Please enter a name."); // This runs
}

// !

let age = 20;
let result = age>=18 && age<=90 ? "can vote" : "cannot vote";
console.log(result);


let startingNumber = 1;
let endingNumber = 100;

for(let i=startingNumber; i<=endingNumber; i++){
    if(i % 5 === 0 && i%7 === 0){
        console.log(i)
    }
}

//we need to write a code such that if we change the input we do not have to alter the code
let arr = [4,10,30,80,54, 900]; 
// let start = 0; 
// console.log(arr.length)
// let end = arr.length; 
// let sum = 0; 
// for(start;start < end;i++){ 
//     sum = arr[start] + sum; 
// } 
// console.log(sum);

//till when we have to keep doing the statement
let start = 0; 
let end = arr.length; 
let sum = 0; // 1 + 3 + 8 
while(start < end){ // 0 < 6 || 1 < 6 || 2 < 6 | 6 < 6 (falsy)
    // code multiple -> sum = 0; which we do not want
    sum = arr[start] + sum; 
    start++;
}
console.log(start);
console.log(end)
console.log(sum)


// let arr10 = [1,3,8,11,13,22,48,82,80];
// let initialIndex = 0;
// while( arr10[initialIndex]%9 != 0 ){
//     initialIndex++;
// }
// if(initialIndex != arr10.length){
//     console.log(arr10[initialIndex])
// }

for(let i=1; i<100; i++){
    console.log(i)
    if(i % 2 === 0 ){
        if( i % 32 !=0 ){
            continue;
        }
        console.log('we found an even number');
        break;
    }
}

// for (let i = 0; i < 5; i++) {
//   let row = '';
// for (let j = 0; j < 5; j++) {
//     row += '1 ';
//   }
//   console.log(row);
// }

const rows = 5
let columns = 1

for(let i=0; i<rows; i++){
    let rowOutput = '';
    for(let j=0; j<columns; j++){
        rowOutput = rowOutput + `1 `
    }
    columns++;
    console.log(rowOutput);
}