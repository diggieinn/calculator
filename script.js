const display = document.querySelector(".display");
const buttons = document.querySelectorAll("button");

let operator = "";
let num1 = "";
let num2 = "";

// 0 = typing first number, 1 = typing second number
let counter = 0;

function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) { return a / b; }

function operate(op, n1, n2) {
  const a = Number(n1);
  const b = Number(n2);

  if (Number.isNaN(a) || Number.isNaN(b)) return null;

  switch (op) {
    case "+": return add(a, b);
    case "-": return subtract(a, b);
    case "*": return multiply(a, b);
    case "/": return b === 0 ? "Cannot divide by 0" : divide(a, b);
    default: return null;
  }
}

function cleanUp() {
  num1 = "";
  num2 = "";
  operator = "";
  counter = 0;
  display.textContent = "";
}

function updateDisplay() {
  // Show what the user is currently building
  if (counter === 0) {
    display.textContent = num1 || "0";
  } else {
    // show num2 as you type; if empty, show num1 (or keep showing num1)
    display.textContent = num2 || num1 || "0";
  }
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const digit = button.textContent.trim();

    // CLEAR
    if (digit.toLowerCase() === "clear") {
      cleanUp();
      return;
    }
    // decimal
    if (digit === ".") {
      if (counter === 0) {
        if (!num1.includes(".")) num1 = num1 ? num1 + "." : "0.";
      } else {
        if (!num2.includes(".")) num2 = num2 ? num2 + "." : "0.";
      }
      updateDisplay();
      return;
    }

    // EQUALS
    if (digit === "=") {
      // Only operate if we have all parts
      if (num1 !== "" && operator !== "" && num2 !== "") {
        const result = operate(operator, num1, num2);

        display.textContent = result;

        // If result is a number, allow continued calculations
        if (typeof result === "number" && Number.isFinite(result)) {
          num1 = String(result);
        } else {
          // error message like divide by 0, reset state
          num1 = "";
        }

        num2 = "";
        operator = "";
        counter = 0;
      }
      return;
    }

    // NUMBER (single digit)
    if (/^\d$/.test(digit)) {
      if (counter === 0) {
        num1 += digit;
      } else {
        num2 += digit;
      }
      updateDisplay();
      return;
    }


    if (["+", "-", "*", "/"].includes(digit)) {
      // If no first number yet, do nothing (or allow minus to start negative if you want)
      if (num1 === "") return;

      // If we already have num1, operator, and num2, compute first (chaining)
      if (operator !== "" && num2 !== "") {
        const result = operate(operator, num1, num2);
        display.textContent = result;

        if (typeof result === "number" && Number.isFinite(result)) {
          num1 = String(result);
        } else {
          // error message like divide by 0
          num1 = "";
          num2 = "";
          operator = "";
          counter = 0;
          return;
        }

        num2 = "";
      }

      // Set new operator and move to typing second number
      operator = digit;
      counter = 1;
      return;
    }
  });
});
