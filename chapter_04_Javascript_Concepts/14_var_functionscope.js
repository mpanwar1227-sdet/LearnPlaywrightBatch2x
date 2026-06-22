var a = 10; // Global scope variable 'a' is accessible here
console.log(a); // This will print 10
// Defination of function
function printHello() {
    console.log("Hello Testing Academy!");
    var a = 20; // Local Scope, This 'a' is different from the 'a' outside the function, it is function scoped.
    console.log(a); // This will print 20, the local variable 'a'
    if(true){
        var a = 30;
        console.log(a); // This will print 30, the same 'a' variable in the function scope
    }
        console.log("F ->", a); // This will print 30, the same 'a' variable in the function scope
    }

    console.log("G ->", a); // This will print 10, the global variable 'a'

    printHello();