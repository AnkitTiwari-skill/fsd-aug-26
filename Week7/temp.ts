//i declared to language that I know this variable 'a' is capable enough to deal with 2 datatypes 

let a: number | string  = 100;
console.log(a) //100
a = 'abcde';
console.log(a) //'abcde'

//browser -> language??? javascript -> 
//browser -> cannot even understand Typescript -> 

//the only roleplay for TS is to imrpove developer productivity, identify errors earlier
// TS needs a transpiler ( a code converter ) -> this converts TS code into JS 

//i.e when you are wrting TS for a browser (frontend) then eventually due to some xyz step -> 
//we convert it to JS and run over browser 


type IcarModel = {
    year: string,
    name: string,
    batchNo: number
}

//typescript -> it will throw an error, car1: 

const car1:IcarModel = {
    year: '2022', //this should have been a string rather than number
    name: 'creta',
    batchNo: 121
}

type comment = {
    userId: string,
    data: string,
    likes: number
}

type feedData = {
    videoLink: string,
    comments: comment[],
    likes: number,
    caption?: string
}

const instagramFeed: feedData[] = [
    {
        videoLink: 'abcd',
        comments: [
            {userId: 'abcd', data: 'hahah', likes: 0}
        ], 
        likes: 2,
        // caption: 'abcd'
    }
]

type Naman = {
    username: string;
  bio: string;
  followerCount: number;
}

// type Human = {
//     toes: number
// }

type Robot = Naman & {
    readonly toes: number
};

const person1 : Robot = {
    username: 'a',
    bio: 'b',
    followerCount: 200,
    toes: 2
}

//cannot do
// person1.toes = 200;
person1.bio = 'nam';

// type Naman = {

// }

interface UserProfile {
  username: string;
  bio: string;
  followerCount: number;
}

//added properties
interface UserProfile {
    followers?: number
}

interface Platform {
    region: string, 
    name: string
}

interface higher extends UserProfile {
    platforms?: Platform
}

//
const person: UserProfile =  {
    username: 'nj11111',
    bio: 'good',
    followerCount: 200,
    // followers: 400
}

const higher: higher = {
    username: 'nj11111',
    bio: 'good',
    followerCount: 200,
    followers: 400,
}


if(higher.platforms ){
    console.log(higher.platforms.name)
}
console.log(higher.platforms?.name )

type Task = { id: string; title: string };
const todoList: Task[] = [{ id: "t1", title: "Write Documentation" }];

const newFoundList: Task | undefined =  todoList.find((t)=>{ return t.id = 'nj'})
console.log(newFoundList?.id);


// const dipankar = {
//     name: 

// }

// type IUser = {
//     name: string;
//     age: number;
//     planSubscribed: 'BASIC' | 'PREMIUM' | 'WEEKEND'
// }

// type IpremiumUser = IUser & {
//     addons: 'Sharing' | 'Guest Login',

// }

type IAdddress = {
    firstLine: string,
    secondLine: string,
    pincode: number,
    country: string
}

type IAdult = {
    name: string; //?
    age: number; //?
    drinks: boolean; //?
    job: string;
    address: IAdddress
}


//name and age -> datatype again declare -> 
type IBaby = Pick<IAdult, "name"| "age" | "address">

const youngBaby: IBaby = {
    name: 'johnny',
    age: 1,
    address: {
        firstLine: 'rohini',
        secondLine: 'opposite mandir',
        pincode: 111111,
        country: 'india'
    }
}

type IBaby2 = Omit<IAdult, "drinks" | "job">
const youngBaby2: IBaby2 = {
    name: 'johnny',
    age: 1,
    address: {
        firstLine: 'rohini',
        secondLine: 'opposite mandir',
        pincode: 111111,
        country: 'india'
    }
}

type IHuman = Partial<IAdult>
const hu1: IHuman = {
    // isHome: false
    name: 'jij'
} 


//partial -> forms -> 
// half form -> half form details forward -> 



// Animal | wateranimal | flyingAnimal | landAnimal 

//you need to create a good typing for all of them. 


type HTTPMethod = 'GET' | 'POST' | 'PUT';
let req: HTTPMethod = 'GET'
let req2: HTTPMethod = 'POST'
// let req3: HTTPMethod = 'DELETE'


type LivingBeings = {
    name: string,
    age: number
} | {
    species: string,
    type: string
}

const human1: LivingBeings = {
    name: 'naman',
    age: 2   
}

const plant1: LivingBeings = {
    species: 'eulu',
    type: 'dangerous'
}

function randomGenerator(){
    const arr = [2, 'abcd']
    const ans = Math.random()
    if(ans > 0.5){
        return arr[1]
    }
    else{
        return arr[0]
    }
}

type multiVar= string| number;
let computer: multiVar;

computer = randomGenerator();

//this is only applicable in a scenario where we are dealing with a function which is type specific 
if(typeof computer === 'string'){

    computer.toUpperCase();
}
else{
    computer.toFixed(2)
}



class Student3{

    name: string;
    age: number;
    standard: string;
    rollNumber: number;
    marks: number;
    //this = {} - blank object 
    /* 
        {
            name: 'naman',
            age: 10
        }
    
    */
    constructor(name: string, age:number, standard:string, rollNumber:number, marks:number){
        this.name = name;
        this.age = age;
        this.standard = standard;
        this.rollNumber = rollNumber;
        this.marks = marks;
    }
    //method
    isTopper():boolean {
        if(this.marks   > 90){
            return true
        }
        else return false
    }
    giveStudentDescription(){
        return `I am ${this.name}, and I am ${this.age} years old. I am studying in class ${this.standard}`
    }
}

class Student4{

    // name: string;
    // age: number;
    // standard: string;
    // rollNumber: number;
    // marks: number;
    //this = {} - blank object 
    /* 
        {
            name: 'naman',
            age: 10
        }
    
    */
    constructor(
        public name : string,
        public age : number,
        public standard : string,
        public rollNumber : number,
        public marks: number
    ){}
    // method
    isTopper():boolean {
        if(this.marks   > 90){
            return true
        }
        else return false
    }
    giveStudentDescription(){
        return `I am ${this.name}, and I am ${this.age} years old. I am studying in class ${this.standard}`
    }
}

//student1 and studen2 are called as instance -> 
const student10 = new Student3('naman', 10, '8th', 33, 70); //alg 
student10.name = 'abcdddddddddd'
const student20 = new Student3('Dipankar', 15, '12th', 3, 95); //alg 
console.log(student1);
console.log(student2);

console.log(student1.isTopper());
console.log(student2.isTopper());
console.log(student2.giveStudentDescription());


//Array.map


//Animal class -> 