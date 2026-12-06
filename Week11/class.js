class Student{

    //this = {} - blank object 
    /* 
        {
            name: 'naman',
            age: 10
        }
    
    */
    constructor(name, age, standard, rollNumber, marks){
        this.name = name;
        this.age = age;
        this.standard = standard;
        this.rollNumber = rollNumber;
        this.marks = marks;
    }
    //method
    isTopper = function() {
        if(this.marks > 90){
            return true
        }
        else return false
    }
    giveStudentDescription(){
        return `I am ${this.name}, and I am ${this.age} years old. I am studying in class ${this.standard}`
    }
    
}

//student1 and studen2 are called as instance -> 
const student1 = new Student('naman', 10, '8th', 33, 70); //alg 
const student2 = new Student('Dipankar', 15, '12th', 3, 95); //alg 
console.log(student1);
console.log(student2);

console.log(student1.isTopper());
console.log(student2.isTopper());
console.log(student2.giveStudentDescription());


//Array.map


//Animal class -> 