// Loops
// For Loop
for (let i = 0; i < 5; i++) {
    console.log(i);
}

// While Loop
let j = 0;
while (j < 5) {
    console.log(j);
    j++;
}

// Do-While Loop
let k = 0;
do {
    console.log(k);
    k++;
} while (k < 5);

// Nested Loop
for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
        console.log(i, j);
    }
}

// Break and Continue
for (let i = 0; i < 5; i++) {
    if (i === 2) {
        continue;
    }
    console.log(i);
}

for (let i = 0; i < 5; i++) {
    if (i === 2) {
        break;
    }
    console.log(i);
}