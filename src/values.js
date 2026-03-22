import {calculatorDisplay} from "./selector.js"

let firstValue = 0;
let operatorValue = "";
let awaitingNextValue = false;

    export function getFirstValue(){
        return firstValue;
    };

    export function setFirstValue(value){
        firstValue=value;
    };
   
    export function getoperatorValue(){
        return operatorValue;
    };

    export function setoperatorValue(value){
        operatorValue=value;
    };
   
    export function getawaitingNextValue(){
        return awaitingNextValue;
    };

    export function setawaitingNextValue(value){
        awaitingNextValue=value;
    };

export function resetAll() {
  firstValue = 0;
  operatorValue = "";
  awaitingNextValue = false;
  calculatorDisplay.textContent = "0";
}