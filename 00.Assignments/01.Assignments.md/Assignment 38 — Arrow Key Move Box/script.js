let box = document.querySelector("div");

let position = 0
document.addEventListener("keydown", (e) => {
    if (e.code == "ArrowRight") {
        position += 10
    }
    box.style.marginLeft = position + "px";
});