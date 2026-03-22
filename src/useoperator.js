import {calculatorDisplay} from "./selector.js"
import {getFirstValue,
    getawaitingNextValue,
    getoperatorValue,
    setFirstValue,
    setawaitingNextValue,
    setoperatorValue
} from "./values.js"
import calculate from "./calculate.js";

function useOperator(operator) {
  const currentValue = Number(calculatorDisplay.textContent);
  if (getoperatorValue() && getawaitingNextValue()) {
    setoperatorValue(operator);
    return;
  }
  if (!getoperatorValue()) {
    setFirstValue(currentValue);
  } else {
    const calculation = calculate[getoperatorValue()](getFirstValue(), currentValue);
    calculatorDisplay.textContent = calculation;
    setFirstValue(calculation);
  }
  setawaitingNextValue(true);
  setoperatorValue(operator);
}

export default useOperator;