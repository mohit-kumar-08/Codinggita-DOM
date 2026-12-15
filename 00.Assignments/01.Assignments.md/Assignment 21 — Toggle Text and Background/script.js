let box = document.querySelector("div");
let btn = document.querySelector("button");

btn.addEventListener("click", () => {
    if (box.textContent == "Locked") {
        box.textContent = "Unlocked"
        box.style.backgroundColor = "red";
    } else {
        box.textContent = "Locked"
        box.style.backgroundColor = "green";
    }
});
