const display = document.getElementById("display");
const historyList = document.getElementById("historyList");

function appendValue(value) {
  display.value += value;
}

function appendFunc(func) {
  display.value += func;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    let expression = display.value;
    let result = eval(expression);
    addToHistory(expression + " = " + result);
    display.value = result;
  } catch {
    display.value = "Error";
  }
}

function addToHistory(entry) {
  const li = document.createElement("li");
  li.textContent = entry;
  historyList.prepend(li);
}

// Keyboard support
document.addEventListener("keydown", function (e) {
  if (e.key >= 0 && e.key <= 9 || "+-*/().".includes(e.key)) {
    appendValue(e.key);
  } else if (e.key === "Enter") {
    calculate();
  } else if (e.key === "Backspace") {
    deleteLast();
  } else if (e.key === "Escape") {
    clearDisplay();
  }
});

// Theme toggle
document.getElementById("modeToggle").addEventListener("change", function () {
  document.body.classList.toggle("light");
});
