function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) return 'Cannot divide by zero.';
  return a / b;
}

const first = document.getElementById('first');
const second = document.getElementById('second');
const result = document.getElementById('result');

function calculate(operation) {
  const a = first.valueAsNumber;
  const b = second.valueAsNumber;
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    result.textContent = 'Please enter two valid numbers.';
    return;
  }
  const answer = operation(a, b);
  if (typeof answer === 'string') result.textContent = answer;
  else if (!Number.isFinite(answer)) result.textContent = 'Result is outside the supported range.';
  else result.textContent = 'Result: ' + Number(answer.toPrecision(15));
}

document.getElementById('add').addEventListener('click', () => calculate(add));
document.getElementById('subtract').addEventListener('click', () => calculate(subtract));
document.getElementById('multiply').addEventListener('click', () => calculate(multiply));
document.getElementById('divide').addEventListener('click', () => calculate(divide));
