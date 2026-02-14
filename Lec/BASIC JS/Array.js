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

