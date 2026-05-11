let currentOperand = '0';
let previousOperand = '';
let operator = null;

const currentDisplay = document.getElementById('current');
const previousDisplay = document.getElementById('previous');

function updateDisplay() {
    currentDisplay.innerText = currentOperand;
    previousDisplay.innerText = previousOperand + (operator ? ' ' + operator : '');
}

function appendNumber(num) {
    if (num === '.' && currentOperand.includes('.')) return;
    if (currentOperand === '0' && num !== '.') {
        currentOperand = num;
    } else {
        currentOperand += num;
    }
    updateDisplay();
}

function setOperator(op) {
    if (currentOperand === '') return;
    if (previousOperand !== '') calculate();
    operator = op;
    previousOperand = currentOperand;
    currentOperand = '';
    updateDisplay();
}

function calculate() {
    let result;
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);
    if (isNaN(prev) || isNaN(current)) return;

    switch (operator) {
        case '+': result = prev + current; break;
        case '-': result = prev - current; break;
        case '*': result = prev * current; break;
        case '/': result = prev / current; break;
        default: return;
    }

    currentOperand = result.toString();
    operator = null;
    previousOperand = '';
    updateDisplay();
}

function appendSci(func) {
    const current = parseFloat(currentOperand);
    if (isNaN(current)) return;
    
    let result;
    switch (func) {
        case 'sin': result = Math.sin(current * Math.PI / 180); break;
        case 'cos': result = Math.cos(current * Math.PI / 180); break;
        case 'tan': result = Math.tan(current * Math.PI / 180); break;
        case 'log': result = Math.log10(current); break;
        case 'sqrt': result = Math.sqrt(current); break;
        case 'pow': 
            // Handle power by setting it as operator
            operator = '^';
            previousOperand = currentOperand;
            currentOperand = '';
            updateDisplay();
            return;
    }
    
    if (func !== 'pow') {
        currentOperand = result.toFixed(8).replace(/\.?0+$/, '');
        updateDisplay();
    }
}

// Special case for power calculation in =
const originalCalculate = calculate;
calculate = function() {
    if (operator === '^') {
        const prev = parseFloat(previousOperand);
        const current = parseFloat(currentOperand);
        currentOperand = Math.pow(prev, current).toString();
        operator = null;
        previousOperand = '';
        updateDisplay();
    } else {
        originalCalculate();
    }
};

function clearDisplay() {
    currentOperand = '0';
    previousOperand = '';
    operator = null;
    updateDisplay();
}

function deleteLast() {
    currentOperand = currentOperand.slice(0, -1);
    if (currentOperand === '') currentOperand = '0';
    updateDisplay();
}

// Keyboard Support
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') appendNumber(e.key);
    if (e.key === '.') appendNumber('.');
    if (e.key === '=' || e.key === 'Enter') calculate();
    if (e.key === 'Backspace') deleteLast();
    if (e.key === 'Escape') clearDisplay();
    if (['+', '-', '*', '/'].includes(e.key)) setOperator(e.key);
});
