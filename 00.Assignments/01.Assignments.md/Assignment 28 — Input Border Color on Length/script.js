let input = document.querySelector("input");

input.addEventListener("input", () => {
    if (input.value.length >= 25) {
        input.style.borderColor = "orange";
    } else {
        input.style.borderColor = "black"
    }
});

