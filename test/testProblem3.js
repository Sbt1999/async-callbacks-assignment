import { placeOrder, processPayment, deliverOrder } from "../problem3.js";


const order = { item: 'shoes', qty: 2 };
// We can also try on emtpy Object just another case.

placeOrder(order, (err, orderId) => {

    if (err) return console.error(err);

    processPayment(orderId, (err, paymentResult) => {

        if (err) return console.error(err);

        deliverOrder(orderId, (err, deliveryResult) => {

            if (err) return console.error(err);

            console.log(paymentResult);
            console.log(deliveryResult);

        })
    })
})
