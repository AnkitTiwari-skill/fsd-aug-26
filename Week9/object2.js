const students = [
    {name: 'naman', age: 10},
    {name: 'ANkit', age: 15},
    {name: 'Arav', age: 18}
] //array of objects

// const nestedObjects = {
//     name: 'naman',
//     age: 10,
//     address: {
//         line1: 'delhi',
//         line2: 'india',
//         pincode: 111111
//     }
// }
// console.log(nestedObjects.address.pincode)

//real world ??
// api???? 


//lets say we are calling a fake api 
//const userData = makeAnApiCall();

//there are a lot of social medai -> 
//address daaalna is not compulsory

//some users hae that picode some users don't
const userData=  {
    name: 'naman',
    age: 10,
    // address: {
    //     line1: 'delhi',
    //     line2: 'india',
    //     // pincode: 111111
    // }
}

//userData.address -> undefined undefined. . can only be applied to an object

//pincode? safely
// console.log(userData.address.pincode) //fatt gya??? //generic for all //which will definitely fail

//we cannot rely on a data which is being sent by any other machine -> 

//what code should we write such that it works in all situations?

//if the pincode is available print it else, pincode not there -> 
//pincode might not be always available 

// if( userData && userData.address && userData.address.pincode){ //very long syntax 
//     console.log(userData.address.pincode)
// }
// else{
//     console.log('pincode not available')
// }

//3 years - optional chaining -> if at any point in an object the data is undefined
// it will automatically exit it without generating an error

// if(userData?.address?.pincode){
//     console.log(userData.address.pincode)
// }
// else{
//     console.log('pincode not available')
// }

// const obj1 = {
//     name: 'naman',
//     age: 10
// }
// const {age, name}= obj1; //key mapping  - sequence does not matter
// console.log(age);
// console.log(name);

// const arr1 = [1,2,3,4,5];
// const [num1, num2, num3, ...num4] = arr1;
//num1 : 1, num2: 2, num3: 3, num4: [4,5] 

const students2 = [
    {name: 'naman', age: 10},
    {name: 'mohit', age: 15}
]
//new object -> student age ->><

const ageOfStudents = students2.map((studentObj)=>{
    return {age: studentObj.age}
})

console.log(ageOfStudents)

//Nullish Coalescing

let userAge = 0; //baby
const userName = 'abcd'

//0 

if(userAge ?? userName){
    console.log('human')
}
else{
    console.log('not human')
}
console.log(userAge ?? userName)


userAge = userAge ?? 100; //?? -> falsy 0 
const userAge2 = userAge || 100;

//real falsy -> null or undefined


console.log(userAge2)

let sampleName = '';
sampleName = sampleName ?? 'not known'
console.log(sampleName)

//0 real value -> falsy ??
const userSystemSettings = {
    volume: 0,  //proprer 
    notifications: false //proper
}

const systemSettings = {
    volume: userSystemSettings.volume ?? 50,
    notifications: userSystemSettings.notifications ?? true
}
console.log(systemSettings)

const name = 'naman jindal'


//alias provide -> alternate name provide
const {name: currentName, age} = {name: 'abcd', age: 10}
console.log(currentName) //?
console.log(age) //?