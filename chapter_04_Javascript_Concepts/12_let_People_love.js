// let - Block scoped
let a = 10;

let retryCount = 0;
retryCount = retryCount + 1; // Reassigning the value of retryCount
retryCount = retryCount + 1; // Reassigning the value of retryCount
console.log("Retry attempt:",retryCount); // This will print 1


//let retryCount = 5; // This will cause an error because 'retryCount' has already been declared with 'let' in the same scope.

// let tetryCount = 5; syntax error: Identifier 'retryCount' has already been declared
// synntax error: redeclaration not allowed with 'let' in the same scope

let testStatus = "pending";

if(testStatus === "pending"){
    let executionTime = 1200;
    console.log("Inside Bloack:", executionTime); // 1200
}

console.log(executionTime); // Refer