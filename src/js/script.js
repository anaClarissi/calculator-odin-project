let firstNumbersContent = document.querySelector("#first-numbers");
let lastNumbersContent = document.querySelector("#last-numbers");
let resultContent = document.querySelector(".result");

let currentOperator = document.querySelector("#current-operator-content i");

const operatorsMap = new Map;
operatorsMap.set("+", "fa-solid fa-plus");
operatorsMap.set("-", "fa-solid fa-minus");
operatorsMap.set("*", "fa-solid fa-xmark");
operatorsMap.set("/", "fa-solid fa-divide");
operatorsMap.set("%", "fa-solid fa-percent");

let operatorCurrentValue = null;
let result = null;

document.querySelectorAll(".operators-container .operator").forEach(button => {
    
    button.addEventListener("click", () => {

        operatorCurrentValue = button.getAttribute("data-value");
        
        if (operatorCurrentValue === "RESET") {
            
            reset();
            
        } else if (operatorCurrentValue === "=") {

            let firstNumbers = firstNumbersContent.valueAsNumber || 0;
            let lastNumbers = lastNumbersContent.valueAsNumber || 0;

            switch (currentOperator.getAttribute("data-value")) {

                case "+":
                    result = sum(firstNumbers, lastNumbers);
                    break;

                case "-":
                    result = subtraction(firstNumbers, lastNumbers);
                    break;

                case "/":
                    result = division(firstNumbers, lastNumbers);
                    break;

                case "*":
                    result = multiplication(firstNumbers, lastNumbers);
                    break;
                
                case "%":
                    result = percentage(firstNumbers, lastNumbers);
                    break;

            }

            resultContent.textContent = isFloat(result) ? Number(result).toFixed(2) : result;

            
        } else {
            
            currentOperator.setAttribute("class", operatorsMap.get(operatorCurrentValue));

            currentOperator.setAttribute("data-value", operatorCurrentValue);
            
        }

    });

});

const reset = () => {

    firstNumbersContent.value = "";
    lastNumbersContent.value = "";
    resultContent.textContent = "";

};

const sum = (firstNumber, lastNumber)  => firstNumber + lastNumber;

const subtraction = (firstNumber, lastNumber)  => firstNumber - lastNumber;

const division = (firstNumber, lastNumber)  => firstNumber / lastNumber;

const multiplication = (firstNumber, lastNumber)  => firstNumber * lastNumber;

const percentage = (firstNumber, lastNumber) => (firstNumber / 100) * (lastNumber > 0 ? lastNumber : 1);

const isFloat = (number) => Number(number) === number && number % 1 !== 0;