// calculator.js

let display = document.querySelector(".display");
let buttons = document.querySelectorAll("input[type='button']");

let currentValue = "";

buttons.forEach(function (btn) {
  btn.onclick = function () {
    let value = btn.value;

    //Clear All
    if (value === "AC") {
      currentValue = "";
      display.value = "";
    }

    // Clear Entry
    else if (value === "DE") {
      currentValue = currentValue.slice(0, -1);
      display.value = currentValue;
    }

    //Equal
    else if (value === "=") {
      try {
        currentValue = eval(currentValue);
        display.value = currentValue;
      } catch {
        display.value = "Error";
        currentValue = "";
      }
    }

    else {
      currentValue += value;
      display.value = currentValue;
    }
  };
});
