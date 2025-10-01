const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const clear = document.getElementById("clear");
const equal = document.getElementById("equal");

// Add button clicks to display
buttons.forEach(button => {
  button.addEventListener("click", () => {
    display.value += button.textContent;
  });
});

// Clear display
clear.addEventListener("click", () => {
  display.value = "";
});

// Calculate result
equal.addEventListener("click", () => {
  try {
    display.value = eval(display.value) || "";
  } catch {
    display.value = "Error";
  }
});

// Keyboard support
document.addEventListener("keydown", (event) => {
  if ((/[0-9+\-*/.]/).test(event.key)) {
    display.value += event.key;
  } else if (event.key === "Enter") {
    try {
      display.value = eval(display.value) || "";
    } catch {
      display.value = "Error";
    }
  } else if (event.key === "Backspace") {
    display.value = display.value.slice(0, -1);
  } else if (event.key.toLowerCase() === "c") {
    display.value = "";
  }
});
