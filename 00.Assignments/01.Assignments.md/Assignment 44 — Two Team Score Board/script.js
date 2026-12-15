let counterDisplay = document.querySelector(".counter-display");
let counterIncreaseA = document.querySelector(".counter-increase-A-btn");
let counterDecreaseB = document.querySelector(".counter-increase-B-btn");
let countA = 0;
let countB = 0;

let counterCountA = document.createElement("p");
let counterCountB = document.createElement("p");
counterCountA.textContent = countA;
counterCountB.textContent = countB;
counterCountA.style.fontSize = "120px"
counterCountA.style.fontFamily = "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif"
counterCountB.style.fontSize = "120px"
counterCountB.style.fontFamily = "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif"

counterDisplay.appendChild(counterCountA);
counterDisplay.appendChild(counterCountB);

counterIncreaseA.addEventListener("click", () => {
    countA += 1
    counterCountA.textContent = countA;
    if (countA > countB) {
        counterCountA.style.color = "blue";
        counterCountB.style.color = "black";
    } else {
        counterCountA.style.color = "black";
    }
});
counterDecreaseB.addEventListener("click", () => {
    countB += 1
    counterCountB.textContent = countB;
    if (countB > countA) {
        counterCountB.style.color = "blue";
        counterCountA.style.color = "black"
    } else {
        counterCountB.style.color = "black";
    };
});