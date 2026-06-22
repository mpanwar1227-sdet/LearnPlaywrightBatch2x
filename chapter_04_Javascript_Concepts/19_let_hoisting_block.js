// let is Block scoped

if true {
    // TDZ for block - scoped "x" starts here
    // console.log(x); // ReferenceError! not global scoped, so not accessible here
    let x = "block"; // TDZ ends
    console.log(x); // "block" 
 
}

console.log(x); 

//console.log(x); 