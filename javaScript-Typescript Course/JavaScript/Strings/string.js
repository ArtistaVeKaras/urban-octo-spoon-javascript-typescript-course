// String in javaScript
// String is a sequence of characters. It is used to store and manipulate text. In JavaScript, strings are immutable, 
// which means that once a string is created, it cannot be changed. However, you can create a new string by concatenating 
// two or more strings together.
const str1 = "Hello";
const str2 = "World";
const str3 = str1 + " " + str2;
console.log(str3); // Output: "Hello World"

// String methods
const str = "Hello World";
console.log(str.length);

// String slicing
const str4 = "Say something...";
console.log(str4.slice(0, 5)); // Output: "Say s"
console.log(str4.slice(6)); // Output: "something..."