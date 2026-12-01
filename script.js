const screenEl = document.getElementById("screen");
const historyEl = document.getElementById("history");
const buttons = document.querySelectorAll(".btn");

let currentInput = "0";
let previousInput = "";
let operator = null;
let shouldResetScreen = false;

const operatorLabels = {
  "+": "+",
  "-": "−",
  "*": "×",
  "/": "÷",
  "^": "^",
  "mod": "mod",
};

function formatResult(num) {
  if (!Number.isFinite(num)) return "Error";
  return String(Math.round(num * 1e10) / 1e10);
}

function updateDisplay() {
  screenEl.textContent = currentInput;
  if (operator && previousInput !== "") {
    historyEl.textContent = `${previousInput} ${operatorLabels[operator]}`;
  } else {
    historyEl.textContent = "";
  }
}

function appendNumber(num) {
  if (currentInput.startsWith("Error")) {
    clearAll();
  }

  if (shouldResetScreen) {
    currentInput = num === "." ? "0." : num;
    shouldResetScreen = false;
    updateDisplay();
    return;
  }

  if (num === "." && currentInput.includes(".")) return;

  if (currentInput === "0" && num !== ".") {
    currentInput = num;
  } else {
    currentInput += num;
  }

  updateDisplay();
}

function chooseOperator(nextOperator) {
  if (currentInput.startsWith("Error")) return;

  if (operator !== null && !shouldResetScreen) {
    calculate(false);
    if (currentInput.startsWith("Error")) return;
  }

  previousInput = currentInput;
  operator = nextOperator;
  shouldResetScreen = true;
  updateDisplay();
}

function compute(a, b, op) {
  const numA = parseFloat(a);
  const numB = parseFloat(b);

  if (Number.isNaN(numA) || Number.isNaN(numB)) return "Error";

  switch (op) {
    case "+":
      return formatResult(numA + numB);
    case "-":
      return formatResult(numA - numB);
    case "*":
      return formatResult(numA * numB);
    case "/":
      if (numB === 0) return "Error: Div by 0";
      return formatResult(numA / numB);
    case "^":
      return formatResult(Math.pow(numA, numB));
    case "mod": {
      // نفس فكرة كودك في C++ بتحويل الأرقام لـ int والتأكد إن المقسوم عليه مش صفر
      const intA = Math.trunc(numA);
      const intB = Math.trunc(numB);
      if (intB === 0) return "Error: Mod by 0";
      return String(intA % intB);
    }
    default:
      return b;
  }
}

function calculate(finalize = true) {
  if (operator === null || previousInput === "" || shouldResetScreen) return;

  const result = compute(previousInput, currentInput, operator);

  if (finalize) {
    historyEl.textContent = `${previousInput} ${operatorLabels[operator]} ${currentInput} =`;
    currentInput = result;
    previousInput = "";
    operator = null;
    shouldResetScreen = true;
    screenEl.textContent = currentInput;
  } else {
    currentInput = result;
    previousInput = result;
    updateDisplay();
  }
}

function applySquareRoot() {
  if (currentInput.startsWith("Error")) {
    clearAll();
    return;
  }

  const val = parseFloat(currentInput);
  if (val < 0) {
    historyEl.textContent = `√(${currentInput})`;
    currentInput = "Error: Negative";
    shouldResetScreen = true;
    updateDisplay();
    return;
  }

  historyEl.textContent = `√(${val}) =`;
  currentInput = formatResult(Math.sqrt(val));
  shouldResetScreen = true;
  screenEl.textContent = currentInput;
}

function applyPercent() {
  if (currentInput.startsWith("Error")) return;

  const currentVal = parseFloat(currentInput);
  if (Number.isNaN(currentVal)) return;

  // لو في رقم سابق وعملية زي (الرقم * النسبة) / 100 زي دالة percentage في كودك
  if (previousInput !== "" && operator !== null) {
    const baseVal = parseFloat(previousInput);
    const pctResult = formatResult((baseVal * currentVal) / 100);
    currentInput = pctResult;
    updateDisplay();
    return;
  }

  currentInput = formatResult(currentVal / 100);
  updateDisplay();
}

function clearAll() {
  currentInput = "0";
  previousInput = "";
  operator = null;
  shouldResetScreen = false;
  updateDisplay();
}

function deleteLast() {
  if (currentInput.startsWith("Error") || shouldResetScreen) {
    clearAll();
    return;
  }

  if (currentInput.length > 1) {
    currentInput = currentInput.slice(0, -1);
  } else {
    currentInput = "0";
  }

  updateDisplay();
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const { value, action } = btn.dataset;

    if (value !== undefined) {
      if (["+", "-", "*", "/", "^", "mod"].includes(value)) {
        chooseOperator(value);
      } else {
        appendNumber(value);
      }
      return;
    }

    switch (action) {
      case "clear":
        clearAll();
        break;
      case "delete":
        deleteLast();
        break;
      case "sqrt":
        applySquareRoot();
        break;
      case "percent":
        applyPercent();
        break;
      case "calculate":
        calculate(true);
        break;
    }
  });
});

document.addEventListener("keydown", (e) => {
  if ((e.key >= "0" && e.key <= "9") || e.key === ".") {
    appendNumber(e.key);
  } else if (["+", "-", "*", "/", "^"].includes(e.key)) {
    chooseOperator(e.key);
  } else if (e.key === "Enter" || e.key === "=") {
    e.preventDefault();
    calculate(true);
  } else if (e.key === "Backspace") {
    deleteLast();
  } else if (e.key === "Escape") {
    clearAll();
  }
});

updateDisplay();