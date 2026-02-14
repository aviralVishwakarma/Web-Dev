//Date and Time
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

