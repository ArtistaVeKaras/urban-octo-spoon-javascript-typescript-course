// Create a clint
const client = new XMLHttpRequest();

// Open a connection
client.open("GET", "https://jsonplaceholder.typicode.com/posts/1");

// Send the request
client.send();