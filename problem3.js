/*
Problem 3: Online Order Simulation
Problem
Simulates an online order system using async callbacks.

Tasks
placeOrder(order, callback)

Wait 2 seconds.
If order is not empty → return orderId.
Else return "Order failed: empty cart".
processPayment(orderId, callback)

Wait 1.5 seconds.
Return "Payment successful for order #<orderId>".
deliverOrder(orderId, callback)

Wait 2 seconds.
Return "Order #<orderId> delivered successfully!".
Chain them: placeOrder(...) → processPayment(...) → deliverOrder(...) → print result.

Additional
Introduce error handling: If payment fails, stop and print "Payment failed for order #...". 
*/

function placeOrder(order, callback) {

    setTimeout(() => {
        const orderId = Math.floor(Math.random() * 1000);
        if (Object.keys(order).length > 0) {
            callback(null, orderId);
        }
        else {
            callback("empty cart ", null);
        }
    }, 2000);

}

function processPayment(orderId, callback) {

    setTimeout(() => {
        if (orderId) {
            const paymentSuccess = Math.random() > 0.5; // 50% chance of failure
            if (paymentSuccess) {
                callback(null, `Payment is successfull for order ${orderId}`)
            } else {
                callback(`Payment failed for order #${orderId}`, null)
            }
        }
        else {
            callback(`Payment failed for order #${orderId}`, null)
        }
    }, 1500);

}

function deliverOrder(orderId, callback) {

    setTimeout(() => {
        callback(null, `Order ${orderId} delivered sucessfully`);
    }, 2000);

}

export { placeOrder, processPayment, deliverOrder };