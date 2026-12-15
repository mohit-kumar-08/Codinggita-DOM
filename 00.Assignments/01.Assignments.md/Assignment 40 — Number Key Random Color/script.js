let box = document.querySelector("div");

document.addEventListener("keydown", (e) => {
    if (e.key >= 0 && e.key <= 9) {
        let r = Math.floor(Math.random() * 256);
        let g = Math.floor(Math.random() * 256);
        let b = Math.floor(Math.random() * 256);
        box.style.backgroundColor = `rgb(${r}, ${g}, ${b})`
    }
});