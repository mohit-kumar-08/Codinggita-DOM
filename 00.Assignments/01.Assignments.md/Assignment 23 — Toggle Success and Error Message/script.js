let box = document.querySelector("div");
let btn = document.querySelector("button");

box.style.backgroundColor = "green"

btn.addEventListener("click", () => {
    if (box.textContent == "Success") {
        box.textContent = "Error";
        box.style.backgroundColor = "red";
    } else {
        box.textContent = "Success";
        box.style.backgroundColor = "green";
    }
})
