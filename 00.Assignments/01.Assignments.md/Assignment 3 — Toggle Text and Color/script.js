let box = document.querySelector("div");
let btn = document.querySelector("button");

btn.addEventListener("click", () => {
    box.innerHTML = "This is a text inside a box";
    box.style.backgroundColor = "cyan"
});
