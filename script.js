var display = document.getElementById("display");
var currentInput = "";
function addValue(value) {
    currentInput = currentInput + value;
    display.innerHTML = currentInput;
}
function clearDisplay() {
    currentInput = "";
    display.innerHTML = "0";
}
function deleteLast() {
    currentInput = currentInput.slice(0, -1);

    if (currentInput === "") {
        display.innerHTML = "0";
    } else {
        display.innerHTML = currentInput;
    }
}
function calculate() {
    try {
        var result = eval(currentInput);
        display.innerHTML = result;
        currentInput = result.toString();
    } catch (error) {
        display.innerHTML = "Error";
        currentInput = "";
    }
}
