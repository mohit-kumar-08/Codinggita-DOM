let container = document.querySelector("div");
let btn = document.querySelector("button");

btn.addEventListener("click", () => {
    container.innerHTML = "<p>Content loaded successfully</p>"
});
