const button = document.getElementById("change");

// A random whole number from 0 to 255.
function randomValue() {
    return Math.floor(Math.random() * 256);
}

button.addEventListener("click", function () {
    const red = randomValue();
    const green = randomValue();
    const blue = randomValue();

    document.body.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
});
