import { getUserData, processUserData, saveMessage } from "../problem1.js";


getUserData(1, function(err, user){

    if(err) return console.error(err);
    
    processUserData(user, function(err, message){

        if(err) return console.error(err);

        saveMessage(message, function(err, result){

            if(err) return console.error(err);
            console.log(result);
            
        });
    });
})