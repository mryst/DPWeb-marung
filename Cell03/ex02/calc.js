const form = document.getElementById("calculator");

// True only for whole numbers from 0 up, such as "0" or "42".
function isPositiveInteger(text) {
    return /^[0-9]+$/.test(text);
}

function calculate(left, operator, right) {
    if ((operator === "/" || operator === "%") && right === 0) {
        return "It's over 9000!";
    }
    if (operator === "+") {
        return left + right;
    }
    if (operator === "-") {
        return left - right;
    }
    if (operator === "*") {
        return left * right;
    }
    if (operator === "/") {
        return left / right;
    }
    return left % right;
}

form.addEventListener("submit", function (event) {
    // Stop the form from reloading the page.
    event.preventDefault();

    const left = document.getElementById("left").value.trim();
    const operator = document.getElementById("operator").value;
    const right = document.getElementById("right").value.trim();

    if (!isPositiveInteger(left) || !isPositiveInteger(right)) {
        alert("Error :(");
        return;
    }

    const result = calculate(Number(left), operator, Number(right));
    console.log(result);
    alert(result);
});

setInterval(function () {
    alert("Please, use me...");
}, 30000);
