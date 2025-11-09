"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
var name = 'Bony';
console.log("Ohayo ".concat(name));
// Type Checks
// let b = 30
// b = 'Abir' //error
var a = 10;
a = 20;
// Sample of Type Annotation
// let variable_name : variable_type = value
var num1 = 10;
var myName = 'Bony';
var learningTypescript = true;
// let num1: number = null
// let myName: string = undefined
var u = undefined;
var n = null;
var y;
console.log(y);
var z = null;
console.log(z);
// Arrays
var list1 = [1, 2, 3];
var list2 = [1, 2, 3, 4];
console.log(list1, list2);
console.log(list2[2]);
console.log(list1[1], list2[2]);
// Tuple
var tuple1;
tuple1 = [10, 'Reigen'];
// tuple1 = ['Reigen', 10] //error
console.log(tuple1[1].substring(1));
// Enum
// enum Color {Blue, Green, Red,}
var Color;
(function (Color) {
    Color[Color["Blue"] = 4] = "Blue";
    Color[Color["Green"] = 7] = "Green";
    Color[Color["Red"] = 9] = "Red";
})(Color || (Color = {}));
var c = Color.Green;
console.log(c);
var colorName = Color[7];
console.log(colorName);
// Unknown
var notSure = 4;
console.log(notSure);
// Any
var anyVal;
anyVal = 10;
anyVal = 'hello';
anyVal = true;
// anyVal()
// anyVal.toUpperCase()
console.log(anyVal);
// Void
function myFunc() {
    console.log('hello');
}
// Union types
var peopleAllowed;
peopleAllowed = 10;
peopleAllowed = false;
console.log(peopleAllowed);
// Functions
function hello() {
    console.log('hellow');
}
hello();
// Functions - setting parameter types, return types
function sum(num1, num2) {
    return num1 + num2;
}
console.log(sum(3, 4));
// Functions - making optional parameters, but optional ones come after required ones
function mul(num1, num2) {
    if (num2)
        return num1 * num2;
    else
        return num1;
}
console.log(mul(3));
console.log(mul(3, 4));
// Functions - default parameters vs passed-Or-notpassed
function sumAgain(num1, num2) {
    if (num2 === void 0) { num2 = 10; }
    return num1 + num2;
}
console.log(sumAgain(3));
console.log(sumAgain(3, 12));
function getEmployeeDetails(empDetails) {
    console.log(empDetails.firstName, empDetails.lastName, empDetails.ID);
}
getEmployeeDetails({
    firstName: 'Md. Abir',
    lastName: 'Hossain',
    ID: 1001
});
// Classes
var Employee = /** @class */ (function () {
    function Employee(name) {
        this.employeeName = name;
    }
    Employee.prototype.hello = function () {
        console.log("hello ".concat(this.employeeName));
    };
    return Employee;
}());
var emp1 = new Employee('Bonnie');
console.log(emp1.employeeName);
emp1.hello();
// Inheritance
var Manager = /** @class */ (function (_super) {
    __extends(Manager, _super);
    function Manager(name) {
        return _super.call(this, name) || this;
    }
    Manager.prototype.greet = function () {
        console.log('Hello from manager');
    };
    return Manager;
}(Employee));
var manager1 = new Manager('John');
console.log(manager1.employeeName);
manager1.hello();
manager1.greet();
