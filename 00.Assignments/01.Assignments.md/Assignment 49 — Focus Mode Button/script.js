let heading = document.querySelector("h1");
let btn = document.querySelector("button");

let focusMode = false;
btn.addEventListener("click", () => {
    if (focusMode) {
        heading.style.fontSize = "24px";
        document.body.style.backgroundColor = "white";
        focusMode = false
    } else {
        heading.style.fontSize = "40px";
        document.body.style.backgroundColor = "rgba(0, 0, 0, 0.2)";
        focusMode = true;
    }
})