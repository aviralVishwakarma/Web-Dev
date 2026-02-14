const name = "Aviral Vishwakarma";
let age = 20;
//Now age can be changed but name cannot be changed
console.log(`My name is ${name} and my age is ${++age}`);

//Datatypes in JavaScript

//1.Primitive Datatypes

let myName = "Aviral"; //String
let myAge = 20; //Number
let isStudent = true; //Boolean
let address; //Undefined
let phoneNumber = null; //Null

//2.Reference Datatypes

let mySkills = ["HTML", "CSS", "JavaScript"]; //Array

let myDetails = {
    name: "Aviral Vishwakarma",
    age: 20,
    isStudent: true,
} //Object


let myDetails1 = myDetails; //Object Reference

myDetails1.age = 21; //Changing age in myDetails1
console.log(myDetails.age); //21

//typeof
console.log(typeof mySkills); //object
console.log(typeof myAge); //number


//String Methods

console.log(myName[0]);
let str = new String("Hello World");

//Slicing
console.log(str.slice(0,5)); //Hello
console.log(str.substring(0,5)); //Hello
console.log(str.substr(0,5)); //Hello

//Also we can give step value in slice
console.log(str.slice(0,11,2)); //HloWrd


//Number Methods

let myNumber = 123.456789;

//or

let myNumber1 = new Number(123.456789);

console.log(myNumber.toFixed(2)); //123.46
console.log(myNumber.toFixed(4)); //123.4568 Upto 4 decimal places
console.log(myNumber.toFixed(0)); //123
console.log(myNumber.toPrecision(4)); //123.5 Upto 4 significant digits , Returns string
console.log(myNumber.toPrecision(6)); //123.457 Upto 6 significant digits , Returns string

//Maths Library


console.log(Math.round(4.6)); //5
console.log(Math.floor(4.9)); //4
console.log(Math.ceil(4.1)); //5
console.log(Math.sqrt(16)); //4
console.log(Math.abs(-45)); //45
console.log(Math.pow(2,3)); //8
console.log(Math.min(2,34,5,1,-5,67)); //-5
console.log(Math.max(2,34,5,1,-5,67)); //67
console.log(Math.random()); //Random number between 0 and 1
console.log(Math.floor(Math.random() * 100) + 1); //Random number between 1 and 100 inclusive

