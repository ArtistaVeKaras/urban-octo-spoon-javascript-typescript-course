// Basic data types
let name = "John"; // string
let age = 30; // number
let isStudent = true; // boolean
let hobbies = ["reading", "swimming"]; // array
let address = { street: "123 Main St", city: "New York" }; // object

// Null and undefined
let nullValue = null;
let undefinedValue;

// Symbol
let sym1 = Symbol("sym1");
let sym2 = Symbol("sym2");

// BigInt
let bigIntValue = 9007199254740991n; // BigInt literal with 'n' suffix

// Typeof operator
console.log(typeof name); // "string"
console.log(typeof age); // "number"
console.log(typeof isStudent); // "boolean"
console.log(typeof hobbies); // "object"
console.log(typeof address); // "object"
console.log(typeof nullValue); // "object"
console.log(typeof undefinedValue); // "undefined"
console.log(typeof sym1); // "symbol"
console.log(typeof bigIntValue); // "bigint"

// Dynamic typing
let x = 10;
console.log(typeof x); // "number"
x = "Hello";
console.log(typeof x); // "string"
x = true;
console.log(typeof x); // "boolean"

// Dynamic typing with type inference
let y = 20;
console.log(typeof y); // "number"
y = "Hello";
console.log(typeof y); // "string"
y = true;
console.log(typeof y); // "boolean"

// Dynamic typing with typeof operator
let z = 30;
console.log(typeof z); // "number"
z = "Hello";
console.log(typeof z); // "string"
z = true;
console.log(typeof z); // "boolean"

