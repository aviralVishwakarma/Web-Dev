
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

