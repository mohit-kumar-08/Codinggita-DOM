let box = document.querySelector(".box");

document.addEventListener("keydown", (e) => {
    if (e.code == "Space") {
        let r = Math.floor(Math.random() * 256);
        let g = Math.floor(Math.random() * 256);
        let b = Math.floor(Math.random() * 256);
        box.style.backgroundColor = `rgb(${r}, ${g}, ${b})`
    }
})
