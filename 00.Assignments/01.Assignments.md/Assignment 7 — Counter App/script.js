let counterDisplay = document.querySelector(".counter-display");
let counterIncreaseBtn = document.querySelector(".counter-increase-btn");
let counterDecreaseBtn = document.querySelector(".counter-decrease-btn");
let counterResetBtn = document.querySelector(".counter-reset-btn");
let count = Number(localStorage.getItem("counterValue"));

let counterCount = document.createElement("p");
counterCount.textContent = count;
counterCount.style.fontSize = "120px"
counterCount.style.fontFamily = "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif"

counterCount.textContent = localStorage.getItem("counterValue") || 0
counterCount.style.color = localStorage.getItem("counterValueColor")

function counterIncrease() {
    count += 1
    counterCount.textContent = count;
    if (count >= 0) {
        counterCount.style.color = "green";
    }
    localStorage.setItem("counterValue", count)
    localStorage.setItem("counterValueColor", counterCount.style.color);
};
function counterDecrease() {
        count -= 1
        counterCount.textContent = count;
        if (count < 0) {
            counterCount.style.color = "red";
        }
        localStorage.setItem("counterValue", count)
        localStorage.setItem("counterValueColor", counterCount.style.color);
};
function counterReset() {
    count = 0
    counterCount.textContent = count;
    counterCount.style.color = "black"
    localStorage.setItem("counterValue", count)
    localStorage.setItem("counterValueColor", counterCount.style.color);
};

counterDisplay.appendChild(counterCount);

counterIncreaseBtn.addEventListener("click", counterIncrease);
counterDecreaseBtn.addEventListener("click", counterDecrease);
counterResetBtn.addEventListener("click", counterReset)
