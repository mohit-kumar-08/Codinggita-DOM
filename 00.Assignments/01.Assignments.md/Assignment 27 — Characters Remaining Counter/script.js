let text = document.querySelector("textarea");

text.addEventListener("input", () => {
    if ((80 - text.value.length) < 15) {
        text.style.color = "red"
    } else {
        text.style.color = "black"
    }
});
