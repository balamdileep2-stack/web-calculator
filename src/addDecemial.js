import {getawaitingNextValue} from "./values.js"
import {calculatorDisplay} from "./selector.js"

function addDecimal() {
  if (getawaitingNextValue()) return;
  if (!calculatorDisplay.textContent.includes(".")) {
    calculatorDisplay.textContent = `${calculatorDisplay.textContent}.`;
  }
}

export default addDecimal;