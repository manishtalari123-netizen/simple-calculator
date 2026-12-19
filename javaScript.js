
// Get the calculator display
let display = document.getElementById("display");

// Add numbers and operators
function addValue(value) {
    display.value = display.value + value;
}

// Clear the display
function clearDisplay() {
    display.value = "";
}

// Delete the last character
function deleteNumber() {
    display.value = display.value.slice(0, -1);
}

// Calculate the result
function calculate() {
    display.value = eval(display.value);
}
