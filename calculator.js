let display = document.getElementById('display');

function appendNumber(number) {
    display.value += number;
}

function appendOperator(operator) {
    if (display.value === '') return;
    const lastChar = display.value[display.value.length - 1];
    if ('+-*/'.includes(lastChar)) {
        display.value = display.value.slice(0, -1);
    }
    display.value += operator;
}

function appendDot() {
    const parts = display.value.split(/[\+\-\*\/]/);
    if (!parts[parts.length - 1].includes('.')) {
        display.value += '.';
    }
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculateResult() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = 'Error';
    }
}