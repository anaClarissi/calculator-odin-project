const currentNumberContent = document.querySelector("#current-number");
const lastNumberDigitedContent = document.querySelector("#last-number-digited");

let currentNumber = null;

const operatorsMap = new Map;
operatorsMap.set("+", "fa-solid fa-plus");
operatorsMap.set("-", "fa-solid fa-minus");
operatorsMap.set("*", "fa-solid fa-xmark");
operatorsMap.set("/", "fa-solid fa-divide");
operatorsMap.set("%", "fa-solid fa-percent");

let operatorCurrentValue = null;
let result = null;
let isNewNumber = true;
let isEqualNotTarget = true;

document.querySelectorAll(".operator.basic").forEach(button => {
    
    button.addEventListener("click", (e) => {

        const value = e.currentTarget.dataset.value;

        if (!isEqualNotTarget) {

            currentNumberContent.textContent = "";

            result = null;

            isEqualNotTarget = true;

        }

        if (result !== null) {

            currentNumber = result;

        } else {

            currentNumber = currentNumberContent.textContent;

        }

        operatorCurrentValue = value;

        lastNumberDigitedContent.innerHTML += ` ${currentNumber} <i class="${operatorsMap.get(operatorCurrentValue)}"></i> `;

        isNewNumber = true;

    });

});

document.querySelectorAll(".number").forEach(button => {

    button.addEventListener("click", (e) => {

        const value = e.target.dataset.value;

        if (!isEqualNotTarget) {
            
            lastNumberDigitedContent.textContent = "";

            result = null;

            isEqualNotTarget = true;

        }

        if (isNewNumber) {

            currentNumberContent.textContent = value;

            isNewNumber = false;
            
        } else {

            if (currentNumberContent.textContent === "0") {

                currentNumberContent.textContent = value;

            } else {

                currentNumberContent.textContent += value;
                
            }

        }

    })

});

document.querySelectorAll(".operator.special").forEach(button => {

    button.addEventListener("click", (e) => {

        const value = e.currentTarget.dataset.value;

        switch (value) {

            case "=":
                equal();
                break;
            
            case "clear":
                clear();
                break;

            case "clear-entry":
                clearEntry();
                break;
            
            case "del":
                del();
                break;

            case ".":
                decimal();
                break;

        }
        
    });

});

document.querySelectorAll(".operator.advanced").forEach(button => {

    button.addEventListener("click", (e) => {

        const value = e.currentTarget.dataset.value;

        currentNumber = currentNumberContent.textContent;

        switch (value)  {

            case "pow":
                pow(currentNumber);
                break;

            case "sqrt":
                sqrt(currentNumber);
                break;

            case "1/X":
                multiplicationInverted(currentNumber);
                break;

            case "+-":
                inverte(currentNumber);
                break;

        }

        operatorCurrentValue = null;

        currentNumber = null;

        isNewNumber = true;

    });

});

function operate (operator, firstNumber, secondNumber) {

    firstNumber = Number(firstNumber);

    secondNumber = Number(secondNumber);

    switch (operator) {

        case "+":
            return sum(firstNumber, secondNumber);
            break;

        case "-":
            return subtraction(firstNumber, secondNumber);
            break;

        case "/":
            if (secondNumber === 0) return "Error";
            return division(firstNumber, secondNumber);
            break;

        case "*":
            return multiplication(firstNumber, secondNumber);
            break;

        case "%":
            return percentage(firstNumber, secondNumber);
            break;

        default:
            return secondNumber;

    }

}

function equal () {

    const secondNumber = currentNumberContent.textContent;

    result = operate(operatorCurrentValue, currentNumber, secondNumber);

    if (isEqualNotTarget){

        lastNumberDigitedContent.innerHTML += ` ${secondNumber} <i class="fa-solid fa-equals"></i> `;

        isEqualNotTarget = false;

    }

    currentNumberContent.textContent = formatResult(result);

    operatorCurrentValue = null;

    currentNumber = null;

    isNewNumber = true;

}

function clear () {

    currentNumberContent.textContent = "0";

    lastNumberDigitedContent.textContent = "";

    currentNumber = null;

    operatorCurrentValue = null;

    result = null;

    isNewNumber = true;

    isEqualNotTarget = true;

}

function clearEntry () {

    currentNumberContent.textContent = "0";

}

function del () {

    if (isNewNumber) return;

    let current = currentNumberContent.textContent;

    if (current.length <= 1) {

        currentNumberContent.textContent = 0;

        isNewNumber = true;

    } else {

        currentNumberContent.textContent = current.slice(0, -1);

    }

}

function decimal () {

    if (isNewNumber) {

        currentNumberContent.textContent = "0.";

        isNewNumber = false;

        return;

    }

    if (!currentNumberContent.textContent.includes(".")) {

        currentNumberContent.textContent += ".";

    }

}

function formatResult (value) {

    const number = Number(value);

    if (Number.isInteger(number)) return number;

    return Number(number.toFixed(10));

}

function pow (number) {

    number = Number(number);

    result = Math.pow(number, 2);

    currentNumberContent.textContent = formatResult(result);

    lastNumberDigitedContent.textContent = `sqr(${number})`;

}

function sqrt (number) {

    number = Number(number);

    result = Math.sqrt(number, 2);

    currentNumberContent.textContent = formatResult(result);

    lastNumberDigitedContent.textContent = `√(${number})`;

}

function inverte (number) {

    number = Number(number);

    result = -number;

    currentNumberContent.textContent = formatResult(result);

}

function multiplicationInverted (number) {

    number = Number(number);

    result = 1 / number;

    if (number === 0) {
        
        currentNumberContent.textContent = "Error";

    } else {
        
        currentNumberContent.textContent = formatResult(result);

    }

    lastNumberDigitedContent.textContent = `1/(${number})`;

}

const sum = (firstNumber, lastNumber)  => firstNumber + lastNumber;

const subtraction = (firstNumber, lastNumber)  => firstNumber - lastNumber;

const division = (firstNumber, lastNumber)  => firstNumber / lastNumber;

const multiplication = (firstNumber, lastNumber)  => firstNumber * lastNumber;

const percentage = (firstNumber, lastNumber) => (firstNumber / 100) * (lastNumber > 0 ? lastNumber : 1);