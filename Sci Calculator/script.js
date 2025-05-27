// Language data
const languages = {
  en: {
    title: "Scientific Calculator",
    clear: "Clear",
    backspace: "←",
    equals: "=",
    sqrt: "√",
    pow: "xʸ",
    sin: "sin",
    cos: "cos",
    tan: "tan",
    log: "log",
    fact: "!",
  },
  bn: {
    title: "বৈজ্ঞানিক ক্যালকুলেটর",
    clear: "Clear",
    backspace: "←",
    equals: "=",
    sqrt: "√",
    pow: "xʸ",
    sin: "সাইন",
    cos: "কোস",
    tan: "ট্যান",
    log: "লগ",
    fact: "!",
  },
};

// DOM elements
const display = document.getElementById("display");
const languageSelect = document.getElementById("language");
const title = document.getElementById("title");
const buttons = document.querySelectorAll(".btn");

// Current language
let currentLanguage = "en";

// Update UI based on language
function updateLanguage() {
  title.textContent = languages[currentLanguage].title;
  document.getElementById("clear").textContent = languages[currentLanguage].clear;
  document.getElementById("backspace").textContent = languages[currentLanguage].backspace;
  document.getElementById("equals").textContent = languages[currentLanguage].equals;
  document.querySelector('[data-func="sqrt"]').textContent = languages[currentLanguage].sqrt;
  document.querySelector('[data-func="pow"]').textContent = languages[currentLanguage].pow;
  document.querySelector('[data-func="sin"]').textContent = languages[currentLanguage].sin;
  document.querySelector('[data-func="cos"]').textContent = languages[currentLanguage].cos;
  document.querySelector('[data-func="tan"]').textContent = languages[currentLanguage].tan;
  document.querySelector('[data-func="log"]').textContent = languages[currentLanguage].log;
  document.querySelector('[data-func="fact"]').textContent = languages[currentLanguage].fact;
}

// Language change event
languageSelect.addEventListener("change", (e) => {
  currentLanguage = e.target.value;
  updateLanguage();
});

// Factorial function
function factorial(n) {
  if (n < 0) return NaN;
  if (n === 0) return 1;
  let fact = 1;
  for (let i = 1; i <= n; i++) {
    fact *= i;
  }
  return fact;
}

// Button click event
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;
    const func = button.getAttribute("data-func");

    if (value === "=") {
      try {
        display.value = eval(display.value);
      } catch (e) {
        display.value = "Error";
      }
    } else if (value === "Clear") {
      display.value = "";
    } else if (value === "←") {
      display.value = display.value.slice(0, -1);
    } else if (func) {
      const currentValue = parseFloat(display.value);
      switch (func) {
        case "sqrt":
          display.value = Math.sqrt(currentValue);
          break;
        case "pow":
          display.value += "^";
          break;
        case "sin":
          display.value = Math.sin(currentValue * Math.PI / 180);
          break;
        case "cos":
          display.value = Math.cos(currentValue * Math.PI / 180);
          break;
        case "tan":
          display.value = Math.tan(currentValue * Math.PI / 180);
          break;
        case "log":
          display.value = Math.log10(currentValue);
          break;
        case "fact":
          display.value = factorial(currentValue);
          break;
      }
    } else {
      display.value += value;
    }
  });
});

// Initialize language
updateLanguage(); 