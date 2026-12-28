const MIN_SIZE = 200;
const MAX_SIZE = 420;
const colors = ["red", "green", "blue"];

const balloon = document.getElementById("balloon");
let size = MIN_SIZE;
let color = 0;

function draw() {
    balloon.style.width = size + "px";
    balloon.style.height = size + "px";
    balloon.style.backgroundColor = colors[color];
}

balloon.addEventListener("click", function () {
    size = size + 10;
    if (size > MAX_SIZE) {
        size = MIN_SIZE;
    }
    color = (color + 1) % colors.length;
    draw();
});

balloon.addEventListener("mouseleave", function () {
    size = Math.max(size - 5, MIN_SIZE);
    // Adding 2 is the same as going back 1 in a list of 3.
    color = (color + 2) % colors.length;
    draw();
});
