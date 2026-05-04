import { readFile, toUpperCase, reverseString } from "../problem2.js";


readFile("data.txt", (err, data) => {

    if (err) return console.error(err);

    toUpperCase(data, (err, data) => {

        if (err) return console.error(err);

        reverseString(data, (err, result) => {

            if (err) return console.error(err);
            console.log(result);

        });
    });
});