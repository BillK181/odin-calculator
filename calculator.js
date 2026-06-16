let add = (a, b) => a + b;
let subtract = (a, b) => a - b;
let multiply = (a, b) => a * b;
let divide = (a, b) => a / b;

let a = "";
let b = "";
let operator = null;
let isSecondNumber = false;
let shouldReset = false;

const display = document.querySelector("#display");


const buttons = document.querySelectorAll(".num");

buttons.forEach((button) => {
  button.addEventListener("click", (e) => {
    const value = e.target.textContent;

    // 🧠 NEW: if we just pressed "=", start fresh
    if (shouldReset) {
      a = "";
      b = "";
      operator = null;
      isSecondNumber = false;
      shouldReset = false;
    }

    if (!isSecondNumber) {
      a += value;
      display.value = a;
    } else {
      b += value;
      display.value = b;
    }
  });
});

const ops = document.querySelectorAll(".op");

ops.forEach((button) => {
  button.addEventListener("click", (e) => {
    const newOperator = e.target.textContent;

    // if we already have a full expression, compute first
    if (a !== "" && b !== "" && operator !== null) {
      let numA = Number(a);
      let numB = Number(b);

      let result;

      if (operator === "+") result = add(numA, numB);
      if (operator === "-") result = subtract(numA, numB);
      if (operator === "*") result = multiply(numA, numB);
      if (operator === "/") result = divide(numA, numB);

      a = result.toString();
      display.value = a;

      b = "";
    }

    operator = newOperator;
    isSecondNumber = true;
  });
});

const equal = document.querySelector(".equals");

equal.addEventListener("click", () => {
  let result;

  let numA = Number(a);
  let numB = Number(b);

  if (operator === "/" && numB === 0) {
    alert("You fool, it doesnt work");
    return;
    }

  if (operator === "+") result = add(numA, numB);
  if (operator === "-") result = subtract(numA, numB);
  if (operator === "*") result = multiply(numA, numB);
  if (operator === "/") result = divide(numA, numB);

  result = Math.round(result * 1000) / 1000;
  display.value = result;

  a = result.toString();  // keep result for chaining
  b = "";
  operator = null;
  isSecondNumber = false;
  shouldReset = true;
});

const clear = document.querySelector(".clear");

clear.addEventListener("click", () => {
  a = "";
  b = "";
  operator = null;
  isSecondNumber = false;

  display.value = "";
});