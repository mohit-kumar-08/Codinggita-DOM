let container = document.querySelector(".container")
let display = document.querySelector(".countdown-display");
let btn = document.querySelector("button");

let countdown = 15;
display.textContent = countdown;
btn.addEventListener("click", () => {
    countdown -= 1;
    display.textContent = countdown
    if (countdown == 0) {
        let end = document.createElement("p");
        end.textContent = "Finished!"
        container.replaceWith(end);
        end.style.color = "red";
    };
});

