let div = document.querySelector("div");

document.addEventListener("keydown", (e) => {
    if (e.code == "Enter") {
        div.textContent = "Enter key detected"
        div.style.backgroundColor = "teal";
    }
});