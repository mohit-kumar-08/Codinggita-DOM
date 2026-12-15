let heading = document.querySelector("h1");
let para = document.querySelector("p");
let btn = document.querySelector("button");

let highContrastMode = false;

btn.addEventListener("click", () => {
    if (highContrastMode) {
        heading.style.color = "black";
        para.style.color = "black";
        document.body.style.backgroundColor = "white";
        btn.textContent = "Normal View";
        highContrastMode = false;
    } else {
        heading.style.color = "yellow";
        para.style.color = "yellow";
        document.body.style.backgroundColor = "black";
        btn.textContent = "High Contrast View";
        highContrastMode = true;
    }
})