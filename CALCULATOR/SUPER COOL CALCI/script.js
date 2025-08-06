const display = document.getElementById("display");
const historyList = document.getElementById("historyList");

// Handle button animation
function animateButton(el) {
  el.classList.add("pressed");
  setTimeout(() => el.classList.remove("pressed"), 300);
}

function appendValue(value) {
  display.value += value;
  animateButton(event.target);
}

function appendFunc(func) {
  display.value += func;
  animateButton(event.target);
}

function clearDisplay() {
  display.value = "";
  animateButton(event.target);
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
  animateButton(event.target);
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
  animateButton(event.target);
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

// Theme toggle with transition
document.getElementById("modeToggle").addEventListener("change", function () {
  document.body.classList.toggle("light");
});
