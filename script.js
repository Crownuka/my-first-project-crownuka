let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

let num1 = "";
let num2 = "";
let operator = "";
let operators = ["+", "-", "*", "/", "%"];
function compute (a, b, operator) {
    let result;
switch(operator){
    case "+": result = a+b;break;
    case "-": result = a-b;break;
    case "*": result = a*b;break;
    case "/": result = a/b;break;
    case "%": result = a%b;break;
    default: return;
}
return result;
}
function controlNumber (value) {
    display.value += value;
    if (operator === "") {
        num1 += value;
    } else {
        num2 += value;
    }
}
function controlOperator (value) {
    if (operator !== "") return;
    operator = value;
    display.value += value;
}
function controlEquals (){
    let a = parseFloat (num1);
    let b = parseFloat (num2);

    let result = compute (a,b,operator);
    display.value = result;

    num1 = result.toString();
    num2 = "";
    operator = "";
}
function controlClear() {
    display.value = "";
    num1 = "";
    num2 = "";
    operator = "";
}
function controlButtonClick (value){
    if (value === "C") return controlClear();
    if(value ==="=") return controlEquals();
    if (operators.includes(value)) {
        return controlOperator(value);
    }
    controlNumber(value);
}
buttons.forEach(function(button){
    button.addEventListener("click", function(){
        let value = button.textContent;
        controlButtonClick(value);
    });
});

