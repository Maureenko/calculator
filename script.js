function add(a, b){
    return a + b;
}

function subtract(a, b){
    return a - b;
}

function multiply(a, b){
    return a * b;
}

function divide(a, b){
    return a / b;
}

let num1 = '';
let num2 = '';
let sign = '';
let resultShown = false;
let expression = '';

function operate(sign, num1, num2){
    num1 = Number(num1);
    num2 = Number(num2);

    if (sign == '+') return add(num1, num2);
    else if (sign == '-') return subtract(num1, num2);
    else if (sign == '*') return multiply(num1, num2);
    else if (sign == '/') return divide(num1, num2);
}


const buttons = [
    '7', '8', '9', '/',
    '4', '5', '6', '*',
    '1', '2', '3', '-',
    '0', 'C', '+', '='
];

const calculator = document.getElementById('calculator');
const display = document.getElementById('display');

buttons.forEach(value => {
    const button = document.createElement('button');
    button.textContent = value;

    button.addEventListener('click', () => {
        if (value >= '0' && value <= '9'){
            if (resultShown){
                expression = '';
                resultShown = false;
            };
            expression += value;
            display.textContent = expression;
        }
        else if (value === '+' || value === '-' || value === '*' || value === '/'){
            if (expression === '') return;

            if (resultShown){
                resultShown = false;
            };

            if (sign){
                const operatorIndex = expression.indexOf(sign);
                num2 = expression.slice(operatorIndex + 1);

                const result = operate(sign, num1, num2);
                expression = result;
                display.textContent = expression;
            };

            num1 = expression;
            sign = value;
            expression += value;
            display.textContent = expression;
        }
        else if(value === '='){
            if (!num1 || !sign) return;

            const operatorIndex = expression.indexOf(sign);
            num2 = expression.slice(operatorIndex + 1);

            const result = operate(sign, num1, num2);
            expression = result;
            display.textContent = expression;

            num1 = result;
            num2 = '';
            sign = '';
            resultShown = true;
        }
        else if (value === 'C'){
            num1 = '';
            num2 = '';
            sign = '';
            expression = '';
            display.textContent = '';
            resultShown = false;
        };
    });
    calculator.appendChild(button);
});

