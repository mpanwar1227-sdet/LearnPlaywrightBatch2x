var a = 10;

// var is function scoped.

console.log(a); // Global scope variable 'a' is accessible here

function printHello() {
    console.log("Hello Testing Academy!");

    var a = 20; // , Local Scope, This 'a' is different from the 'a' outside the function, it is function scoped.

    console.log(a); // This will print 20, the local variable 'a'
    if(true){
        var a = 30; // This 'a' is still the same function scoped variable, it will overwrite the previous 'a' in the function scope.
        console.log(a); // This will print 30, the same 'a' variable in the function scope
    }
    }

printHello();

// var can be redeclared and reassigned.