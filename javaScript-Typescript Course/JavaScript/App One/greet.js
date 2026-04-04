const readline = require('readline')


const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('What is your name? ', (name) => {
    const argsSlipteed = splitArgs(name);
    argsSlipteed.forEach(name => {
        console.log(`Hello, ${name}!`);
    });
    rl.close();
});

/**
 * @parms {string} args - The name of the person to greet.
 */

function splitArgs(name) {
    const splitArgs = name.split(' ');
    return splitArgs;
}