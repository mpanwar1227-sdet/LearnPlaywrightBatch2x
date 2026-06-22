//getUserStatus(); this also possible in javascript, but it will print undefined because of hoisting

function getUserStatus(){
    //var status_code; JS Engine (optimize the code)
    console.log(status_code); // undefined
    var status_code = "Active";
    console.log(status_code); // "Active"
}

getUserStatus();

// Note : var is function scoped, so status is hoisted to 
// the top of getuserstatus(), not the global scope.