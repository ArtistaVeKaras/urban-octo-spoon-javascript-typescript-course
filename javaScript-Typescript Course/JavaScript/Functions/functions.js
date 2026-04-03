// Functions
function greet(name) {
    return "Hello, " + name + "!";
}

console.log(greet("Alice")); // Output: "Hello, Alice!"

// Arrow function
const greetArrow = (name) => {
    return "Hello, " + name + "!";
};

console.log(greetArrow("Bob")); // Output: "Hello, Bob!"

// Function with default parameters
function greetDefault(name = "Guest") {
    return "Hello, " + name + "!";
}

console.log(greetDefault()); // Output: "Hello, Guest!"