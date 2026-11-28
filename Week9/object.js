const obj1 = {};
const obj2 = new Object({});

console.log(obj1);
console.log(obj2);

obj1.name = 'naman';
obj1.age = 20;

//whatever goes inside the square brackets -> gets processed as a js 
obj1["address"] = 'delhi'

const variable1 = 'code'

obj1.variable1 = 'added some value'
obj1[variable1] = 'added some value' // obj1["code"] = "added some value"

//whenever we are dealing with anything related variables in objects 
//do not forget about this [] square bracket -> 

console.log(obj1);



//how frequentyl such a thing can be used???
function insert(key, value){
    //complete the code 

    return {
        [key]: value
    }
}
const obj = insert('name', 'naman');
console.log(obj)
//expected output = {name: 'naman' } 

delete obj1.variable1 //we can delete keys from an object
console.log(obj1);

//create add delete update 

obj1.name = 'Neetu'
console.log(obj1)

//there is a special for loop present for object -> for in 
for(const key in obj1){
    console.log(key, obj1[key])
}

/// 
const obj10 = {
    key1: 'a',
    key2: 'b',
    key3: 'c',
    age: 20
}

//in a given object delete all the keys which are starting from the word 'key'

for (const key in obj10){
    if(key.startsWith("key")){
         delete obj10[key];
    }
}
console.log(obj10)

// obj10.I am naman = 'abcd'
obj10["I am naman"]= 'abcd'
console.log(obj10)


//student -> 

// const studentAage = 10;
// const studentAAddress = 'delhi'

// const studentA = {
//     name: 
//     age: 
// }