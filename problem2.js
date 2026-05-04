/*
Problem 2: Read & Transform File Data
Problem
Simulate reading and transforming a text file with async callbacks.

Tasks
Write a function readFile(fileName, callback)

Wait 2 seconds.
If fileName === "data.txt" → return "hello world".
Else return an error "File not found".
Write a function toUpperCase(data, callback)

Wait 1 second.
Convert string to uppercase.
Chain them: readFile("data.txt", ...) → toUpperCase(...) → print result.

Expected: "HELLO WORLD".
If file not found → print error.

Additional
Add another callback reverseString(data, callback) to reverse the text. Final output: "DLROW OLLEH".
*/


function readFile(fileName, callback) {

    setTimeout(() => {
        if (fileName === "data.txt") {
            callback(null, "hello world");
        }
        else {
            callback("File not found", null);
        }
    }, 2000);

}

function toUpperCase(data, callback) {

    setTimeout(() => {
        let result = data.toUpperCase();
        callback(null, result);
    }, 1000)

}

function reverseString(data, callback) {

    let result = data.split('').reverse().join('');
    callback(null, result);

}


export { readFile, toUpperCase, reverseString };