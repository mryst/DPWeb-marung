const MIN_SIZE = 200;
const MAX_SIZE = 420;
const colors = ["red", "green", "blue"];

let size = MIN_SIZE;
let color = 0;

function draw() {
    $("#balloon").css({
        width: size + "px",
        height: size + "px",
        backgroundColor: colors[color]
    });
}

$("#balloon").on("click", function () {
    size = size + 10;
    if (size > MAX_SIZE) {
        size = MIN_SIZE;
    }
    color = (color + 1) % colors.length;
    draw();
});

$("#balloon").on("mouseleave", function () {
    size = Math.max(size - 5, MIN_SIZE);
    // Adding 2 is the same as going back 1 in a list of 3.
    color = (color + 2) % colors.length;
    draw();
});
