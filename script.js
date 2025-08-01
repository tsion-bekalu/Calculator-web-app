const display = document.getElementById('display');

function appendToDisplay(input) {
    display.value += input;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        const expression = display.value.replace(/%/g, "/100");
        display.value = eval(expression);
    } catch {
        display.value = "Error";
    }
}


