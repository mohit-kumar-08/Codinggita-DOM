let box = document.querySelector(".box");

box.style.backgroundColor = localStorage.getItem("backgroundColor")

document.addEventListener("keydown", (e) => {
    if (e.code == "Space") {
        let r = Math.floor(Math.random() * 256);
        let g = Math.floor(Math.random() * 256);
        let b = Math.floor(Math.random() * 256);
        box.style.backgroundColor = `rgb(${r}, ${g}, ${b})`
        localStorage.setItem("backgroundColor", box.style.backgroundColor)
    }
})
