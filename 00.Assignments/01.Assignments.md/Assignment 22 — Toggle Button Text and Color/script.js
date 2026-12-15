let btn = document.querySelector("button");

btn.style.backgroundColor = "green"

btn.addEventListener("click", () => {
    if (btn.textContent == "Show") {
        btn.textContent = "Hide";
        btn.style.backgroundColor = "red"
    } else {
        btn.textContent = "Show";
        btn.style.backgroundColor = "green"
    }
});
