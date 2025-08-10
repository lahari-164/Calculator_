   
let inputArr = [];
let lastEquation = '';
let lastAnswer = '';

function updateDisplay(equation, answer, showEquation) {
    document.getElementById("equation-line").textContent = showEquation ? (equation || '') : '';
    document.getElementById("answer-line").textContent = answer || '';
}

function press(val) {
    if (val === '√') {
        inputArr.push('sqrt(');
    } else if (val === 'pi' || val === 'π') {
        inputArr.push('pi');
    } else if (val === 'x^2(' || val === 'x²') {
        if (inputArr.length && /[0-9.]$/.test(inputArr[inputArr.length-1])) {
            inputArr.push('^2');
        } else {
            inputArr.push('^2');
        }
    } else {
        inputArr.push(val);
    }
  
    updateDisplay('', inputArr.join(''), false);
}

function Delete() {
    inputArr.pop();
    updateDisplay('', inputArr.join(''), false);
}

function clearDisplay() {
    inputArr = [];
    updateDisplay('', '', false);
}

function calculate() {
    let expression = inputArr.join('');
    let displayEquation = expression;
  
    expression = expression.replace(/sin\(([^)]+)\)/g, (_, num) => `Math.sin((${num}) * Math.PI / 180)`); 
    expression = expression.replace(/cos\(([^)]+)\)/g, (_, num) => `Math.cos((${num}) * Math.PI / 180)`);
    expression = expression.replace(/tan\(([^)]+)\)/g, (_, num) => `Math.tan((${num}) * Math.PI / 180)`);
    expression = expression.replace(/pi|π/g, "Math.PI");
    expression = expression.replace(/sqrt\(/g, "Math.sqrt(");
    expression = expression.replace(/log\(/g, "Math.log10(");
    expression = expression.replace(/e\^/g, "Math.E**");
    expression = expression.replace(/([0-9.]+)\^([0-9.]+)/g, "Math.pow($1, $2)");
    expression = expression.replace(/([0-9.]+)\^2/g, "Math.pow($1, 2)");
    try {
        let result = eval(expression);
        updateDisplay(displayEquation, result, true);
        inputArr = [result];
    } catch (error) {
        updateDisplay(displayEquation, 'Error', true);
        inputArr = [];
    }
}