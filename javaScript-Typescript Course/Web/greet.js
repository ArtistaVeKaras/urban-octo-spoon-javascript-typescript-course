function greetName(name) {
    const input = document.getElementById('nameInput');
    const names = input.value.split(' ');

    const greetindDiv = document.getElementById('greetings');
    greetindDiv.innerHTML = '';

    names.forEach(name => {
        const greeting = document.createElement('p');
        greeting.textContent = `Hello, ${name}!`;
        greetindDiv.appendChild(greeting);
    })
}