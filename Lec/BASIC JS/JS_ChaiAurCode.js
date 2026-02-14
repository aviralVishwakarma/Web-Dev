const name = "Aviral Vishwakarma";
let age = 20;
//Now age can be changed but name cannot be changed
//console.log(`My name is ${name} and my age is ${++age}`);
//${variable_name} it is used to print the variable name inside a string

//Datatypes in JavaScript

/*

//1.Primitive Datatypes

let myName = "Aviral"; //String
let myAge = 20; //Number , No float only one type for numbers is number
let isStudent = true; //Boolean
let address; //Undefined
let phoneNumber = null; //Null
Undefined and Null both are different they  seems same but are different

//Undefined : Means The value for the variable is not assigned
//Null : It is intentional assigned to NULL 

//2.Reference Datatypes

let mySkills = ["HTML", "CSS", "JavaScript"]; //Array

let myDetails = {
    name: "Aviral Vishwakarma",
    age: 20,
    isStudent: true,
} //Object

*/

//let myDetails1 = myDetails; //Object Reference

//myDetails1.age = 21; //Changing age in myDetails1 ,Means myDetails1 refers to the memory location of myDetails
//console.log(myDetails.age); //21

//typeof
//console.log(typeof mySkills); //object
//console.log(typeof myAge); //number


//String Methods

//console.log(myName[0]);
//let str = new String("Hello World");

//Slicing
//console.log(str.slice(0,5)); //Hello
//console.log(str.substring(0,5)); //Hello
//console.log(str.substr(0,5)); //Hello

//Also we can give step value in slice
//console.log(str.slice(0,11,2)); //HloWrd


//Number Methods

let myNumber = 123.456789;

//or

let myNumber1 = new Number(123.456789);

//console.log(myNumber.toFixed(2)); //123.46
//console.log(myNumber.toFixed(4)); //123.4568 Upto 4 decimal places
//console.log(myNumber.toFixed(0)); //123
//console.log(myNumber.toPrecision(4)); //123.5 Upto 4 significant digits , Returns string
//console.log(myNumber.toPrecision(6)); //123.457 Upto 6 significant digits , Returns string

//Maths Library

/*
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

*/




//Date and Time
/*
let now = new Date();
console.log(now.toString());
console.log(now.toDateString());
console.log(now.toTimeString());
console.log(now.toISOString());
console.log(now.getFullYear());
console.log(now.getMonth() + 1); //Month is 0-indexed
console.log(now.getDate());
console.log(now.getHours());
console.log(now.getMinutes());
console.log(now.getSeconds());
console.log(now.toLocaleString());

let date = Date.now()
console.log(date); //Milliseconds since January 1, 1970 UTC
console.log(now.toLocaleString('default','weekdays')); //Time in India

*/



/*

//Array

let fruits = ["Apple", "Banana", "Orange"];

//Not of fixed size

fruits.push("Mango"); //Add at end
fruits.unshift("Pineapple"); //Add at start
fruits.pop(); //Remove from end
fruits.shift(); //Remove from start     

console.log(fruits)

//Arrays is as it is after operations
//0-based indexing
console.log(fruits[1]); //Banana

//Slice and Splice

let myArr = new Array("A", "B", "C", "D", "E"); 

console.log(myArr.slice(1,4)); //B,C,D
console.log(myArr.splice(0,2)); //A,B //From index 0, remove 2 elements
console.log(myArr); //C,D,E

myArr.splice(2,1,"X","Y"); //From index 2, remove 1 element and add X and Y
console.log(myArr); //C,D,X,Y,E

let movies1 = ["Inception", "Interstellar", "The Dark Knight"];
let movies2 = ["Forrest Gump", "The Matrix"];

//console.log(movies1.concat(movies2)); /Return two merged arrays
movies1.push(movies2); //Adding movies2 as a nested array in movies1
console.log(movies1) //Nested array//
//console.log(movies1.flat()); //Flatten the nested array and return

*/


//Objects

const mySym = Symbol("key1")// It is also a datatype
const myKey1 = Symbol("key1")

let JsUser={
    name: "Aviral Vishwakarma",
    age: 20,
    //[mySym] : myKey1 , //Mysbol syntax
    isStudent: true,
    skills: ["HTML", "CSS", "JavaScript"],
    address: null,
    city: "Bhopal",  
    [myKey1]: "myValue" //Computed Property Name  
}

console.log(JsUser.name); //Aviral Vishwakarma
console.log(JsUser["age"]); //20

//Adding new property
JsUser.country = "India";
console.log(JsUser.country); //India

//Object.freeze(JsUser); //Now object cannot be modified
//JsUser.age = 21; //This will not work
//console.log(JsUser.age); //20

JsUser.greeting1 = function() {
    console.log(`Hello, JsUser`);
}
JsUser.greeting = function() {
    console.log(`Hello, I am  ${this.name}`);
}
console.log(JsUser.greeting1());
console.log(JsUser.greeting());


/*

//Objects Part2

const tinder = new Object()

tinder.fullname = {//Nested Object
    firstName: "Roronoa",
    lastName: "Zoro"
}
tinder.age = 20
tinder.ID = "zoro_av"
console.log(tinder.fullname.firstName);


object1 = {
    a: 10,
    b: 20
}
object2 = {
    b: 30,
    c: 40
}

//if
object3 = {object1,object2}
console.log(object3); //{object1: {…}, object2: {…}} //Nested objects

//Using Object.assign

object4 = Object.assign({}, object1, object2) //Merges object1 and object2 into a new object
console.log(object4); //{a:10, b:30, c:40} //b is overwritten by object2's b

object5 = {...object1, ...object2} //Using Spread Operator
console.log(object5); //{a:10, b:30, c:40} //b is overwritten by object2's b

console.log(Object.keys(object5)); //['a', 'b', 'c']
console.log(Object.values(object5)); //[10, 30, 40] 
console.log(Object.entries(object5)); //[['a',10], ['b',30], ['c',40]]

console.log(object5.hasOwnProperty('a')) //true
console.log(object5.hasOwnProperty('d')) //false
 
 */

//Object de structuring and JSON API


/*
const course = {
    courseName: "JavaScript",
    duration: "3 months",
    level: "Beginner",
    price : 78 ,

}

const {courseName, duration, level, price} = course //Destructuring

course
console.log(courseName);

*/


/*
//Functions in JavaScript

function greetUser(name="Guest") { //Default parameter
    return `Hello, ${name}! Welcome to JavaScript.`;
}

console.log(greetUser("Aviral")); //Hello, Aviral! Welcome to JavaScript. // Argument passed


function sum(...numbers) {
    return numbers
} 
console.log(sum(1,2,3,4,5)); // [1,2,3,4,5] //Rest parameter
console.log(sum(10,20));    // [10,20] 


addOne(5) //Function hoisting works here

function addOne(num) {
    return num + 1
}   

addTwo(5) //Error: Cannot access 'addTwo' before initialization

const addTwo= function(num){
    return num + 2
}

*/


//Arrow Functions and This Keyword

const user = {
    name: "Aviral Vishwakarma",
    age: 20,
    greet: function() {
        console.log(`Hello, I am ${this.name}`); //this refers to the user object
        console.log(this);
    }
}

console.log(user.greet());
user.name = "Roronoa Zoro"
console.log(user.greet());
console.log(this); //In global scope, this refers to the global object (window in browsers) , if we 
// execute this in brpwser console, it will show Window object , but in Node.js it will show an empty object {}


const user2 = function(){
    username = "Aviral Vishwakarma"
    console.log(this); //In regular function, this refers to the global object
    console.log(this.username);

}


user2(); //In global scope, this refers to the global object (window in browsers)

const user1 = () => {
    console.log(this); //In arrow function, this refers to the enclosing lexical context   
}
user1(); //In global scope, this refers to the global object (window in browsers) 

