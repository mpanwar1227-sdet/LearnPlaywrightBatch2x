// ======================================================================
// Topic: All Number Types in JavaScript
// File: 26_literal_Number_all.js
// ======================================================================

/*

In JavaScript, numbers are ALWAYS of type "number" (except BigInt).

There is no separate int, float, double, etc.

JS uses IEEE 754 double-precision 64-bit binary format.

*/


// ----------------------------------------------------------------------
// 1. INTEGER LITERALS
// ----------------------------------------------------------------------


// Decimal (Base 10) - most common
let decimal = 42;
console.log("Decimal:", decimal); // 42


// Binary (Base 2) - starts with 0b or 0B
let binary = 0b1010; // 10 in decimal
console.log("Binary 0b1010:", binary); // 10


// Octal (Base 8) - starts with 0o or 0O
let octal = 0o52; // 42 in decimal
console.log("Octal 0o52:", octal); // 42


// Hexadecimal (Base 16) - starts with 0x or 0X
let hex = 0x2A; // 42 in decimal
console.log("Hexadecimal 0x2A:", hex); // 42


// ----------------------------------------------------------------------
// 2. FLOATING-POINT LITERALS
// ----------------------------------------------------------------------

let float1 = 3.14;
let float2 = -0.5;
let float3 = .5;     // valid, but avoid for readability
let float4 = 5.;     // valid, but avoid for readability

console.log("Float 3.14:", float1);
console.log("Float -0.5:", float2);
console.log("Float .5:", float3);
console.log("Float 5.:", float4);


// Exponential notation

let exp1 = 1.5e3;     // 1.5 × 10^3 = 1500
let exp2 = 1.5e-3;    // 1.5 × 10^-3 = 0.0015
let exp3 = 2E10;      // 2 × 10^10 = 20000000000

console.log("Exponential 1.5e3:", exp1);    // 1500
console.log("Exponential 1.5e-3:", exp2);   // 0.0015
console.log("Exponential 2E10:", exp3);     // 20000000000

// ----------------------------------------------------------------------
// 3. NUMERIC SEPARATORS (ES2021+)
// ----------------------------------------------------------------------

let million = 1_000_000;
let binarySep = 0b1010_0001;
let hexSep = 0xFF_FF;

console.log("Separator 1_000_000:", million);      // 1000000
console.log("Separator 0b1010_0001:", binarySep);  // 161
console.log("Separator 0xFF_FF:", hexSep);         // 65535


// ----------------------------------------------------------------------
// 4. BIGINT - For arbitrarily large integers
// ----------------------------------------------------------------------

let big = 123456789012345678901234567890n;

let big2 = BigInt("123456789012345678901234567890");

let bigFromNum = BigInt(42);

console.log("BigInt literal:", big);

console.log("BigInt from string:", big2);

console.log("BigInt from number:", bigFromNum);

console.log("typeof BigInt:", typeof big); // "bigint"



// BigInt operations

console.log("BigInt + 1n:", big + 1n);

// Cannot mix BigInt with Number:
// 10n + 5  -> TypeError

// ----------------------------------------------------------------------
// 5. SPECIAL NUMERIC VALUES
// ----------------------------------------------------------------------

// Infinity

console.log("Infinity:", Infinity);          // Infinity
console.log("1 / 0:", 1 / 0);                // Infinity
console.log("-1 / 0:", -1 / 0);              // -Infinity
console.log("typeof Infinity:", typeof Infinity); // "number"


// -Infinity

console.log("-Infinity:", -Infinity);


// NaN (Not a Number) - result of invalid math

console.log("NaN:", NaN);                        // NaN
console.log("0 / 0:", 0 / 0);                    // NaN
console.log('"hello" * 2:', "hello" * 2);        // NaN
console.log("typeof NaN:", typeof NaN);          // "number" (quirky!)


// The below things discussed later promoad sir said


// ----------------------------------------------------------------------
// 6. SAFE INTEGER EXAMPLES
// ----------------------------------------------------------------------

console.log("\n--- Safe Integer Examples ---");

console.log("MAX_SAFE_INTEGER:", Number.MAX_SAFE_INTEGER);
console.log("MIN_SAFE_INTEGER:", Number.MIN_SAFE_INTEGER);

console.log(
    "Is MAX_SAFE_INTEGER safe?",
    Number.isSafeInteger(Number.MAX_SAFE_INTEGER)
); // true

console.log(
    "Is MAX_SAFE_INTEGER + 1 safe?",
    Number.isSafeInteger(Number.MAX_SAFE_INTEGER + 1)
); // false


// ----------------------------------------------------------------------
// 7. NUMBER PROPERTIES (CONSTANTS)
// ----------------------------------------------------------------------

console.log("MAX_VALUE:", Number.MAX_VALUE);

console.log("MIN_VALUE:", Number.MIN_VALUE);

console.log("MAX_SAFE_INTEGER:", Number.MAX_SAFE_INTEGER);

console.log("MIN_SAFE_INTEGER:", Number.MIN_SAFE_INTEGER);

console.log("POSITIVE_INFINITY:", Number.POSITIVE_INFINITY);

console.log("NEGATIVE_INFINITY:", Number.NEGATIVE_INFINITY);

console.log("NaN:", Number.NaN);

console.log("EPSILON:", Number.EPSILON);


// ----------------------------------------------------------------------
// 8. NUMBER METHODS
// ----------------------------------------------------------------------

let value = 123.456;

console.log("\nOriginal Value:", value);


// toFixed()

console.log("toFixed(2):", value.toFixed(2));     // "123.46"

console.log("toFixed(0):", value.toFixed(0));     // "123"


// toPrecision()

console.log("toPrecision(4):", value.toPrecision(4));

console.log("toPrecision(6):", value.toPrecision(6));


// toString()

console.log("toString():", value.toString());

console.log("Binary:", value.toString(2));

console.log("Hex:", value.toString(16));


// ----------------------------------------------------------------------
// 9. PARSING NUMBERS
// ----------------------------------------------------------------------

console.log(parseInt("100"));

console.log(parseInt("100px"));

console.log(parseFloat("3.14"));

console.log(parseFloat("99.99abc"));


// ----------------------------------------------------------------------
// 10. NUMBER CHECK METHODS
// ----------------------------------------------------------------------

console.log(Number.isInteger(10));

console.log(Number.isInteger(10.5));

console.log(Number.isFinite(100));

console.log(Number.isFinite(Infinity));

console.log(Number.isNaN(NaN));

console.log(Number.isNaN("Hello"));


// ----------------------------------------------------------------------
// 11. TYPE CHECK
// ----------------------------------------------------------------------

let num = 50;

console.log(typeof num);       // "number"

let bigNumber = 12345678901234567890n;

console.log(typeof bigNumber); // "bigint"


// ----------------------------------------------------------------------
// SUMMARY
// ----------------------------------------------------------------------

/*

JavaScript Number Literals

✓ Decimal
✓ Binary
✓ Octal
✓ Hexadecimal
✓ Floating Point
✓ Exponential Notation
✓ Numeric Separator
✓ BigInt
✓ Infinity
✓ -Infinity
✓ NaN

Useful Properties

✓ MAX_VALUE
✓ MIN_VALUE
✓ MAX_SAFE_INTEGER
✓ MIN_SAFE_INTEGER
✓ EPSILON

Useful Methods

✓ toFixed()
✓ toPrecision()
✓ toString()
✓ parseInt()
✓ parseFloat()
✓ Number.isInteger()
✓ Number.isFinite()
✓ Number.isNaN()

*/