const display = document.getElementById("display");
const historyBox = document.getElementById("history");

let expression = "";
let justCalculated = false;

function updateDisplay() {
display.value = expression || "0";
}

function append(value) {
if (justCalculated) {
if ("0123456789.".includes(value)) {
expression = "";
}
justCalculated = false;
}

const operators = ["+", "-", "*", "/", "%"];

if (operators.includes(value)) {
if (!expression && value !== "-") return;

const last = expression.slice(-1);

if (operators.includes(last)) {
expression = expression.slice(0, -1);
}
}

if (value === ".") {
const currentNumber = expression.split(/[+\-*/%]/).pop();

if (currentNumber.includes(".")) return;

if (!currentNumber) value = "0.";
}

expression += value;
updateDisplay();
}

function clearDisplay() {
expression = "";
justCalculated = false;
updateDisplay();
}

function deleteLast() {
expression = expression.slice(0, -1);
justCalculated = false;
updateDisplay();
}

function calculate() {
if (!expression) return;

try {
if (!/^[0-9+\-*/%. ]+$/.test(expression)) {
throw new Error("Invalid expression");
}

const result = Function(
'"use strict"; return (' + expression + ')'
)();

if (!Number.isFinite(result)) {
throw new Error("Invalid calculation");
}

const answer = Number(result.toPrecision(12));

const historyItem = document.createElement("p");
historyItem.textContent = expression + " = " + answer;

historyBox.prepend(historyItem);

expression = String(answer);
justCalculated = true;
updateDisplay();

} catch (error) {
display.value = "Error";
expression = "";
justCalculated = false;
}
}

document.addEventListener("keydown", function(event) {

if ("0123456789.+-*/%".includes(event.key)) {
append(event.key);

} else if (event.key === "Enter" || event.key === "=") {
event.preventDefault();
calculate();

} else if (event.key === "Backspace") {
deleteLast();

} else if (event.key === "Escape") {
clearDisplay();
}

});
