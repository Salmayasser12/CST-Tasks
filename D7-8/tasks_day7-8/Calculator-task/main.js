var userInput  = "";

function EnterNumber(value) {
    userInput  += value;
    document.getElementById("Answer").value = userInput ;
}

function EnterOperator(operator) {
    userInput  += operator;
    document.getElementById("Answer").value = userInput ;
}

function EnterEqual() {
    try {
        userInput  = eval(userInput ).toString();
        document.getElementById("Answer").value = userInput ;
    } catch (error) {
        document.getElementById("Answer").value = "Error";
        userInput  = "";
    }
}

function EnterClear() {
    userInput  = "";
    document.getElementById("Answer").value = "";
}
