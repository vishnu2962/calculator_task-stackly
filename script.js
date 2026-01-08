const display = document.getElementById("display");
const themeToggle = document.getElementById("themeToggle");

function autoScroll() {
  display.scrollLeft = display.scrollWidth;
}

function appendValue(value) {
  if (display.value === "Error") display.value = "";
  display.value += value;
  autoScroll();
}

function clearDisplay() {
  display.value = "";
  autoScroll();
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
  autoScroll();
}

function appendDot() {
  const lastNumber = display.value.split(/[\+\-\*\/%]/).pop();
  if (!lastNumber.includes(".")) {
    display.value += ".";
    autoScroll();
  }
}

function calculatePercent() {
  appendValue("%");
}

function calculate() {
  try {
    let exp = display.value.trim();

    if (exp === "") return;


    if (/[+\-*/%.]$/.test(exp)) {
      display.value = "Error";
      autoScroll();
      return;
    }

    if (exp.includes("%")) {
      const parts = exp.split("%");

      
      if (parts.length !== 2) {
        display.value = "Error";
        autoScroll();
        return;
      }

      const base = Number(parts[0]);
      const percent = Number(parts[1]);

      if (isNaN(base) || isNaN(percent)) {
        display.value = "Error";
        autoScroll();
        return;
      }

      display.value = (base * percent) / 100;
      autoScroll();
      return;
    }

    display.value = eval(exp);
    autoScroll();

  } catch {
    display.value = "Error";
    autoScroll();
  }
}

function square() {
  if (display.value === "" || isNaN(display.value)) {
    display.value = "Error";
    autoScroll();
    return;
  }
  display.value = Math.pow(Number(display.value), 2);
  autoScroll();
}

function squareRoot() {
  if (display.value === "" || Number(display.value) < 0) {
    display.value = "Error";
    autoScroll();
    return;
  }
  display.value = Math.sqrt(Number(display.value));
  autoScroll();
}

document.addEventListener("keydown", (e) => {
  if (!isNaN(e.key)) {
    appendValue(e.key);
  } else if ("+-*/%".includes(e.key)) {
    appendValue(e.key);
  } else if (e.key === ".") {
    appendDot();
  } else if (e.key === "Enter") {
    e.preventDefault();
    calculate();
  } else if (e.key === "Backspace") {
    deleteLast();
  } else if (e.key === "Escape") {
    clearDisplay();
  }
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
