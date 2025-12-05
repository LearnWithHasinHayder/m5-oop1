
// const Person = {
//     fname:"John",
//     lname:"Doe",
//     getFullname: ()=>{
//         return Person.fname + " " + Person.lname
//     }

// }

class Person {
    fname = "John"
    lname = "Doe"
    getFullname =  ()=>{
        return this.fname + " " + this.lname
    }

}
const p = new Person()
console.log(p.getFullname())