
const currentOperand = document.getElementById("current-operand");
const previousOperand = document.getElementById("previous-operand");

let currentValue = "0";
let previousValue = "";
let operator = null;
let shouldReset = false;

function updateDisplay() {
    currentOperand.textContent = currentValue;
    previousOperand.textContent = previousValue
        ? `${previousValue} ${operator || ""}`
        : "";
}

function appendNumber(number) {
    if (shouldReset) {
        currentValue = number;
        shouldReset = false;
    } else {
        if (currentValue === "0") {
            currentValue = number;
        } else {
            currentValue += number;
        }
    }

    updateDisplay();
}

function chooseOperator(selectedOperator) {
    if (operator !== null && !shouldReset) {
        calculate();
    }

    previousValue = currentValue;
    operator = selectedOperator;
    shouldReset = true;
    updateDisplay();
}

function calculate() {
    if (operator === null || shouldReset) return;

    const first = parseFloat(previousValue);
    const second = parseFloat(currentValue);
    let result;

    switch (operator) {
        case "+":
            result = first + second;
            break;
        case "-":
            result = first - second;
            break;
        case "*":
            result = first * second;
            break;
        case "/":
            if (second === 0) {
                currentValue = "Cannot divide by zero";
                previousValue = "";
                operator = null;
                shouldReset = true;
                updateDisplay();
                return;
            }
            result = first / second;
            break;
        default:
            return;
    }

    currentValue = String(Number(result.toPrecision(12)));
    previousValue = "";
    operator = null;
    shouldReset = true;
    updateDisplay();
}

function clearCalculator() {
    currentValue = "0";
    previousValue = "";
    operator = null;
    shouldReset = false;
    updateDisplay();
}

function deleteNumber() {
    if (shouldReset) return;

    currentValue = currentValue.slice(0, -1);

    if (currentValue === "" || currentValue === "-") {
        currentValue = "0";
    }

    updateDisplay();
}

function addDecimal() {
    if (shouldReset) {
        currentValue = "0";
        shouldReset = false;
    }

    if (!currentValue.includes(".")) {
        currentValue += ".";
    }

    updateDisplay();
}

function percentage() {
    currentValue = String(parseFloat(currentValue) / 100);
    updateDisplay();
}

document.querySelectorAll("[data-number]").forEach(button => {
    button.addEventListener("click", () => {
        appendNumber(button.dataset.number);
    });
});

document.querySelectorAll("[data-operator]").forEach(button => {
    button.addEventListener("click", () => {
        chooseOperator(button.dataset.operator);
    });
});

document.querySelectorAll("[data-action]").forEach(button => {
    button.addEventListener("click", () => {
        const action = button.dataset.action;

        if (action === "clear") clearCalculator();
        if (action === "delete") deleteNumber();
        if (action === "decimal") addDecimal();
        if (action === "calculate") calculate();
        if (action === "percent") percentage();
    });
});

// Keyboard support
document.addEventListener("keydown", event => {
    if (/^[0-9]$/.test(event.key)) {
        appendNumber(event.key);
    } else if (["+", "-", "*", "/"].includes(event.key)) {
        chooseOperator(event.key);
    } else if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculate();
    } else if (event.key === "Backspace") {
        deleteNumber();
    } else if (event.key === "Escape") {
        clearCalculator();
    } else if (event.key === ".") {
        addDecimal();
    } else if (event.key === "%") {
        percentage();
    }
});

updateDisplay();
