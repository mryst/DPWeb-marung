const ageInput = document.getElementById("catAge");
const ageButton = document.getElementById("ageButton");
const ageResult = document.getElementById("ageResult");

ageButton.addEventListener("click", function () {
    const age = Number(ageInput.value);
    if (!Number.isInteger(age) || age < 1 || age > 30) {
        ageResult.textContent = "Please enter a whole number from 1 to 30.";
    } else if (age === 1) {
        ageResult.textContent = "Your cat is about 15 in human years.";
    } else if (age === 2) {
        ageResult.textContent = "Your cat is about 24 in human years.";
    } else {
        ageResult.textContent = "Your cat is about " + (24 + (age - 2) * 4) + " in human years.";
    }
});
