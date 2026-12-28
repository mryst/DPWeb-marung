// A random whole number from 0 to 255.
function randomValue() {
    return Math.floor(Math.random() * 256);
}

$("#change").on("click", function () {
    const red = randomValue();
    const green = randomValue();
    const blue = randomValue();

    $("body").css("background-color", `rgb(${red}, ${green}, ${blue})`);
});
