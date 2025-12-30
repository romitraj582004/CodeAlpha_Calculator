const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach(btn => {
  btn.addEventListener("click", () => handleInput(btn.textContent));
});

function handleInput(value) {
  if (value === "C") {
    expression = "";
    display.value = "";
  }
  else if (value === "=") {
    try {
      expression = eval(expression).toString();
      display.value = expression;
    } catch {
      display.value = "Error";
      expression = "";
    }
  }
  else {
    expression += value;
    display.value = expression;
  }
}

/* Keyboard Support */
document.addEventListener("keydown", (e) => {
  const keys = "0123456789+-*/.";

  if (keys.includes(e.key)) {
    expression += e.key;
    display.value = expression;
  }
  else if (e.key === "Enter") {
    try {
      expression = eval(expression).toString();
      display.value = expression;
    } catch {
      display.value = "Error";
      expression = "";
    }
  }
  else if (e.key === "Backspace") {
    expression = expression.slice(0, -1);
    display.value = expression;
  }
  else if (e.key === "Escape") {
    expression = "";
    display.value = "";
  }
});
