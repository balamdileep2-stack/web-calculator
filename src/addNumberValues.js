import {calculatorDisplay} from "./selector.js"
import {getawaitingNextValue,setawaitingNextValue} from "./values.js"

function addNumberValue(number) {
  if (getawaitingNextValue()) {
    calculatorDisplay.textContent = number;
    setawaitingNextValue(false);
  } else {
    const displayValue = calculatorDisplay.textContent;
    calculatorDisplay.textContent =
      displayValue === "0" ? number : displayValue + number;
  }
}

export default addNumberValue;