export {}

let name = 'Bony'
console.log(`Ohayo ${name}`)

// Type Checks
// let b = 30
// b = 'Abir' //error
let a = 10
a = 20

// Sample of Type Annotation
// let variable_name : variable_type = value
let num1: number = 10
let myName: string = 'Bony'
let learningTypescript: boolean = true

// let num1: number = null
// let myName: string = undefined
let u: undefined = undefined
let n: null = null

let y
console.log(y)
let z = null
console.log(z)

// Arrays
let list1: number[] = [1,2,3]
let list2: Array<number> = [1,2,3,4]
console.log(list1, list2)
console.log(list2[2])
console.log(list1[1], list2[2])

// Tuple
let tuple1: [number, string]
tuple1 = [10, 'Reigen']
// tuple1 = ['Reigen', 10] //error
console.log(tuple1[1].substring(1))

// Enum
// enum Color {Blue, Green, Red,}
enum Color {Blue=4, Green=7, Red=9,}
let c: Color = Color.Green
console.log(c)
let colorName: string = Color[7]
console.log(colorName)

// Unknown
let notSure: unknown = 4
console.log(notSure)

// Any
let anyVal: any
anyVal = 10
anyVal = 'hello'
anyVal = true

// anyVal()
// anyVal.toUpperCase()
console.log(anyVal)

// Void
function myFunc(): void{
    console.log('hello')
}

// Union types
let peopleAllowed: number|boolean
peopleAllowed = 10
peopleAllowed = false
console.log(peopleAllowed)

// Functions
function hello(){
    console.log('hellow')
}
hello()

// Functions - setting parameter types, return types
function sum(num1: number, num2: number): number{
    return num1+num2
}
console.log(sum(3, 4))

// Functions - making optional parameters, but optional ones come after required ones
function mul(num1: number, num2?: number): number{
    if(num2)
        return num1*num2
    else
        return num1
}
console.log(mul(3))
console.log(mul(3,4))

// Functions - default parameters vs passed-Or-notpassed
function sumAgain(num1: number, num2: number = 10): number{
    return num1+num2
}
console.log(sumAgain(3))
console.log(sumAgain(3,12))

// Interface
interface employee{
    firstName: string,
    lastName: string,
    ID: number
}

function getEmployeeDetails(empDetails: employee){
    console.log(empDetails.firstName, empDetails.lastName, empDetails.ID);
}

getEmployeeDetails({
    firstName: 'Md. Abir',
    lastName: 'Hossain',
    ID: 1001
})

// Classes
class Employee{
    employeeName: string

    constructor(name: string){
        this.employeeName = name
    }

    hello(){
        console.log(`hello ${this.employeeName}`);
    }
}

let emp1 = new Employee('Bonnie')
console.log(emp1.employeeName);
emp1.hello()

// Inheritance
class Manager extends Employee{

    constructor(name: string){
        super(name)
    }
    greet(){
        console.log('Hello from manager');
    }
}

let manager1 = new Manager('John')
console.log(manager1.employeeName)
manager1.hello()
manager1.greet()