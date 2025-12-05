//JSON

const Person = {
    name:"",
    age:"",
    height:""
}
// const john = JSON.parse(JSON.stringify(Person))
// const jane = {}


// Person.name = "John Doe"
// Person.age = 36
// Person.height = "5-10"

// console.log(Person)

const hasin = Person
const john = Person
hasin.name = "Hasin"
john.name = "John Doe"

console.log(hasin.name)