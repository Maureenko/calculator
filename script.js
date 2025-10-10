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

    if (sign == '+') return Math.round(add(num1, num2) * 10000) / 10000;
    else if (sign == '-') return Math.round(subtract(num1, num2) * 10000) / 10000;
    else if (sign == '*') return Math.round(multiply(num1, num2) * 10000) / 10000;
    else if (sign == '/'){
        if (num2 == 0){
            return "Error!!";
        }
        else return Math.round(divide(num1, num2) * 10000) / 10000;
    }
}

function resetData(){
    num1 = '';
    num2 = '';
    sign = '';
    expression = '';
    display.textContent = '';
    resultShown = false;
}

function handleError(result){
    if (result === "Error!!"){
        display.textContent = " You cannot divide by zero";
        resultShown = true;
        return true;
    }
    return false;
}

const buttons = [
    '7', '8', '9', '/',
    '4', '5', '6', '*',
    '1', '2', '3', '-',
    '0', '.', '+', '=',
    'DEL', 'C'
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

                let result = operate(sign, num1, num2);
                if(handleError(result)) return;
                expression = result;
                display.textContent = expression;
            };

            num1 = expression;
            sign = value;
            expression += value;
            display.textContent = expression;
        }
        else if(value === '='){
            if (!num1 || !sign || display.textContent === '') return;

            const operatorIndex = expression.indexOf(sign);
            num2 = expression.slice(operatorIndex + 1);

            let result = operate(sign, num1, num2);
            if (handleError(result)) return;

            expression = result;
            display.textContent = expression;

            num1 = result;
            num2 = '';
            sign = '';
            resultShown = true;
        }
        else if (value === 'C'){
            resetData();
        }
        else if (value === 'DEL'){
            expression = expression.slice(0, -1);
            display.textContent = expression;
        }
        else if (value === '.'){
            const operatorIndex = expression.indexOf(sign);
            num2 = expression.slice(operatorIndex + 1);


            if (resultShown){
                expression = '0.';
                resultShown = false;
                display.textContent = expression;
                return;
            }
            if (!sign){
                if (!expression.includes('.')){
                    expression += value;
                    display.textContent = expression;
                };
            }
            else{
                if (!num2.includes('.')){
                    expression += value;
                    display.textContent = expression;
                }
            }
        };
    });

    button.addEventListener('keydown', () => {
            
});
    calculator.appendChild(button);
});


