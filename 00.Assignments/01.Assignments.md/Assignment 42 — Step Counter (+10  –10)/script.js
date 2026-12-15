let counterDisplay = document.querySelector(".counter-display");
let counterIncreaseBtn = document.querySelector(".counter-increase-btn");
let counterDecreaseBtn = document.querySelector(".counter-decrease-btn");
let counterResetBtn = document.querySelector(".counter-reset-btn");
let count = 0;

let counterCount = document.createElement("p");
counterCount.textContent = count;
counterCount.style.fontSize = "120px"
counterCount.style.fontFamily = "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif"

function counterIncrease() {
    count += 10
    counterCount.textContent = count;
    if (count >= 50) {
        counterCount.style.color = "green";
    }
};
function counterDecrease() {
        count -= 10
        counterCount.textContent = count;
        if (count < 0) {
            counterCount.style.color = "red";
        } else {
            counterCount.style.color = "black";
        }
};
function counterReset() {
    count = 0
    counterCount.textContent = count;
    counterCount.style.color = "black"
};

counterDisplay.appendChild(counterCount);

counterIncreaseBtn.addEventListener("click", counterIncrease);
counterDecreaseBtn.addEventListener("click", counterDecrease);
counterResetBtn.addEventListener("click", counterReset);