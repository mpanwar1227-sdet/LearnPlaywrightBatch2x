// =============================================================
// Topic: null vs undefined in JavaScript
// File: 23_null_undefined.js
// =============================================================

/*
 SIMPLE DEFINITIONS:

 undefined  -->  A variable exists, but it has not been assigned any value yet.
                 JavaScript itself sets this automatically.

 null       -->  A variable exists, but the developer explicitly assigns "no value" or "empty"
                 it. It is intentional absence of any value.
*/


// ------------------------------------------------------------
// 1. Undefined
// ------------------------------------------------------------

let userName; // declared but not assigned

console.log(userName);           // undefined
console.log(typeof userName);    // "undefined"

function greet() {
    // no return statement
}

console.log(greet());            // undefined


// ------------------------------------------------------------
// 2. null
// ------------------------------------------------------------

let profilePicture = null; // developer explicitly says "no picture yet"

console.log(profilePicture);            // null
console.log(typeof profilePicture);     // "object"  <-- known JS quirk!

let score = 100;

score = null; // developer clears the value intentionally

console.log(score); // null


// ------------------------------------------------------------
// 3. Key Differences (Summary Table)
// ------------------------------------------------------------

/*
| Feature        | undefined                              | null                          |
|----------------|-----------------------------------------|-------------------------------|
| Meaning        | Not assigned yet                        | Intentionally empty           |
| Who sets it?   | JavaScript automatically                | Developer manually            |
| Type           | undefined                               | object (historical bug)       |
| == comparison  | null == undefined -> true               |                               |
| === comparison | null === undefined -> false             |                               |
*/