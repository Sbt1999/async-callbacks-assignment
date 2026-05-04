/**
Problem 1: Fetch & Process User Data
Problem
Simulate fetching and processing user data using callbacks.

Tasks
Write a function getUserData(userId, callback)

Wait 2 seconds (setTimeout).
If userId > 0 → return { id: userId, name: "John Doe", age: 25 }.
Else return an error "Invalid userId".
Write a function processUserData(user, callback)

Wait 1 second.
Return "Welcome, John Doe! Your age is 25.".
Chain them: getUserData(1, ...) → processUserData(...) → print result.

Handle errors at any stage.

Additional
Add a saveMessage(message, callback) function that simulates saving to a DB. Print 
"Message saved successfully!".
 */



function getUserData(userId, callback) {

    setTimeout(() => {
        if (userId > 0) {
            callback(null, { id: userId, name: "John Doe", age: 25 })
        }
        else {
            callback('Invlaid userID', null);
        }
    }, 2000);

}

function processUserData(user, callback) {
    setTimeout(() => {
        callback(null, `Welcome, ${user.name}! Your age is ${user.age}`);
    }, 1000);
}


function saveMessage(message, callback) {
    callback(null, `Message "${message}" saved successfully!`)
}

export { getUserData, processUserData, saveMessage };
