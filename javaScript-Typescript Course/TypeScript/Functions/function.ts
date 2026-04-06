function greetName(name: string) {
    return ('Hello,' + name)
}

const greeting = greetName('Alice');

function greetToUpperCase(name: string) {
    return ('Hello,' + name).toUpperCase();
}

console.log(greeting);
console.log(greetToUpperCase('Bob'));