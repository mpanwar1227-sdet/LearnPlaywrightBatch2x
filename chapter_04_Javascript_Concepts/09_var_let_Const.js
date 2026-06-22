var v = 10;
let l = 30;
const c = 3.14;

var browser = "Chrome";
var browser = "Firefox"; // Redeclaration allows
browser = "Edge"; // Reassignment allows


// for, functions

var testcases = ["login", "logout", "signup"];

for(var i = 0; i < testcases.length; i++) {
    console.log("Running test:",testcases[i]);
}

console.log("Loop Counter leaked outside:", i); // i is accessible outside the loop

console.log("Hi");
console.log("Hi");
console.log("Hi");

function say() {
    console.log("Hi from function");
}

say();
say();