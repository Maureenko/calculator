const buttons = [
    '7', '8', '9', '/',
    '4', '5', '6', '*',
    '1', '2', '3', '-',
    '0', '.', '+', '='
];

const calculator = document.getElementById('calculator');

buttons.forEach(value => {
    const button = document.createElement('button');
    button.textContent = value;
    
    calculator.appendChild(button);
});

