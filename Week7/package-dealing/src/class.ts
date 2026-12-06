
class Student3{

    private _name: string;
    private _age: number;
    private _standard: string;
    private _rollNumber: number;
    private _marks: number;
    //this = {} - blank object 
    /* 
        {
            name: 'naman',
            age: 10
        }
    
    */
    constructor(name: string, age:number, standard:string, rollNumber:number, marks:number){
        this._name = name;
        this._age = age;
        this._standard = standard;
        this._rollNumber = rollNumber;
        this._marks = marks;
    }
    //method
    isTopper():boolean {
        if(this._marks   > 90){
            return true
        }
        else return false
    }
    giveStudentDescription(){
        return `I am ${this.name}, and I am ${this._age} years old. I am studying in class ${this._standard}`
    }

    set name(n: string){
        if(n.length > 3){
            throw new Error('wrong')
        }
        this._name = n //new value to be added to the object
    }

    get name():string{
        console.log('my getter is called')
        return this._name //to exact the value present in the object
    }

    //advantage of setter and getters over public?/
    // the advantage is we can customise or enforce what can be added 
    // what rules it should follow. 

    getName(): string{
        return this._name
    }
}

// class Student4{

//     // name: string;
//     // age: number;
//     // standard: string;
//     // rollNumber: number;
//     // marks: number;
//     //this = {} - blank object 
//     /* 
//         {
//             name: 'naman',
//             age: 10
//         }
    
//     */
//     constructor(
//         private name : string,
//         private age : number,
//         private standard : string,
//         private rollNumber : number,
//         private marks: number
//     ){}
//     // method
//     isTopper():boolean {
//         if(this.marks   > 90){
//             return true
//         }
//         else return false
//     }
//     giveStudentDescription(){
//         return `I am ${this.name}, and I am ${this.age} years old. I am studying in class ${this.standard}`
//     }
// }

//student1 and studen2 are called as instance -> 
const student10 = new Student3('naman', 10, '8th', 33, 70); //alg 
student10.name = 'ab'

console.log(student10.name) //natual how object works we follow that syntax
console.log(student10.getName())


const student20 = new Student3('Dipankar', 15, '12th', 3, 95); //alg 
console.log(student10);
console.log(student20)



// multiple developers are working 

//a senior developer created a classs which had to follow some strict riles

//but unknownlig a new employe changed changes -> 
// so that will be problem -> a class enforces ki yaar yh na hue