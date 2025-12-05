class Person{
    constructor(fName = 'Guest', lName='User'){
        this.firsthName = fName
        this.lastName = lName
    }
    getFullName(){
        return this.firsthName + " " + this.lastName
    }
}

const hasin = new Person('Hasin','Hayder') //instantiate
const john = new Person('John','Doe')
const jane = new Person()

console.log(hasin.getFullName())
console.log(john.getFullName())
console.log(jane.getFullName())


// hasin.name = "Hasin Hayder"
// john.name = "John Doe"
// jane.name = "Jane Doe"

// console.log(hasin.name, john.name,jane.name)