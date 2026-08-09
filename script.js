let display = document.getElementById("display");

let numberButtons = document.querySelectorAll(".number");
let operatorButtons = document.querySelectorAll(".operator");

let decimalButton = document.querySelector(".decimal");
let equalsButton = document.querySelector(".equals");
let clearButton = document.querySelector(".clear");
let deleteButton = document.querySelector(".delete");

let firstNumber = null;
let operator = null;
let waitingForSecondNumber = false;
let calculationFinished = false;


// NUMBER BUTTONS

numberButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        if (calculationFinished) {

            display.textContent = button.textContent;
            calculationFinished = false;

        } else if (waitingForSecondNumber) {

            display.textContent = button.textContent;
            waitingForSecondNumber = false;

        } else if (display.textContent === "0") {

            display.textContent = button.textContent;

        } else {

            display.textContent =
                display.textContent + button.textContent;

        }

    });

});


// OPERATOR BUTTONS

operatorButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        firstNumber = Number(display.textContent);

        operator = button.textContent;

        display.textContent =
            firstNumber + " " + operator;

        waitingForSecondNumber = true;
        calculationFinished = false;

    });

});


// DECIMAL BUTTON

decimalButton.addEventListener("click", function() {

    if (waitingForSecondNumber) {

        display.textContent = "0.";
        waitingForSecondNumber = false;

    } else if (!display.textContent.includes(".")) {

        display.textContent =
            display.textContent + ".";

    }

});


// EQUALS BUTTON

equalsButton.addEventListener("click", function() {

    if (firstNumber === null || operator === null) {
        return;
    }

    let secondNumber = Number(display.textContent);

    let result;


    if (operator === "+") {

        result = firstNumber + secondNumber;

    } else if (operator === "−") {

        result = firstNumber - secondNumber;

    } else if (operator === "×") {

        result = firstNumber * secondNumber;

    } else if (operator === "÷") {

        if (secondNumber === 0) {

            display.textContent = "Error";
            return;

        }

        result = firstNumber / secondNumber;

    } else if (operator === "%") {

        result = firstNumber % secondNumber;

    }


    display.textContent = result;

    firstNumber = result;

    calculationFinished = true;

});


// AC BUTTON

clearButton.addEventListener("click", function() {

    display.textContent = "0";

    firstNumber = null;
    operator = null;
    waitingForSecondNumber = false;
    calculationFinished = false;

});


// DELETE BUTTON

deleteButton.addEventListener("click", function() {

    if (display.textContent === "Error") {

        display.textContent = "0";

    } else if (display.textContent.length > 1) {

        display.textContent =
            display.textContent.slice(0, -1);

    } else {

        display.textContent = "0";

    }

});