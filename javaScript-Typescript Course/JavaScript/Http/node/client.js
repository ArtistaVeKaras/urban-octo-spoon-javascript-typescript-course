const url = 'http://127.0.0.1:3000';

/**
 * Make a GET request to the server and log the response.
 */
async function makeGetRequest() {
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
}

/**
 * Make a POST request to the server with a JSON body and log the response.
 */
async function makePostRequest() {
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ numbers: 5 })
    });
    const responseBody = await response.json();
    console.log('POST status:', response.status);
    console.log('POST body:', responseBody);
}

makeGetRequest();
makePostRequest();