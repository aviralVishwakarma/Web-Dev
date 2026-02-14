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
    console.log(`Hello, I am  ${this.name}`);//this represent the current object
}
console.log(JsUser.greeting1());
console.log(JsUser.greeting());




//Objects Part2

const tinder = new Object()

tinder.fullname = {//Nested Object
    firstName: "Roronoa",
    lastName: "Zoro"
}
tinder.age = 20
tinder.ID = "zoro_av"
console.log(tinder.fullname.firstName);
console.log(tinder['fullname']['lastName']);


object1 = {
    a: 10,
    b: 20
}
object2 = {
    b: 30,
    c: 40
}

//if
object3 = {object1,object2}//Nested objects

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
 


//Object de structuring and JSON API



const course = {
    courseName: "JavaScript",
    duration: "3 months",
    level: "Beginner",
    price : 78 ,

}

const {courseName, duration, level, price} = course //Destructuring

course
console.log(courseName);

