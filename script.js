let displayValue = '0';
let operator = null;
let firstOperand = null;
let waitingForSecondOperand = false;

function updateDisplay() {
    document.getElementById('display').innerText = displayValue;
}

function clearDisplay() {
    displayValue = '0';
    firstOperand = null;
    operator = null;
    waitingForSecondOperand = false;
    updateDisplay();
}

function deleteDigit() {
    displayValue = displayValue.slice(0, -1);
    if (displayValue === '') displayValue = '0';
    updateDisplay();
}

function inputDigit(digit) {
    if (waitingForSecondOperand === true) {
        displayValue = digit.toString();
        waitingForSecondOperand = false;
    } else {
        displayValue = displayValue === '0' ? digit.toString() : displayValue + digit;
    }
    updateDisplay();
}

function inputDecimal() {
    if (!displayValue.includes('.')) {
        displayValue += '.';
    }
    updateDisplay();
}

function inputOperator(nextOperator) {
    const inputValue = parseFloat(displayValue);

    if (operator && waitingForSecondOperand) {
        operator = nextOperator;
        return;
    }

    if (firstOperand === null) {
        firstOperand = inputValue;
    } else if (operator) {
        const result = performCalculation(operator, firstOperand, inputValue);
        displayValue = `${parseFloat(result.toFixed(7))}`;
        firstOperand = result;
    }

    operator = nextOperator;
    waitingForSecondOperand = true;
    updateDisplay();
}

function performCalculation(operator, firstOperand, secondOperand) {
    switch (operator) {
        case '+':
            return firstOperand + secondOperand;
        case '-':
            return firstOperand - secondOperand;
        case '*':
            return firstOperand * secondOperand;
        case '/':
            return firstOperand / secondOperand;
        case '%':
            return firstOperand % secondOperand;
        default:
            return secondOperand;
    }
}

function calculate() {
    if (operator) {
        const inputValue = parseFloat(displayValue);
        const result = performCalculation(operator, firstOperand, inputValue);
        displayValue = `${parseFloat(result.toFixed(7))}`;
        firstOperand = result;
        operator = null;
        waitingForSecondOperand = false;
    }
    updateDisplay();
}

function calculateAdvanced(operation) {
    const inputValue = parseFloat(displayValue);

    switch (operation) {
        case 'sqrt':
            displayValue = `${Math.sqrt(inputValue)}`;
            break;
        case 'sin':
            displayValue = `${Math.sin(inputValue * Math.PI / 180).toFixed(7)}`;
            break;
        case 'cos':
            displayValue = `${Math.cos(inputValue * Math.PI / 180).toFixed(7)}`;
            break;
        case 'tan':
            displayValue = `${Math.tan(inputValue * Math.PI / 180).toFixed(7)}`;
            break;
        case 'pow':
            if (firstOperand === null) {
                firstOperand = inputValue;
                waitingForSecondOperand = true;
                displayValue = '';
            } else {
                displayValue = `${Math.pow(firstOperand, inputValue)}`;
                firstOperand = null;
            }
            break;
    }
    updateDisplay();
}